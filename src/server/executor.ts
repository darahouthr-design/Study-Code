import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { transpileDartToNodeJs } from './dartRuntime';

const execFileAsync = promisify(execFile);

export interface ExecutionRequest {
  language: string;
  code: string;
  stdin?: string;
  timeoutMs?: number;
  files?: Record<string, string>;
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

    if (lang === 'sql') {
      const sqlFile = path.join(tempDir, 'query.sql');
      const runnerFile = path.join(tempDir, 'run_sql.py');
      const runnerScript = [
        'import sqlite3, sys',
        'with open(sys.argv[1], "r", encoding="utf-8") as f:',
        '    sql_text = f.read()',
        'conn = sqlite3.connect(":memory:")',
        'conn.execute("PRAGMA foreign_keys = ON;")',
        'cur = conn.cursor()',
        'buf = ""',
        'statements = []',
        'for line in sql_text.splitlines(True):',
        '    buf += line',
        '    if sqlite3.complete_statement(buf):',
        '        if buf.strip():',
        '            statements.append(buf.strip())',
        '        buf = ""',
        'if buf.strip():',
        '    statements.append(buf.strip())',
        'for idx, stmt in enumerate(statements):',
        '    try:',
        '        cur.execute(stmt)',
        '        if cur.description:',
        '            headers = [d[0] for d in cur.description]',
        '            rows = cur.fetchall()',
        '            print(" | ".join(headers))',
        '            for row in rows:',
        '                print(" | ".join("NULL" if v is None else str(v) for v in row))',
        '    except sqlite3.Error as exc:',
        '        print(f"SQL Error (statement {idx + 1}): {exc}", file=sys.stderr)',
        '        sys.exit(1)',
        'conn.commit()',
        'conn.close()',
      ].join('\n');
      await fs.writeFile(sqlFile, code, 'utf8');
      await fs.writeFile(runnerFile, runnerScript, 'utf8');
      const res = await runProcess('/usr/bin/python3', ['-I', runnerFile, sqlFile], tempDir, timeoutMs, req.stdin);
      return {
        stdout: sanitizeErrorText(res.stdout, tempDir),
        stderr: sanitizeErrorText(res.stderr, tempDir),
        exitCode: res.exitCode,
        durationMs: Date.now() - startedAt,
        timedOut: res.timedOut,
        runtime: 'SQLite 3 SQL Engine',
      };
    }

    if (lang === 'dart') {
      try {
        await execFileAsync('which', ['dart']);
        if (req.files && Object.keys(req.files).length > 0) {
          for (const [relPath, fileContent] of Object.entries(req.files)) {
            const safeRel = relPath.replace(/\.\./g, '').replace(/^\/+/, '');
            if (!safeRel) continue;
            const fullTarget = path.join(tempDir, safeRel);
            await fs.mkdir(path.dirname(fullTarget), { recursive: true });
            await fs.writeFile(fullTarget, fileContent, 'utf8');
          }
        }
        const entry = path.join(tempDir, 'main.dart');
        await fs.writeFile(entry, code, 'utf8');
        const res = await runProcess('dart', ['run', entry], tempDir, timeoutMs, req.stdin);
        return {
          stdout: sanitizeErrorText(res.stdout, tempDir),
          stderr: sanitizeErrorText(res.stderr, tempDir),
          exitCode: res.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: res.timedOut,
          runtime: 'Dart 3 SDK Native',
        };
      } catch {
        const compiledJs = transpileDartToNodeJs(code, req.files, req.stdin);
        const entry = path.join(tempDir, 'main.dart.cjs');
        await fs.writeFile(entry, compiledJs, 'utf8');
        const res = await runProcess(process.execPath, [entry], tempDir, timeoutMs, req.stdin);
        return {
          stdout: sanitizeErrorText(res.stdout, tempDir),
          stderr: sanitizeErrorText(res.stderr, tempDir),
          exitCode: res.exitCode,
          durationMs: Date.now() - startedAt,
          timedOut: res.timedOut,
          runtime: 'Dart 3 Sandbox VM',
        };
      }
    }

    return {
      stdout: '',
      stderr: `Server execution for "${lang}" requires a dedicated runtime plugin. HTML, CSS, JavaScript, TypeScript, Python, Dart, C, C++, and SQL are active natively.`,
      exitCode: 1,
      durationMs: Date.now() - startedAt,
      timedOut: false,
      runtime: lang,
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
  }
}
