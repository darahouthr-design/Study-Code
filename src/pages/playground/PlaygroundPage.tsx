import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { Maximize2, Minimize2, Play, RotateCcw, Square, Terminal } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { useLanguage } from '../../contexts/LanguageContext';
import { readApiJson } from '../../lib/api';
import { useTheme } from '../../contexts/ThemeContext';

type PlaygroundMode = 'web' | 'runtime';

interface ConsoleEntry {
  id: string;
  level: 'log' | 'warn' | 'error' | 'info';
  text: string;
}

const DEFAULT_HTML = `<div class="card">
  <h2>Live Sandbox Preview</h2>
  <p id="status">Ready to execute HTML, CSS, and JavaScript.</p>
  <button id="btn">Increment Counter</button>
</div>`;

const DEFAULT_CSS = `body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1117;
  color: #f0f6fc;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.card {
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 24px;
  max-width: 360px;
  text-align: center;
}
button {
  margin-top: 12px;
  background: #2563eb;
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}`;

const DEFAULT_JS = `let count = 0;
const btn = document.getElementById('btn');
const status = document.getElementById('status');

btn.addEventListener('click', () => {
  count += 1;
  status.textContent = \`Button clicked \${count} time(s)\`;
  console.log('Counter updated:', count);
});

console.log('Web sandbox initialized');`;

const RUNTIME_SAMPLES: Record<string, { label: string; monaco: string; execLang?: string; code: string }> = {
  python: {
    label: 'Python 3',
    monaco: 'python',
    code: `def quick_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    mid = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quick_sort(left) + mid + quick_sort(right)\n\ndata = [38, 27, 43, 3, 9, 82, 10]\nprint("Sorted:", quick_sort(data))`,
  },
  javascript: {
    label: 'JavaScript (Node)',
    monaco: 'javascript',
    code: `const orders = [\n  { id: 1, total: 120 },\n  { id: 2, total: 85 },\n  { id: 3, total: 240 },\n];\nconst sum = orders.reduce((acc, item) => acc + item.total, 0);\nconsole.log('Total revenue:', sum);`,
  },
  typescript: {
    label: 'TypeScript',
    monaco: 'typescript',
    code: `interface Task {\n  title: string;\n  done: boolean;\n}\n\nconst tasks: Task[] = [\n  { title: 'Parse AST', done: true },\n  { title: 'Run Sandbox', done: true },\n];\n\nconsole.log('Completed:', tasks.filter((t) => t.done).length);`,
  },
  c: {
    label: 'C (GCC)',
    monaco: 'c',
    code: `#include <stdio.h>\n\nint main() {\n    int n = 10, sum = 0;\n    for (int i = 1; i <= n; i++) sum += i;\n    printf("Sum 1..%d = %d\\n", n, sum);\n    return 0;\n}`,
  },
  cpp: {
    label: 'C++17 (G++)',
    monaco: 'cpp',
    code: `#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> primes = {2, 3, 5, 7, 11};\n    for (int p : primes) std::cout << p << " ";\n    std::cout << std::endl;\n    return 0;\n}`,
  },
  php: {
    label: 'PHP 8',
    monaco: 'php',
    code: `<?php\n$items = ['API', 'Database', 'Auth'];\necho "Modules: " . implode(', ', $items) . "\\n";`,
  },
  dart: {
    label: 'Dart 3',
    monaco: 'dart',
    code: `class Student {\n  final String name;\n  final List<double> scores;\n\n  Student(this.name, this.scores);\n\n  double get average => scores.reduce((a, b) => a + b) / scores.length;\n\n  String get grade => switch (average) {\n        >= 90 => 'A',\n        >= 80 => 'B',\n        >= 70 => 'C',\n        _ => 'F',\n      };\n}\n\nFuture<void> main() async {\n  var students = [\n    Student('Dara', [92, 88, 95]),\n    Student('Sokha', [78, 82, 80]),\n  ];\n\n  for (var s in students) {\n    print('\${s.name} | Avg: \${s.average.toStringAsFixed(2)} | Grade: \${s.grade}');\n  }\n}`,
  },
  sidekick: {
    label: 'Flutter Sidekick & FVM (Dart 3)',
    monaco: 'dart',
    execLang: 'dart',
    code: `import 'dart:convert' as convert;\n\nclass SidekickFvmRunner {\n  String globalVersion = '3.27.4';\n  final Map<String, String> cache = {\n    '3.19.6': '3.3.4',\n    '3.24.5': '3.5.4',\n    '3.27.4': '3.6.2',\n  };\n  final Map<String, String> projectPins = {\n    'project_one': '3.19.6',\n    'project_two': '3.24.5',\n    'project_three': '3.27.4',\n  };\n\n  void runWorkflow() {\n    print('Flutter Sidekick GUI -> FVM Cache Manager');\n    print('Global SDK: Flutter $globalVersion (Dart \${cache[globalVersion]})');\n    for (var entry in projectPins.entries) {\n      var dartVer = cache[entry.value] ?? 'unknown';\n      print('  \${entry.key} -> .fvmrc={"flutter":"\${entry.value}"} | Dart $dartVer');\n    }\n    print('VS Code config: ' + convert.jsonEncode({'dart.flutterSdkPath': '.fvm/flutter_sdk'}));\n  }\n}\n\nvoid main() {\n  SidekickFvmRunner().runWorkflow();\n}`,
  },
};

export function PlaygroundPage() {
  const [searchParams] = useSearchParams();
  const { theme } = useTheme();
  const { t } = useLanguage();
  const initialLang = searchParams.get('lang') || '';
  const initialCode = searchParams.get('code') || '';

  const [mode, setMode] = useState<PlaygroundMode>(() =>
    initialLang && initialLang !== 'html' && initialLang !== 'css' ? 'runtime' : 'web'
  );
  const hasCustomHtml = initialLang === 'html' && Boolean(initialCode);
  const [webTab, setWebTab] = useState<'html' | 'css' | 'js'>('html');
  const [html, setHtml] = useState(hasCustomHtml ? initialCode : DEFAULT_HTML);
  const [css, setCss] = useState(
    initialLang === 'css' && initialCode
      ? initialCode
      : hasCustomHtml
      ? ''
      : DEFAULT_CSS
  );
  const [js, setJs] = useState(hasCustomHtml ? '' : DEFAULT_JS);
  const [runNonce, setRunNonce] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);

  const [runtimeLang, setRuntimeLang] = useState<string>(
    initialLang && RUNTIME_SAMPLES[initialLang] ? initialLang : 'python'
  );
  const [runtimeCode, setRuntimeCode] = useState<string>(
    initialLang && RUNTIME_SAMPLES[initialLang] && initialCode
      ? initialCode
      : RUNTIME_SAMPLES[initialLang && RUNTIME_SAMPLES[initialLang] ? initialLang : 'python'].code
  );
  const [runtimeStdin, setRuntimeStdin] = useState('');
  const [running, setRunning] = useState(false);
  const [execResult, setExecResult] = useState<{
    stdout: string;
    stderr: string;
    durationMs?: number;
    runtime?: string;
    exitCode?: number;
  } | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.__cmaConsole === true) {
        setConsoleLogs((prev) => [
          ...prev.slice(-80),
          {
            id: `${Date.now()}-${Math.random()}`,
            level: event.data.level || 'log',
            text: String(event.data.text ?? ''),
          },
        ]);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const srcDoc = useMemo(() => {
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<style>${css}</style>
</head>
<body>
${html}
<script>
(function(){
  const send = (level, args) => {
    try {
      const text = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
      window.parent.postMessage({ __cmaConsole: true, level, text }, '*');
    } catch (_) {}
  };
  console.log = (...args) => send('log', args);
  console.warn = (...args) => send('warn', args);
  console.error = (...args) => send('error', args);
  window.onerror = (msg, _src, line) => send('error', [msg + ' (line ' + line + ')']);
})();
</script>
<script>
try {
${js}
} catch (err) {
  console.error(err && err.message ? err.message : String(err));
}
</script>
</body>
</html>`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [html, css, js, runNonce]);

  const handleRunWeb = () => {
    setConsoleLogs([]);
    setRunNonce((n) => n + 1);
  };

  const handleResetWeb = () => {
    setHtml(DEFAULT_HTML);
    setCss(DEFAULT_CSS);
    setJs(DEFAULT_JS);
    setConsoleLogs([]);
    setRunNonce((n) => n + 1);
  };

  const handleRunRuntime = async () => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setRunning(true);
    setExecResult(null);
    try {
      const resolvedLanguage = RUNTIME_SAMPLES[runtimeLang]?.execLang || runtimeLang;
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: resolvedLanguage,
          code: runtimeCode,
          stdin: runtimeStdin,
          timeoutMs: 3500,
        }),
        signal: controller.signal,
      });
      const data = await readApiJson<{
        stdout?: string;
        stderr?: string;
        error?: string;
        durationMs?: number;
        runtime?: string;
        exitCode?: number;
      }>(res);
      setExecResult({
        stdout: data.stdout || '',
        stderr: data.stderr || data.error || '',
        durationMs: data.durationMs,
        runtime: data.runtime,
        exitCode: data.exitCode,
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setExecResult({ stdout: '', stderr: 'Execution aborted by user.', exitCode: 1 });
      } else {
        setExecResult({
          stdout: '',
          stderr: err instanceof Error ? err.message : 'Execution request failed.',
          exitCode: 1,
        });
      }
    } finally {
      setRunning(false);
    }
  };

  const handleStopRuntime = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setRunning(false);
  };

  const monacoTheme = theme === 'dark' ? 'vs-dark' : 'light';

  return (
    <AppShell
      title={t('pg.title')}
      breadcrumbs={[{ label: t('nav.playground') }]}
      actions={
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200 dark:bg-[#161B22]">
          <button
            type="button"
            onClick={() => setMode('web')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'web'
                ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-[#F0F6FC] shadow-xs'
                : 'text-slate-600 dark:text-[#8B949E]'
            }`}
          >
            {t('pg.webMode')}
          </button>
          <button
            type="button"
            onClick={() => setMode('runtime')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'runtime'
                ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-[#F0F6FC] shadow-xs'
                : 'text-slate-600 dark:text-[#8B949E]'
            }`}
          >
            {t('pg.runtimeMode')}
          </button>
        </div>
      }
    >
      {mode === 'web' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200 dark:bg-[#161B22]">
              {(['html', 'css', 'js'] as const).map((tabKey) => (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setWebTab(tabKey)}
                  className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors uppercase ${
                    webTab === tabKey
                      ? 'bg-white dark:bg-[#1C2128] text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-[#8B949E]'
                  }`}
                >
                  {tabKey}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetWeb}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t('common.reset')}
              </button>
              <button
                type="button"
                onClick={() => setFullscreen((f) => !f)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              >
                {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                {fullscreen ? t('pg.exitFullscreen') : t('pg.fullscreen')}
              </button>
              <button
                type="button"
                onClick={handleRunWeb}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Play className="w-3.5 h-3.5" />
                {t('common.run')}
              </button>
            </div>
          </div>

          <div className={`grid gap-4 ${fullscreen ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
            {!fullscreen && (
              <div className="lg:col-span-6 h-[460px] rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#161B22]">
                <Editor
                  height="100%"
                  theme={monacoTheme}
                  language={webTab === 'js' ? 'javascript' : webTab}
                  value={webTab === 'html' ? html : webTab === 'css' ? css : js}
                  onChange={(val) => {
                    const next = val ?? '';
                    if (webTab === 'html') setHtml(next);
                    else if (webTab === 'css') setCss(next);
                    else setJs(next);
                  }}
                  options={{ minimap: { enabled: false }, fontSize: 13, automaticLayout: true }}
                />
              </div>
            )}

            <div className={`${fullscreen ? 'fixed inset-4 z-50 bg-white dark:bg-[#0D1117]' : 'lg:col-span-6 h-[460px]'} flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#161B22]`}>
              {fullscreen && (
                <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold">{t('pg.fullscreenTitle')}</span>
                  <button
                    type="button"
                    onClick={() => setFullscreen(false)}
                    className="px-3 py-1 text-xs font-medium rounded bg-slate-200 dark:bg-slate-800"
                  >
                    {t('common.close')}
                  </button>
                </div>
              )}
              <iframe
                key={runNonce}
                title="Live HTML CSS JS Sandbox"
                sandbox="allow-scripts"
                srcDoc={srcDoc}
                className="flex-1 w-full bg-white"
              />
              <div className="h-32 border-t border-slate-200 dark:border-slate-800 bg-[#0D1117] text-[#F0F6FC] p-3 overflow-y-auto font-mono text-xs">
                <div className="flex items-center justify-between text-[#8B949E] mb-1">
                  <span>{t('pg.consoleOutput')}</span>
                  <button type="button" onClick={() => setConsoleLogs([])} className="hover:text-white">
                    {t('common.clear')}
                  </button>
                </div>
                {consoleLogs.length === 0 ? (
                  <p className="text-slate-500">{t('pg.noConsole')}</p>
                ) : (
                  consoleLogs.map((entry) => (
                    <div
                      key={entry.id}
                      className={
                        entry.level === 'error'
                          ? 'text-rose-400'
                          : entry.level === 'warn'
                          ? 'text-amber-400'
                          : 'text-emerald-300'
                      }
                    >
                      &gt; {entry.text}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              {Object.entries(RUNTIME_SAMPLES).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setRuntimeLang(key);
                    setRuntimeCode(item.code);
                    setExecResult(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    runtimeLang === key
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] text-slate-700 dark:text-[#8B949E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {running ? (
                <button
                  type="button"
                  onClick={handleStopRuntime}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
                >
                  <Square className="w-3.5 h-3.5" />
                  {t('common.stop')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRunRuntime}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  <Play className="w-3.5 h-3.5" />
                  {t('pg.runCode')}
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 h-[460px] rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-[#161B22]">
              <Editor
                height="100%"
                theme={monacoTheme}
                language={RUNTIME_SAMPLES[runtimeLang]?.monaco || 'python'}
                value={runtimeCode}
                onChange={(val) => setRuntimeCode(val ?? '')}
                options={{ minimap: { enabled: false }, fontSize: 14, automaticLayout: true }}
              />
            </div>

            <div className="lg:col-span-5 h-[460px] flex flex-col gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-3 space-y-1.5">
                <label className="block text-xs font-medium text-slate-600 dark:text-[#8B949E]">
                  {t('pg.stdinLabel')}
                </label>
                <textarea
                  rows={2}
                  value={runtimeStdin}
                  onChange={(e) => setRuntimeStdin(e.target.value)}
                  placeholder={t('pg.stdinPlaceholder')}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1117] p-2 text-xs font-mono"
                />
              </div>

              <div className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#0D1117] text-[#F0F6FC] p-4 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between text-xs text-[#8B949E] pb-2 border-b border-slate-800">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    {t('pg.sandboxOutput')}
                  </span>
                  {execResult && (
                    <span className="font-mono tabular-nums">
                      {execResult.runtime} · {execResult.durationMs ?? 0}ms · exit {execResult.exitCode ?? 0}
                    </span>
                  )}
                </div>
                <div className="flex-1 overflow-y-auto pt-3 font-mono text-xs space-y-2">
                  {running && <p className="text-blue-400">{t('pg.executing')}</p>}
                  {!running && !execResult && (
                    <p className="text-slate-500">{t('pg.clickRun')}</p>
                  )}
                  {execResult?.stdout && (
                    <pre className="text-emerald-400 whitespace-pre-wrap">{execResult.stdout}</pre>
                  )}
                  {execResult?.stderr && (
                    <pre className="text-rose-400 whitespace-pre-wrap">{execResult.stderr}</pre>
                  )}
                  {execResult && !execResult.stdout && !execResult.stderr && (
                    <p className="text-slate-400">{t('pg.finishedNoOutput')}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
