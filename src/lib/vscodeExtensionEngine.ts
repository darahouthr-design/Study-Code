import type * as MonacoType from 'monaco-editor';
import {
  VSCODE_EXTENSIONS_CATALOG,
  type ExtensionThemeContribution,
} from '../data/vscodeExtensions';
import type { ProjectFile } from '../types/academy';

export interface WorkspaceDiagnostic {
  file: string;
  line: number;
  column: number;
  endColumn: number;
  message: string;
  severity: 'Error' | 'Warning' | 'Info';
  source: string;
}

export interface WorkspaceTodoItem {
  fileId: string;
  filePath: string;
  line: number;
  tag: 'TODO' | 'FIXME' | 'NOTE' | 'BUG';
  text: string;
}

export interface FileBadge {
  label: string;
  color: string;
}

const VOID_HTML_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

let themesDefined = false;

export function defineExtensionThemes(monaco: typeof MonacoType): void {
  if (themesDefined) return;
  themesDefined = true;

  for (const ext of VSCODE_EXTENSIONS_CATALOG) {
    if (!ext.themeSpec) continue;
    const t = ext.themeSpec;
    monaco.editor.defineTheme(t.monacoThemeName, {
      base: t.uiTheme === 'light' ? 'vs' : 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: t.tokenColors.comment, fontStyle: 'italic' },
        { token: 'keyword', foreground: t.tokenColors.keyword },
        { token: 'string', foreground: t.tokenColors.string },
        { token: 'number', foreground: t.tokenColors.number },
        { token: 'type', foreground: t.tokenColors.type },
        { token: 'function', foreground: t.tokenColors.function },
        { token: 'variable', foreground: t.tokenColors.variable },
        { token: 'tag', foreground: t.tokenColors.tag },
        { token: 'attribute.name', foreground: t.tokenColors.attribute },
        { token: 'attribute.value', foreground: t.tokenColors.string },
      ],
      colors: {
        'editor.background': t.editorBg,
        'editor.foreground': t.editorFg,
        'editorCursor.foreground': t.accentColor,
        'editorLineNumber.foreground': t.tokenColors.comment,
        'editor.selectionBackground': `${t.accentColor}33`,
        'editor.lineHighlightBackground': `${t.accentColor}12`,
      },
    });
  }
}

export function resolveActiveTheme(
  colorThemeId: string | undefined,
  activeExtIds: Set<string>,
  fallbackTheme: 'vs-dark' | 'light'
): {
  monacoThemeName: string;
  themeSpec: ExtensionThemeContribution | null;
} {
  if (colorThemeId && colorThemeId !== 'default-dark' && colorThemeId !== 'default-light') {
    const ext = VSCODE_EXTENSIONS_CATALOG.find(
      (item) => item.themeSpec?.id === colorThemeId && activeExtIds.has(item.id)
    );
    if (ext?.themeSpec) {
      return {
        monacoThemeName: ext.themeSpec.monacoThemeName,
        themeSpec: ext.themeSpec,
      };
    }
  }
  return {
    monacoThemeName: fallbackTheme,
    themeSpec: null,
  };
}

export function getInstalledThemeOptions(
  installedIds: string[],
  disabledIds: string[]
): Array<{ id: string; label: string; uiTheme: 'vs-dark' | 'light' }> {
  const active = new Set(installedIds.filter((id) => !disabledIds.includes(id)));
  const base: Array<{ id: string; label: string; uiTheme: 'vs-dark' | 'light' }> = [
    { id: 'default-dark', label: 'VS Code Dark+', uiTheme: 'vs-dark' },
    { id: 'default-light', label: 'VS Code Light+', uiTheme: 'light' },
  ];

  for (const ext of VSCODE_EXTENSIONS_CATALOG) {
    if (ext.themeSpec && active.has(ext.id)) {
      base.push({
        id: ext.themeSpec.id,
        label: ext.themeSpec.label,
        uiTheme: ext.themeSpec.uiTheme,
      });
    }
  }
  return base;
}

export function getFileBadge(
  filename: string,
  isFolder: boolean,
  iconThemeId: string | undefined,
  activeExtIds: Set<string>
): FileBadge {
  const useMaterial =
    iconThemeId === 'pkief.material-icon-theme' && activeExtIds.has('pkief.material-icon-theme');
  const useVscodeIcons =
    iconThemeId === 'vscode-icons-team.vscode-icons' && activeExtIds.has('vscode-icons-team.vscode-icons');

  if (isFolder) {
    return {
      label: useMaterial ? 'DIR' : 'FLD',
      color: useMaterial ? '#F59E0B' : useVscodeIcons ? '#60A5FA' : '#94A3B8',
    };
  }

  const ext = filename.split('.').pop()?.toLowerCase() || '';
  if (!useMaterial && !useVscodeIcons) {
    return { label: ext.slice(0, 3).toUpperCase() || 'TXT', color: '#94A3B8' };
  }

  const palette: Record<string, FileBadge> = {
    html: { label: 'HTML', color: '#E34F26' },
    htm: { label: 'HTML', color: '#E34F26' },
    css: { label: 'CSS', color: '#38BDF8' },
    js: { label: 'JS', color: '#F7DF1E' },
    jsx: { label: 'JSX', color: '#61DAFB' },
    ts: { label: 'TS', color: '#3178C6' },
    tsx: { label: 'TSX', color: '#60A5FA' },
    py: { label: 'PY', color: '#3776AB' },
    dart: { label: 'DART', color: '#0175C2' },
    yaml: { label: 'YAML', color: '#CB171E' },
    yml: { label: 'YAML', color: '#CB171E' },
    php: { label: 'PHP', color: '#8892BF' },
    c: { label: 'C', color: '#A8B9CC' },
    cpp: { label: 'C++', color: '#00599C' },
    cc: { label: 'C++', color: '#00599C' },
    json: { label: '{}', color: '#FBBF24' },
    md: { label: 'MD', color: '#94A3B8' },
    sql: { label: 'SQL', color: '#34D399' },
  };
  return palette[ext] || { label: ext.slice(0, 3).toUpperCase() || 'FILE', color: '#94A3B8' };
}

export function formatCodeWithExtensions(
  code: string,
  language: string,
  tabSize: number
): string {
  const indentUnit = ' '.repeat(Math.max(2, tabSize));

  if (language === 'json') {
    try {
      return `${JSON.stringify(JSON.parse(code), null, Math.max(2, tabSize))}\n`;
    } catch {
      return code;
    }
  }

  if (language === 'html') {
    const normalized = code.replace(/>\s+</g, '>\n<').trim();
    const lines = normalized.split('\n');
    let depth = 0;
    const formatted: string[] = [];

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) continue;
      const isClosing = /^<\/[a-zA-Z0-9-]+>/.test(line);
      if (isClosing) depth = Math.max(0, depth - 1);
      formatted.push(`${indentUnit.repeat(depth)}${line}`);

      const openMatch = line.match(/^<([a-zA-Z0-9-]+)(?:\s|>|$)/);
      const hasInlineClose = /<\/[a-zA-Z0-9-]+>\s*$/.test(line) || /\/>\s*$/.test(line);
      if (
        openMatch &&
        !isClosing &&
        !hasInlineClose &&
        !line.startsWith('<!') &&
        !VOID_HTML_TAGS.has(openMatch[1].toLowerCase())
      ) {
        depth += 1;
      }
    }
    return `${formatted.join('\n')}\n`;
  }

  if (
    language === 'css' ||
    language === 'javascript' ||
    language === 'typescript' ||
    language === 'dart' ||
    language === 'php' ||
    language === 'c' ||
    language === 'cpp'
  ) {
    const lines = code.split('\n');
    let depth = 0;
    const formatted: string[] = [];

    for (const raw of lines) {
      const trimmed = raw.trim();
      if (!trimmed) {
        if (formatted.length > 0 && formatted[formatted.length - 1] !== '') {
          formatted.push('');
        }
        continue;
      }
      if (/^[}\])]/.test(trimmed)) {
        depth = Math.max(0, depth - 1);
      }
      formatted.push(`${indentUnit.repeat(depth)}${trimmed}`);

      const opens = (trimmed.match(/\{/g) || []).length;
      const closes = (trimmed.match(/\}/g) || []).length;
      if (/^[}\])]/.test(trimmed)) {
        depth = Math.max(0, depth + Math.max(0, opens - Math.max(0, closes - 1)));
      } else {
        depth = Math.max(0, depth + opens - closes);
      }
    }
    return `${formatted.join('\n').replace(/\n+$/, '')}\n`;
  }

  return code
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n');
}

const TYPO_MAP: Record<string, string> = {
  funtion: 'function',
  funciton: 'function',
  retrun: 'return',
  reutrn: 'return',
  documnet: 'document',
  consol: 'console',
  widht: 'width',
  heigth: 'height',
  lenght: 'length',
  improt: 'import',
  exprot: 'export',
  cosnt: 'const',
  strign: 'string',
};

export function runExtensionDiagnostics(
  code: string,
  language: string,
  filePath: string,
  activeExtIds: Set<string>
): WorkspaceDiagnostic[] {
  const diagnostics: WorkspaceDiagnostic[] = [];
  const lines = code.split('\n');

  const hasEslint = activeExtIds.has('dbaeumer.vscode-eslint');
  const hasPython = activeExtIds.has('ms-python.python');
  const hasDart = activeExtIds.has('dart-code.dart-code');
  const hasPhp = activeExtIds.has('bmewburn.vscode-intelephense-client');
  const hasCpp = activeExtIds.has('ms-vscode.cpptools');
  const hasSpell = activeExtIds.has('streetsidesoftware.code-spell-checker');

  if (hasEslint && (language === 'javascript' || language === 'typescript')) {
    let braceBalance = 0;
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('//')) return;

      const varMatch = line.match(/\bvar\s+([a-zA-Z_$][\w$]*)/);
      if (varMatch && varMatch.index !== undefined) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: varMatch.index + 1,
          endColumn: varMatch.index + 4,
          message: "ESLint (no-var): Unexpected var, use 'let' or 'const' instead.",
          severity: 'Warning',
          source: 'ESLint',
        });
      }

      const eqMatch = line.match(/[^=!<>](==|!=)[^=]/);
      if (eqMatch && eqMatch.index !== undefined) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: eqMatch.index + 2,
          endColumn: eqMatch.index + 4,
          message: `ESLint (eqeqeq): Expected '${eqMatch[1]}=' instead of '${eqMatch[1]}'.`,
          severity: 'Warning',
          source: 'ESLint',
        });
      }

      for (const ch of line) {
        if (ch === '{') braceBalance += 1;
        if (ch === '}') braceBalance -= 1;
      }
      if (braceBalance < 0) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: 1,
          endColumn: line.length + 1,
          message: 'ESLint: Unexpected closing brace "}".',
          severity: 'Error',
          source: 'ESLint',
        });
        braceBalance = 0;
      }
    });

    if (braceBalance > 0 && lines.length > 0) {
      diagnostics.push({
        file: filePath,
        line: lines.length,
        column: 1,
        endColumn: (lines[lines.length - 1]?.length || 0) + 1,
        message: 'ESLint: Unclosed block brace "{" detected.',
        severity: 'Error',
        source: 'ESLint',
      });
    }
  }

  if (hasPython && language === 'python') {
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;

      if (
        /^(def|class|if|elif|else|for|while|try|except|finally|with)\b/.test(trimmed) &&
        !trimmed.endsWith(':') &&
        !trimmed.includes('#')
      ) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: 1,
          endColumn: line.length + 1,
          message: "Python: Expected ':' at end of block header.",
          severity: 'Error',
          source: 'Python',
        });
      }

      if (/^print\s+[^(]/.test(trimmed)) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: 1,
          endColumn: line.length + 1,
          message: 'Python 3 requires parentheses: print(...).',
          severity: 'Error',
          source: 'Python',
        });
      }
    });
  }

  if (hasPhp && language === 'php') {
    let inPhp = false;
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const trimmed = line.trim();
      if (trimmed.includes('<?php')) inPhp = true;
      if (!inPhp || !trimmed || trimmed.startsWith('//') || trimmed.startsWith('#')) return;
      if (
        (trimmed.startsWith('echo ') || /^\$[a-zA-Z_]\w*\s*=/.test(trimmed) || trimmed.startsWith('return ')) &&
        !/[;{}:]\s*$/.test(trimmed) &&
        !trimmed.endsWith('?>')
      ) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: Math.max(1, line.length),
          endColumn: line.length + 1,
          message: "PHP Intelephense: Statement may be missing trailing ';'.",
          severity: 'Warning',
          source: 'PHP Intelephense',
        });
      }
      if (trimmed.includes('?>')) inPhp = false;
    });
  }

  if (hasCpp && (language === 'c' || language === 'cpp')) {
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const trimmed = line.trim();
      if (
        (trimmed.startsWith('cout') || trimmed.startsWith('std::cout') || trimmed.startsWith('printf(') || trimmed.startsWith('return ')) &&
        !/[;{}]\s*$/.test(trimmed)
      ) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: Math.max(1, line.length),
          endColumn: line.length + 1,
          message: "C/C++: Missing ';' at end of statement.",
          severity: 'Error',
          source: 'C/C++',
        });
      }
    });
  }

  if (hasDart && language === 'dart') {
    let braceBalance = 0;
    let inBlockComment = false;
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      let trimmed = line.trim();
      if (!trimmed) return;
      if (inBlockComment) {
        if (trimmed.includes('*/')) inBlockComment = false;
        return;
      }
      if (trimmed.startsWith('/*')) {
        if (!trimmed.includes('*/')) inBlockComment = true;
        return;
      }
      if (trimmed.startsWith('//')) return;

      const noStrings = trimmed
        .replace(/'(?:\\.|[^'\\])*'/g, "''")
        .replace(/"(?:\\.|[^"\\])*"/g, '""')
        .replace(/\/\/.*$/, '')
        .trim();

      for (const ch of noStrings) {
        if (ch === '{') braceBalance += 1;
        if (ch === '}') braceBalance -= 1;
      }
      if (braceBalance < 0) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: 1,
          endColumn: line.length + 1,
          message: 'Dart Analyzer: Unexpected closing brace "}".',
          severity: 'Error',
          source: 'Dart Analyzer',
        });
        braceBalance = 0;
      }

      if (
        (/^import\s+['"][^'"]+['"](\s+as\s+\w+)?(\s+(show|hide)\s+[^;]+)?$/.test(noStrings) ||
          /^print\s*\([^)]*\)$/.test(noStrings)) &&
        !noStrings.endsWith(';')
      ) {
        diagnostics.push({
          file: filePath,
          line: lineNum,
          column: Math.max(1, line.length),
          endColumn: line.length + 1,
          message: "Dart Analyzer: Expected ';' after statement.",
          severity: 'Error',
          source: 'Dart Analyzer',
        });
      }
    });

    if (braceBalance > 0 && lines.length > 0) {
      diagnostics.push({
        file: filePath,
        line: lines.length,
        column: 1,
        endColumn: (lines[lines.length - 1]?.length || 0) + 1,
        message: 'Dart Analyzer: Unclosed block brace "{" detected.',
        severity: 'Error',
        source: 'Dart Analyzer',
      });
    }
  }

  if (hasSpell) {
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const wordRegex = /\b[a-zA-Z]{4,}\b/g;
      let match: RegExpExecArray | null;
      while ((match = wordRegex.exec(line)) !== null) {
        const lower = match[0].toLowerCase();
        if (TYPO_MAP[lower]) {
          diagnostics.push({
            file: filePath,
            line: lineNum,
            column: match.index + 1,
            endColumn: match.index + 1 + match[0].length,
            message: `Code Spell Checker: "${match[0]}" may be a typo for "${TYPO_MAP[lower]}".`,
            severity: 'Info',
            source: 'cSpell',
          });
        }
      }
    });
  }

  return diagnostics;
}

export function scanWorkspaceTodos(
  files: ProjectFile[],
  getContent: (f: ProjectFile) => string
): WorkspaceTodoItem[] {
  const items: WorkspaceTodoItem[] = [];
  const regex = /\b(TODO|FIXME|NOTE|BUG)\b[:\s-]*(.*)$/i;
  for (const f of files) {
    if (f.type !== 'file') continue;
    const lines = getContent(f).split('\n');
    lines.forEach((lineText, idx) => {
      const match = lineText.match(regex);
      if (match) {
        items.push({
          fileId: f.id,
          filePath: f.path,
          line: idx + 1,
          tag: match[1].toUpperCase() as WorkspaceTodoItem['tag'],
          text: match[2].trim() || match[0],
        });
      }
    });
  }
  return items.slice(0, 50);
}

export function applyExtensionDecorations(
  editor: MonacoType.editor.IStandaloneCodeEditor,
  monaco: typeof MonacoType,
  collectionRef: { current: MonacoType.editor.IEditorDecorationsCollection | null },
  code: string,
  language: string,
  diagnostics: WorkspaceDiagnostic[],
  activeExtIds: Set<string>
): void {
  const decorations: MonacoType.editor.IModelDeltaDecoration[] = [];
  const lines = code.split('\n');

  const hasBetterComments = activeExtIds.has('aaron-bond.better-comments');
  const hasIndentRainbow = activeExtIds.has('oderwat.indent-rainbow');
  const hasErrorLens = activeExtIds.has('usernamehw.errorlens');

  if (hasBetterComments) {
    lines.forEach((line, idx) => {
      const lineNum = idx + 1;
      const commentIdx = line.indexOf('//');
      const hashIdx = language === 'python' || language === 'php' ? line.indexOf('#') : -1;
      const startIdx = commentIdx >= 0 ? commentIdx : hashIdx;
      if (startIdx < 0) return;

      const commentBody = line.slice(startIdx).trim();
      let inlineClass = '';
      if (/^(\/\/|#)\s*!/.test(commentBody)) inlineClass = 'cma-comment-alert';
      else if (/^(\/\/|#)\s*\?/.test(commentBody)) inlineClass = 'cma-comment-question';
      else if (/^(\/\/|#)\s*\*/.test(commentBody)) inlineClass = 'cma-comment-highlight';
      else if (/^(\/\/|#)\s*(TODO|FIXME)\b/i.test(commentBody)) inlineClass = 'cma-comment-todo';

      if (inlineClass) {
        decorations.push({
          range: new monaco.Range(lineNum, startIdx + 1, lineNum, line.length + 1),
          options: { inlineClassName: inlineClass },
        });
      }
    });
  }

  if (hasIndentRainbow) {
    lines.forEach((line, idx) => {
      const lead = line.match(/^( +)/);
      if (!lead) return;
      const spaces = lead[1].length;
      const step = Math.min(4, Math.floor((spaces - 1) / 2)) + 1;
      decorations.push({
        range: new monaco.Range(idx + 1, 1, idx + 1, spaces + 1),
        options: { inlineClassName: `cma-indent-${step}` },
      });
    });
  }

  if (hasErrorLens && diagnostics.length > 0) {
    const seenLines = new Set<number>();
    for (const d of diagnostics) {
      if (seenLines.has(d.line)) continue;
      seenLines.add(d.line);
      const isErr = d.severity === 'Error';
      const isWarn = d.severity === 'Warning';
      decorations.push({
        range: new monaco.Range(d.line, 1, d.line, Number.MAX_SAFE_INTEGER),
        options: {
          isWholeLine: true,
          className: isErr
            ? 'cma-errorlens-line-error'
            : isWarn
            ? 'cma-errorlens-line-warn'
            : 'cma-errorlens-line-info',
          after: {
            content: `   ${d.message}`,
            inlineClassName: isErr
              ? 'cma-errorlens-text-error'
              : isWarn
              ? 'cma-errorlens-text-warn'
              : 'cma-errorlens-text-info',
          },
        },
      });
    }
  }

  if (!collectionRef.current) {
    collectionRef.current = editor.createDecorationsCollection(decorations);
  } else {
    collectionRef.current.set(decorations);
  }
}

export function handleAutoCloseTagInput(
  editor: MonacoType.editor.IStandaloneCodeEditor,
  monaco: typeof MonacoType,
  event: MonacoType.editor.IModelContentChangedEvent,
  language: string,
  activeExtIds: Set<string>,
  autoCloseSetting: boolean
): void {
  if (language !== 'html') return;
  if (!autoCloseSetting || !activeExtIds.has('formulahendry.auto-close-tag')) return;
  if (event.isRedoing || event.isUndoing || event.changes.length !== 1) return;

  const change = event.changes[0];
  if (change.text !== '>') return;

  const model = editor.getModel();
  if (!model) return;

  const pos = editor.getPosition();
  if (!pos) return;
  const linePrefix = model.getLineContent(pos.lineNumber).slice(0, pos.column - 1);
  if (linePrefix.endsWith('/>')) return;

  const tagMatch = linePrefix.match(/<([a-zA-Z][a-zA-Z0-9-]*)(?:\s[^<>]*)?>$/);
  if (!tagMatch) return;
  const tagName = tagMatch[1];
  if (VOID_HTML_TAGS.has(tagName.toLowerCase())) return;

  const afterCursor = model.getLineContent(pos.lineNumber).slice(pos.column - 1);
  if (afterCursor.startsWith(`</${tagName}>`)) return;

  editor.executeEdits('auto-close-tag', [
    {
      range: new monaco.Range(pos.lineNumber, pos.column, pos.lineNumber, pos.column),
      text: `</${tagName}>`,
      forceMoveMarkers: false,
    },
  ]);
  editor.setPosition(pos);
}

const TAILWIND_SUGGESTIONS = [
  'flex', 'inline-flex', 'grid', 'grid-cols-1', 'grid-cols-2', 'grid-cols-3', 'items-center',
  'justify-between', 'justify-center', 'gap-2', 'gap-4', 'gap-6', 'p-4', 'p-6', 'px-4', 'py-2',
  'mx-auto', 'my-4', 'mt-4', 'mb-4', 'w-full', 'max-w-4xl', 'min-h-screen', 'rounded-lg',
  'rounded-xl', 'border', 'border-slate-800', 'bg-slate-900', 'bg-blue-600', 'text-white',
  'text-slate-300', 'text-sm', 'text-lg', 'font-semibold', 'font-bold', 'hover:bg-blue-700',
  'transition-colors', 'shadow-sm',
];

export function registerExtensionCompletionProviders(
  monaco: typeof MonacoType,
  getActiveExtIds: () => Set<string>,
  getWorkspaceFiles: () => ProjectFile[]
): MonacoType.IDisposable[] {
  const disposables: MonacoType.IDisposable[] = [];

  // Tailwind CSS & HTML CSS Support & Path Intellisense for HTML
  disposables.push(
    monaco.languages.registerCompletionItemProvider('html', {
      triggerCharacters: ['"', ' ', '.', '/'],
      provideCompletionItems(model, position) {
        const active = getActiveExtIds();
        const word = model.getWordUntilPosition(position);
        const range: MonacoType.IRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };
        const lineUntil = model.getValueInRange({
          startLineNumber: position.lineNumber,
          startColumn: 1,
          endLineNumber: position.lineNumber,
          endColumn: position.column,
        });

        const suggestions: MonacoType.languages.CompletionItem[] = [];

        if (active.has('bradlc.vscode-tailwindcss') && /class(Name)?=["'][^"']*$/.test(lineUntil)) {
          for (const cls of TAILWIND_SUGGESTIONS) {
            suggestions.push({
              label: cls,
              kind: monaco.languages.CompletionItemKind.Property,
              insertText: cls,
              detail: 'Tailwind CSS',
              range,
            });
          }
        }

        if (active.has('ecmel.vscode-html-css') && /class=["'][^"']*$/.test(lineUntil)) {
          const files = getWorkspaceFiles();
          const cssClasses = new Set<string>();
          for (const f of files) {
            if (f.name.endsWith('.css')) {
              const matches = f.content.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g);
              for (const m of matches) cssClasses.add(m[1]);
            }
          }
          for (const cls of cssClasses) {
            suggestions.push({
              label: cls,
              kind: monaco.languages.CompletionItemKind.Class,
              insertText: cls,
              detail: 'Workspace CSS Class',
              range,
            });
          }
        }

        if (active.has('christian-kohler.path-intellisense') && /(src|href)=["'][^"']*$/.test(lineUntil)) {
          for (const f of getWorkspaceFiles()) {
            if (f.type === 'file') {
              suggestions.push({
                label: f.path,
                kind: monaco.languages.CompletionItemKind.File,
                insertText: f.path,
                detail: 'Path Intellisense',
                range,
              });
            }
          }
        }

        return { suggestions };
      },
    })
  );

  // ES7+ React/JS Snippets + Path Intellisense
  for (const lang of ['javascript', 'typescript'] as const) {
    disposables.push(
      monaco.languages.registerCompletionItemProvider(lang, {
        triggerCharacters: ['.', '/'],
        provideCompletionItems(model, position) {
          const active = getActiveExtIds();
          const word = model.getWordUntilPosition(position);
          const range: MonacoType.IRange = {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: word.startColumn,
            endColumn: word.endColumn,
          };
          const suggestions: MonacoType.languages.CompletionItem[] = [];

          if (active.has('dsznajder.es7-react-js-snippets')) {
            const snippets: Array<[string, string, string]> = [
              ['clg', 'console.log($1);', 'Console log (ES7+)'],
              ['rafce', 'const ${1:Component} = () => {\n  return (\n    <div>${2}</div>\n  );\n};\n\nexport default ${1:Component};', 'React Arrow Component (ES7+)'],
              ['useStateSnippet', 'const [${1:state}, set${2:State}] = useState(${3:initial});', 'React useState Hook'],
              ['useEffectSnippet', 'useEffect(() => {\n  ${1}\n}, [${2}]);', 'React useEffect Hook'],
              ['fetchAsync', 'async function ${1:loadData}(url) {\n  const res = await fetch(url);\n  return res.json();\n}', 'Async Fetch Function'],
            ];
            for (const [label, insertText, detail] of snippets) {
              suggestions.push({
                label,
                kind: monaco.languages.CompletionItemKind.Snippet,
                insertText,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail,
                range,
              });
            }
          }

          if (active.has('christian-kohler.path-intellisense')) {
            for (const f of getWorkspaceFiles()) {
              if (f.type === 'file') {
                suggestions.push({
                  label: `./${f.path}`,
                  kind: monaco.languages.CompletionItemKind.File,
                  insertText: `./${f.path}`,
                  detail: 'Path Intellisense',
                  range,
                });
              }
            }
          }

          return { suggestions };
        },
      })
    );
  }

  // Python Snippets & Stdlib
  disposables.push(
    monaco.languages.registerCompletionItemProvider('python', {
      provideCompletionItems(model, position) {
        if (!getActiveExtIds().has('ms-python.python')) return { suggestions: [] };
        const word = model.getWordUntilPosition(position);
        const range: MonacoType.IRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };
        return {
          suggestions: [
            {
              label: 'def',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'def ${1:function_name}(${2:params}):\n    ${3:pass}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Python function definition',
              range,
            },
            {
              label: 'ifmain',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'if __name__ == "__main__":\n    ${1:main()}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Python main entry guard',
              range,
            },
            {
              label: 'class',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'class ${1:ClassName}:\n    def __init__(self, ${2:value}):\n        self.${2:value} = ${2:value}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Python class template',
              range,
            },
            {
              label: 'tryexcept',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'try:\n    ${1:pass}\nexcept Exception as err:\n    print(err)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Python try/except block',
              range,
            },
          ],
        };
      },
    })
  );

  // PHP Intelephense
  disposables.push(
    monaco.languages.registerCompletionItemProvider('php', {
      provideCompletionItems(model, position) {
        if (!getActiveExtIds().has('bmewburn.vscode-intelephense-client')) return { suggestions: [] };
        const word = model.getWordUntilPosition(position);
        const range: MonacoType.IRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };
        return {
          suggestions: [
            {
              label: 'php',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: '<?php\ndeclare(strict_types=1);\n\n${1}\n',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'PHP strict block',
              range,
            },
            {
              label: 'foreach',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: 'foreach ($${1:items} as $${2:item}) {\n    ${3}\n}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'PHP foreach loop',
              range,
            },
            {
              label: 'htmlspecialchars',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: "htmlspecialchars(${1:$input}, ENT_QUOTES, 'UTF-8')",
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Escape HTML output (XSS safe)',
              range,
            },
            {
              label: 'json_encode',
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: 'json_encode(${1:$data}, JSON_UNESCAPED_UNICODE)',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Encode PHP value as JSON',
              range,
            },
          ],
        };
      },
    })
  );

  // C / C++ Snippets
  for (const lang of ['c', 'cpp'] as const) {
    disposables.push(
      monaco.languages.registerCompletionItemProvider(lang, {
        provideCompletionItems(model, position) {
          if (!getActiveExtIds().has('ms-vscode.cpptools')) return { suggestions: [] };
          const word = model.getWordUntilPosition(position);
          const range: MonacoType.IRange = {
            startLineNumber: position.lineNumber,
            endLineNumber: position.lineNumber,
            startColumn: word.startColumn,
            endColumn: word.endColumn,
          };
          return {
            suggestions: [
              {
                label: 'cppmain',
                kind: monaco.languages.CompletionItemKind.Snippet,
                insertText: '#include <iostream>\nusing namespace std;\n\nint main() {\n    ${1:cout << "Hello!" << endl;}\n    return 0;\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: 'C++ main program template',
                range,
              },
              {
                label: 'cmain',
                kind: monaco.languages.CompletionItemKind.Snippet,
                insertText: '#include <stdio.h>\n\nint main(void) {\n    ${1:printf("Hello!\\n");}\n    return 0;\n}',
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: 'C main program template',
                range,
              },
            ],
          };
        },
      })
    );
  }

  // Dart IntelliSense & Snippets
  disposables.push(
    monaco.languages.registerCompletionItemProvider('dart', {
      triggerCharacters: ['.', "'", '"', '/'],
      provideCompletionItems(model, position) {
        const active = getActiveExtIds();
        const hasDart = active.has('dart-code.dart-code');
        const hasPath = active.has('christian-kohler.path-intellisense');
        if (!hasDart && !hasPath) return { suggestions: [] };

        const word = model.getWordUntilPosition(position);
        const range: MonacoType.IRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };
        const lineUntil = model.getValueInRange({
          startLineNumber: position.lineNumber,
          startColumn: 1,
          endLineNumber: position.lineNumber,
          endColumn: position.column,
        });

        const suggestions: MonacoType.languages.CompletionItem[] = [];

        if (hasDart) {
          const dartSnippets: Array<[string, string, string]> = [
            ['main', "void main() {\n  ${1:print('Hello Dart 3!');}\n}", 'Dart main() entry point'],
            ['asyncmain', 'Future<void> main() async {\n  ${1:await Future.delayed(Duration(milliseconds: 50));}\n}', 'Async Future<void> main() entry'],
            ['class', 'class ${1:ClassName} {\n  final String ${2:name};\n\n  ${1:ClassName}(this.${2:name});\n}', 'Dart class with constructor'],
            ['model', "class ${1:User} {\n  final int id;\n  final String name;\n\n  ${1:User}({required this.id, required this.name});\n\n  factory ${1:User}.fromJson(Map<String, dynamic> json) => ${1:User}(\n        id: json['id'] as int,\n        name: json['name'] as String,\n      );\n\n  Map<String, dynamic> toJson() => {'id': id, 'name': name};\n}", 'JSON serializable Dart model'],
            ['future', 'Future<${1:String}> ${2:fetchData}() async {\n  await Future.delayed(Duration(milliseconds: 50));\n  return ${3:\'Done\'};\n}', 'Async Future<T> function'],
            ['stream', 'Stream<${1:int}> ${2:countStream}(int max) async* {\n  for (var i = 1; i <= max; i++) {\n    await Future.delayed(Duration(milliseconds: 20));\n    yield i;\n  }\n}', 'Async* Stream generator'],
            ['sealed', 'sealed class ${1:Result} {}\n\nclass Success extends ${1:Result} {\n  final String data;\n  Success(this.data);\n}\n\nclass Failure extends ${1:Result} {\n  final String message;\n  Failure(this.message);\n}', 'Dart 3 sealed class hierarchy'],
            ['enum', "enum ${1:Status} {\n  pending('Pending'),\n  done('Done');\n\n  final String label;\n  const ${1:Status}(this.label);\n}", 'Dart 3 enhanced enum'],
            ['extension', 'extension ${1:StringX} on ${2:String} {\n  String get reversed => split(\'\').reversed.join();\n}', 'Dart extension methods'],
            ['mixin', 'mixin ${1:LoggerMixin} {\n  void log(String msg) => print(\'[LOG] $msg\');\n}', 'Dart mixin definition'],
            ['test', "test('${1:description}', () {\n  expect(${2:1 + 1}, equals(${3:2}));\n});", 'package:test unit test block'],
          ];

          for (const [label, insertText, detail] of dartSnippets) {
            suggestions.push({
              label,
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail,
              range,
            });
          }

          const dartBuiltins: Array<[string, string, string]> = [
            ['print', 'print(${1:value});', 'Print output to stdout'],
            ['Future.wait', 'await Future.wait([${1:future1}, ${2:future2}])', 'Wait for multiple Futures'],
            ['jsonDecode', 'jsonDecode(${1:source})', 'dart:convert JSON decode'],
            ['jsonEncode', 'jsonEncode(${1:object})', 'dart:convert JSON encode'],
          ];
          for (const [label, insertText, detail] of dartBuiltins) {
            suggestions.push({
              label,
              kind: monaco.languages.CompletionItemKind.Function,
              insertText,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail,
              range,
            });
          }
        }

        if (/import\s+["'][^"']*$/.test(lineUntil)) {
          for (const std of ['dart:math', 'dart:convert', 'dart:io', 'dart:isolate', 'package:test/test.dart']) {
            suggestions.push({
              label: std,
              kind: monaco.languages.CompletionItemKind.Module,
              insertText: std,
              detail: 'Dart Core / Package Library',
              range,
            });
          }
          for (const f of getWorkspaceFiles()) {
            if (f.type === 'file' && f.name.endsWith('.dart')) {
              suggestions.push({
                label: f.path,
                kind: monaco.languages.CompletionItemKind.File,
                insertText: f.path,
                detail: 'Workspace Dart File',
                range,
              });
            }
          }
        }

        return { suggestions };
      },
    })
  );

  // Markdown All in One
  disposables.push(
    monaco.languages.registerCompletionItemProvider('markdown', {
      provideCompletionItems(model, position) {
        if (!getActiveExtIds().has('yzhang.markdown-all-in-one')) return { suggestions: [] };
        const word = model.getWordUntilPosition(position);
        const range: MonacoType.IRange = {
          startLineNumber: position.lineNumber,
          endLineNumber: position.lineNumber,
          startColumn: word.startColumn,
          endColumn: word.endColumn,
        };
        return {
          suggestions: [
            {
              label: 'table',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: '| ${1:Column 1} | ${2:Column 2} |\n| --- | --- |\n| ${3:Value 1} | ${4:Value 2} |',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Markdown Table (Markdown All in One)',
              range,
            },
            {
              label: 'codeblock',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: '```${1:javascript}\n${2}\n```',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Fenced Code Block',
              range,
            },
            {
              label: 'tasklist',
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: '- [ ] ${1:Task 1}\n- [x] ${2:Completed task}',
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: 'Markdown Task Checklist',
              range,
            },
          ],
        };
      },
    })
  );

  return disposables;
}
