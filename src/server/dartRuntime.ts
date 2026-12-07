// Token-aware Dart 3 -> ES2022 transpiler and sandbox runtime for isolated Node.js execution

interface Token {
  type: 'word' | 'number' | 'string' | 'op' | 'punct' | 'comment' | 'ws' | 'nl';
  value: string;
  line: number;
}

const KNOWN_BUILTIN_CLASSES = new Set([
  'Duration',
  'Random',
  'File',
  'ReceivePort',
  'ArgumentError',
  'FormatException',
  'StateError',
  'RangeError',
  'Exception',
  'Error',
  'DateTime',
  'StringBuffer',
  'RegExp',
]);

const DART_KEYWORDS = new Set([
  'abstract', 'as', 'assert', 'async', 'await', 'base', 'break', 'case', 'catch',
  'class', 'const', 'continue', 'covariant', 'default', 'deferred', 'do', 'dynamic',
  'else', 'enum', 'export', 'extends', 'extension', 'external', 'factory', 'false',
  'final', 'finally', 'for', 'Function', 'get', 'hide', 'if', 'implements', 'import',
  'in', 'interface', 'is', 'late', 'library', 'mixin', 'new', 'null', 'on', 'operator',
  'part', 'required', 'rethrow', 'return', 'sealed', 'set', 'show', 'static', 'super',
  'switch', 'sync', 'this', 'throw', 'true', 'try', 'typedef', 'var', 'void', 'while',
  'with', 'yield',
]);

const BUILTIN_TYPE_NAMES = new Set([
  'int', 'double', 'num', 'String', 'bool', 'dynamic', 'void', 'Object', 'Null',
  'List', 'Set', 'Map', 'Iterable', 'Future', 'Stream', 'Duration', 'Runes', 'Symbol',
  'Function', 'Never', 'Record', 'Pattern', 'Comparable', 'Widget', 'BuildContext',
  'State', 'StatelessWidget', 'StatefulWidget', 'Key', 'SendPort', 'ReceivePort',
]);

const MULTI_CHAR_OPS = [
  '>>>=', '>>=', '<<=', '~/=', '??=', '...?', '...', '..?', '==', '!=', '<=', '>=',
  '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=',
  '~/', '??', '?.', '=>', '..', '<<', '>>', '>>>', '::',
];

function tokenizeDart(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  const n = source.length;

  while (i < n) {
    const ch = source[i];

    // Newline
    if (ch === '\n') {
      tokens.push({ type: 'nl', value: '\n', line });
      line += 1;
      i += 1;
      continue;
    }
    if (ch === '\r') {
      i += 1;
      continue;
    }

    // Whitespace
    if (ch === ' ' || ch === '\t') {
      let j = i + 1;
      while (j < n && (source[j] === ' ' || source[j] === '\t')) j += 1;
      tokens.push({ type: 'ws', value: source.slice(i, j), line });
      i = j;
      continue;
    }

    // Line comment
    if (ch === '/' && source[i + 1] === '/') {
      let j = i + 2;
      while (j < n && source[j] !== '\n') j += 1;
      tokens.push({ type: 'comment', value: source.slice(i, j), line });
      i = j;
      continue;
    }

    // Block comment (supports nesting in Dart)
    if (ch === '/' && source[i + 1] === '*') {
      let j = i + 2;
      let depth = 1;
      const startLine = line;
      while (j < n && depth > 0) {
        if (source[j] === '\n') line += 1;
        if (source[j] === '/' && source[j + 1] === '*') {
          depth += 1;
          j += 2;
        } else if (source[j] === '*' && source[j + 1] === '/') {
          depth -= 1;
          j += 2;
        } else {
          j += 1;
        }
      }
      tokens.push({ type: 'comment', value: source.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Raw string r'...' or r"..." or r'''...'''
    if (ch === 'r' && (source[i + 1] === "'" || source[i + 1] === '"')) {
      const q = source[i + 1];
      const triple = source[i + 2] === q && source[i + 3] === q;
      const delim = triple ? q + q + q : q;
      let j = i + 1 + delim.length;
      const startLine = line;
      while (j < n) {
        if (source[j] === '\n') line += 1;
        if (source.startsWith(delim, j)) {
          j += delim.length;
          break;
        }
        j += 1;
      }
      tokens.push({ type: 'string', value: source.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Standard string '...' / "..." / '''...''' / """..."""
    if (ch === "'" || ch === '"') {
      const triple = source[i + 1] === ch && source[i + 2] === ch;
      const delim = triple ? ch + ch + ch : ch;
      let j = i + delim.length;
      const startLine = line;
      let interpDepth = 0;
      while (j < n) {
        if (source[j] === '\n') line += 1;
        if (source[j] === '\\') {
          j += 2;
          continue;
        }
        if (interpDepth === 0 && source.startsWith(delim, j)) {
          j += delim.length;
          break;
        }
        if (source[j] === '$' && source[j + 1] === '{') {
          interpDepth += 1;
          j += 2;
          continue;
        }
        if (interpDepth > 0 && source[j] === '{') {
          interpDepth += 1;
          j += 1;
          continue;
        }
        if (interpDepth > 0 && source[j] === '}') {
          interpDepth -= 1;
          j += 1;
          continue;
        }
        j += 1;
      }
      tokens.push({ type: 'string', value: source.slice(i, j), line: startLine });
      i = j;
      continue;
    }

    // Numbers (hex or decimal/float/exponent)
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(source[i + 1] || ''))) {
      let j = i;
      if (ch === '0' && (source[i + 1] === 'x' || source[i + 1] === 'X')) {
        j += 2;
        while (j < n && /[0-9a-fA-F_]/.test(source[j])) j += 1;
      } else {
        while (j < n && /[0-9_]/.test(source[j])) j += 1;
        if (source[j] === '.' && /[0-9]/.test(source[j + 1] || '')) {
          j += 1;
          while (j < n && /[0-9_]/.test(source[j])) j += 1;
        }
        if ((source[j] === 'e' || source[j] === 'E') && /[0-9+-]/.test(source[j + 1] || '')) {
          j += 1;
          if (source[j] === '+' || source[j] === '-') j += 1;
          while (j < n && /[0-9_]/.test(source[j])) j += 1;
        }
      }
      tokens.push({ type: 'number', value: source.slice(i, j).replace(/_/g, ''), line });
      i = j;
      continue;
    }

    // Annotations @override etc. -> treat as comment/metadata
    if (ch === '@') {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_.]/.test(source[j])) j += 1;
      if (source[j] === '(') {
        let pd = 1;
        j += 1;
        while (j < n && pd > 0) {
          if (source[j] === '(') pd += 1;
          else if (source[j] === ')') pd -= 1;
          else if (source[j] === '\n') line += 1;
          j += 1;
        }
      }
      tokens.push({ type: 'comment', value: `/* ${source.slice(i, j)} */`, line });
      i = j;
      continue;
    }

    // Symbol literal #ident
    if (ch === '#' && /[a-zA-Z_$]/.test(source[i + 1] || '')) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_.]/.test(source[j])) j += 1;
      tokens.push({ type: 'string', value: JSON.stringify(source.slice(i, j)), line });
      i = j;
      continue;
    }

    // Words / identifiers
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_$]/.test(source[j])) j += 1;
      tokens.push({ type: 'word', value: source.slice(i, j), line });
      i = j;
      continue;
    }

    // Multi-char operators
    const matchedOp = MULTI_CHAR_OPS.find((op) => source.startsWith(op, i));
    if (matchedOp) {
      tokens.push({ type: 'op', value: matchedOp, line });
      i += matchedOp.length;
      continue;
    }

    // Punctuation vs single-char operator
    if ('(){}[];,:'.includes(ch)) {
      tokens.push({ type: 'punct', value: ch, line });
    } else {
      tokens.push({ type: 'op', value: ch, line });
    }
    i += 1;
  }

  return tokens;
}

function isSignificant(tok: Token | undefined): tok is Token {
  return Boolean(tok && tok.type !== 'ws' && tok.type !== 'nl' && tok.type !== 'comment');
}

function nextSigIndex(tokens: Token[], from: number): number {
  let i = from;
  while (i < tokens.length && !isSignificant(tokens[i])) i += 1;
  return i;
}

function prevSigIndex(tokens: Token[], from: number): number {
  let i = from;
  while (i >= 0 && !isSignificant(tokens[i])) i -= 1;
  return i;
}

function findMatching(tokens: Token[], openIdx: number, openChar: string, closeChar: string): number {
  let depth = 0;
  for (let i = openIdx; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.value === openChar) depth += 1;
    else if (t.value === closeChar) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return tokens.length - 1;
}

function trySkipGenericArgs(tokens: Token[], openAngleIdx: number): number | null {
  if (tokens[openAngleIdx]?.value !== '<') return null;
  let depth = 0;
  for (let i = openAngleIdx; i < tokens.length; i++) {
    const t = tokens[i];
    if (!isSignificant(t)) continue;
    if (t.value === '<') {
      depth += 1;
      continue;
    }
    if (t.value === '>') {
      depth -= 1;
      if (depth === 0) return i;
      continue;
    }
    if (t.value === '>>' && depth >= 2) {
      depth -= 2;
      if (depth === 0) return i;
      continue;
    }
    // Generics can only contain words, commas, ?, spaces, nested <>, dots, and parentheses for Function(...)
    if (
      t.type === 'word' ||
      t.value === ',' ||
      t.value === '?' ||
      t.value === '.' ||
      t.value === '(' ||
      t.value === ')'
    ) {
      continue;
    }
    return null;
  }
  return null;
}

function splitTopLevelCommas(tokens: Token[]): Token[][] {
  const parts: Token[][] = [];
  let current: Token[] = [];
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.value === '(') paren += 1;
    else if (t.value === ')') paren = Math.max(0, paren - 1);
    else if (t.value === '{') brace += 1;
    else if (t.value === '}') brace = Math.max(0, brace - 1);
    else if (t.value === '[') bracket += 1;
    else if (t.value === ']') bracket = Math.max(0, bracket - 1);
    else if (t.value === '<' && paren === 0 && brace === 0 && bracket === 0) {
      const endAngle = trySkipGenericArgs(tokens, i);
      if (endAngle !== null) {
        current.push(...tokens.slice(i, endAngle + 1));
        i = endAngle;
        continue;
      }
    }

    if (t.value === ',' && paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      parts.push(current);
      current = [];
    } else {
      current.push(t);
    }
  }
  if (current.length > 0 || parts.length > 0) {
    parts.push(current);
  }
  return parts.filter((p) => p.some(isSignificant));
}

function tokensToString(tokens: Token[]): string {
  return tokens.map((t) => t.value).join('');
}

function convertDartString(raw: string, transformExpr: (exprCode: string) => string): string {
  // Raw string r'...' or r"..."
  if (raw.startsWith('r')) {
    const q = raw[1];
    const triple = raw[2] === q && raw[3] === q;
    const body = triple ? raw.slice(4, -3) : raw.slice(2, -1);
    return JSON.stringify(body);
  }

  const q = raw[0];
  const triple = raw[1] === q && raw[2] === q;
  let body = triple ? raw.slice(3, -3) : raw.slice(1, -1);

  if (!body.includes('$')) {
    if (triple) {
      return `\`${body.replace(/`/g, '\\`').replace(/\\/g, '\\\\')}\``;
    }
    return raw;
  }

  // Convert Dart string with $var and ${expr} into JS template literal
  let out = '`';
  let i = 0;
  while (i < body.length) {
    const ch = body[i];
    if (ch === '\\') {
      const next = body[i + 1] ?? '';
      if (next === '$' || next === 'n' || next === 'r' || next === 't' || next === '\\' || next === 'b' || next === 'f') {
        out += '\\' + next;
        i += 2;
      } else if (next === "'" || next === '"') {
        out += next;
        i += 2;
      } else {
        out += '\\\\' + next;
        i += 2;
      }
      continue;
    }
    if (ch === '`') {
      out += '\\`';
      i += 1;
      continue;
    }
    if (ch === '$') {
      if (body[i + 1] === '{') {
        let j = i + 2;
        let depth = 1;
        while (j < body.length && depth > 0) {
          if (body[j] === '\\') {
            j += 2;
            continue;
          }
          if (body[j] === '{') depth += 1;
          else if (body[j] === '}') depth -= 1;
          if (depth > 0) j += 1;
        }
        const inner = body.slice(i + 2, j);
        out += `\${__formatDartVal(${transformExpr(inner)})}`;
        i = j + 1;
        continue;
      }
      const match = body.slice(i + 1).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
      if (match) {
        out += `\${__formatDartVal(${transformExpr(match[0])})}`;
        i += 1 + match[0].length;
        continue;
      }
      out += '\\$';
      i += 1;
      continue;
    }
    out += ch;
    i += 1;
  }
  out += '`';
  return out;
}

interface ParsedParam {
  name: string;
  isThisField: boolean;
  defaultValue?: string;
}

function parseDartParameterList(paramTokens: Token[], transformExpr: (s: string) => string): {
  positional: ParsedParam[];
  named: ParsedParam[];
} {
  const positional: ParsedParam[] = [];
  const named: ParsedParam[] = [];

  // Split by top-level commas, separating [optional] and {named} blocks
  let i = 0;
  const sigParts: Array<{ mode: 'pos' | 'named'; tokens: Token[] }> = [];

  const pushCommaGroup = (group: Token[], mode: 'pos' | 'named') => {
    for (const part of splitTopLevelCommas(group)) {
      sigParts.push({ mode, tokens: part });
    }
  };

  let buf: Token[] = [];
  let paren = 0;
  while (i < paramTokens.length) {
    const t = paramTokens[i];
    if (t.value === '(') paren += 1;
    else if (t.value === ')') paren = Math.max(0, paren - 1);

    if (paren === 0 && (t.value === '{' || t.value === '[')) {
      if (buf.some(isSignificant)) pushCommaGroup(buf, 'pos');
      buf = [];
      const closeCh = t.value === '{' ? '}' : ']';
      const end = findMatching(paramTokens, i, t.value, closeCh);
      const inner = paramTokens.slice(i + 1, end);
      pushCommaGroup(inner, t.value === '{' ? 'named' : 'pos');
      i = end + 1;
      continue;
    }
    buf.push(t);
    i += 1;
  }
  if (buf.some(isSignificant)) pushCommaGroup(buf, 'pos');

  for (const part of sigParts) {
    const sig = part.tokens.filter(isSignificant);
    if (sig.length === 0) continue;
    const eqIdx = sig.findIndex((t) => t.value === '=');
    const declPart = eqIdx >= 0 ? sig.slice(0, eqIdx) : sig;
    const defPart = eqIdx >= 0 ? sig.slice(eqIdx + 1) : [];

    // Strip function type parameters like `int Function(int, int) operation`
    const lastParenClose = declPart.map((t) => t.value).lastIndexOf(')');
    const cleanDecl = lastParenClose >= 0 && lastParenClose < declPart.length - 1
      ? declPart.slice(lastParenClose + 1)
      : declPart;

    const words = cleanDecl.filter((t) => t.type === 'word');
    const nameTok = words[words.length - 1];
    if (!nameTok) continue;
    const isThisField = cleanDecl.some((t, idx) => t.value === 'this' && cleanDecl[idx + 1]?.value === '.');
    const defaultValue = defPart.length > 0 ? transformExpr(tokensToString(defPart)) : undefined;

    const entry: ParsedParam = { name: nameTok.value, isThisField, defaultValue };
    if (part.mode === 'named') named.push(entry);
    else positional.push(entry);
  }

  return { positional, named };
}

function buildParamBindingPrelude(params: { positional: ParsedParam[]; named: ParsedParam[] }, bindThisFields: boolean): {
  prelude: string;
  thisAssigns: string;
} {
  const lines: string[] = [];
  const thisLines: string[] = [];

  if (params.named.length > 0) {
    lines.push('const __named = (__args.length > 0 && __args[__args.length - 1] && __args[__args.length - 1].__dartNamed) ? __args.pop() : {};');
  }

  params.positional.forEach((p, idx) => {
    const rawAccess = `__args[${idx}]`;
    const expr = p.defaultValue !== undefined
      ? `(${rawAccess} !== undefined ? ${rawAccess} : ${p.defaultValue})`
      : rawAccess;
    if (p.isThisField && bindThisFields) {
      thisLines.push(`this.${p.name} = ${expr};`);
    } else {
      lines.push(`let ${p.name} = ${expr};`);
    }
  });

  for (const p of params.named) {
    const rawAccess = `__named[${JSON.stringify(p.name)}]`;
    const expr = p.defaultValue !== undefined
      ? `(${rawAccess} !== undefined ? ${rawAccess} : ${p.defaultValue})`
      : rawAccess;
    if (p.isThisField && bindThisFields) {
      thisLines.push(`this.${p.name} = ${expr};`);
    } else {
      lines.push(`let ${p.name} = ${expr};`);
    }
  }

  return {
    prelude: lines.join(' '),
    thisAssigns: thisLines.join(' '),
  };
}

function parseTopLevelImportsAndBody(source: string, workspaceFiles?: Record<string, string>): {
  code: string;
  importBindings: string[];
} {
  const importBindings: string[] = [];
  const resolvedSet = new Set<string>();
  const extraParts: string[] = [];

  const stripAndResolve = (src: string): string => {
    const lines = src.split('\n');
    const kept: string[] = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      const impMatch = trimmed.match(/^import\s+(['"])([^'"]+)\1(?:\s+as\s+([a-zA-Z_]\w*))?(?:\s+(?:show|hide)\s+[^;]+)?;/);
      if (impMatch) {
        const target = impMatch[2];
        const alias = impMatch[3];
        if (target === 'dart:math' && alias) {
          importBindings.push(`const ${alias} = __dart_math__;`);
        } else if (target === 'dart:convert' && alias) {
          importBindings.push(`const ${alias} = __dart_convert__;`);
        } else if (target === 'dart:io' && alias) {
          importBindings.push(`const ${alias} = __dart_io__;`);
        } else if (!target.startsWith('dart:') && !target.startsWith('package:flutter') && !target.startsWith('package:test') && workspaceFiles) {
          const clean = target.replace(/^package:[^/]+\//, '').replace(/^\.\//, '').replace(/^\.\.\//, '');
          const candidateKey = Object.keys(workspaceFiles).find(
            (k) => k === target || k === clean || k.endsWith('/' + clean) || k.endsWith(clean)
          );
          if (candidateKey && !resolvedSet.has(candidateKey)) {
            resolvedSet.add(candidateKey);
            extraParts.push(stripAndResolve(workspaceFiles[candidateKey]));
          }
        }
        continue;
      }
      if (/^(export|library|part)\s+['"][^'"]+['"]\s*;/.test(trimmed) || /^part\s+of\s+[^;]+;/.test(trimmed)) {
        continue;
      }
      kept.push(line);
    }
    return kept.join('\n');
  };

  const mainStripped = stripAndResolve(source);
  return {
    code: [...extraParts, mainStripped].join('\n\n'),
    importBindings,
  };
}

class DartTranspiler {
  private classNames = new Set<string>(KNOWN_BUILTIN_CLASSES);
  private enumNames = new Set<string>();
  private classMembersMap = new Map<string, Set<string>>();
  private currentSelfMembers = new Set<string>();
  private currentLocalVars = new Set<string>();

  constructor(source: string) {
    this.collectDeclarations(tokenizeDart(source));
  }

  private collectDeclarations(tokens: Token[]) {
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (!isSignificant(t)) continue;
      if (t.value === 'class' || t.value === 'mixin') {
        const nIdx = nextSigIndex(tokens, i + 1);
        if (tokens[nIdx]?.type === 'word') {
          this.classNames.add(tokens[nIdx].value);
        }
      } else if (t.value === 'enum') {
        const nIdx = nextSigIndex(tokens, i + 1);
        if (tokens[nIdx]?.type === 'word') {
          this.enumNames.add(tokens[nIdx].value);
          this.classNames.add(tokens[nIdx].value);
        }
      }
    }
  }

  private collectRawMemberNames(bodyTokens: Token[], className: string): Set<string> {
    const names = new Set<string>();
    let depth = 0;
    let i = 0;
    while (i < bodyTokens.length) {
      const tk = bodyTokens[i];
      if (!isSignificant(tk)) {
        i += 1;
        continue;
      }
      if (depth === 0) {
        if (tk.value === '(' || tk.value === '[' || tk.value === '{') {
          depth += 1;
          i += 1;
          continue;
        }
        if (tk.value === 'static') {
          // skip entire static member until ';' or balanced '}'
          let k = i + 1;
          let sd = 0;
          while (k < bodyTokens.length) {
            if (bodyTokens[k].value === '{') sd += 1;
            else if (bodyTokens[k].value === '}') {
              sd -= 1;
              if (sd <= 0) { k += 1; break; }
            } else if (bodyTokens[k].value === ';' && sd === 0) {
              k += 1;
              break;
            }
            k += 1;
          }
          i = k;
          continue;
        }
        // Scan header to find member name before (, =, ;, {, =>
        let k = i;
        let lastWord = '';
        let prevWord = '';
        while (k < bodyTokens.length) {
          const cur = bodyTokens[k];
          if (!isSignificant(cur)) { k += 1; continue; }
          if (cur.value === '<') {
            const ea = trySkipGenericArgs(bodyTokens, k);
            if (ea !== null) { k = ea + 1; continue; }
          }
          if (cur.value === '(' || cur.value === '=' || cur.value === ';' || cur.value === '{' || cur.value === '=>') {
            break;
          }
          if (cur.type === 'word') {
            prevWord = lastWord;
            lastWord = cur.value;
          }
          k += 1;
        }
        if (lastWord && lastWord !== className && lastWord !== 'get' && lastWord !== 'set') {
          names.add(lastWord);
        } else if (prevWord && (lastWord === 'get' || lastWord === 'set')) {
          names.add(prevWord);
        }
        // Skip rest of member body
        while (k < bodyTokens.length) {
          const cur = bodyTokens[k];
          if (cur.value === '(' || cur.value === '[') depth += 1;
          else if (cur.value === ')' || cur.value === ']') depth = Math.max(0, depth - 1);
          else if (cur.value === '{') {
            const endB = findMatching(bodyTokens, k, '{', '}');
            k = endB + 1;
            break;
          } else if (cur.value === ';' && depth === 0) {
            k += 1;
            break;
          }
          k += 1;
        }
        i = k;
        continue;
      }
      if (tk.value === '(' || tk.value === '[' || tk.value === '{') depth += 1;
      else if (tk.value === ')' || tk.value === ']' || tk.value === '}') depth = Math.max(0, depth - 1);
      i += 1;
    }
    return names;
  }

  transpile(source: string, importBindings: string[]): string {
    const tokens = tokenizeDart(source);
    const out: string[] = [...importBindings];
    let i = 0;

    while (i < tokens.length) {
      const t = tokens[i];
      if (!isSignificant(t)) {
        i += 1;
        continue;
      }

      // Skip typedefs
      if (t.value === 'typedef') {
        while (i < tokens.length && tokens[i].value !== ';') i += 1;
        i += 1;
        continue;
      }

      // Skip class modifier prefixes before class / mixin / enum
      if (
        (t.value === 'abstract' || t.value === 'base' || t.value === 'interface' || t.value === 'final' || t.value === 'sealed') &&
        ['class', 'mixin'].includes(tokens[nextSigIndex(tokens, i + 1)]?.value || '')
      ) {
        i += 1;
        continue;
      }

      if (t.value === 'class' || t.value === 'mixin') {
        const { js, nextIndex } = this.parseClassOrMixin(tokens, i);
        out.push(js);
        i = nextIndex;
        continue;
      }

      if (t.value === 'enum') {
        const { js, nextIndex } = this.parseEnum(tokens, i);
        out.push(js);
        i = nextIndex;
        continue;
      }

      if (t.value === 'extension') {
        const { js, nextIndex } = this.parseExtension(tokens, i);
        out.push(js);
        i = nextIndex;
        continue;
      }

      // Top-level function or variable declaration
      const decl = this.tryParseFunctionOrDecl(tokens, i, true);
      if (decl) {
        out.push(decl.js);
        i = decl.nextIndex;
        continue;
      }

      // Fallback single statement
      const stmt = this.parseStatement(tokens, i);
      out.push(stmt.js);
      i = stmt.nextIndex;
    }

    return out.join('\n');
  }

  private parseEnum(tokens: Token[], startIdx: number): { js: string; nextIndex: number } {
    const nameIdx = nextSigIndex(tokens, startIdx + 1);
    const enumName = tokens[nameIdx].value;
    const braceIdx = tokens.findIndex((t, idx) => idx > nameIdx && t.value === '{');
    const closeBraceIdx = findMatching(tokens, braceIdx, '{', '}');
    const innerTokens = tokens.slice(braceIdx + 1, closeBraceIdx);

    // Split by top-level ';' — first section is enum entries, rest are fields/const constructors
    const semiIdx = (() => {
      let p = 0;
      for (let k = 0; k < innerTokens.length; k++) {
        if (innerTokens[k].value === '(') p += 1;
        else if (innerTokens[k].value === ')') p = Math.max(0, p - 1);
        else if (innerTokens[k].value === ';' && p === 0) return k;
      }
      return -1;
    })();

    const entryTokens = semiIdx >= 0 ? innerTokens.slice(0, semiIdx) : innerTokens;
    const memberTokens = semiIdx >= 0 ? innerTokens.slice(semiIdx + 1) : [];
    const entries = splitTopLevelCommas(entryTokens);

    const parsedEntries: Array<{ name: string; args: string }> = [];
    for (const part of entries) {
      const sig = part.filter(isSignificant);
      if (!sig.length) continue;
      const eName = sig[0].value;
      const openP = part.findIndex((t) => t.value === '(');
      if (openP >= 0) {
        const closeP = findMatching(part, openP, '(', ')');
        const argsStr = this.transformArgList(part.slice(openP + 1, closeP));
        parsedEntries.push({ name: eName, args: argsStr });
      } else {
        parsedEntries.push({ name: eName, args: '' });
      }
    }

    // Parse constructor & fields if enhanced enum
    let ctorParams = { positional: [] as ParsedParam[], named: [] as ParsedParam[] };
    const extraFields: string[] = [];
    let k = 0;
    while (k < memberTokens.length) {
      const tk = memberTokens[k];
      if (!isSignificant(tk)) {
        k += 1;
        continue;
      }
      if ((tk.value === 'const' && memberTokens[nextSigIndex(memberTokens, k + 1)]?.value === enumName) || tk.value === enumName) {
        const ctorTokIdx = tk.value === 'const' ? nextSigIndex(memberTokens, k + 1) : k;
        const openP = nextSigIndex(memberTokens, ctorTokIdx + 1);
        if (memberTokens[openP]?.value === '(') {
          const closeP = findMatching(memberTokens, openP, '(', ')');
          ctorParams = parseDartParameterList(memberTokens.slice(openP + 1, closeP), (s) => this.transformExpression(s));
          k = nextSigIndex(memberTokens, closeP + 1);
          if (memberTokens[k]?.value === ';') k += 1;
          continue;
        }
      }
      // skip field declarations (`final String label;`)
      while (k < memberTokens.length && memberTokens[k].value !== ';') k += 1;
      k += 1;
    }

    const { prelude, thisAssigns } = buildParamBindingPrelude(ctorParams, true);
    const staticDefs = parsedEntries
      .map((e, index) => `  static ${e.name} = new ${enumName}(${JSON.stringify(e.name)}, ${index}${e.args ? ', ' + e.args : ''});`)
      .join('\n');
    const valuesList = parsedEntries.map((e) => `${enumName}.${e.name}`).join(', ');

    const js = `class ${enumName} {
  constructor(__enumName, __enumIndex, ...__args) {
    this.name = __enumName;
    this.index = __enumIndex;
    ${prelude}
    ${thisAssigns}
    ${extraFields.join('\n')}
  }
  toString() { return '${enumName}.' + this.name; }
${staticDefs}
  static values = [${valuesList}];
}`;
    return { js, nextIndex: closeBraceIdx + 1 };
  }

  private parseExtension(tokens: Token[], startIdx: number): { js: string; nextIndex: number } {
    // extension Name on TargetType { ... }
    let idx = startIdx + 1;
    while (idx < tokens.length && tokens[idx].value !== 'on') idx += 1;
    const typeIdx = nextSigIndex(tokens, idx + 1);
    const targetType = tokens[typeIdx]?.value || 'Object';
    const braceIdx = tokens.findIndex((t, i) => i > typeIdx && t.value === '{');
    const closeBraceIdx = findMatching(tokens, braceIdx, '{', '}');
    const bodyTokens = tokens.slice(braceIdx + 1, closeBraceIdx);

    const protoMap: Record<string, string> = {
      String: 'String.prototype',
      int: 'Number.prototype',
      double: 'Number.prototype',
      num: 'Number.prototype',
      List: 'Array.prototype',
      Set: 'Set.prototype',
      Map: 'Object.prototype',
    };
    const jsTarget = protoMap[targetType] || `${targetType}.prototype`;

    const methods = this.parseClassMembers(bodyTokens, '__ext__', true);
    const lines: string[] = [];
    for (const m of methods.methods) {
      if (m.kind === 'method') {
        lines.push(`Object.defineProperty(${jsTarget}, ${JSON.stringify(m.name)}, { configurable: true, writable: true, value: ${m.fnExpr} });`);
      } else if (m.kind === 'getter') {
        lines.push(`Object.defineProperty(${jsTarget}, ${JSON.stringify(m.name)}, { configurable: true, get: ${m.fnExpr} });`);
      }
    }
    return { js: lines.join('\n'), nextIndex: closeBraceIdx + 1 };
  }

  private parseClassOrMixin(tokens: Token[], startIdx: number): { js: string; nextIndex: number } {
    const isMixin = tokens[startIdx].value === 'mixin';
    const nameIdx = nextSigIndex(tokens, startIdx + 1);
    const className = tokens[nameIdx].value;

    let cursor = nextSigIndex(tokens, nameIdx + 1);
    if (tokens[cursor]?.value === '<') {
      const endAngle = trySkipGenericArgs(tokens, cursor);
      if (endAngle !== null) cursor = nextSigIndex(tokens, endAngle + 1);
    }

    let superClass: string | null = null;
    const mixins: string[] = [];

    while (cursor < tokens.length && tokens[cursor].value !== '{') {
      const kw = tokens[cursor].value;
      if (kw === 'extends') {
        const sIdx = nextSigIndex(tokens, cursor + 1);
        superClass = tokens[sIdx]?.value || null;
        cursor = nextSigIndex(tokens, sIdx + 1);
        if (tokens[cursor]?.value === '<') {
          const ea = trySkipGenericArgs(tokens, cursor);
          if (ea !== null) cursor = nextSigIndex(tokens, ea + 1);
        }
        continue;
      }
      if (kw === 'with' || kw === 'implements' || kw === 'on') {
        const captureMixins = kw === 'with';
        cursor = nextSigIndex(tokens, cursor + 1);
        while (
          cursor < tokens.length &&
          tokens[cursor].value !== '{' &&
          !['extends', 'with', 'implements', 'on'].includes(tokens[cursor].value)
        ) {
          if (tokens[cursor].type === 'word' && captureMixins) {
            mixins.push(tokens[cursor].value);
          }
          if (tokens[cursor].value === '<') {
            const ea = trySkipGenericArgs(tokens, cursor);
            if (ea !== null) {
              cursor = nextSigIndex(tokens, ea + 1);
              continue;
            }
          }
          cursor = nextSigIndex(tokens, cursor + 1);
        }
        continue;
      }
      cursor += 1;
    }

    const braceIdx = cursor;
    const closeBraceIdx = findMatching(tokens, braceIdx, '{', '}');
    const bodyTokens = tokens.slice(braceIdx + 1, closeBraceIdx);

    const selfMembers = this.collectRawMemberNames(bodyTokens, className);
    if (superClass && this.classMembersMap.has(superClass)) {
      for (const sm of this.classMembersMap.get(superClass)!) selfMembers.add(sm);
    }
    for (const mx of mixins) {
      if (this.classMembersMap.has(mx)) {
        for (const mm of this.classMembersMap.get(mx)!) selfMembers.add(mm);
      }
    }
    this.classMembersMap.set(className, selfMembers);

    const prevSelfMembers = this.currentSelfMembers;
    this.currentSelfMembers = isMixin ? new Set() : selfMembers;
    const parsed = this.parseClassMembers(bodyTokens, className, false, superClass);
    this.currentSelfMembers = prevSelfMembers;

    if (isMixin) {
      const methodEntries = parsed.methods
        .filter((m) => m.kind === 'method')
        .map((m) => `  ${m.name}: ${m.fnExpr}`);
      const js = `const ${className} = {\n${methodEntries.join(',\n')}\n};`;
      return { js, nextIndex: closeBraceIdx + 1 };
    }

    const hasCallable = parsed.methods.some((m) => m.name === 'call' && !m.isStatic);
    const ctorArgs = parsed.primaryCtor?.prelude || '';
    const ctorThis = parsed.primaryCtor?.thisAssigns || '';
    const ctorBody = parsed.primaryCtor?.body || '';
    const ctorInitAssigns = parsed.primaryCtor?.initializers || '';
    const superCall = superClass
      ? `super(${parsed.primaryCtor?.superArgs || '...__args'});`
      : '';

    const callableWrap = hasCallable
      ? `\n    const __self = this;\n    const __fn = (...__cArgs) => __self.call(...__cArgs);\n    return new Proxy(__fn, { get: (_, p) => { const v = __self[p]; return typeof v === 'function' ? v.bind(__self) : v; }, set: (_, p, v) => { __self[p] = v; return true; }, getPrototypeOf: () => Object.getPrototypeOf(__self) });`
      : '';

    const fieldInits = parsed.fields.map((f) => `  ${f};`).join('\n');
    const staticFields = parsed.staticFields.map((f) => `  static ${f};`).join('\n');

    const methodDefs = parsed.methods
      .map((m) => {
        const prefix = m.isStatic ? 'static ' : '';
        if (m.kind === 'getter') return `  ${prefix}get ${m.name}() ${m.bodyBlock}`;
        if (m.kind === 'setter') return `  ${prefix}set ${m.name}(${m.setterParam}) ${m.bodyBlock}`;
        const asyncKw = m.isAsync ? 'async ' : '';
        const starKw = m.isAsyncStar ? '*' : '';
        return `  ${prefix}${asyncKw}${starKw}${m.name}(...__args) ${m.bodyBlock}`;
      })
      .join('\n');

    const namedCtorDefs = parsed.namedCtors
      .map((nc) => {
        return `  static __namedCtor_${nc.ctorName}(...__args) {\n    const __inst = Object.create(${className}.prototype);\n    ${parsed.fields.filter((f) => f.includes('=')).map((f) => `__inst.${f.trim()};`).join(' ')}\n    ${nc.prelude}\n    ${nc.initializers.replace(/\bthis\./g, '__inst.')}\n    ${nc.thisAssigns.replace(/\bthis\./g, '__inst.')}\n    ${nc.body.replace(/\bthis\./g, '__inst.')}\n    return __inst;\n  }`;
      })
      .join('\n');

    const factoryDefs = parsed.factoryCtors
      .map((fc) => {
        return `  static __namedCtor_${fc.ctorName}(...__args) {\n    ${fc.prelude}\n    ${fc.body}\n  }`;
      })
      .join('\n');

    const extendsClause = superClass ? ` extends ${superClass}` : '';
    const mixinLine = mixins.length > 0 ? `\n__applyMixins(${className}, [${mixins.join(', ')}]);` : '';

    const js = `class ${className}${extendsClause} {
${fieldInits}
${staticFields}
  constructor(...__args) {
    ${superCall}
    ${ctorArgs}
    ${ctorInitAssigns}
    ${ctorThis}
    ${ctorBody}${callableWrap}
  }
${namedCtorDefs}
${factoryDefs}
${methodDefs}
}${mixinLine}`;

    return { js, nextIndex: closeBraceIdx + 1 };
  }

  private parseClassMembers(
    tokens: Token[],
    className: string,
    isExtension = false,
    superClass: string | null = null
  ): {
    fields: string[];
    staticFields: string[];
    primaryCtor?: { prelude: string; thisAssigns: string; initializers: string; body: string; superArgs: string };
    namedCtors: Array<{ ctorName: string; prelude: string; thisAssigns: string; initializers: string; body: string }>;
    factoryCtors: Array<{ ctorName: string; prelude: string; body: string }>;
    methods: Array<{
      kind: 'method' | 'getter' | 'setter';
      name: string;
      isStatic: boolean;
      isAsync: boolean;
      isAsyncStar: boolean;
      setterParam?: string;
      fnExpr: string;
      bodyBlock: string;
    }>;
  } {
    const fields: string[] = [];
    const staticFields: string[] = [];
    const namedCtors: Array<{ ctorName: string; prelude: string; thisAssigns: string; initializers: string; body: string }> = [];
    const factoryCtors: Array<{ ctorName: string; prelude: string; body: string }> = [];
    const methods: Array<{
      kind: 'method' | 'getter' | 'setter';
      name: string;
      isStatic: boolean;
      isAsync: boolean;
      isAsyncStar: boolean;
      setterParam?: string;
      fnExpr: string;
      bodyBlock: string;
    }> = [];
    let primaryCtor: { prelude: string; thisAssigns: string; initializers: string; body: string; superArgs: string } | undefined;

    let i = 0;
    while (i < tokens.length) {
      if (!isSignificant(tokens[i])) {
        i += 1;
        continue;
      }

      // Read modifiers up to name/params/;/=/{
      let isStatic = false;
      let isFactory = false;
      let cursor = i;

      while (cursor < tokens.length && isSignificant(tokens[cursor])) {
        const val = tokens[cursor].value;
        if (val === 'static') {
          isStatic = true;
          cursor = nextSigIndex(tokens, cursor + 1);
          continue;
        }
        if (val === 'factory') {
          isFactory = true;
          cursor = nextSigIndex(tokens, cursor + 1);
          continue;
        }
        if (val === 'const' || val === 'final' || val === 'late' || val === 'var' || val === 'covariant' || val === 'external') {
          cursor = nextSigIndex(tokens, cursor + 1);
          continue;
        }
        break;
      }

      // Check constructor: `ClassName(...)` or `ClassName.named(...)`
      if (
        tokens[cursor]?.value === className &&
        (tokens[nextSigIndex(tokens, cursor + 1)]?.value === '(' ||
          tokens[nextSigIndex(tokens, cursor + 1)]?.value === '.')
      ) {
        const afterName = nextSigIndex(tokens, cursor + 1);
        let ctorName = '';
        let openP = afterName;
        if (tokens[afterName]?.value === '.') {
          const nTok = nextSigIndex(tokens, afterName + 1);
          ctorName = tokens[nTok].value;
          openP = nextSigIndex(tokens, nTok + 1);
        }
        const closeP = findMatching(tokens, openP, '(', ')');
        const params = parseDartParameterList(tokens.slice(openP + 1, closeP), (s) => this.transformExpression(s));
        const { prelude, thisAssigns } = buildParamBindingPrelude(params, !isFactory);

        let afterP = nextSigIndex(tokens, closeP + 1);
        let superArgs = '';
        const initAssigns: string[] = [];

        if (tokens[afterP]?.value === ':') {
          let k = nextSigIndex(tokens, afterP + 1);
          while (k < tokens.length && tokens[k].value !== '{' && tokens[k].value !== ';') {
            if (tokens[k].value === 'super' && tokens[nextSigIndex(tokens, k + 1)]?.value === '(') {
              const spOpen = nextSigIndex(tokens, k + 1);
              const spClose = findMatching(tokens, spOpen, '(', ')');
              superArgs = this.transformArgList(tokens.slice(spOpen + 1, spClose));
              k = nextSigIndex(tokens, spClose + 1);
              if (tokens[k]?.value === ',') k = nextSigIndex(tokens, k + 1);
              continue;
            }
            // field initializer: `name = 'Guest'`
            const initStart = k;
            let pDepth = 0;
            while (
              k < tokens.length &&
              !(pDepth === 0 && (tokens[k].value === ',' || tokens[k].value === '{' || tokens[k].value === ';'))
            ) {
              if (tokens[k].value === '(' || tokens[k].value === '[' || tokens[k].value === '{') pDepth += 1;
              else if (tokens[k].value === ')' || tokens[k].value === ']' || tokens[k].value === '}') pDepth -= 1;
              k += 1;
            }
            const seg = tokens.slice(initStart, k).filter(isSignificant);
            const eqIdx = seg.findIndex((t) => t.value === '=');
            if (eqIdx > 0) {
              const lhs = seg[0].value;
              const rhs = this.transformExpression(tokensToString(seg.slice(eqIdx + 1)));
              initAssigns.push(`this.${lhs} = ${rhs};`);
            }
            if (tokens[k]?.value === ',') k = nextSigIndex(tokens, k + 1);
          }
          afterP = k;
        }

        let body = '';
        let nextIdx = afterP;
        if (tokens[afterP]?.value === '{') {
          const endB = findMatching(tokens, afterP, '{', '}');
          body = this.transformBlock(tokens.slice(afterP + 1, endB), isExtension);
          nextIdx = endB + 1;
        } else if (tokens[afterP]?.value === ';') {
          nextIdx = afterP + 1;
        }

        if (isFactory) {
          factoryCtors.push({ ctorName: ctorName || 'default', prelude, body });
        } else if (ctorName) {
          namedCtors.push({ ctorName, prelude, thisAssigns, initializers: initAssigns.join(' '), body });
        } else {
          primaryCtor = { prelude, thisAssigns, initializers: initAssigns.join(' '), body, superArgs: superArgs || (superClass ? '...__args' : '') };
        }
        i = nextIdx;
        continue;
      }

      // Member method, getter, setter, or field
      const fnOrField = this.tryParseMember(tokens, i, isStatic, isExtension);
      if (fnOrField.kind === 'field') {
        if (isStatic) staticFields.push(fnOrField.fieldInit);
        else fields.push(fnOrField.fieldInit);
      } else if (fnOrField.kind === 'method') {
        methods.push(fnOrField.method);
      }
      i = fnOrField.nextIndex;
    }

    return { fields, staticFields, primaryCtor, namedCtors, factoryCtors, methods };
  }

  private tryParseMember(
    tokens: Token[],
    startIdx: number,
    isStatic: boolean,
    isExtension: boolean
  ):
    | { kind: 'field'; fieldInit: string; nextIndex: number }
    | {
        kind: 'method';
        method: {
          kind: 'method' | 'getter' | 'setter';
          name: string;
          isStatic: boolean;
          isAsync: boolean;
          isAsyncStar: boolean;
          setterParam?: string;
          fnExpr: string;
          bodyBlock: string;
        };
        nextIndex: number;
      } {
    // Scan header tokens up to first top-level ';', '=', '{', '=>', or '('
    let k = startIdx;
    let headerWords: Token[] = [];
    let isGetter = false;
    let isSetter = false;

    while (k < tokens.length) {
      const tk = tokens[k];
      if (!isSignificant(tk)) {
        k += 1;
        continue;
      }
      if (tk.value === '<') {
        const ea = trySkipGenericArgs(tokens, k);
        if (ea !== null) {
          k = ea + 1;
          continue;
        }
      }
      if (tk.value === 'get' && tokens[nextSigIndex(tokens, k + 1)]?.type === 'word') {
        isGetter = true;
        k += 1;
        continue;
      }
      if (tk.value === 'set' && tokens[nextSigIndex(tokens, k + 1)]?.type === 'word') {
        isSetter = true;
        k += 1;
        continue;
      }
      if (tk.value === '(' || tk.value === '{' || tk.value === '=>' || tk.value === '=' || tk.value === ';') {
        break;
      }
      if (tk.type === 'word' || tk.value === '?') {
        if (tk.type === 'word') headerWords.push(tk);
      }
      k += 1;
    }

    const memberName = headerWords[headerWords.length - 1]?.value || 'unknown';
    const tokAtK = tokens[k];

    // Getter
    if (isGetter && tokAtK && (tokAtK.value === '{' || tokAtK.value === '=>')) {
      const { blockStr, nextIdx } = this.parseFunctionBodyTokens(tokens, k, isExtension);
      return {
        kind: 'method',
        method: {
          kind: 'getter',
          name: memberName,
          isStatic,
          isAsync: false,
          isAsyncStar: false,
          fnExpr: `function() ${blockStr}`,
          bodyBlock: blockStr,
        },
        nextIndex: nextIdx,
      };
    }

    // Setter
    if (isSetter && tokAtK?.value === '(') {
      const closeP = findMatching(tokens, k, '(', ')');
      const params = parseDartParameterList(tokens.slice(k + 1, closeP), (s) => this.transformExpression(s));
      const setterParam = params.positional[0]?.name || 'value';
      const bodyStart = nextSigIndex(tokens, closeP + 1);
      const prevLocals = new Set(this.currentLocalVars);
      this.currentLocalVars.add(setterParam);
      const { blockStr, nextIdx } = this.parseFunctionBodyTokens(tokens, bodyStart, isExtension);
      this.currentLocalVars = prevLocals;
      return {
        kind: 'method',
        method: {
          kind: 'setter',
          name: memberName,
          isStatic,
          isAsync: false,
          isAsyncStar: false,
          setterParam,
          fnExpr: `function(${setterParam}) ${blockStr}`,
          bodyBlock: blockStr,
        },
        nextIndex: nextIdx,
      };
    }

    // Method
    if (tokAtK?.value === '(' && !headerWords.includes(tokAtK)) {
      // Wait: check if previous tokens had `Function(` (a function-typed field!)
      const hasFnType = headerWords.some((w) => w.value === 'Function');
      if (!hasFnType) {
        const closeP = findMatching(tokens, k, '(', ')');
        const params = parseDartParameterList(tokens.slice(k + 1, closeP), (s) => this.transformExpression(s));
        const { prelude } = buildParamBindingPrelude(params, false);
        let bodyStart = nextSigIndex(tokens, closeP + 1);
        let isAsync = false;
        let isAsyncStar = false;
        if (tokens[bodyStart]?.value === 'async') {
          if (tokens[bodyStart + 1]?.value === '*') {
            isAsync = true;
            isAsyncStar = true;
            bodyStart = nextSigIndex(tokens, bodyStart + 2);
          } else {
            isAsync = true;
            bodyStart = nextSigIndex(tokens, bodyStart + 1);
          }
        }
        // Abstract method ending with `;`
        if (tokens[bodyStart]?.value === ';') {
          return {
            kind: 'method',
            method: {
              kind: 'method',
              name: memberName,
              isStatic,
              isAsync,
              isAsyncStar,
              fnExpr: `${isAsync ? 'async ' : ''}${isAsyncStar ? '*' : ''}function(...__args) { throw new Error("Abstract method ${memberName} not implemented"); }`,
              bodyBlock: `{ throw new Error("Abstract method ${memberName} not implemented"); }`,
            },
            nextIndex: bodyStart + 1,
          };
        }
        const prevLocals = new Set(this.currentLocalVars);
        const prevSelf = this.currentSelfMembers;
        if (isStatic) this.currentSelfMembers = new Set();
        for (const p of [...params.positional, ...params.named]) {
          if (!p.isThisField) this.currentLocalVars.add(p.name);
        }
        const { blockStr, nextIdx } = this.parseFunctionBodyTokens(tokens, bodyStart, isExtension, prelude);
        this.currentLocalVars = prevLocals;
        this.currentSelfMembers = prevSelf;
        return {
          kind: 'method',
          method: {
            kind: 'method',
            name: memberName,
            isStatic,
            isAsync,
            isAsyncStar,
            fnExpr: `${isAsync ? 'async ' : ''}${isAsyncStar ? '*' : ''}function(...__args) ${blockStr}`,
            bodyBlock: blockStr,
          },
          nextIndex: nextIdx,
        };
      }
    }

    // Field declaration (until `;`)
    let endSemi = k;
    let depth = 0;
    while (endSemi < tokens.length) {
      const tk = tokens[endSemi];
      if (tk.value === '(' || tk.value === '[' || tk.value === '{') depth += 1;
      else if (tk.value === ')' || tk.value === ']' || tk.value === '}') depth = Math.max(0, depth - 1);
      else if (tk.value === ';' && depth === 0) break;
      endSemi += 1;
    }

    if (tokens[k]?.value === '=') {
      const rhsRaw = tokensToString(tokens.slice(k + 1, endSemi));
      const rhs = this.transformExpression(rhsRaw);
      return { kind: 'field', fieldInit: `${memberName} = ${rhs}`, nextIndex: endSemi + 1 };
    }
    return { kind: 'field', fieldInit: memberName, nextIndex: endSemi + 1 };
  }

  private tryParseFunctionOrDecl(tokens: Token[], startIdx: number, isTopLevel: boolean): { js: string; nextIndex: number } | null {
    // Detect control-flow statements first
    const first = tokens[startIdx].value;
    if (
      ['if', 'for', 'while', 'do', 'switch', 'try', 'return', 'throw', 'break', 'continue', 'assert', 'yield', 'await'].includes(first)
    ) {
      return null;
    }

    // Look ahead to see if this is:
    // A) Function: `<ReturnType> fnName<T>(params) [async|async*] { ... } | => expr;`
    // B) Variable declaration: `(var|final|const|late|Type) varName [= expr];`
    // C) Record destructuring: `var (a, b) = expr;`
    let k = startIdx;
    const isDeclKw = first === 'var' || first === 'final' || first === 'const' || first === 'late';
    if (isDeclKw) {
      let nextK = nextSigIndex(tokens, k + 1);
      if (tokens[nextK]?.value === 'var' || tokens[nextK]?.value === 'final') {
        nextK = nextSigIndex(tokens, nextK + 1);
      }
      // Record destructuring: `var (name, age) = expr;`
      if (tokens[nextK]?.value === '(') {
        const closeP = findMatching(tokens, nextK, '(', ')');
        const names = splitTopLevelCommas(tokens.slice(nextK + 1, closeP))
          .map((p) => {
            const ws = p.filter((t) => isSignificant(t) && t.type === 'word');
            return ws[ws.length - 1]?.value || '_';
          });
        const eqIdx = nextSigIndex(tokens, closeP + 1);
        if (tokens[eqIdx]?.value === '=') {
          const semi = this.findStatementEnd(tokens, eqIdx + 1);
          const rhs = this.transformExpression(tokensToString(tokens.slice(eqIdx + 1, semi)));
          return { js: `let [${names.join(', ')}] = ${rhs};`, nextIndex: semi + 1 };
        }
      }
    }

    // Scan tokens to check for top-level function header
    let parenIdx = -1;
    let eqIdx = -1;
    let semiIdx = -1;
    const prefixWords: Token[] = [];
    let scan = startIdx;
    let depth = 0;

    while (scan < tokens.length) {
      const tk = tokens[scan];
      if (!isSignificant(tk)) {
        scan += 1;
        continue;
      }
      if (depth === 0 && tk.value === '<') {
        const ea = trySkipGenericArgs(tokens, scan);
        if (ea !== null) {
          scan = ea + 1;
          continue;
        }
      }
      if (tk.value === '(' && depth === 0) {
        // Distinguish function parameter list vs function-type parameter `(int Function(int, int) op)` vs expression call `print(...)`
        // If `prefixWords` has >= 2 words and the last word isn't a keyword, check what follows `)`
        const closeP = findMatching(tokens, scan, '(', ')');
        const afterClose = nextSigIndex(tokens, closeP + 1);
        const afterVal = tokens[afterClose]?.value;
        const nextAfterAsync = tokens[afterClose]?.value === 'async'
          ? nextSigIndex(tokens, afterClose + (tokens[afterClose + 1]?.value === '*' ? 2 : 1))
          : afterClose;
        const fnBodyChar = tokens[nextAfterAsync]?.value;

        if (
          prefixWords.length >= 1 &&
          !DART_KEYWORDS.has(prefixWords[prefixWords.length - 1].value) &&
          (fnBodyChar === '{' || fnBodyChar === '=>') &&
          !isDeclKw
        ) {
          // Make sure this isn't e.g. `main()` preceded by nothing (no return type) — in Dart top-level functions always have return type OR 1 word if omitted? Actually top-level JS/Dart has at least `void main()` (2 words) or nested `int add(...)` (2 words), or untyped `foo() { ... }` (1 word, `prefixWords.length === 1` AND not an `if`/`while`/`for` and afterClose is `{` or `=>` or `async`).
          if (prefixWords.length >= 2 || (prefixWords.length === 1 && (afterVal === '{' || afterVal === '=>' || afterVal === 'async'))) {
            parenIdx = scan;
            break;
          }
        }
        depth += 1;
        scan += 1;
        continue;
      }
      if (tk.value === '(' || tk.value === '[' || tk.value === '{') {
        depth += 1;
      } else if (tk.value === ')' || tk.value === ']' || tk.value === '}') {
        depth = Math.max(0, depth - 1);
      } else if (depth === 0 && tk.value === '=') {
        eqIdx = scan;
        semiIdx = this.findStatementEnd(tokens, eqIdx + 1);
        break;
      } else if (depth === 0 && tk.value === ';') {
        semiIdx = scan;
        break;
      } else if (depth === 0 && tk.type === 'word') {
        prefixWords.push(tk);
      }
      scan += 1;
    }

    if (parenIdx >= 0) {
      const fnName = prefixWords[prefixWords.length - 1].value;
      const closeP = findMatching(tokens, parenIdx, '(', ')');
      const params = parseDartParameterList(tokens.slice(parenIdx + 1, closeP), (s) => this.transformExpression(s));
      const { prelude } = buildParamBindingPrelude(params, false);

      let bodyStart = nextSigIndex(tokens, closeP + 1);
      let isAsync = false;
      let isAsyncStar = false;
      if (tokens[bodyStart]?.value === 'async') {
        if (tokens[bodyStart + 1]?.value === '*') {
          isAsync = true;
          isAsyncStar = true;
          bodyStart = nextSigIndex(tokens, bodyStart + 2);
        } else {
          isAsync = true;
          bodyStart = nextSigIndex(tokens, bodyStart + 1);
        }
      }
      const { blockStr, nextIdx } = this.parseFunctionBodyTokens(tokens, bodyStart, false, prelude);
      const asyncPrefix = isAsync ? 'async ' : '';
      const star = isAsyncStar ? '*' : '';
      const js = `${asyncPrefix}function${star} ${fnName}(...__args) ${blockStr}`;
      return { js, nextIndex: nextIdx };
    }

    // Check variable declaration: starts with `var/final/const/late` OR `KnownType varName`
    const isTypedVar =
      !isDeclKw &&
      prefixWords.length >= 2 &&
      !tokens.slice(startIdx, eqIdx >= 0 ? eqIdx : semiIdx).some((t) => isSignificant(t) && ['.', '(', '[', '+', '-', '*', '/'].includes(t.value) && tokens[prevSigIndex(tokens, tokens.indexOf(t) - 1)]?.value !== 'Function') &&
      (BUILTIN_TYPE_NAMES.has(prefixWords[0].value) || this.classNames.has(prefixWords[0].value) || /^[A-Z]/.test(prefixWords[0].value));

    if (isDeclKw || isTypedVar) {
      const targetSemi = semiIdx >= 0 ? semiIdx : this.findStatementEnd(tokens, startIdx);
      // Verify it's not actually a property assignment `person.name = ...` or `arr[0] = ...`
      const lhsSlice = eqIdx >= 0 ? tokens.slice(startIdx, eqIdx) : tokens.slice(startIdx, targetSemi);
      const hasDotOrBracketBeforeEq = lhsSlice.some((t, idx) => {
        if (!isSignificant(t)) return false;
        if (t.value === '.') return true;
        if (t.value === '[') {
          // ensure not inside `Function(...)`
          return true;
        }
        if (t.value === '??=') return true;
        return idx < 0;
      });
      if (!hasDotOrBracketBeforeEq && prefixWords.length >= 1) {
        const varName = prefixWords[prefixWords.length - 1].value;
        this.currentLocalVars.add(varName);
        if (eqIdx >= 0) {
          const rhsRaw = tokensToString(tokens.slice(eqIdx + 1, targetSemi));
          const rhs = this.transformExpression(rhsRaw);
          return { js: `let ${varName} = ${rhs};`, nextIndex: targetSemi + 1 };
        }
        return { js: `let ${varName};`, nextIndex: targetSemi + 1 };
      }
    }

    if (isTopLevel) return null;
    return null;
  }

  private findStatementEnd(tokens: Token[], startIdx: number): number {
    let depth = 0;
    for (let i = startIdx; i < tokens.length; i++) {
      const tk = tokens[i];
      if (!isSignificant(tk)) continue;
      if (tk.value === '(' || tk.value === '[' || tk.value === '{') depth += 1;
      else if (tk.value === ')' || tk.value === ']' || tk.value === '}') depth = Math.max(0, depth - 1);
      else if (tk.value === ';' && depth === 0) return i;
    }
    return tokens.length;
  }

  private parseFunctionBodyTokens(
    tokens: Token[],
    bodyStart: number,
    isExtension: boolean,
    prelude = ''
  ): { blockStr: string; nextIdx: number } {
    if (tokens[bodyStart]?.value === '=>') {
      const semi = this.findStatementEnd(tokens, bodyStart + 1);
      const exprRaw = tokensToString(tokens.slice(bodyStart + 1, semi)).trim();
      const expr = this.transformExpression(exprRaw, isExtension).trim();
      return {
        blockStr: `{ ${prelude} return ${expr}; }`,
        nextIdx: semi + 1,
      };
    }

    const closeB = findMatching(tokens, bodyStart, '{', '}');
    const inner = this.transformBlock(tokens.slice(bodyStart + 1, closeB), isExtension);
    return {
      blockStr: `{\n${prelude}\n${inner}\n}`,
      nextIdx: closeB + 1,
    };
  }

  private transformBlock(tokens: Token[], isExtension = false): string {
    const prevLocals = new Set(this.currentLocalVars);
    const out: string[] = [];
    let i = 0;
    while (i < tokens.length) {
      if (!isSignificant(tokens[i])) {
        i += 1;
        continue;
      }
      const stmt = this.parseStatement(tokens, i, isExtension);
      out.push(stmt.js);
      i = stmt.nextIndex;
    }
    this.currentLocalVars = prevLocals;
    return out.join('\n');
  }

  private parseStatement(tokens: Token[], startIdx: number, isExtension = false): { js: string; nextIndex: number } {
    const t = tokens[startIdx];

    if (t.value === '{') {
      const closeB = findMatching(tokens, startIdx, '{', '}');
      return {
        js: `{\n${this.transformBlock(tokens.slice(startIdx + 1, closeB), isExtension)}\n}`,
        nextIndex: closeB + 1,
      };
    }

    // `if (...) ... [else ...]`
    if (t.value === 'if') {
      const openP = nextSigIndex(tokens, startIdx + 1);
      const closeP = findMatching(tokens, openP, '(', ')');
      const cond = this.transformExpression(tokensToString(tokens.slice(openP + 1, closeP)), isExtension);
      const thenIdx = nextSigIndex(tokens, closeP + 1);
      const thenStmt = this.parseStatement(tokens, thenIdx, isExtension);
      const afterThen = nextSigIndex(tokens, thenStmt.nextIndex);
      if (tokens[afterThen]?.value === 'else') {
        const elseStmt = this.parseStatement(tokens, nextSigIndex(tokens, afterThen + 1), isExtension);
        return {
          js: `if (${cond}) ${thenStmt.js} else ${elseStmt.js}`,
          nextIndex: elseStmt.nextIndex,
        };
      }
      return { js: `if (${cond}) ${thenStmt.js}`, nextIndex: thenStmt.nextIndex };
    }

    // `await for (var x in stream) ...`
    if (t.value === 'await' && tokens[nextSigIndex(tokens, startIdx + 1)]?.value === 'for') {
      const forIdx = nextSigIndex(tokens, startIdx + 1);
      const openP = nextSigIndex(tokens, forIdx + 1);
      const closeP = findMatching(tokens, openP, '(', ')');
      const header = this.transformForHeader(tokens.slice(openP + 1, closeP), isExtension);
      const body = this.parseStatement(tokens, nextSigIndex(tokens, closeP + 1), isExtension);
      return { js: `for await (${header}) ${body.js}`, nextIndex: body.nextIndex };
    }

    // `for (...) ...`
    if (t.value === 'for') {
      const openP = nextSigIndex(tokens, startIdx + 1);
      const closeP = findMatching(tokens, openP, '(', ')');
      const header = this.transformForHeader(tokens.slice(openP + 1, closeP), isExtension);
      const body = this.parseStatement(tokens, nextSigIndex(tokens, closeP + 1), isExtension);
      return { js: `for (${header}) ${body.js}`, nextIndex: body.nextIndex };
    }

    // `while (...) ...`
    if (t.value === 'while') {
      const openP = nextSigIndex(tokens, startIdx + 1);
      const closeP = findMatching(tokens, openP, '(', ')');
      const cond = this.transformExpression(tokensToString(tokens.slice(openP + 1, closeP)), isExtension);
      const body = this.parseStatement(tokens, nextSigIndex(tokens, closeP + 1), isExtension);
      return { js: `while (${cond}) ${body.js}`, nextIndex: body.nextIndex };
    }

    // `do { ... } while (...);`
    if (t.value === 'do') {
      const body = this.parseStatement(tokens, nextSigIndex(tokens, startIdx + 1), isExtension);
      const whileIdx = nextSigIndex(tokens, body.nextIndex);
      const openP = nextSigIndex(tokens, whileIdx + 1);
      const closeP = findMatching(tokens, openP, '(', ')');
      const cond = this.transformExpression(tokensToString(tokens.slice(openP + 1, closeP)), isExtension);
      let endIdx = nextSigIndex(tokens, closeP + 1);
      if (tokens[endIdx]?.value === ';') endIdx += 1;
      return { js: `do ${body.js} while (${cond});`, nextIndex: endIdx };
    }

    // `try { ... } [on T] catch (e) { ... } finally { ... }`
    if (t.value === 'try') {
      const tryB = nextSigIndex(tokens, startIdx + 1);
      const tryClose = findMatching(tokens, tryB, '{', '}');
      const tryJs = this.transformBlock(tokens.slice(tryB + 1, tryClose), isExtension);

      let cursor = nextSigIndex(tokens, tryClose + 1);
      const catchClauses: Array<{ onType?: string; errVar: string; block: string }> = [];
      let finallyBlock: string | null = null;

      while (cursor < tokens.length && ['on', 'catch', 'finally'].includes(tokens[cursor]?.value || '')) {
        const kw = tokens[cursor].value;
        if (kw === 'finally') {
          const fOpen = nextSigIndex(tokens, cursor + 1);
          const fClose = findMatching(tokens, fOpen, '{', '}');
          finallyBlock = this.transformBlock(tokens.slice(fOpen + 1, fClose), isExtension);
          cursor = nextSigIndex(tokens, fClose + 1);
          break;
        }
        let onType: string | undefined;
        let errVar = '__dart_err';
        if (kw === 'on') {
          const typeTok = nextSigIndex(tokens, cursor + 1);
          onType = tokens[typeTok].value;
          cursor = nextSigIndex(tokens, typeTok + 1);
        }
        if (tokens[cursor]?.value === 'catch') {
          const openP = nextSigIndex(tokens, cursor + 1);
          const closeP = findMatching(tokens, openP, '(', ')');
          const catchArgs = splitTopLevelCommas(tokens.slice(openP + 1, closeP));
          errVar = catchArgs[0]?.find(isSignificant)?.value || '__dart_err';
          cursor = nextSigIndex(tokens, closeP + 1);
        }
        const cOpen = cursor;
        const cClose = findMatching(tokens, cOpen, '{', '}');
        const cBlock = this.transformBlock(tokens.slice(cOpen + 1, cClose), isExtension);
        catchClauses.push({ onType, errVar, block: cBlock });
        cursor = nextSigIndex(tokens, cClose + 1);
      }

      let js = `try {\n${tryJs}\n}`;
      if (catchClauses.length > 0) {
        const branches = catchClauses
          .map((c, idx) => {
            const cond = c.onType ? `__dartIs(__caughtErr, ${JSON.stringify(c.onType)}, typeof ${c.onType} !== 'undefined' ? ${c.onType} : null)` : 'true';
            const prefix = idx === 0 ? 'if' : 'else if';
            return `${prefix} (${cond}) { let ${c.errVar} = __caughtErr;\n${c.block}\n}`;
          })
          .join(' ');
        js += ` catch (__caughtErr) {\n${branches}\nelse { throw __caughtErr; }\n}`;
      }
      if (finallyBlock !== null) {
        js += ` finally {\n${finallyBlock}\n}`;
      }
      return { js, nextIndex: cursor };
    }

    // `switch (expr) { ... }` (supports both literal switch and Dart 3 tuple/pattern switch)
    if (t.value === 'switch') {
      const openP = nextSigIndex(tokens, startIdx + 1);
      const closeP = findMatching(tokens, openP, '(', ')');
      const targetExpr = this.transformExpression(tokensToString(tokens.slice(openP + 1, closeP)), isExtension);
      const openB = nextSigIndex(tokens, closeP + 1);
      const closeB = findMatching(tokens, openB, '{', '}');
      const js = this.transformSwitchStatement(targetExpr, tokens.slice(openB + 1, closeB), isExtension);
      return { js, nextIndex: closeB + 1 };
    }

    // Check function / variable declaration inside block
    const decl = this.tryParseFunctionOrDecl(tokens, startIdx, false);
    if (decl) return decl;

    // Expression or return/throw/yield/assert statement ending in `;`
    const semi = this.findStatementEnd(tokens, startIdx);
    const stmtTokens = tokens.slice(startIdx, semi);
    const sig = stmtTokens.filter(isSignificant);
    if (sig.length === 0) return { js: ';', nextIndex: semi + 1 };

    if (sig[0].value === 'assert') {
      const openP = stmtTokens.findIndex((tk) => tk.value === '(');
      const closeP = findMatching(stmtTokens, openP, '(', ')');
      const parts = splitTopLevelCommas(stmtTokens.slice(openP + 1, closeP));
      const cond = this.transformExpression(tokensToString(parts[0] || []), isExtension);
      const msg = parts[1] ? `, ${this.transformExpression(tokensToString(parts[1]), isExtension)}` : '';
      return { js: `__dartAssert(${cond}${msg});`, nextIndex: semi + 1 };
    }

    if (sig[0].value === 'yield' && sig[1]?.value === '*') {
      const valIdx = stmtTokens.findIndex((tk) => tk.value === '*') + 1;
      const expr = this.transformExpression(tokensToString(stmtTokens.slice(valIdx)), isExtension);
      return { js: `yield* ${expr};`, nextIndex: semi + 1 };
    }

    if (sig[0].value === 'yield' || sig[0].value === 'return' || sig[0].value === 'throw') {
      const kw = sig[0].value;
      const kwPos = stmtTokens.indexOf(sig[0]);
      const rest = tokensToString(stmtTokens.slice(kwPos + 1)).trim();
      if (!rest) return { js: `${kw};`, nextIndex: semi + 1 };
      return { js: `${kw} ${this.transformExpression(rest, isExtension).trim()};`, nextIndex: semi + 1 };
    }

    const expr = this.transformExpression(tokensToString(stmtTokens), isExtension);
    return { js: `${expr};`, nextIndex: semi + 1 };
  }

  private transformForHeader(headerTokens: Token[], isExtension: boolean): string {
    // Check for-in (`var x in list` or `Type x in list`)
    const inIdx = headerTokens.findIndex((tk) => isSignificant(tk) && tk.value === 'in');
    const hasSemi = headerTokens.some((tk) => tk.value === ';');
    if (inIdx >= 0 && !hasSemi) {
      const lhsWords = headerTokens.slice(0, inIdx).filter((tk) => isSignificant(tk) && tk.type === 'word');
      const loopVar = lhsWords[lhsWords.length - 1]?.value || 'item';
      const rhs = this.transformExpression(tokensToString(headerTokens.slice(inIdx + 1)), isExtension);
      return `let ${loopVar} of (${rhs})`;
    }

    // Standard 3-part `init; cond; step`
    const parts: Token[][] = [[], [], []];
    let idx = 0;
    for (const tk of headerTokens) {
      if (tk.value === ';' && idx < 2) idx += 1;
      else parts[idx].push(tk);
    }

    let initJs = '';
    const initSig = parts[0].filter(isSignificant);
    if (initSig.length > 0) {
      const eqPos = initSig.findIndex((tk) => tk.value === '=');
      if (eqPos > 0) {
        const varTok = initSig[eqPos - 1];
        const rhs = this.transformExpression(tokensToString(initSig.slice(eqPos + 1)), isExtension);
        initJs = `let ${varTok.value} = ${rhs}`;
      } else {
        initJs = this.transformExpression(tokensToString(parts[0]), isExtension);
      }
    }
    const condJs = this.transformExpression(tokensToString(parts[1]), isExtension);
    const stepJs = this.transformExpression(tokensToString(parts[2]), isExtension);
    return `${initJs}; ${condJs}; ${stepJs}`;
  }

  private transformSwitchStatement(targetExpr: string, bodyTokens: Token[], isExtension: boolean): string {
    // Parse case/default blocks cleanly supporting Dart patterns `(0, 0)`, `(var x, 0)`, etc.
    interface CaseClause {
      isDefault: boolean;
      pattern?: string;
      bodyTokens: Token[];
    }
    const clauses: CaseClause[] = [];
    let current: CaseClause | null = null;
    let i = 0;
    let brace = 0;

    while (i < bodyTokens.length) {
      const tk = bodyTokens[i];
      if (!isSignificant(tk)) {
        if (current) current.bodyTokens.push(tk);
        i += 1;
        continue;
      }
      if (brace === 0 && tk.value === 'case') {
        const colonIdx = this.findColonAtTopLevel(bodyTokens, i + 1);
        const pat = tokensToString(bodyTokens.slice(i + 1, colonIdx)).trim();
        current = { isDefault: false, pattern: pat, bodyTokens: [] };
        clauses.push(current);
        i = colonIdx + 1;
        continue;
      }
      if (brace === 0 && tk.value === 'default') {
        const colonIdx = nextSigIndex(bodyTokens, i + 1);
        current = { isDefault: true, bodyTokens: [] };
        clauses.push(current);
        i = colonIdx + 1;
        continue;
      }
      if (tk.value === '{') brace += 1;
      else if (tk.value === '}') brace = Math.max(0, brace - 1);
      if (current) current.bodyTokens.push(tk);
      i += 1;
    }

    const usesPatterns = clauses.some((c) => c.pattern && (c.pattern.startsWith('(') || /\bvar\b/.test(c.pattern)));
    if (!usesPatterns) {
      // Standard switch
      const rendered = clauses
        .map((c) => {
          const bodyJs = this.transformBlock(c.bodyTokens, isExtension);
          if (c.isDefault) return `default:\n${bodyJs}`;
          const expr = this.transformExpression(c.pattern || '', isExtension);
          return `case ${expr}:\n${bodyJs}\nbreak;`;
        })
        .join('\n');
      return `switch (${targetExpr}) {\n${rendered}\n}`;
    }

    // Pattern-matching switch statement lowered to if/else-if chain
    const tmpVar = '__swTarget';
    const branches = clauses.map((c, idx) => {
      const bodyJs = this.transformBlock(
        c.bodyTokens.filter((tk) => tk.value !== 'break' && !(tk.value === ';' && prevSigIndex(c.bodyTokens, c.bodyTokens.indexOf(tk) - 1) >= 0 && c.bodyTokens[prevSigIndex(c.bodyTokens, c.bodyTokens.indexOf(tk) - 1)].value === 'break')),
        isExtension
      );
      if (c.isDefault) return `else {\n${bodyJs}\n}`;
      const { cond, binds } = this.compilePattern(c.pattern || '', tmpVar);
      const prefix = idx === 0 ? 'if' : 'else if';
      return `${prefix} (${cond}) {\n${binds}\n${bodyJs}\n}`;
    });
    return `{\nconst ${tmpVar} = ${targetExpr};\n${branches.join('\n')}\n}`;
  }

  private compilePattern(patternRaw: string, targetVar: string): { cond: string; binds: string } {
    const p = patternRaw.trim();
    // Record tuple pattern `(0, 0)` or `(var x, 0)`
    if (p.startsWith('(') && p.endsWith(')')) {
      const inner = p.slice(1, -1);
      const parts = splitTopLevelCommas(tokenizeDart(inner)).map((tks) => tokensToString(tks).trim());
      const conds: string[] = [`${targetVar} != null`];
      const binds: string[] = [];
      parts.forEach((part, idx) => {
        const slot = `${targetVar}.$${idx + 1}`;
        const varMatch = part.match(/^(?:var|final|[A-Z]\w*)\s+([a-zA-Z_]\w*)$/);
        if (varMatch) {
          binds.push(`let ${varMatch[1]} = ${slot};`);
        } else if (part !== '_') {
          conds.push(`${slot} === ${this.transformExpression(part)}`);
        }
      });
      return { cond: conds.join(' && '), binds: binds.join('\n') };
    }

    // Object pattern `Success(data: var value)` or `Success(data: final v)`
    const objMatch = p.match(/^([A-Z]\w*)\s*\((.*)\)$/);
    if (objMatch) {
      const clsName = objMatch[1];
      const fields = objMatch[2].trim();
      const conds = [`${targetVar} instanceof ${clsName}`];
      const binds: string[] = [];
      if (fields) {
        for (const fPart of splitTopLevelCommas(tokenizeDart(fields))) {
          const text = tokensToString(fPart).trim();
          const kv = text.match(/^([a-zA-Z_]\w*)\s*:\s*(?:var|final|[a-zA-Z_]\w*)\s+([a-zA-Z_]\w*)$/);
          if (kv) {
            binds.push(`let ${kv[2]} = ${targetVar}.${kv[1]};`);
          }
        }
      }
      return { cond: conds.join(' && '), binds: binds.join('\n') };
    }

    // Relational pattern (`>= 90`, `< 60`, `== 0`, `!= 0`)
    const relMatch = p.match(/^(>=|<=|>|<|==|!=)\s*(.+)$/);
    if (relMatch) {
      return {
        cond: `${targetVar} ${relMatch[1]} (${this.transformExpression(relMatch[2])})`,
        binds: '',
      };
    }

    // Typed or var/final variable pattern (`Loaded s`, `int n`, `var x`)
    const typedVarMatch = p.match(/^([A-Za-z_]\w*)\s+([a-zA-Z_]\w*)$/);
    if (typedVarMatch) {
      const typeName = typedVarMatch[1];
      const varName = typedVarMatch[2];
      if (typeName === 'var' || typeName === 'final') {
        return { cond: 'true', binds: `let ${varName} = ${targetVar};` };
      }
      return {
        cond: `__dartIs(${targetVar}, ${JSON.stringify(typeName)}, typeof ${typeName} !== 'undefined' ? ${typeName} : null)`,
        binds: `let ${varName} = ${targetVar};`,
      };
    }

    return { cond: `${targetVar} === ${this.transformExpression(p)}`, binds: '' };
  }

  private findColonAtTopLevel(tokens: Token[], startIdx: number): number {
    let p = 0;
    let b = 0;
    for (let i = startIdx; i < tokens.length; i++) {
      const t = tokens[i];
      if (t.value === '(' || t.value === '[') p += 1;
      else if (t.value === ')' || t.value === ']') p = Math.max(0, p - 1);
      else if (t.value === '{') b += 1;
      else if (t.value === '}') b = Math.max(0, b - 1);
      else if (t.value === ':' && p === 0 && b === 0) return i;
    }
    return tokens.length - 1;
  }

  transformExpression(exprCode: string, isExtension = false): string {
    const tokens = tokenizeDart(exprCode);
    return this.transformExprTokens(tokens, isExtension);
  }

  private transformExprTokens(tokens: Token[], isExtension = false): string {
    const out: string[] = [];
    let i = 0;

    const extSelfMembers = new Set([
      'isEmpty', 'isNotEmpty', 'length', 'substring', 'toUpperCase', 'toLowerCase',
      'trim', 'contains', 'startsWith', 'endsWith', 'split', 'replaceAll', 'runes',
      'first', 'last', 'reversed', 'toList', 'toSet',
    ]);

    while (i < tokens.length) {
      const t = tokens[i];

      if (t.type === 'comment') {
        i += 1;
        continue;
      }
      if (t.type === 'ws' || t.type === 'nl') {
        out.push(t.value);
        i += 1;
        continue;
      }

      if (t.type === 'string') {
        out.push(convertDartString(t.value, (inner) => this.transformExpression(inner, isExtension)));
        i += 1;
        continue;
      }

      // Skip `const ` expression modifier (`const MaterialApp(...)`)
      if (t.value === 'const') {
        i += 1;
        continue;
      }

      // Dart 3 Switch expression: `switch (result) { Pat => expr, ... }`
      if (t.value === 'switch' && tokens[nextSigIndex(tokens, i + 1)]?.value === '(') {
        const openP = nextSigIndex(tokens, i + 1);
        const closeP = findMatching(tokens, openP, '(', ')');
        const targetJs = this.transformExprTokens(tokens.slice(openP + 1, closeP), isExtension);
        const openB = nextSigIndex(tokens, closeP + 1);
        if (tokens[openB]?.value === '{') {
          const closeB = findMatching(tokens, openB, '{', '}');
          const arms = splitTopLevelCommas(tokens.slice(openB + 1, closeB));
          const compiledArms = arms
            .map((arm) => {
              const arrowIdx = arm.findIndex((tk) => tk.value === '=>');
              if (arrowIdx < 0) return '';
              const patRaw = tokensToString(arm.slice(0, arrowIdx)).trim();
              const valJs = this.transformExprTokens(arm.slice(arrowIdx + 1), isExtension).trim();
              if (patRaw === '_') return `{ return ${valJs}; }`;
              const { cond, binds } = this.compilePattern(patRaw, '__sw');
              return `if (${cond}) { ${binds} return ${valJs}; }`;
            })
            .filter(Boolean);
          out.push(`((__sw) => { ${compiledArms.join(' else ')} })(${targetJs})`);
          i = closeB + 1;
          continue;
        }
      }

      // Strip generic `<...>` arguments on calls or literals: `getFirst<int>(...)`, `<int>{1, 2}`
      if (t.value === '<') {
        const endAngle = trySkipGenericArgs(tokens, i);
        if (endAngle !== null) {
          const after = tokens[nextSigIndex(tokens, endAngle + 1)]?.value;
          if (after === '(' || after === '[' || after === '{') {
            i = endAngle + 1;
            continue;
          }
        }
      }

      // Type cast `expr as String` / `is!` / `is`
      if (t.value === 'as' && out.length > 0) {
        const prevSig = prevSigIndex(tokens, i - 1);
        if (prevSig >= 0) {
          // Skip type name and optional `?` and generics
          let k = nextSigIndex(tokens, i + 1);
          if (tokens[k]?.type === 'word') k += 1;
          if (tokens[k]?.value === '<') {
            const ea = trySkipGenericArgs(tokens, k);
            if (ea !== null) k = ea + 1;
          }
          if (tokens[k]?.value === '?') k += 1;
          i = k;
          continue;
        }
      }
      if (t.value === 'is' && out.length > 0) {
        let k = nextSigIndex(tokens, i + 1);
        const negated = tokens[k]?.value === '!';
        if (negated) k = nextSigIndex(tokens, k + 1);
        const typeName = tokens[k]?.value || 'Object';
        k += 1;
        if (tokens[k]?.value === '<') {
          const ea = trySkipGenericArgs(tokens, k);
          if (ea !== null) k = ea + 1;
        }
        const lhs = out.join('');
        out.length = 0;
        out.push(`${negated ? '!' : ''}__dartIs(${lhs}, ${JSON.stringify(typeName)}, typeof ${typeName} !== 'undefined' ? ${typeName} : null)`);
        i = k;
        continue;
      }

      // Integer division `~/` and `~/=`
      if (t.value === '~/') {
        const lhs = out.join('');
        out.length = 0;
        const rhsSlice = tokens.slice(i + 1);
        const rhsEnd = this.findRhsExprEnd(rhsSlice);
        const rhs = this.transformExprTokens(rhsSlice.slice(0, rhsEnd), isExtension);
        out.push(`Math.trunc((${lhs}) / (${rhs}))`);
        i = i + 1 + rhsEnd;
        continue;
      }
      if (t.value === '~/=') {
        const lhs = out.join('').trim();
        out.length = 0;
        const rhs = this.transformExprTokens(tokens.slice(i + 1), isExtension);
        out.push(`${lhs} = Math.trunc((${lhs}) / (${rhs}))`);
        return out.join('');
      }

      // Cascade notation `target ..prop = v ..method()`
      if (t.value === '..') {
        const target = out.join('').trim();
        out.length = 0;
        const chains: Token[][] = [];
        let cStart = i + 1;
        let k = cStart;
        let d = 0;
        while (k < tokens.length) {
          const tk = tokens[k];
          if (tk.value === '(' || tk.value === '[' || tk.value === '{') d += 1;
          else if (tk.value === ')' || tk.value === ']' || tk.value === '}') d = Math.max(0, d - 1);
          else if (tk.value === '..' && d === 0) {
            chains.push(tokens.slice(cStart, k));
            cStart = k + 1;
          } else if (tk.value === ';' && d === 0) {
            break;
          }
          k += 1;
        }
        chains.push(tokens.slice(cStart, k));
        const stmts = chains
          .map((ch) => `__casc.${this.transformExprTokens(ch, isExtension).trim()};`)
          .join(' ');
        out.push(`((__casc) => { ${stmts} return __casc; })(${target})`);
        i = k;
        continue;
      }

      // Non-null assertion postfix `expr!` -> strip `!` (distinguished from prefix `!expr`)
      if (t.value === '!' && out.length > 0) {
        const prevSig = prevSigIndex(tokens, i - 1);
        const prevVal = prevSig >= 0 ? tokens[prevSig].value : '';
        if (prevSig >= 0 && (tokens[prevSig].type === 'word' || prevVal === ')' || prevVal === ']')) {
          i += 1;
          continue;
        }
      }

      // Null-aware spread `...?list` -> `...(list ?? [])`
      if (t.value === '...?' || t.value === '..?') {
        const nextIdx = nextSigIndex(tokens, i + 1);
        const target = tokens[nextIdx]?.value || '[]';
        out.push(`...(${target} ?? [])`);
        i = nextIdx + 1;
        continue;
      }

      // List literal `[ ... ]` (supports Dart collection-if, collection-for, spread)
      if (t.value === '[' && (out.length === 0 || this.isPrefixPosition(tokens, i))) {
        const closeBr = findMatching(tokens, i, '[', ']');
        out.push(this.transformListLiteral(tokens.slice(i + 1, closeBr), isExtension));
        i = closeBr + 1;
        continue;
      }

      // Brace literal `{ ... }` (Set `{1, 2}` vs Map/Object `{'a': 1}`)
      if (t.value === '{' && (out.length === 0 || this.isPrefixPosition(tokens, i))) {
        const closeB = findMatching(tokens, i, '{', '}');
        out.push(this.transformBraceLiteral(tokens.slice(i + 1, closeB), isExtension));
        i = closeB + 1;
        continue;
      }

      // Parenthesized expression, lambda `(a, b) => ...` or `(a, b) { ... }`, or Record `('Dara', 20)`
      if (t.value === '(') {
        const closeP = findMatching(tokens, i, '(', ')');
        const inner = tokens.slice(i + 1, closeP);
        const afterP = nextSigIndex(tokens, closeP + 1);

        // Is it an anonymous function / lambda `(x) => ...` or `(x) { ... }`?
        const prevSig = prevSigIndex(tokens, i - 1);
        const isCallArgs = prevSig >= 0 && (tokens[prevSig].type === 'word' || tokens[prevSig].value === ')' || tokens[prevSig].value === ']') && !DART_KEYWORDS.has(tokens[prevSig].value);

        if (!isCallArgs && (tokens[afterP]?.value === '=>' || tokens[afterP]?.value === '{')) {
          const params = parseDartParameterList(inner, (s) => this.transformExpression(s, isExtension));
          const { prelude } = buildParamBindingPrelude(params, false);
          if (tokens[afterP]?.value === '=>') {
            const exprEnd = this.findLambdaArrowEnd(tokens, afterP + 1);
            const bodyJs = this.transformExprTokens(tokens.slice(afterP + 1, exprEnd), isExtension);
            out.push(`(...__args) => { ${prelude} return ${bodyJs.trim()}; }`);
            i = exprEnd;
            continue;
          }
          const closeLambda = findMatching(tokens, afterP, '{', '}');
          const bodyJs = this.transformBlock(tokens.slice(afterP + 1, closeLambda), isExtension);
          out.push(`(...__args) => {\n${prelude}\n${bodyJs}\n}`);
          i = closeLambda + 1;
          continue;
        }

        if (isCallArgs) {
          // Arguments to function or constructor!
          const argsStr = this.transformArgList(inner, isExtension);
          out.push(`(${argsStr})`);
          i = closeP + 1;
          continue;
        }

        // Check if Dart Record literal: top-level comma or named record field `(name: 'Dara', age: 20)`
        const parts = splitTopLevelCommas(inner);
        const hasNamedField = parts.some((p) => {
          const sig = p.filter(isSignificant);
          return sig.length >= 2 && sig[0].type === 'word' && sig[1].value === ':';
        });
        if (parts.length > 1 || hasNamedField) {
          const posItems: string[] = [];
          const namedItems: string[] = [];
          for (const part of parts) {
            const sig = part.filter(isSignificant);
            if (sig.length >= 2 && sig[0].type === 'word' && sig[1].value === ':') {
              const colonPos = part.indexOf(sig[1]);
              const val = this.transformExprTokens(part.slice(colonPos + 1), isExtension);
              namedItems.push(`${sig[0].value}: ${val}`);
            } else {
              posItems.push(this.transformExprTokens(part, isExtension));
            }
          }
          out.push(`__dartRecord([${posItems.join(', ')}], {${namedItems.join(', ')}})`);
          i = closeP + 1;
          continue;
        }

        out.push(`(${this.transformExprTokens(inner, isExtension)})`);
        i = closeP + 1;
        continue;
      }

      // Constructor without `new` (`Dog()`, `Student(...)`, `User.guest()`)
      if (t.type === 'word') {
        const nextIdx = nextSigIndex(tokens, i + 1);
        const prevIdx = prevSigIndex(tokens, i - 1);
        const afterMemberAccess = prevIdx >= 0 && (tokens[prevIdx].value === '.' || tokens[prevIdx].value === '?.');

        // Extension method or class implicit `this.`
        if (
          !afterMemberAccess &&
          !DART_KEYWORDS.has(t.value) &&
          tokens[nextIdx]?.value !== ':' &&
          ((isExtension && extSelfMembers.has(t.value)) ||
            (this.currentSelfMembers.has(t.value) && !this.currentLocalVars.has(t.value)))
        ) {
          out.push(`this.${t.value}`);
          i += 1;
          continue;
        }

        // Named constructor call: `ClassName.named(...)`
        if (
          !afterMemberAccess &&
          this.classNames.has(t.value) &&
          !this.enumNames.has(t.value) &&
          tokens[nextIdx]?.value === '.'
        ) {
          const memberIdx = nextSigIndex(tokens, nextIdx + 1);
          const afterMemberIdx = nextSigIndex(tokens, memberIdx + 1);
          if (tokens[afterMemberIdx]?.value === '(') {
            const ctorName = tokens[memberIdx].value;
            // Distinguish static method call like `Calculator.add(10, 20)` vs named constructor `User.guest()` / `User.fromJson(...)`
            // If `t.value === 'User'` and `User.__namedCtor_guest` exists, we can check at runtime or compile `__dartCallNamedCtor(Class, 'name', ...)`!
            const closeP = findMatching(tokens, afterMemberIdx, '(', ')');
            const argsStr = this.transformArgList(tokens.slice(afterMemberIdx + 1, closeP), isExtension);
            out.push(`__dartStaticOrCtor(${t.value}, ${JSON.stringify(ctorName)}${argsStr ? ', ' + argsStr : ''})`);
            i = closeP + 1;
            continue;
          }
        }

        // Direct constructor call without `new`: `ClassName(...)` or `ClassName<T>(...)`
        if (!afterMemberAccess && this.classNames.has(t.value)) {
          let ctorOpenP = -1;
          if (tokens[nextIdx]?.value === '(') {
            ctorOpenP = nextIdx;
          } else if (tokens[nextIdx]?.value === '<') {
            const endA = trySkipGenericArgs(tokens, nextIdx);
            if (endA !== null) {
              const afterA = nextSigIndex(tokens, endA + 1);
              if (tokens[afterA]?.value === '(') {
                ctorOpenP = afterA;
              }
            }
          }
          if (ctorOpenP >= 0) {
            const prevWord = prevIdx >= 0 ? tokens[prevIdx].value : '';
            const prefix = prevWord !== 'new' ? 'new ' : '';
            const closeP = findMatching(tokens, ctorOpenP, '(', ')');
            const argsStr = this.transformArgList(tokens.slice(ctorOpenP + 1, closeP), isExtension);
            out.push(`${prefix}${t.value}(${argsStr})`);
            i = closeP + 1;
            continue;
          }
        }
      }

      out.push(t.value);
      i += 1;
    }

    return out.join('');
  }

  private transformArgList(argTokens: Token[], isExtension = false): string {
    const parts = splitTopLevelCommas(argTokens);
    const pos: string[] = [];
    const named: string[] = [];

    for (const part of parts) {
      const sig = part.filter(isSignificant);
      if (sig.length >= 2 && sig[0].type === 'word' && sig[1].value === ':') {
        const colonPos = part.indexOf(sig[1]);
        const val = this.transformExprTokens(part.slice(colonPos + 1), isExtension).trim();
        named.push(`${JSON.stringify(sig[0].value)}: ${val}`);
      } else {
        pos.push(this.transformExprTokens(part, isExtension).trim());
      }
    }

    if (named.length > 0) {
      pos.push(`{ __dartNamed: true, ${named.join(', ')} }`);
    }
    return pos.join(', ');
  }

  private transformListLiteral(innerTokens: Token[], isExtension: boolean): string {
    const parts = splitTopLevelCommas(innerTokens);
    const items: string[] = [];

    for (const part of parts) {
      const sig = part.filter(isSignificant);
      if (sig.length === 0) continue;

      if (sig[0].value === 'if') {
        const openP = part.findIndex((tk) => tk.value === '(');
        const closeP = findMatching(part, openP, '(', ')');
        const cond = this.transformExprTokens(part.slice(openP + 1, closeP), isExtension);
        const val = this.transformExprTokens(part.slice(closeP + 1), isExtension);
        items.push(`...((${cond}) ? [${val}] : [])`);
      } else if (sig[0].value === 'for') {
        const openP = part.findIndex((tk) => tk.value === '(');
        const closeP = findMatching(part, openP, '(', ')');
        const header = part.slice(openP + 1, closeP);
        const inIdx = header.findIndex((tk) => isSignificant(tk) && tk.value === 'in');
        if (inIdx >= 0) {
          const lhsWords = header.slice(0, inIdx).filter((tk) => isSignificant(tk) && tk.type === 'word');
          const v = lhsWords[lhsWords.length - 1]?.value || 'x';
          const listExpr = this.transformExprTokens(header.slice(inIdx + 1), isExtension);
          const bodyExpr = this.transformExprTokens(part.slice(closeP + 1), isExtension);
          items.push(`...(${listExpr}).map((${v}) => ${bodyExpr})`);
        }
      } else if (sig[0].value === '...?' || sig[0].value === '..?') {
        const afterIdx = part.findIndex((tk) => tk === sig[1]);
        const targetExpr = afterIdx >= 0 ? this.transformExprTokens(part.slice(afterIdx), isExtension).trim() : '[]';
        items.push(`...(${targetExpr} ?? [])`);
      } else {
        items.push(this.transformExprTokens(part, isExtension).trim());
      }
    }

    return `[${items.join(', ')}]`;
  }

  private transformBraceLiteral(innerTokens: Token[], isExtension: boolean): string {
    const parts = splitTopLevelCommas(innerTokens);
    if (parts.length === 0) return '{}';

    const hasTopColon = parts.some((p) => {
      let depth = 0;
      for (const tk of p) {
        if (tk.value === '(' || tk.value === '[' || tk.value === '{') depth += 1;
        else if (tk.value === ')' || tk.value === ']' || tk.value === '}') depth = Math.max(0, depth - 1);
        else if (tk.value === ':' && depth === 0) return true;
      }
      return false;
    });

    if (hasTopColon) {
      const entries = parts.map((p) => {
        let depth = 0;
        let colonIdx = -1;
        for (let idx = 0; idx < p.length; idx++) {
          const tk = p[idx];
          if (tk.value === '(' || tk.value === '[' || tk.value === '{') depth += 1;
          else if (tk.value === ')' || tk.value === ']' || tk.value === '}') depth = Math.max(0, depth - 1);
          else if (tk.value === ':' && depth === 0) {
            colonIdx = idx;
            break;
          }
        }
        if (colonIdx < 0) return this.transformExprTokens(p, isExtension);
        const keyJs = this.transformExprTokens(p.slice(0, colonIdx), isExtension).trim();
        const valJs = this.transformExprTokens(p.slice(colonIdx + 1), isExtension).trim();
        return `[${keyJs}]: ${valJs}`;
      });
      return `{ ${entries.join(', ')} }`;
    }

    const items = parts.map((p) => this.transformExprTokens(p, isExtension).trim());
    return `new Set([${items.join(', ')}])`;
  }

  private isPrefixPosition(tokens: Token[], idx: number): boolean {
    const prevIdx = prevSigIndex(tokens, idx - 1);
    if (prevIdx < 0) return true;
    const prev = tokens[prevIdx];
    if (prev.value === 'return' || prev.value === 'yield' || prev.value === 'throw' || prev.value === 'in') return true;
    if ('(,:[{=;?:+-*/%&|^!<>'.includes(prev.value) || prev.value === '=>' || prev.value === '??') return true;
    return false;
  }

  private findRhsExprEnd(tokens: Token[]): number {
    let depth = 0;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (!isSignificant(t)) continue;
      if (t.value === '(' || t.value === '[' || t.value === '{') depth += 1;
      else if (t.value === ')' || t.value === ']' || t.value === '}') {
        if (depth === 0) return i;
        depth -= 1;
      } else if (depth === 0 && [',', ';', ':', '?', '&&', '||', '==', '!=', '<', '>', '<=', '>='].includes(t.value)) {
        return i;
      }
    }
    return tokens.length;
  }

  private findLambdaArrowEnd(tokens: Token[], startIdx: number): number {
    let depth = 0;
    for (let i = startIdx; i < tokens.length; i++) {
      const t = tokens[i];
      if (!isSignificant(t)) continue;
      if (t.value === '(' || t.value === '[' || t.value === '{') depth += 1;
      else if (t.value === ')' || t.value === ']' || t.value === '}') {
        if (depth === 0) return i;
        depth -= 1;
      } else if (depth === 0 && (t.value === ',' || t.value === ';')) {
        return i;
      }
    }
    return tokens.length;
  }
}

const DART_RUNTIME_PREAMBLE = `
'use strict';

function __formatDartVal(v) {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (v instanceof Set) {
    return '{' + Array.from(v).map(__formatDartVal).join(', ') + '}';
  }
  if (Array.isArray(v)) {
    return '[' + v.map(__formatDartVal).join(', ') + ']';
  }
  if (v && v.__isDartRecord) {
    const parts = [];
    for (let i = 1; i <= v.__posCount; i++) parts.push(__formatDartVal(v['$' + i]));
    for (const [k, val] of Object.entries(v.__named || {})) parts.push(k + ': ' + __formatDartVal(val));
    return '(' + parts.join(', ') + ')';
  }
  if (typeof v.toString === 'function' && v.toString !== Object.prototype.toString) {
    return v.toString();
  }
  if (typeof v === 'object') {
    const entries = Object.entries(v).map(([k, val]) => k + ': ' + __formatDartVal(val));
    return '{' + entries.join(', ') + '}';
  }
  return String(v);
}

function print(v) {
  console.log(__formatDartVal(v));
}

function __dartRecord(pos, named) {
  const rec = { __isDartRecord: true, __posCount: pos.length, __named: named || {} };
  pos.forEach((v, idx) => { rec['$' + (idx + 1)] = v; });
  for (const [k, val] of Object.entries(named || {})) { rec[k] = val; }
  rec[Symbol.iterator] = function*() {
    for (const v of pos) yield v;
  };
  return rec;
}

function __applyMixins(targetCtor, mixins) {
  for (const m of mixins) {
    if (!m) continue;
    for (const [key, fn] of Object.entries(m)) {
      if (typeof fn === 'function' && !(key in targetCtor.prototype)) {
        targetCtor.prototype[key] = fn;
      }
    }
  }
}

function __dartStaticOrCtor(Cls, name, ...args) {
  const namedCtor = Cls['__namedCtor_' + name];
  if (typeof namedCtor === 'function') return namedCtor(...args);
  if (typeof Cls[name] === 'function') return Cls[name](...args);
  throw new TypeError('No constructor or static method ' + name + ' on ' + (Cls.name || 'Class'));
}

function __dartIs(val, typeName, clsRef) {
  if (typeName === 'int') return typeof val === 'number' && Number.isInteger(val);
  if (typeName === 'double') return typeof val === 'number';
  if (typeName === 'num') return typeof val === 'number';
  if (typeName === 'String') return typeof val === 'string';
  if (typeName === 'bool') return typeof val === 'boolean';
  if (typeName === 'List') return Array.isArray(val);
  if (typeName === 'Set') return val instanceof Set;
  if (typeName === 'Map') return Boolean(val && typeof val === 'object' && !Array.isArray(val));
  if (typeName === 'Null') return val === null || val === undefined;
  if (typeName === 'Object') return val !== null && val !== undefined;
  if (typeof clsRef === 'function') return val instanceof clsRef;
  return Boolean(val && val.constructor && val.constructor.name === typeName);
}

class ArgumentError extends Error {
  constructor(message = 'Invalid argument') { super(message); this.name = 'ArgumentError'; }
}
class FormatException extends Error {
  constructor(message = 'FormatException') { super(message); this.name = 'FormatException'; }
}
class StateError extends Error {
  constructor(message = 'Bad state') { super(message); this.name = 'StateError'; }
}
class RangeError extends Error {
  constructor(message = 'RangeError') { super(message); this.name = 'RangeError'; }
}
class Exception {
  constructor(message = '') { this.message = message; }
  toString() { return this.message ? 'Exception: ' + this.message : 'Exception'; }
}

function __dartAssert(cond, msg) {
  if (!cond) throw new Error('Assertion failed' + (msg ? ': ' + msg : ''));
}

// Stdlib numeric/String helpers
function int() {}
int.parse = function(s) {
  const t = String(s).trim();
  if (!/^-?\\d+$/.test(t)) throw new FormatException('Invalid radix-10 number: ' + s);
  return parseInt(t, 10);
};
int.tryParse = function(s) {
  const t = String(s).trim();
  return /^-?\\d+$/.test(t) ? parseInt(t, 10) : null;
};

function double() {}
double.parse = function(s) {
  const v = Number(String(s).trim());
  if (String(s).trim() === '' || Number.isNaN(v)) throw new FormatException('Invalid double: ' + s);
  return v;
};
double.tryParse = function(s) {
  const t = String(s).trim();
  if (!t) return null;
  const v = Number(t);
  return Number.isNaN(v) ? null : v;
};

// Prototype enrichments scoped to this isolated child Node process
Object.defineProperties(Array.prototype, {
  isEmpty: { configurable: true, get() { return this.length === 0; } },
  isNotEmpty: { configurable: true, get() { return this.length > 0; } },
  first: { configurable: true, get() { if (!this.length) throw new StateError('No element'); return this[0]; } },
  last: { configurable: true, get() { if (!this.length) throw new StateError('No element'); return this[this.length - 1]; } },
  reversed: { configurable: true, get() { return [...this].reverse(); } },
  add: { configurable: true, value(x) { this.push(x); } },
  addAll: { configurable: true, value(xs) { for (const x of xs) this.push(x); } },
  insert: { configurable: true, value(idx, x) { this.splice(idx, 0, x); } },
  remove: { configurable: true, value(x) { const i = this.indexOf(x); if (i >= 0) { this.splice(i, 1); return true; } return false; } },
  removeAt: { configurable: true, value(i) { return this.splice(i, 1)[0]; } },
  removeWhere: { configurable: true, value(fn) { for (let i = this.length - 1; i >= 0; i--) { if (fn(this[i])) this.splice(i, 1); } } },
  where: { configurable: true, value(fn) { return this.filter(fn); } },
  contains: { configurable: true, value(x) { return this.includes(x); } },
  fold: { configurable: true, value(init, fn) { return Array.prototype.reduce.call(this, fn, init); } },
  toList: { configurable: true, value() { return [...this]; } },
  toSet: { configurable: true, value() { return new Set(this); } },
  sort: {
    configurable: true,
    value: (function(origSort) {
      return function(cmp) {
        if (cmp) return origSort.call(this, cmp);
        if (this.length > 0 && typeof this[0] === 'number') return origSort.call(this, (a, b) => a - b);
        return origSort.call(this);
      };
    })(Array.prototype.sort)
  },
});

const _origArrayReduce = Array.prototype.reduce;
Array.prototype.reduce = function(fn, ...rest) {
  if (rest.length > 0) return _origArrayReduce.call(this, fn, rest[0]);
  if (this.length === 0) throw new StateError('No element');
  return _origArrayReduce.call(this, fn);
};

Object.defineProperties(Set.prototype, {
  length: { configurable: true, get() { return this.size; } },
  isEmpty: { configurable: true, get() { return this.size === 0; } },
  isNotEmpty: { configurable: true, get() { return this.size > 0; } },
  contains: { configurable: true, value(x) { return this.has(x); } },
  remove: { configurable: true, value(x) { return this.delete(x); } },
  addAll: { configurable: true, value(xs) { for (const x of xs) this.add(x); } },
  toList: { configurable: true, value() { return Array.from(this); } },
  where: { configurable: true, value(fn) { return Array.from(this).filter(fn); } },
  map: { configurable: true, value(fn) { return Array.from(this).map(fn); } },
});

Object.defineProperties(String.prototype, {
  isEmpty: { configurable: true, get() { return this.length === 0; } },
  isNotEmpty: { configurable: true, get() { return this.length > 0; } },
  runes: { configurable: true, get() { return Array.from(this).map(c => c.codePointAt(0)); } },
  contains: { configurable: true, value(s) { return this.includes(s); } },
});

Object.defineProperties(Number.prototype, {
  toStringAsFixed: { configurable: true, value(d) { return this.toFixed(d); } },
  toInt: { configurable: true, value() { return Math.trunc(this); } },
  toDouble: { configurable: true, value() { return Number(this); } },
  round: { configurable: true, value() { return Math.round(this); } },
  floor: { configurable: true, value() { return Math.floor(this); } },
  ceil: { configurable: true, value() { return Math.ceil(this); } },
  abs: { configurable: true, value() { return Math.abs(this); } },
});

Object.defineProperties(Object.prototype, {
  entries: { configurable: true, get() { return Object.entries(this).map(([key, value]) => ({ key, value })); } },
  keys: { configurable: true, get() { return Object.keys(this); } },
  values: { configurable: true, get() { return Object.values(this); } },
  forEach: { configurable: true, value(fn) { for (const [k, v] of Object.entries(this)) fn(k, v); } },
  containsKey: { configurable: true, value(k) { return Object.prototype.hasOwnProperty.call(this, k); } },
  containsValue: { configurable: true, value(v) { return Object.values(this).includes(v); } },
});

class Duration {
  constructor(...__args) {
    const n = (__args.length && __args[__args.length - 1]?.__dartNamed) ? __args.pop() : {};
    this.inMilliseconds =
      ((n.days || 0) * 86400000) +
      ((n.hours || 0) * 3600000) +
      ((n.minutes || 0) * 60000) +
      ((n.seconds || 0) * 1000) +
      (n.milliseconds || 0) +
      Math.floor((n.microseconds || 0) / 1000);
  }
}

class DateTime {
  constructor(year, month = 1, day = 1, hour = 0, minute = 0, second = 0, ms = 0) {
    this._d = new Date(year, month - 1, day, hour, minute, second, ms);
  }
  static now() {
    const dt = Object.create(DateTime.prototype);
    dt._d = new Date();
    return dt;
  }
  static parse(s) {
    const dt = Object.create(DateTime.prototype);
    dt._d = new Date(s);
    if (Number.isNaN(dt._d.getTime())) throw new FormatException('Invalid date format: ' + s);
    return dt;
  }
  get year() { return this._d.getFullYear(); }
  get month() { return this._d.getMonth() + 1; }
  get day() { return this._d.getDate(); }
  get hour() { return this._d.getHours(); }
  get minute() { return this._d.getMinutes(); }
  get second() { return this._d.getSeconds(); }
  get millisecondsSinceEpoch() { return this._d.getTime(); }
  toIso8601String() { return this._d.toISOString(); }
  toString() { return this._d.toISOString(); }
}

class StringBuffer {
  constructor(initial = '') { this._buf = [String(initial)]; }
  write(obj) { this._buf.push(__formatDartVal(obj)); }
  writeln(obj = '') { this._buf.push(__formatDartVal(obj) + '\\n'); }
  clear() { this._buf = []; }
  get length() { return this.toString().length; }
  get isEmpty() { return this.length === 0; }
  toString() { return this._buf.join(''); }
}

class RegExp {
  constructor(pattern, ...__args) {
    const n = (__args.length && __args[__args.length - 1]?.__dartNamed) ? __args.pop() : {};
    const flags = (!n.caseSensitive && n.caseSensitive !== undefined ? 'i' : '') + (n.multiLine ? 'm' : '');
    this._re = new globalThis.RegExp(pattern, flags);
  }
  hasMatch(input) { return this._re.test(String(input)); }
  stringMatch(input) { const m = String(input).match(this._re); return m ? m[0] : null; }
}

const Future = {
  delayed(dur, fn) {
    const ms = Math.min(Math.max(dur?.inMilliseconds ?? 0, 0), 120);
    return new Promise((resolve) => setTimeout(() => resolve(fn ? fn() : undefined), ms));
  },
  value(v) { return Promise.resolve(v); },
  error(e) { return Promise.reject(e); },
  wait(list) { return Promise.all(list); },
};

// dart:math
class Random {
  nextInt(max) { return Math.floor(Math.random() * max); }
  nextDouble() { return Math.random(); }
  nextBool() { return Math.random() >= 0.5; }
}
const { sqrt, pow, sin, cos, tan, log, exp, min, max, PI: pi, E: e } = Math;
const __dart_math__ = { sqrt, pow, sin, cos, tan, log, exp, min, max, pi, e, Random };

// dart:convert
function jsonEncode(obj) { return JSON.stringify(obj); }
function jsonDecode(str) { return JSON.parse(str); }
const __dart_convert__ = { jsonEncode, jsonDecode };

// dart:io (virtual sandbox filesystem + stdin)
const __virtualFs = new Map();
const FileMode = { write: 'write', append: 'append', read: 'read' };
class File {
  constructor(path) { this.path = path; }
  async exists() { return __virtualFs.has(this.path); }
  existsSync() { return __virtualFs.has(this.path); }
  async writeAsString(...__args) {
    const n = (__args.length && __args[__args.length - 1]?.__dartNamed) ? __args.pop() : {};
    const text = String(__args[0] ?? '');
    if (n.mode === FileMode.append) {
      __virtualFs.set(this.path, (__virtualFs.get(this.path) || '') + text);
    } else {
      __virtualFs.set(this.path, text);
    }
    return this;
  }
  async readAsString() {
    if (!__virtualFs.has(this.path)) throw new Error('FileSystemException: Cannot open file: ' + this.path);
    return __virtualFs.get(this.path);
  }
  writeAsStringSync(text) { __virtualFs.set(this.path, String(text)); }
  readAsStringSync() { return __virtualFs.get(this.path) || ''; }
}
const __stdinLines = __DART_STDIN_JSON__;
let __stdinIdx = 0;
const stdin = {
  readLineSync() { return __stdinIdx < __stdinLines.length ? __stdinLines[__stdinIdx++] : null; },
};
const stdout = {
  write(v) { process.stdout.write(__formatDartVal(v)); },
  writeln(v = '') { process.stdout.write(__formatDartVal(v) + '\\n'); },
};
const __dart_io__ = { File, FileMode, stdin, stdout };

// dart:isolate lightweight simulation
class SendPort {
  constructor(cb) { this._cb = cb; }
  send(msg) { this._cb(msg); }
}
class ReceivePort {
  constructor() {
    this._queue = [];
    this._waiters = [];
    this.sendPort = new SendPort((msg) => {
      if (this._waiters.length) this._waiters.shift()(msg);
      else this._queue.push(msg);
    });
  }
  get first() {
    if (this._queue.length) return Promise.resolve(this._queue.shift());
    return new Promise((res) => this._waiters.push(res));
  }
}
const Isolate = {
  async spawn(fn, message) {
    setTimeout(() => fn(message), 5);
    return {};
  },
};

// package:test helpers
function test(name, fn) {
  try {
    const res = fn();
    if (res && typeof res.then === 'function') {
      return res.then(() => console.log('[PASS] ' + name));
    }
    console.log('[PASS] ' + name);
  } catch (err) {
    console.error('[FAIL] ' + name + ': ' + (err?.message || err));
    process.exitCode = 1;
  }
}
function equals(expected) { return expected; }
const isTrue = true;
const isFalse = false;
const isNull = null;
function expect(actual, matcher) {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(matcher);
  if (a !== b) throw new Error('Expected ' + a + ' to equal ' + b);
}
`;

export function transpileDartToNodeJs(
  source: string,
  workspaceFiles?: Record<string, string>,
  stdin?: string
): string {
  const { code, importBindings } = parseTopLevelImportsAndBody(source, workspaceFiles);
  const transpiler = new DartTranspiler(code);
  const bodyJs = transpiler.transpile(code, importBindings);
  const stdinLines = stdin ? stdin.split(/\r?\n/) : [];
  const preamble = DART_RUNTIME_PREAMBLE.replace('__DART_STDIN_JSON__', JSON.stringify(stdinLines));

  return `${preamble}

(async () => {
${bodyJs}

if (typeof main === 'function') {
  await main();
}
})().catch((err) => {
  console.error(err && err.stack ? err.message || String(err) : String(err));
  process.exit(1);
});
`;
}

export function analyzeDartSyntax(source: string): Array<{
  line: number;
  message: string;
  severity: 'Error' | 'Warning' | 'Info';
}> {
  const issues: Array<{ line: number; message: string; severity: 'Error' | 'Warning' | 'Info' }> = [];
  const tokens = tokenizeDart(source);
  const lines = source.split('\n');

  let braceBalance = 0;
  let parenBalance = 0;
  for (const tk of tokens) {
    if (tk.type === 'comment' || tk.type === 'string') continue;
    if (tk.value === '{') braceBalance += 1;
    else if (tk.value === '}') {
      braceBalance -= 1;
      if (braceBalance < 0) {
        issues.push({ line: tk.line, message: 'Unexpected closing brace "}".', severity: 'Error' });
        braceBalance = 0;
      }
    } else if (tk.value === '(') parenBalance += 1;
    else if (tk.value === ')') {
      parenBalance -= 1;
      if (parenBalance < 0) {
        issues.push({ line: tk.line, message: 'Unexpected closing parenthesis ")".', severity: 'Error' });
        parenBalance = 0;
      }
    }
  }
  if (braceBalance > 0) {
    issues.push({ line: Math.max(1, lines.length), message: 'Unclosed block brace "{" detected.', severity: 'Error' });
  }
  if (parenBalance > 0) {
    issues.push({ line: Math.max(1, lines.length), message: 'Unclosed parenthesis "(" detected.', severity: 'Error' });
  }

  // Statement semicolon heuristics
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*') || trimmed.startsWith('@')) {
      return;
    }
    if (
      (trimmed.startsWith('print(') || trimmed.startsWith('return ')) &&
      trimmed.endsWith(')') &&
      !trimmed.endsWith(';')
    ) {
      issues.push({
        line: idx + 1,
        message: "Expected ';' at end of statement.",
        severity: 'Error',
      });
    }
  });

  return issues;
}
