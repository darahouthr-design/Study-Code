import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Blocks,
  BookOpen,
  Command,
  FileCode2,
  Keyboard,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { getFileBadge } from '../../lib/vscodeExtensionEngine';
import type { ProjectFile } from '../../types/academy';

interface QuickOpenModalProps {
  open: boolean;
  files: ProjectFile[];
  iconThemeId?: string;
  activeExtIds: Set<string>;
  onSelectFile: (fileId: string) => void;
  onClose: () => void;
}

export function QuickOpenModal({
  open,
  files,
  iconThemeId,
  activeExtIds,
  onSelectFile,
  onClose,
}: QuickOpenModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const fileItems = useMemo(
    () => files.filter((f) => f.type === 'file'),
    [files]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return fileItems;
    return fileItems.filter(
      (f) => f.path.toLowerCase().includes(q) || f.name.toLowerCase().includes(q)
    );
  }, [fileItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [filtered.length]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length > 0 ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => (filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      const target = filtered[selectedIdx];
      onClose();
      onSelectFile(target.id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-start justify-center pt-14 px-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="w-full max-w-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
      >
        <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <Search className="w-4 h-4 text-blue-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Go to file by name or path (Ctrl+P)..."
            className="flex-1 bg-transparent text-xs text-slate-900 dark:text-[#F0F6FC] focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="Close Quick Open"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto divide-y divide-slate-200/40 dark:divide-slate-800/60">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No matching files in workspace.
            </div>
          ) : (
            filtered.map((f, idx) => {
              const badge = getFileBadge(f.name, false, iconThemeId, activeExtIds);
              const active = idx === selectedIdx;
              return (
                <button
                  key={f.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => {
                    onClose();
                    onSelectFile(f.id);
                  }}
                  className={`w-full px-3 py-2 flex items-center justify-between gap-3 text-left text-xs ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0 truncate">
                    <span
                      className="text-[9px] font-mono font-bold px-1 rounded shrink-0"
                      style={{
                        color: active ? '#fff' : badge.color,
                        backgroundColor: active ? 'rgba(255,255,255,0.18)' : `${badge.color}1A`,
                      }}
                    >
                      {badge.label}
                    </span>
                    <span className="font-medium truncate">{f.name}</span>
                  </span>
                  <span
                    className={`text-[11px] font-mono truncate ${
                      active ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {f.path}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

interface SaveAsModalProps {
  open: boolean;
  defaultPath: string;
  onConfirm: (newPath: string) => void;
  onClose: () => void;
}

export function SaveAsModal({ open, defaultPath, onConfirm, onClose }: SaveAsModalProps) {
  const [pathValue, setPathValue] = useState(defaultPath);

  useEffect(() => {
    if (open) {
      setPathValue(defaultPath);
    }
  }, [open, defaultPath]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          const trimmed = pathValue.trim().replace(/^\/+/, '');
          if (!trimmed) return;
          onConfirm(trimmed);
        }}
        className="w-full max-w-md rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">Save File As</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="Close Save As"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 space-y-3 text-xs">
          <label className="block space-y-1.5">
            <span className="text-slate-600 dark:text-[#8B949E]">Target workspace path (e.g., lib/utils.dart or src/app.ts):</span>
            <input
              type="text"
              autoFocus
              value={pathValue}
              onChange={(e) => setPathValue(e.target.value)}
              className="w-full px-3 py-2 font-mono text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:border-blue-500"
            />
          </label>
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3.5 py-1.5 font-semibold rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              Save Copy
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

const KEYBOARD_SHORTCUTS: Array<{ category: string; command: string; keys: string }> = [
  { category: 'General', command: 'Show Command Palette', keys: 'Ctrl+Shift+P / F1' },
  { category: 'General', command: 'Quick Open File', keys: 'Ctrl+P' },
  { category: 'General', command: 'Keyboard Shortcuts Reference', keys: 'Ctrl+K Ctrl+S' },
  { category: 'File', command: 'Save Active File', keys: 'Ctrl+S' },
  { category: 'File', command: 'Close Active Editor Tab', keys: 'Ctrl+W' },
  { category: 'Edit', command: 'Undo / Redo', keys: 'Ctrl+Z / Ctrl+Y' },
  { category: 'Edit', command: 'Cut / Copy / Paste', keys: 'Ctrl+X / C / V' },
  { category: 'Edit', command: 'Find / Replace in File', keys: 'Ctrl+F / Ctrl+H' },
  { category: 'Edit', command: 'Find Across Workspace', keys: 'Ctrl+Shift+F' },
  { category: 'Edit', command: 'Toggle Line / Block Comment', keys: 'Ctrl+/ / Shift+Alt+A' },
  { category: 'Edit', command: 'Format Document (Prettier / Dart)', keys: 'Shift+Alt+F' },
  { category: 'Edit', command: 'Go to Line / Column', keys: 'Ctrl+G' },
  { category: 'View', command: 'Toggle Primary Side Bar', keys: 'Ctrl+B' },
  { category: 'View', command: 'Toggle Bottom Panel', keys: 'Ctrl+J' },
  { category: 'View', command: 'Toggle Integrated Terminal', keys: 'Ctrl+`' },
  { category: 'View', command: 'Toggle Word Wrap', keys: 'Alt+Z' },
  { category: 'View', command: 'Zoom In / Zoom Out / Reset', keys: 'Ctrl+= / Ctrl+- / Ctrl+0' },
  { category: 'View', command: 'Explorer / Source Control / Extensions', keys: 'Ctrl+Shift+E / G / X' },
  { category: 'Run', command: 'Run / Start Debugging Active File', keys: 'F5' },
  { category: 'Run', command: 'Stop Active Execution', keys: 'Shift+F5' },
];

export function KeyboardShortcutsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (!open) return;
    setFilter('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const rows = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return KEYBOARD_SHORTCUTS;
    return KEYBOARD_SHORTCUTS.filter(
      (r) =>
        r.category.toLowerCase().includes(q) ||
        r.command.toLowerCase().includes(q) ||
        r.keys.toLowerCase().includes(q)
    );
  }, [filter]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[82vh] flex flex-col rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">
            <Keyboard className="w-4 h-4 text-blue-500" />
            <span>Keyboard Shortcuts</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="Close Keyboard Shortcuts"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 border-b border-slate-200 dark:border-slate-800">
          <input
            type="search"
            autoFocus
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter shortcuts by command or keybinding..."
            className="w-full px-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-200/60 dark:divide-slate-800/70">
          {rows.map((r) => (
            <div
              key={`${r.category}-${r.command}`}
              className="px-4 py-2 flex items-center justify-between gap-4 text-xs hover:bg-slate-50 dark:hover:bg-[#1C2128]"
            >
              <div className="min-w-0 truncate">
                <span className="font-semibold text-blue-500 mr-2">{r.category}</span>
                <span className="text-slate-800 dark:text-slate-200">{r.command}</span>
              </div>
              <kbd className="px-2 py-0.5 text-[11px] font-mono rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-[#0D1117] text-slate-700 dark:text-slate-300 shrink-0 tabular-nums">
                {r.keys}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface WelcomeTourModalProps {
  open: boolean;
  onClose: () => void;
  onNewFile: () => void;
  onQuickOpen: () => void;
  onOpenExtensions: () => void;
  onOpenCommandPalette: () => void;
  onOpenTerminalHelp: () => void;
  onNavigateCourses: () => void;
}

export function WelcomeTourModal({
  open,
  onClose,
  onNewFile,
  onQuickOpen,
  onOpenExtensions,
  onOpenCommandPalette,
  onOpenTerminalHelp,
  onNavigateCourses,
}: WelcomeTourModalProps) {
  if (!open) return null;

  const actions = [
    {
      icon: FileCode2,
      title: 'New File in Workspace',
      desc: 'Create a .dart, .ts, .py, .html, or .cpp file and start coding immediately.',
      onClick: () => {
        onClose();
        onNewFile();
      },
    },
    {
      icon: Search,
      title: 'Quick Open File (Ctrl+P)',
      desc: 'Jump directly to any file inside your active project tree.',
      onClick: () => {
        onClose();
        onQuickOpen();
      },
    },
    {
      icon: Blocks,
      title: 'Browse VS Code Extensions',
      desc: 'Install themes, Prettier, ESLint, Dart analyzer, Live Server, and TODO Tree.',
      onClick: () => {
        onClose();
        onOpenExtensions();
      },
    },
    {
      icon: Command,
      title: 'Command Palette (Ctrl+Shift+P)',
      desc: 'Search and invoke any editor, theme, file, or run action by keyboard.',
      onClick: () => {
        onClose();
        onOpenCommandPalette();
      },
    },
    {
      icon: Terminal,
      title: 'Integrated Terminal & Dart CLI',
      desc: 'Run dart analyze, dart format, dart run, dart pub get, or git status.',
      onClick: () => {
        onClose();
        onOpenTerminalHelp();
      },
    },
    {
      icon: BookOpen,
      title: 'Academy Course Library',
      desc: 'Open interactive lessons across 21 programming tracks including Dart 3.',
      onClick: () => {
        onClose();
        onNavigateCourses();
      },
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-[#F0F6FC]">
              Welcome to VS Code Workspace
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="Close Welcome"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.title}
                type="button"
                onClick={act.onClick}
                className="text-left p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117] hover:border-blue-500/60 transition-colors space-y-1.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  <Icon className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{act.title}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-[#8B949E] leading-relaxed">
                  {act.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AboutWorkspaceModal({
  open,
  installedExtensionsCount,
  onClose,
}: {
  open: boolean;
  installedExtensionsCount: number;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-[#F0F6FC]">
            About VS Code Workspace
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="Close About"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 space-y-3 text-xs text-slate-700 dark:text-slate-300">
          <p className="font-semibold text-sm text-slate-900 dark:text-white">
            Code Master Academy — Web IDE
          </p>
          <div className="p-3 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1117] font-mono text-[11px] space-y-1 tabular-nums">
            <p>Editor Engine: Monaco Editor</p>
            <p>Dart Runtime: Dart SDK 3.6.0 (Sandbox VM)</p>
            <p>Supported Stacks: HTML/CSS/JS, TS, Python, Dart, PHP, Java, C/C++, C#, SQL</p>
            <p>Installed Extensions: {installedExtensionsCount}</p>
            <p>Lead Developer: HOUT DARA (ហួត ដារ៉ា)</p>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
