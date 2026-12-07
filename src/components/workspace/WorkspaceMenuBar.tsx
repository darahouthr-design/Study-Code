import React, { useEffect, useState } from 'react';
import { Check, ChevronRight, Menu, X } from 'lucide-react';
import { VSCODE_EXTENSIONS_CATALOG } from '../../data/vscodeExtensions';
import type { EditorSettings, ProjectFile } from '../../types/academy';

export type WorkspaceMenuGroup = 'file' | 'edit' | 'view' | 'run' | 'extensions' | 'help' | null;
export type SidebarPanelView = 'explorer' | 'search' | 'source' | 'run' | 'extensions' | 'settings';
export type BottomPanelTab = 'terminal' | 'output' | 'problems' | 'debug';

interface MenuItemSpec {
  id: string;
  label: string;
  shortcut?: string;
  checked?: boolean;
  disabled?: boolean;
  danger?: boolean;
  onSelect: () => void;
}

type MenuSectionSpec = MenuItemSpec[];

export interface WorkspaceMenuBarProps {
  openMenu: WorkspaceMenuGroup;
  setOpenMenu: React.Dispatch<React.SetStateAction<WorkspaceMenuGroup>>;
  activeFile: ProjectFile | null;
  openTabsCount: number;
  dirtyCount: number;
  running: boolean;
  showSidebar: boolean;
  showBottomPanel: boolean;
  showStatusBar: boolean;
  showPreview: boolean;
  zenMode: boolean;
  bottomTab: BottomPanelTab;
  editorSettings: EditorSettings;
  installedIds: string[];
  disabledIds: string[];
  // File actions
  onNewFile: () => void;
  onNewFolder: () => void;
  onQuickOpen: () => void;
  onOpenProjectList: () => void;
  onTriggerUpload: () => void;
  onSave: () => void;
  onSaveAs: () => void;
  onSaveAll: () => void;
  onToggleAutoSave: () => void;
  onRevertFile: () => void;
  onCloseEditor: () => void;
  onCloseAllEditors: () => void;
  onSaveSnapshot: () => void;
  onExportZip: () => void;
  // Edit actions
  onUndo: () => void;
  onRedo: () => void;
  onCut: () => void;
  onCopy: () => void;
  onPaste: () => void;
  onFind: () => void;
  onReplace: () => void;
  onFindInFiles: () => void;
  onToggleLineComment: () => void;
  onToggleBlockComment: () => void;
  onFormatDocument: () => void;
  onSelectAll: () => void;
  onGoToLine: () => void;
  // View actions
  onOpenCommandPalette: () => void;
  onOpenSidebarView: (view: SidebarPanelView) => void;
  onToggleSidebar: () => void;
  onToggleBottomPanel: () => void;
  onToggleStatusBar: () => void;
  onTogglePreview: () => void;
  onToggleZenMode: () => void;
  onToggleWordWrap: () => void;
  onToggleMinimap: () => void;
  onToggleIndentGuides: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onOpenBottomTab: (tab: BottomPanelTab) => void;
  // Run actions
  onStartDebugging: () => void;
  onRunWithoutDebugging: () => void;
  onStopExecution: () => void;
  onRestartExecution: () => void;
  onAnalyzeWorkspace: () => void;
  onClearConsole: () => void;
  // Extensions actions
  onOpenExtensionTab: (extId: string) => void;
  onInstallOrEnableExtension: (extId: string) => void;
  // Help actions
  onOpenWelcome: () => void;
  onOpenKeyboardShortcuts: () => void;
  onPrintTerminalHelp: () => void;
  onNavigateCourses: () => void;
  onNavigateDartTrack: () => void;
  onCheckUpdates: () => void;
  onOpenAbout: () => void;
}

const MENU_ORDER: Array<{ id: Exclude<WorkspaceMenuGroup, null>; label: string }> = [
  { id: 'file', label: 'File' },
  { id: 'edit', label: 'Edit' },
  { id: 'view', label: 'View' },
  { id: 'run', label: 'Run' },
  { id: 'extensions', label: 'Extensions' },
  { id: 'help', label: 'Help' },
];

export function WorkspaceMenuBar(props: WorkspaceMenuBarProps) {
  const { openMenu, setOpenMenu } = props;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<Exclude<WorkspaceMenuGroup, null>>('file');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!openMenu) return;
      if (e.key === 'Escape') {
        setOpenMenu(null);
      } else if (e.key === 'ArrowRight') {
        const idx = MENU_ORDER.findIndex((m) => m.id === openMenu);
        const next = MENU_ORDER[(idx + 1) % MENU_ORDER.length];
        setOpenMenu(next.id);
      } else if (e.key === 'ArrowLeft') {
        const idx = MENU_ORDER.findIndex((m) => m.id === openMenu);
        const prev = MENU_ORDER[(idx - 1 + MENU_ORDER.length) % MENU_ORDER.length];
        setOpenMenu(prev.id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [openMenu, setOpenMenu]);

  const installedSet = new Set(props.installedIds);
  const disabledSet = new Set(props.disabledIds);

  const getMenuSections = (group: Exclude<WorkspaceMenuGroup, null>): MenuSectionSpec[] => {
    const hasFile = Boolean(props.activeFile);

    switch (group) {
      case 'file':
        return [
          [
            { id: 'file.newText', label: 'New Text File...', shortcut: 'Ctrl+N', onSelect: props.onNewFile },
            { id: 'file.newFile', label: 'New File in Explorer...', onSelect: props.onNewFile },
            { id: 'file.newFolder', label: 'New Folder...', onSelect: props.onNewFolder },
          ],
          [
            { id: 'file.openFile', label: 'Open File (Quick Open)...', shortcut: 'Ctrl+P', onSelect: props.onQuickOpen },
            { id: 'file.openProject', label: 'Open Folder / Projects...', shortcut: 'Ctrl+K O', onSelect: props.onOpenProjectList },
            { id: 'file.upload', label: 'Upload File from Computer...', onSelect: props.onTriggerUpload },
          ],
          [
            { id: 'file.save', label: 'Save', shortcut: 'Ctrl+S', disabled: !hasFile, onSelect: props.onSave },
            { id: 'file.saveAs', label: 'Save As...', shortcut: 'Ctrl+Shift+S', disabled: !hasFile, onSelect: props.onSaveAs },
            {
              id: 'file.saveAll',
              label: props.dirtyCount > 0 ? `Save All (${props.dirtyCount})` : 'Save All',
              shortcut: 'Ctrl+K S',
              onSelect: props.onSaveAll,
            },
            { id: 'file.snapshot', label: 'Save Project Snapshot', onSelect: props.onSaveSnapshot },
          ],
          [
            {
              id: 'file.autoSave',
              label: 'Auto Save',
              checked: props.editorSettings.autoSave !== false,
              onSelect: props.onToggleAutoSave,
            },
            {
              id: 'file.prefsSettings',
              label: 'Preferences: Settings',
              shortcut: 'Ctrl+,',
              onSelect: () => props.onOpenSidebarView('settings'),
            },
            {
              id: 'file.prefsShortcuts',
              label: 'Preferences: Keyboard Shortcuts',
              shortcut: 'Ctrl+K S',
              onSelect: props.onOpenKeyboardShortcuts,
            },
          ],
          [
            { id: 'file.revert', label: 'Revert File', disabled: !hasFile, onSelect: props.onRevertFile },
            {
              id: 'file.closeEditor',
              label: 'Close Editor',
              shortcut: 'Ctrl+W',
              disabled: props.openTabsCount === 0,
              onSelect: props.onCloseEditor,
            },
            {
              id: 'file.closeAll',
              label: 'Close All Editors',
              disabled: props.openTabsCount === 0,
              onSelect: props.onCloseAllEditors,
            },
            { id: 'file.exportZip', label: 'Export Workspace (.zip)', onSelect: props.onExportZip },
          ],
        ];

      case 'edit':
        return [
          [
            { id: 'edit.undo', label: 'Undo', shortcut: 'Ctrl+Z', disabled: !hasFile, onSelect: props.onUndo },
            { id: 'edit.redo', label: 'Redo', shortcut: 'Ctrl+Y', disabled: !hasFile, onSelect: props.onRedo },
          ],
          [
            { id: 'edit.cut', label: 'Cut', shortcut: 'Ctrl+X', disabled: !hasFile, onSelect: props.onCut },
            { id: 'edit.copy', label: 'Copy', shortcut: 'Ctrl+C', disabled: !hasFile, onSelect: props.onCopy },
            { id: 'edit.paste', label: 'Paste', shortcut: 'Ctrl+V', disabled: !hasFile, onSelect: props.onPaste },
          ],
          [
            { id: 'edit.find', label: 'Find', shortcut: 'Ctrl+F', disabled: !hasFile, onSelect: props.onFind },
            { id: 'edit.replace', label: 'Replace', shortcut: 'Ctrl+H', disabled: !hasFile, onSelect: props.onReplace },
            { id: 'edit.findInFiles', label: 'Find in Files', shortcut: 'Ctrl+Shift+F', onSelect: props.onFindInFiles },
          ],
          [
            {
              id: 'edit.toggleLineComment',
              label: 'Toggle Line Comment',
              shortcut: 'Ctrl+/',
              disabled: !hasFile,
              onSelect: props.onToggleLineComment,
            },
            {
              id: 'edit.toggleBlockComment',
              label: 'Toggle Block Comment',
              shortcut: 'Shift+Alt+A',
              disabled: !hasFile,
              onSelect: props.onToggleBlockComment,
            },
            {
              id: 'edit.format',
              label: 'Format Document',
              shortcut: 'Shift+Alt+F',
              disabled: !hasFile,
              onSelect: props.onFormatDocument,
            },
            {
              id: 'edit.selectAll',
              label: 'Select All',
              shortcut: 'Ctrl+A',
              disabled: !hasFile,
              onSelect: props.onSelectAll,
            },
            {
              id: 'edit.gotoLine',
              label: 'Go to Line/Column...',
              shortcut: 'Ctrl+G',
              disabled: !hasFile,
              onSelect: props.onGoToLine,
            },
          ],
        ];

      case 'view':
        return [
          [
            {
              id: 'view.commandPalette',
              label: 'Command Palette...',
              shortcut: 'Ctrl+Shift+P',
              onSelect: props.onOpenCommandPalette,
            },
            { id: 'view.quickOpen', label: 'Quick Open File...', shortcut: 'Ctrl+P', onSelect: props.onQuickOpen },
          ],
          [
            {
              id: 'view.explorer',
              label: 'Explorer',
              shortcut: 'Ctrl+Shift+E',
              onSelect: () => props.onOpenSidebarView('explorer'),
            },
            {
              id: 'view.search',
              label: 'Search',
              shortcut: 'Ctrl+Shift+F',
              onSelect: () => props.onOpenSidebarView('search'),
            },
            {
              id: 'view.scm',
              label: 'Source Control',
              shortcut: 'Ctrl+Shift+G',
              onSelect: () => props.onOpenSidebarView('source'),
            },
            {
              id: 'view.run',
              label: 'Run and Debug',
              shortcut: 'Ctrl+Shift+D',
              onSelect: () => props.onOpenSidebarView('run'),
            },
            {
              id: 'view.extensions',
              label: 'Extensions',
              shortcut: 'Ctrl+Shift+X',
              onSelect: () => props.onOpenSidebarView('extensions'),
            },
          ],
          [
            {
              id: 'view.sidebar',
              label: 'Appearance: Primary Side Bar',
              shortcut: 'Ctrl+B',
              checked: props.showSidebar,
              onSelect: props.onToggleSidebar,
            },
            {
              id: 'view.panel',
              label: 'Appearance: Bottom Panel',
              shortcut: 'Ctrl+J',
              checked: props.showBottomPanel,
              onSelect: props.onToggleBottomPanel,
            },
            {
              id: 'view.statusBar',
              label: 'Appearance: Status Bar',
              checked: props.showStatusBar,
              onSelect: props.onToggleStatusBar,
            },
            {
              id: 'view.preview',
              label: 'Appearance: Live Web Preview',
              checked: props.showPreview,
              onSelect: props.onTogglePreview,
            },
            {
              id: 'view.zenMode',
              label: 'Appearance: Zen Mode',
              shortcut: 'Ctrl+K Z',
              checked: props.zenMode,
              onSelect: props.onToggleZenMode,
            },
          ],
          [
            {
              id: 'view.wordWrap',
              label: 'Editor: Word Wrap',
              shortcut: 'Alt+Z',
              checked: props.editorSettings.wordWrap === 'on',
              onSelect: props.onToggleWordWrap,
            },
            {
              id: 'view.minimap',
              label: 'Editor: Show Minimap',
              checked: props.editorSettings.minimap,
              onSelect: props.onToggleMinimap,
            },
            {
              id: 'view.indentGuides',
              label: 'Editor: Indent Guides',
              checked: props.editorSettings.indentGuides !== false,
              onSelect: props.onToggleIndentGuides,
            },
            { id: 'view.zoomIn', label: 'Zoom In', shortcut: 'Ctrl+=', onSelect: props.onZoomIn },
            { id: 'view.zoomOut', label: 'Zoom Out', shortcut: 'Ctrl+-', onSelect: props.onZoomOut },
            { id: 'view.zoomReset', label: 'Reset Zoom', shortcut: 'Ctrl+0', onSelect: props.onResetZoom },
          ],
          [
            {
              id: 'view.terminal',
              label: 'Terminal',
              shortcut: 'Ctrl+`',
              checked: props.showBottomPanel && props.bottomTab === 'terminal',
              onSelect: () => props.onOpenBottomTab('terminal'),
            },
            {
              id: 'view.output',
              label: 'Output',
              checked: props.showBottomPanel && props.bottomTab === 'output',
              onSelect: () => props.onOpenBottomTab('output'),
            },
            {
              id: 'view.problems',
              label: 'Problems',
              shortcut: 'Ctrl+Shift+M',
              checked: props.showBottomPanel && props.bottomTab === 'problems',
              onSelect: () => props.onOpenBottomTab('problems'),
            },
            {
              id: 'view.debugConsole',
              label: 'Debug Console',
              checked: props.showBottomPanel && props.bottomTab === 'debug',
              onSelect: () => props.onOpenBottomTab('debug'),
            },
          ],
        ];

      case 'run':
        return [
          [
            {
              id: 'run.startDebug',
              label: 'Start Debugging',
              shortcut: 'F5',
              disabled: !hasFile,
              onSelect: props.onStartDebugging,
            },
            {
              id: 'run.withoutDebug',
              label: 'Run Without Debugging',
              shortcut: 'Ctrl+F5',
              disabled: !hasFile,
              onSelect: props.onRunWithoutDebugging,
            },
            {
              id: 'run.stop',
              label: 'Stop Execution',
              shortcut: 'Shift+F5',
              disabled: !props.running,
              danger: props.running,
              onSelect: props.onStopExecution,
            },
            {
              id: 'run.restart',
              label: 'Restart Execution',
              shortcut: 'Ctrl+Shift+F5',
              disabled: !hasFile,
              onSelect: props.onRestartExecution,
            },
          ],
          [
            {
              id: 'run.analyze',
              label: 'Analyze Workspace Diagnostics',
              onSelect: props.onAnalyzeWorkspace,
            },
            {
              id: 'run.livePreview',
              label: 'Live Browser Preview (Go Live)',
              checked: props.showPreview,
              onSelect: props.onTogglePreview,
            },
          ],
          [
            {
              id: 'run.config',
              label: 'Open Run & Debug Panel (stdin)',
              shortcut: 'Ctrl+Shift+D',
              onSelect: () => props.onOpenSidebarView('run'),
            },
            {
              id: 'run.clearConsole',
              label: 'Clear Output & Terminal Console',
              onSelect: props.onClearConsole,
            },
          ],
        ];

      case 'extensions': {
        const quickIds = [
          'dart-code.dart-code',
          'esbenp.prettier-vscode',
          'dbaeumer.vscode-eslint',
          'pkief.material-icon-theme',
          'dracula-official.theme-dracula',
          'ritwickdey.liveserver',
          'eamodio.gitlens',
          'gruntfuggly.todo-tree',
        ];
        const quickItems: MenuItemSpec[] = quickIds
          .map((id) => VSCODE_EXTENSIONS_CATALOG.find((e) => e.id === id))
          .filter((ext): ext is NonNullable<typeof ext> => Boolean(ext))
          .map((ext) => {
            const active = installedSet.has(ext.id) && !disabledSet.has(ext.id);
            return {
              id: `ext.quick.${ext.id}`,
              label: `${ext.displayName}`,
              checked: active,
              onSelect: () => props.onInstallOrEnableExtension(ext.id),
            };
          });

        return [
          [
            {
              id: 'ext.marketplace',
              label: 'Extensions Marketplace',
              shortcut: 'Ctrl+Shift+X',
              onSelect: () => props.onOpenSidebarView('extensions'),
            },
            {
              id: 'ext.dart',
              label: 'Dart 3 Language Support Details',
              onSelect: () => props.onOpenExtensionTab('dart-code.dart-code'),
            },
            {
              id: 'ext.prettier',
              label: 'Prettier Code Formatter Details',
              onSelect: () => props.onOpenExtensionTab('esbenp.prettier-vscode'),
            },
          ],
          quickItems,
          [
            {
              id: 'ext.palette',
              label: 'Install Extensions via Command Palette...',
              onSelect: props.onOpenCommandPalette,
            },
          ],
        ];
      }

      case 'help':
        return [
          [
            { id: 'help.welcome', label: 'Welcome & Quick Start', onSelect: props.onOpenWelcome },
            {
              id: 'help.commands',
              label: 'Show All Commands',
              shortcut: 'Ctrl+Shift+P',
              onSelect: props.onOpenCommandPalette,
            },
            {
              id: 'help.shortcuts',
              label: 'Keyboard Shortcuts Reference',
              shortcut: 'Ctrl+K S',
              onSelect: props.onOpenKeyboardShortcuts,
            },
          ],
          [
            {
              id: 'help.terminal',
              label: 'Interactive Terminal Commands',
              onSelect: props.onPrintTerminalHelp,
            },
            {
              id: 'help.courses',
              label: 'Academy Course Library',
              onSelect: props.onNavigateCourses,
            },
            {
              id: 'help.dartTrack',
              label: 'Dart 3 Complete Curriculum',
              onSelect: props.onNavigateDartTrack,
            },
          ],
          [
            { id: 'help.updates', label: 'Check Runtime Status...', onSelect: props.onCheckUpdates },
            { id: 'help.about', label: 'About VS Code Workspace', onSelect: props.onOpenAbout },
          ],
        ];
    }
  };

  const renderSectionedItems = (sections: MenuSectionSpec[], closeAfter: () => void) => (
    <div className="py-1">
      {sections.map((section, sIdx) => (
        <React.Fragment key={sIdx}>
          {sIdx > 0 && (
            <div className="my-1 border-t border-slate-200 dark:border-slate-700/80" />
          )}
          {section.map((item) => (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                if (item.disabled) return;
                closeAfter();
                item.onSelect();
              }}
              className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between gap-4 transition-colors ${
                item.disabled
                  ? 'opacity-40 cursor-not-allowed text-slate-400 dark:text-slate-500'
                  : item.danger
                  ? 'text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-blue-600 hover:text-white'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0 truncate">
                <span className="w-3.5 h-3.5 inline-flex items-center justify-center shrink-0">
                  {item.checked && <Check className="w-3 h-3" />}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.shortcut && (
                <span className="text-[10px] font-mono opacity-65 shrink-0 tabular-nums">
                  {item.shortcut}
                </span>
              )}
            </button>
          ))}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <>
      {/* Desktop Classic VS Code Menu Bar */}
      <nav
        aria-label="VS Code Menu Bar"
        className="hidden md:flex items-center gap-0.5 text-xs text-slate-700 dark:text-slate-300 relative"
      >
        {MENU_ORDER.map((m) => {
          const isOpen = openMenu === m.id;
          return (
            <div key={m.id} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setOpenMenu((prev) => (prev === m.id ? null : m.id))}
                onMouseEnter={() => {
                  if (openMenu && openMenu !== m.id) {
                    setOpenMenu(m.id);
                  }
                }}
                className={`px-2 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                  isOpen
                    ? 'bg-slate-200 dark:bg-[#21262D] text-slate-900 dark:text-white font-medium'
                    : 'hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                }`}
              >
                {m.label}
              </button>

              {isOpen && (
                <div
                  role="menu"
                  aria-label={`${m.label} Menu`}
                  className="absolute left-0 top-full mt-1 w-72 max-h-[75vh] overflow-y-auto rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1C2128] shadow-2xl z-50"
                >
                  {renderSectionedItems(getMenuSections(m.id), () => setOpenMenu(null))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Mobile Compact Menu Trigger */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open Workspace Menu"
          className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1117] text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0"
        >
          <Menu className="w-3.5 h-3.5" />
          <span>Menu</span>
        </button>

        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex flex-col justify-end sm:items-center sm:justify-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-md max-h-[82vh] flex flex-col rounded-t-xl sm:rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#161B22] shadow-2xl overflow-hidden"
            >
              <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  VS Code Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  aria-label="Close Menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 px-2 py-1.5 border-b border-slate-200 dark:border-slate-800 overflow-x-auto bg-slate-50 dark:bg-[#0D1117]">
                {MENU_ORDER.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMobileTab(m.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
                      mobileTab === m.id
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#1C2128]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto">
                {renderSectionedItems(getMenuSections(mobileTab), () => setMobileMenuOpen(false))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Unused icon import safeguard */}
      <span className="hidden" aria-hidden="true">
        <ChevronRight className="w-0 h-0" />
      </span>
    </>
  );
}
