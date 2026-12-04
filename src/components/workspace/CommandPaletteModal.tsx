import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Command, Search, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export interface PaletteCommand {
  id: string;
  category: string;
  label: string;
  shortcut?: string;
  action: () => void;
}

interface CommandPaletteModalProps {
  open: boolean;
  commands: PaletteCommand[];
  onClose: () => void;
}

export function CommandPaletteModal({ open, commands, onClose }: CommandPaletteModalProps) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().replace(/^>\s*/, '').toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filtered.length]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      const target = filtered[selectedIndex];
      onClose();
      target.action();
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
        className="w-full max-w-xl rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
      >
        <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <Command className="w-4 h-4 text-blue-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('ws.commandPalettePlaceholder')}
            className="flex-1 bg-transparent text-xs text-slate-900 dark:text-[#F0F6FC] focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            aria-label="Close Command Palette"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-slate-200/40 dark:divide-slate-800/60">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 inline-flex items-center justify-center gap-2 w-full">
              <Search className="w-3.5 h-3.5" />
              No matching commands
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onClose();
                    cmd.action();
                  }}
                  className={`w-full px-3 py-2 flex items-center justify-between gap-3 text-left text-xs ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                  }`}
                >
                  <span className="truncate">
                    <span
                      className={`font-semibold mr-1.5 ${
                        active ? 'text-blue-100' : 'text-blue-500'
                      }`}
                    >
                      {cmd.category}:
                    </span>
                    {cmd.label}
                  </span>
                  {cmd.shortcut && (
                    <kbd
                      className={`px-1.5 py-0.5 text-[10px] font-mono rounded shrink-0 ${
                        active
                          ? 'bg-blue-700 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {cmd.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
