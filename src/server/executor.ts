import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

export interface ExecutionRequest {
  language: string;
  code: string;
  stdin?: string;
  timeoutMs?: number;
}

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  durationMs: number;
  timedOut: boolean;
  runtime: string;
}

const MAX_CODE_BYTES = 100_000;
const MAX_OUTPUT_BYTES = 128 * 1024;
const SAFE_ENV = {
  PATH: '/usr/local/bin:/usr/bin:/bin',
  LANG: 'C.UTF-8',
};

function sanitizeErrorText(text: string, tempDir: string): string {
  return text.split(tempDir).join('/workspace');
}

async function runProcess(
  command: string,
  args: string[],
  cwd: string,
  timeoutMs: number,
  stdin?: string
): Promise<{ stdout: string; stderr: string; exitCode: number; timedOut: boolean }> {
  return new Promise((resolve) => {
    const child = execFile(
      command,
      args,
      {
        cwd,
        env: SAFE_ENV,
        timeout: timeoutMs,
        maxBuffer: MAX_OUTPUT_BYTES,
      },
      (error, stdout, stderr) => {
        if (error) {
          const errAny = error as NodeJS.ErrnoException & {
            killed?: boolean;
            code?: number | string;
            signal?: string;
          };
          const timedOut = Boolean(errAny.killed && errAny.signal === 'SIGTERM');
          const exitCode = typeof errAny.code === 'number' ? errAny.code : 1;
          resolve({
            stdout: stdout || '',
            stderr: timedOut
              ? `${stderr ? stderr + '\n' : ''}Execution timed out after ${timeoutMs}ms.`
              : stderr || error.message,
            exitCode,
            timedOut,
          });
          return;
        }
        resolve({
          stdout: stdout || '',
          stderr: stderr || '',
          exitCode: 0,
          timedOut: false,
        });
      }
    );

    if (stdin && child.stdin) {
      child.stdin.write(stdin);
      child.stdin.end();
    }
  });
}

export async function executeSandboxedCode(req: ExecutionRequest): Promise<ExecutionResult> {
  const lang = req.language.toLowerCase().trim();
  const code = req.code ?? '';
  const timeoutMs = Math.min(Math.max(req.timeoutMs ?? 3000, 500), 6000);

  if (typeof code !== 'string' || Buffer.byteLength(code, 'utf8') > MAX_CODE_BYTES) {
    throw new Error('Code payload exceeds 100KB safety limit.');
  }

  const startedAt = Date.now();
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'cma-exec-'));

  try {
    if (lang === 'python' || lang === 'py') {
      const entry = path.join(tempDir, 'main.py');
      await fs.writeFile(entry, code, 'utf8');
      const res = await runProcess('/usr/bin/python3', ['-I', entry], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: 'Python 3 (Isolated)',
      };
    }

    if (lang === 'javascript' || lang === 'js') {
      const entry = path.join(tempDir, 'main.cjs');
      await fs.writeFile(entry, code, 'utf8');
      const res = await runProcess(process.execPath, [entry], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: 'Node.js Sandbox',
      };
    }

    if (lang === 'typescript' || lang === 'ts') {
      const { transform } = await import('esbuild');
      const compiled = await transform(code, { loader: 'ts', format: 'cjs' });
      const entry = path.join(tempDir, 'main.cjs');
      await fs.writeFile(entry, compiled.code, 'utf8');
      const res = await runProcess(process.execPath, [entry], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: 'TypeScript (esbuild + Node)',
      };
    }

    if (lang === 'c') {
      const source = path.join(tempDir, 'main.c');
      const binary = path.join(tempDir, 'main');
      await fs.writeFile(source, code, 'utf8');
      const compileRes = await runProcess('/usr/bin/gcc', [source, '-O2', '-Wall', '-o', binary], tempDir, 5000);
      if (compileRes.exitCode !== 0) {
        return {
          stdout: sanitizeErrorText(compileRes.stdout, tempDir),
          stderr: sanitizeErrorText(compileRes.stderr, tempDir),
          exitCode: compileRes.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: compileRes.timedOut,
          runtime: 'GCC C Compiler',
        };
      }
      const runRes = await runProcess(binary, [], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(runRes.stdout, tempDir),
        stderr: sanitizeErrorText(runRes.stderr, tempDir),
        exitCode: runRes.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: runRes.timedOut,
        runtime: 'GCC C Binary',
      };
    }

    if (lang === 'cpp' || lang === 'c++') {
      const source = path.join(tempDir, 'main.cpp');
      const binary = path.join(tempDir, 'main');
      await fs.writeFile(source, code, 'utf8');
      const compileRes = await runProcess('/usr/bin/g++', ['-std=c++17', source, '-O2', '-Wall', '-o', binary], tempDir, 5000);
      if (compileRes.exitCode !== 0) {
        return {
          stdout: sanitizeErrorText(compileRes.stdout, tempDir),
          stderr: sanitizeErrorText(compileRes.stderr, tempDir),
          exitCode: compileRes.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: compileRes.timedOut,
          runtime: 'G++ C++17 Compiler',
        };
      }
      const runRes = await runProcess(binary, [], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(runRes.stdout, tempDir),
        stderr: sanitizeErrorText(runRes.stderr, tempDir),
        exitCode: runRes.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: runRes.timedOut,
        runtime: 'G++ C++17 Binary',
      };
    }

    // Check optional runtimes (php, javac)
    if (lang === 'php') {
      try {
        await execFileAsync('which', ['php']);
        const entry = path.join(tempDir, 'main.php');
        await fs.writeFile(entry, code, 'utf8');
        const res = await runProcess('php', [entry], tempDir, timeoutMs, req.stdin);
        return {
          stdout: sanitizeErrorText(res.stdout, tempDir),
          stderr: sanitizeErrorText(res.stderr, tempDir),
          exitCode: res.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: res.timedOut,
          runtime: 'PHP CLI',
        };
      } catch {
        return {
          stdout: '',
          stderr: 'PHP runtime is not installed in this container. Switch to JavaScript, TypeScript, Python, C, or C++ for native execution.',
          exitCode: 1,
          durationMs: Date.now() - startedAt,
          timedOut: false,
          runtime: 'PHP (Unavailable)',
        };
      }
    }

    return {
      stdout: '',
      stderr: `Server execution for "${lang}" requires a dedicated runtime plugin. HTML, CSS, JavaScript, TypeScript, Python, C, and C++ are active natively.`,
      exitCode: 1,
      durationMs: Date.now() - startedAt,
      timedOut: false,
      runtime: lang,
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
  }
}
