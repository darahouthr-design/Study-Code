import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Editor, { type OnMount } from '@monaco-editor/react';
import type * as MonacoType from 'monaco-editor';
import JSZip from 'jszip';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  AlertCircle,
  AlertTriangle,
  Blocks,
  BugPlay,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Command,
  Download,
  Edit3,
  Eye,
  FileCode2,
  FilePlus,
  Folder,
  FolderOpen,
  FolderPlus,
  GitBranch,
  History,
  Info,
  ListTodo,
  Menu,
  PanelBottom,
  Play,
  Radio,
  Redo2,
  Save,
  Search,
  Settings,
  Sliders,
  Square,
  Terminal,
  Trash2,
  Undo2,
  Upload,
  Wand2,
  X,
} from 'lucide-react';
import { readApiJson } from '../../lib/api';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { DEFAULT_EDITOR_SETTINGS, useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { LanguageToggle } from '../../components/ui/LanguageToggle';
import { ExtensionsSidebar } from '../../components/workspace/ExtensionsSidebar';
import { ExtensionDetailView } from '../../components/workspace/ExtensionDetailView';
import {
  CommandPaletteModal,
  type PaletteCommand,
} from '../../components/workspace/CommandPaletteModal';
import {
  WorkspaceMenuBar,
  type WorkspaceMenuGroup,
} from '../../components/workspace/WorkspaceMenuBar';
import {
  AboutWorkspaceModal,
  KeyboardShortcutsModal,
  QuickOpenModal,
  SaveAsModal,
  WelcomeTourModal,
} from '../../components/workspace/WorkspaceDialogs';
import { getExtensionById, VSCODE_EXTENSIONS_CATALOG } from '../../data/vscodeExtensions';
import {
  applyExtensionDecorations,
  defineExtensionThemes,
  formatCodeWithExtensions,
  getFileBadge,
  getInstalledThemeOptions,
  handleAutoCloseTagInput,
  registerExtensionCompletionProviders,
  resolveActiveTheme,
  runExtensionDiagnostics,
  scanWorkspaceTodos,
  type WorkspaceDiagnostic,
} from '../../lib/vscodeExtensionEngine';
import type { EditorSettings, ProjectFile, ProjectVersion } from '../../types/academy';

type SidebarView = 'explorer' | 'search' | 'source' | 'run' | 'extensions' | 'settings';
type BottomTab = 'terminal' | 'output' | 'problems' | 'debug';
type SaveStatus = 'Saved' | 'Saving...' | 'Save Failed' | 'Unsaved';
type MenuGroup = WorkspaceMenuGroup;

const EXT_TAB_PREFIX = 'ext:';

function detectLanguage(filename: string): string {
  const lower = filename.toLowerCase();
  if (lower === '.fvmrc' || lower.endsWith('/.fvmrc')) return 'json';
  if (lower === '.gitignore' || lower.endsWith('/.gitignore')) return 'plaintext';
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const map: Record<string, string> = {
    html: 'html',
    htm: 'html',
    css: 'css',
    js: 'javascript',
    jsx: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    py: 'python',
    dart: 'dart',
    yaml: 'yaml',
    yml: 'yaml',
    json: 'json',
    php: 'php',
    sql: 'sql',
    java: 'java',
    c: 'c',
    cpp: 'cpp',
    cc: 'cpp',
    cs: 'csharp',
    md: 'markdown',
  };
  return map[ext] || 'plaintext';
}

interface TreeNode {
  name: string;
  path: string;
  isFolder: boolean;
  file?: ProjectFile;
  children: TreeNode[];
}

function buildExplorerTree(files: ProjectFile[]): TreeNode[] {
  const root: TreeNode[] = [];

  const ensureFolder = (nodes: TreeNode[], name: string, fullPath: string): TreeNode => {
    let existing = nodes.find((n) => n.isFolder && n.name === name);
    if (!existing) {
      existing = { name, path: fullPath, isFolder: true, children: [] };
      nodes.push(existing);
    }
    return existing;
  };

  for (const file of files) {
    const parts = file.path.split('/').filter(Boolean);
    if (parts.length === 0) continue;

    let currentLevel = root;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const currentPath = parts.slice(0, i + 1).join('/');
      const isLast = i === parts.length - 1;

      if (!isLast || file.type === 'folder') {
        const folderNode = ensureFolder(currentLevel, part, currentPath);
        if (isLast && file.type === 'folder') {
          folderNode.file = file;
        }
        currentLevel = folderNode.children;
      } else {
        currentLevel.push({
          name: part,
          path: file.path,
          isFolder: false,
          file,
          children: [],
        });
      }
    }
  }

  const sortNodes = (nodes: TreeNode[]) => {
    nodes.sort((a, b) => {
      if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    for (const node of nodes) {
      if (node.children.length > 0) sortNodes(node.children);
    }
  };
  sortNodes(root);
  return root;
}

export function WorkspacePage() {
  const { projectId } = useParams<{ projectId?: string }>();
  const navigate = useNavigate();
  const { firebaseUser, profile, isVerified, updateUserProfile } = useAuth();
  const { projects, createProject, pushToast } = useAcademy();
  const { t } = useLanguage();
  const { theme } = useTheme();

  const activeProject = useMemo(
    () => projects.find((p) => p.id === projectId) || projects[0] || null,
    [projects, projectId]
  );

  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [openTabIds, setOpenTabIds] = useState<string[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [draftContents, setDraftContents] = useState<Record<string, string>>({});
  const [dirtyIds, setDirtyIds] = useState<Set<string>>(new Set());
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('Saved');

  const [sidebarView, setSidebarView] = useState<SidebarView>('explorer');
  const [mobilePanel, setMobilePanel] = useState<'editor' | 'files' | 'output'>('editor');
  const [showSidebarDesktop, setShowSidebarDesktop] = useState(true);
  const [showBottomPanel, setShowBottomPanel] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(true);
  const [zenMode, setZenMode] = useState(false);
  const [bottomTab, setBottomTab] = useState<BottomTab>('output');
  const [showPreview, setShowPreview] = useState(false);
  const [liveServerRunning, setLiveServerRunning] = useState(false);

  const [openMenu, setOpenMenu] = useState<MenuGroup>(null);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showQuickOpen, setShowQuickOpen] = useState(false);
  const [showSaveAsModal, setShowSaveAsModal] = useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);

  const [collapsedFolders, setCollapsedFolders] = useState<Set<string>>(new Set());
  const [showExplorerFiles, setShowExplorerFiles] = useState(true);
  const [showTodoSection, setShowTodoSection] = useState(true);
  const [newNodeType, setNewNodeType] = useState<'file' | 'folder' | null>(null);
  const [newNodeName, setNewNodeName] = useState('');
  const [renamingFileId, setRenamingFileId] = useState<string | null>(null);
  const [renameFilePath, setRenameFilePath] = useState('');
  const [versions, setVersions] = useState<ProjectVersion[]>([]);
  const [showVersions, setShowVersions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [editorSettings, setEditorSettings] = useState<EditorSettings>(() => {
    const localKey = firebaseUser ? `cma_vscode_settings_${firebaseUser.uid}` : null;
    let localParsed: Partial<EditorSettings> = {};
    if (localKey) {
      try {
        const raw = localStorage.getItem(localKey);
        if (raw) localParsed = JSON.parse(raw) as Partial<EditorSettings>;
      } catch {
        // Ignore malformed local storage
      }
    }
    return {
      ...DEFAULT_EDITOR_SETTINGS,
      ...(profile?.editorSettings || {}),
      ...localParsed,
      theme: theme === 'dark' ? 'vs-dark' : 'light',
    };
  });

  const [running, setRunning] = useState(false);
  const [stdinValue, setStdinValue] = useState('');
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [terminalLines, setTerminalLines] = useState<string[]>([
    'Visual Studio Code Integrated Terminal — Code Master Academy',
    'Type "help", "ls", "dart run", "fvm list", "fvm flutter doctor", or "clear".',
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [fvmInstalledSdks, setFvmInstalledSdks] = useState<string[]>(['3.19.6', '3.24.5', '3.27.4']);
  const [fvmGlobalSdk, setFvmGlobalSdk] = useState<string>('3.27.4');
  const [monacoMarkers, setMonacoMarkers] = useState<WorkspaceDiagnostic[]>([]);
  const [debugInfo, setDebugInfo] = useState<string>('Ready. Click Run or F5 to execute the active file.');
  const [cursorPos, setCursorPos] = useState<{ line: number; column: number }>({
    line: 1,
    column: 1,
  });

  const editorRef = useRef<MonacoType.editor.IStandaloneCodeEditor | null>(null);
  const monacoRef = useRef<typeof MonacoType | null>(null);
  const decorationsRef = useRef<MonacoType.editor.IEditorDecorationsCollection | null>(null);
  const completionDisposablesRef = useRef<MonacoType.IDisposable[]>([]);
  const isApplyingExtEditRef = useRef(false);
  const saveTimerRef = useRef<number | null>(null);
  const settingsSyncTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const menuBarRef = useRef<HTMLDivElement | null>(null);
  const menuUploadInputRef = useRef<HTMLInputElement | null>(null);
  const searchSidebarInputRef = useRef<HTMLInputElement | null>(null);

  // Installed & active extension IDs
  const installedIds = useMemo(
    () => editorSettings.installedExtensions ?? DEFAULT_EDITOR_SETTINGS.installedExtensions ?? [],
    [editorSettings.installedExtensions]
  );
  const disabledIds = useMemo(
    () => editorSettings.disabledExtensions ?? DEFAULT_EDITOR_SETTINGS.disabledExtensions ?? [],
    [editorSettings.disabledExtensions]
  );
  const activeExtIds = useMemo(() => {
    const disabledSet = new Set(disabledIds);
    return new Set(installedIds.filter((id) => !disabledSet.has(id)));
  }, [installedIds, disabledIds]);

  const activeExtIdsRef = useRef<Set<string>>(activeExtIds);
  activeExtIdsRef.current = activeExtIds;

  const filesRef = useRef<ProjectFile[]>(files);
  filesRef.current = files;

  const editorSettingsRef = useRef<EditorSettings>(editorSettings);
  editorSettingsRef.current = editorSettings;

  // Hydrate settings when profile loads
  useEffect(() => {
    if (!profile?.editorSettings) return;
    setEditorSettings((prev) => ({
      ...DEFAULT_EDITOR_SETTINGS,
      ...profile.editorSettings,
      installedExtensions:
        profile.editorSettings?.installedExtensions ??
        prev.installedExtensions ??
        DEFAULT_EDITOR_SETTINGS.installedExtensions,
      disabledExtensions:
        profile.editorSettings?.disabledExtensions ??
        prev.disabledExtensions ??
        DEFAULT_EDITOR_SETTINGS.disabledExtensions,
    }));
  }, [profile?.editorSettings]);

  const persistEditorSettings = useCallback(
    (updater: (prev: EditorSettings) => EditorSettings, immediateCloud = false) => {
      setEditorSettings((prev) => {
        const next = updater(prev);
        if (firebaseUser) {
          try {
            localStorage.setItem(
              `cma_vscode_settings_${firebaseUser.uid}`,
              JSON.stringify(next)
            );
          } catch {
            // Ignore storage quota errors
          }
          if (settingsSyncTimerRef.current) {
            window.clearTimeout(settingsSyncTimerRef.current);
          }
          const delay = immediateCloud ? 50 : 500;
          settingsSyncTimerRef.current = window.setTimeout(() => {
            updateUserProfile({ editorSettings: next }).catch(() => {});
          }, delay);
        }
        return next;
      });
    },
    [firebaseUser, updateUserProfile]
  );

  // Active Color Theme resolution
  const activeThemeResolution = useMemo(
    () =>
      resolveActiveTheme(
        editorSettings.colorThemeId,
        activeExtIds,
        editorSettings.theme === 'light' ? 'light' : 'vs-dark'
      ),
    [editorSettings.colorThemeId, activeExtIds, editorSettings.theme]
  );

  const activeThemeSpec = activeThemeResolution.themeSpec;

  const installedThemeOptions = useMemo(
    () => getInstalledThemeOptions(installedIds, disabledIds),
    [installedIds, disabledIds]
  );

  // Close menu dropdowns on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, []);

  // Global keyboard shortcuts (VS Code standard bindings)
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();

      if ((mod && e.shiftKey && key === 'p') || e.key === 'F1') {
        e.preventDefault();
        setShowCommandPalette((v) => !v);
        return;
      }
      if (mod && !e.shiftKey && key === 'p') {
        e.preventDefault();
        setShowQuickOpen((v) => !v);
        return;
      }
      if (mod && !e.shiftKey && key === 'b') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop((s) => !s);
        return;
      }
      if (mod && !e.shiftKey && key === 'j') {
        e.preventDefault();
        setZenMode(false);
        setShowBottomPanel((b) => !b);
        return;
      }
      if (mod && (e.key === '`' || e.code === 'Backquote')) {
        e.preventDefault();
        setZenMode(false);
        setShowBottomPanel(true);
        setBottomTab('terminal');
        return;
      }
      if (mod && e.shiftKey && key === 'e') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop(true);
        setSidebarView('explorer');
        return;
      }
      if (mod && e.shiftKey && key === 'f') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop(true);
        setSidebarView('search');
        window.setTimeout(() => searchSidebarInputRef.current?.focus(), 40);
        return;
      }
      if (mod && e.shiftKey && key === 'g') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop(true);
        setSidebarView('source');
        return;
      }
      if (mod && e.shiftKey && key === 'd') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop(true);
        setSidebarView('run');
        return;
      }
      if (mod && e.shiftKey && key === 'x') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop(true);
        setSidebarView('extensions');
        return;
      }
      if (mod && e.shiftKey && key === 'm') {
        e.preventDefault();
        setZenMode(false);
        setShowBottomPanel(true);
        setBottomTab('problems');
        return;
      }
      if (e.altKey && !mod && key === 'z') {
        e.preventDefault();
        persistEditorSettings((s) => ({
          ...s,
          wordWrap: s.wordWrap === 'on' ? 'off' : 'on',
        }));
        return;
      }
      if (mod && key === ',') {
        e.preventDefault();
        setZenMode(false);
        setShowSidebarDesktop(true);
        setSidebarView('settings');
        return;
      }
      if (e.key === 'Escape' && zenMode && !openMenu && !showCommandPalette && !showQuickOpen) {
        setZenMode(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [persistEditorSettings, zenMode, openMenu, showCommandPalette, showQuickOpen]);

  // Dispose completion providers on unmount
  useEffect(() => {
    return () => {
      completionDisposablesRef.current.forEach((d) => d.dispose());
      completionDisposablesRef.current = [];
    };
  }, []);

  // Listen for sandboxed iframe console logs
  useEffect(() => {
    const handleConsole = (event: MessageEvent) => {
      if (event.data && event.data.__cmaWorkspaceConsole === true) {
        const prefix =
          event.data.level === 'error'
            ? '[error]'
            : event.data.level === 'warn'
            ? '[warn]'
            : '[log]';
        setOutputLines((prev) => [...prev.slice(-100), `${prefix} ${String(event.data.text ?? '')}`]);
      }
    };
    window.addEventListener('message', handleConsole);
    return () => window.removeEventListener('message', handleConsole);
  }, []);

  // Subscribe to active project's files & snapshots
  useEffect(() => {
    if (!activeProject || !firebaseUser || !isVerified) {
      setFiles([]);
      setOpenTabIds([]);
      setActiveTabId(null);
      return;
    }

    const unsub = onSnapshot(
      query(
        collection(db, 'projects', activeProject.id, 'files'),
        where('ownerId', '==', firebaseUser.uid)
      ),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectFile);
        list.sort((a, b) => {
          if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
          return a.path.localeCompare(b.path);
        });
        setFiles(list);

        const firstFile = list.find((f) => f.type === 'file');
        setOpenTabIds((prev) => {
          const valid = prev.filter(
            (id) => id.startsWith(EXT_TAB_PREFIX) || list.some((f) => f.id === id)
          );
          if (valid.length === 0 && firstFile) return [firstFile.id];
          return valid;
        });
        setActiveTabId((prev) => {
          if (prev && (prev.startsWith(EXT_TAB_PREFIX) || list.some((f) => f.id === prev))) {
            return prev;
          }
          return firstFile?.id || null;
        });
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `projects/${activeProject.id}/files`)
    );

    const unsubVersions = onSnapshot(
      query(
        collection(db, 'projects', activeProject.id, 'versions'),
        where('ownerId', '==', firebaseUser.uid)
      ),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectVersion);
        list.sort((a, b) => {
          const aMs = (a.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          const bMs = (b.createdAt as { toMillis?: () => number } | undefined)?.toMillis?.() ?? 0;
          return bMs - aMs;
        });
        setVersions(list);
      },
      () => {}
    );

    return () => {
      unsub();
      unsubVersions();
    };
  }, [activeProject?.id, firebaseUser, isVerified]);

  const activeExtensionId = activeTabId?.startsWith(EXT_TAB_PREFIX)
    ? activeTabId.slice(EXT_TAB_PREFIX.length)
    : null;

  const activeExtension = useMemo(
    () => (activeExtensionId ? getExtensionById(activeExtensionId) || null : null),
    [activeExtensionId]
  );

  const activeFile = useMemo(
    () => (!activeExtensionId ? files.find((f) => f.id === activeTabId) || null : null),
    [files, activeTabId, activeExtensionId]
  );

  const activeFileRef = useRef<ProjectFile | null>(activeFile);
  activeFileRef.current = activeFile;

  const getFileContent = useCallback(
    (file: ProjectFile) => {
      return draftContents[file.id] !== undefined ? draftContents[file.id] : file.content;
    },
    [draftContents]
  );

  const explorerTree = useMemo(() => buildExplorerTree(files), [files]);

  const todoItems = useMemo(() => {
    if (!activeExtIds.has('gruntfuggly.todo-tree')) return [];
    return scanWorkspaceTodos(files, getFileContent);
  }, [activeExtIds, files, getFileContent]);

  // Run extension diagnostics on active file
  const extensionDiagnostics = useMemo(() => {
    if (!activeFile) return [];
    return runExtensionDiagnostics(
      getFileContent(activeFile),
      activeFile.language,
      activeFile.path,
      activeExtIds
    );
  }, [activeFile, getFileContent, activeExtIds]);

  const combinedProblems = useMemo(() => {
    const merged: WorkspaceDiagnostic[] = [...monacoMarkers, ...extensionDiagnostics];
    return merged.slice(0, 80);
  }, [monacoMarkers, extensionDiagnostics]);

  const errorCount = useMemo(
    () => combinedProblems.filter((p) => p.severity === 'Error').length,
    [combinedProblems]
  );
  const warningCount = useMemo(
    () => combinedProblems.filter((p) => p.severity !== 'Error').length,
    [combinedProblems]
  );

  // Sync Monaco markers & inline decorations whenever active file/code/extensions change
  useEffect(() => {
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    if (!editor || !monaco || !activeFile) return;
    const code = getFileContent(activeFile);

    // Apply custom extension markers cleanly on dedicated owner
    const model = editor.getModel();
    if (model) {
      monaco.editor.setModelMarkers(
        model,
        'cma-extensions',
        extensionDiagnostics.map((d) => ({
          startLineNumber: d.line,
          startColumn: d.column,
          endLineNumber: d.line,
          endColumn: Math.max(d.column + 1, d.endColumn),
          message: d.message,
          severity:
            d.severity === 'Error'
              ? monaco.MarkerSeverity.Error
              : d.severity === 'Warning'
              ? monaco.MarkerSeverity.Warning
              : monaco.MarkerSeverity.Info,
          source: d.source,
        }))
      );
    }

    applyExtensionDecorations(
      editor,
      monaco,
      decorationsRef,
      code,
      activeFile.language,
      extensionDiagnostics,
      activeExtIds
    );
  }, [activeFile, draftContents, extensionDiagnostics, activeExtIds, getFileContent]);

  // Apply active theme dynamically to Monaco
  useEffect(() => {
    if (!monacoRef.current) return;
    defineExtensionThemes(monacoRef.current);
    monacoRef.current.editor.setTheme(activeThemeResolution.monacoThemeName);
  }, [activeThemeResolution.monacoThemeName]);

  const openFileTab = useCallback((fileId: string) => {
    setOpenTabIds((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]));
    setActiveTabId(fileId);
    setMobilePanel('editor');
  }, []);

  const openExtensionTab = useCallback((extId: string) => {
    const tabId = `${EXT_TAB_PREFIX}${extId}`;
    setOpenTabIds((prev) => (prev.includes(tabId) ? prev : [...prev, tabId]));
    setActiveTabId(tabId);
    setMobilePanel('editor');
  }, []);

  const jumpToFileLine = useCallback(
    (fileId: string, line: number, column = 1) => {
      openFileTab(fileId);
      window.setTimeout(() => {
        const editor = editorRef.current;
        if (editor) {
          editor.revealLineInCenter(line);
          editor.setPosition({ lineNumber: line, column });
          editor.focus();
        }
      }, 60);
    },
    [openFileTab]
  );

  // Extension Actions
  const handleInstallExtension = useCallback(
    (extId: string) => {
      const ext = getExtensionById(extId);
      if (!ext) return;
      persistEditorSettings((prev) => {
        const current = prev.installedExtensions ?? [];
        const disabled = prev.disabledExtensions ?? [];
        const nextInstalled = current.includes(extId) ? current : [...current, extId];
        const nextDisabled = disabled.filter((id) => id !== extId);
        return {
          ...prev,
          installedExtensions: nextInstalled,
          disabledExtensions: nextDisabled,
          colorThemeId: ext.themeSpec ? ext.themeSpec.id : prev.colorThemeId,
          iconThemeId: ext.isIconTheme ? ext.id : prev.iconThemeId,
        };
      }, true);
      pushToast({
        title: `${ext.displayName} installed`,
        description: ext.themeSpec ? 'Theme applied automatically.' : undefined,
        variant: 'success',
      });
    },
    [persistEditorSettings, pushToast]
  );

  const handleUninstallExtension = useCallback(
    (extId: string) => {
      const ext = getExtensionById(extId);
      persistEditorSettings((prev) => {
        const nextInstalled = (prev.installedExtensions ?? []).filter((id) => id !== extId);
        const nextDisabled = (prev.disabledExtensions ?? []).filter((id) => id !== extId);
        const nextColorTheme =
          ext?.themeSpec && prev.colorThemeId === ext.themeSpec.id
            ? 'default-dark'
            : prev.colorThemeId;
        const nextIconTheme =
          ext?.isIconTheme && prev.iconThemeId === extId ? 'none' : prev.iconThemeId;
        return {
          ...prev,
          installedExtensions: nextInstalled,
          disabledExtensions: nextDisabled,
          colorThemeId: nextColorTheme,
          iconThemeId: nextIconTheme,
        };
      }, true);
      pushToast({
        title: `${ext?.displayName || extId} uninstalled`,
        variant: 'info',
      });
    },
    [persistEditorSettings, pushToast]
  );

  const handleToggleDisableExtension = useCallback(
    (extId: string) => {
      const ext = getExtensionById(extId);
      persistEditorSettings((prev) => {
        const disabled = prev.disabledExtensions ?? [];
        const isDisabled = disabled.includes(extId);
        const nextDisabled = isDisabled
          ? disabled.filter((id) => id !== extId)
          : [...disabled, extId];
        return { ...prev, disabledExtensions: nextDisabled };
      }, true);
      pushToast({
        title: `${ext?.displayName || extId} updated`,
        variant: 'info',
      });
    },
    [persistEditorSettings, pushToast]
  );

  const handleApplyColorTheme = useCallback(
    (themeId: string) => {
      persistEditorSettings(
        (prev) => ({
          ...prev,
          colorThemeId: themeId,
          theme: themeId === 'default-light' ? 'light' : 'vs-dark',
        }),
        true
      );
      pushToast({ title: `Color Theme: ${themeId}`, variant: 'success' });
    },
    [persistEditorSettings, pushToast]
  );

  const handleApplyIconTheme = useCallback(
    (iconThemeId: string) => {
      persistEditorSettings((prev) => ({ ...prev, iconThemeId }), true);
      pushToast({ title: 'File Icon Theme updated', variant: 'success' });
    },
    [persistEditorSettings, pushToast]
  );

  const saveFileById = useCallback(
    async (fileId: string, contentOverride?: string) => {
      if (!activeProject || !firebaseUser) return;
      const target = filesRef.current.find((f) => f.id === fileId);
      if (!target) return;
      const contentToSave =
        contentOverride !== undefined
          ? contentOverride
          : draftContents[fileId] !== undefined
          ? draftContents[fileId]
          : target.content;

      setSaveStatus('Saving...');
      try {
        await updateDoc(doc(db, 'projects', activeProject.id, 'files', fileId), {
          content: contentToSave,
          updatedAt: serverTimestamp(),
        });
        await updateDoc(doc(db, 'projects', activeProject.id), {
          updatedAt: serverTimestamp(),
        });
        setDirtyIds((prev) => {
          const next = new Set(prev);
          next.delete(fileId);
          return next;
        });
        setSaveStatus('Saved');
      } catch (err) {
        setSaveStatus('Save Failed');
        handleFirestoreError(err, OperationType.UPDATE, `projects/${activeProject.id}/files/${fileId}`);
      }
    },
    [activeProject, firebaseUser, draftContents]
  );

  const formatActiveDocument = useCallback(() => {
    const file = activeFileRef.current;
    if (!file) return;
    const editor = editorRef.current;
    const currentText = editor ? editor.getValue() : getFileContent(file);
    const formatted = formatCodeWithExtensions(
      currentText,
      file.language,
      editorSettingsRef.current.tabSize
    );
    if (formatted !== currentText) {
      if (editor) {
        isApplyingExtEditRef.current = true;
        editor.setValue(formatted);
        isApplyingExtEditRef.current = false;
      }
      setDraftContents((prev) => ({ ...prev, [file.id]: formatted }));
      setDirtyIds((prev) => new Set(prev).add(file.id));
    }
    pushToast({
      title: activeExtIdsRef.current.has('esbenp.prettier-vscode')
        ? 'Formatted with Prettier'
        : 'Document Formatted',
      variant: 'success',
    });
  }, [getFileContent, pushToast]);

  const saveAllFiles = useCallback(async () => {
    const ids = Array.from(dirtyIds);
    for (const id of ids) {
      await saveFileById(id);
    }
    if (ids.length === 0 && activeFile) {
      await saveFileById(activeFile.id);
    }
  }, [dirtyIds, activeFile, saveFileById]);

  const handleEditorChange = (value: string | undefined) => {
    if (!activeFile) return;
    const nextVal = value ?? '';
    setDraftContents((prev) => ({ ...prev, [activeFile.id]: nextVal }));
    setDirtyIds((prev) => new Set(prev).add(activeFile.id));
    setSaveStatus('Unsaved');

    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    if (editorSettingsRef.current.autoSave !== false) {
      const targetId = activeFile.id;
      saveTimerRef.current = window.setTimeout(() => {
        saveFileById(targetId, nextVal);
      }, 900);
    }
  };

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    monacoRef.current = monaco;

    defineExtensionThemes(monaco);
    monaco.editor.setTheme(activeThemeResolution.monacoThemeName);

    // Register IntelliSense / Snippets / Path completion providers
    completionDisposablesRef.current.forEach((d) => d.dispose());
    completionDisposablesRef.current = registerExtensionCompletionProviders(
      monaco,
      () => activeExtIdsRef.current,
      () => filesRef.current
    );

    // Save shortcut (with Format on Save support)
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      const file = activeFileRef.current;
      if (!file) return;
      let val = editor.getValue();
      if (editorSettingsRef.current.formatOnSave) {
        const formatted = formatCodeWithExtensions(
          val,
          file.language,
          editorSettingsRef.current.tabSize
        );
        if (formatted !== val) {
          isApplyingExtEditRef.current = true;
          editor.setValue(formatted);
          isApplyingExtEditRef.current = false;
          val = formatted;
          setDraftContents((prev) => ({ ...prev, [file.id]: formatted }));
        }
      }
      saveFileById(file.id, val);
    });

    // Cursor position listener
    editor.onDidChangeCursorPosition((e) => {
      setCursorPos({ line: e.position.lineNumber, column: e.position.column });
    });

    // Auto Close Tag on '>'
    editor.onDidChangeModelContent((event) => {
      if (isApplyingExtEditRef.current) return;
      const file = activeFileRef.current;
      if (!file) return;
      isApplyingExtEditRef.current = true;
      try {
        handleAutoCloseTagInput(
          editor,
          monaco,
          event,
          file.language,
          activeExtIdsRef.current,
          editorSettingsRef.current.autoCloseTags !== false
        );
      } finally {
        isApplyingExtEditRef.current = false;
      }
    });

    // Built-in Monaco marker listener
    monaco.editor.onDidChangeMarkers(() => {
      const model = editor.getModel();
      if (!model) return;
      const markers = monaco.editor
        .getModelMarkers({ resource: model.uri })
        .filter((m: MonacoType.editor.IMarker) => m.owner !== 'cma-extensions');
      setMonacoMarkers(
        markers.map((m: MonacoType.editor.IMarker) => ({
          file: activeFileRef.current?.path || 'active',
          line: m.startLineNumber,
          column: m.startColumn,
          endColumn: m.endColumn,
          message: m.message,
          severity: m.severity === 8 ? 'Error' : m.severity === 4 ? 'Warning' : 'Info',
          source: m.source || 'Language Service',
        }))
      );
    });
  };

  const handleCreateNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject || !firebaseUser || !newNodeType || !newNodeName.trim()) return;
    const cleanPath = newNodeName.trim().replace(/^\/+/, '');
    const name = cleanPath.split('/').pop() || cleanPath;
    const fileId = `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'projects', activeProject.id, 'files', fileId), {
        id: fileId,
        projectId: activeProject.id,
        ownerId: firebaseUser.uid,
        path: cleanPath,
        name,
        type: newNodeType,
        language: newNodeType === 'folder' ? 'plaintext' : detectLanguage(name),
        content: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      if (newNodeType === 'file') {
        openFileTab(fileId);
      }
      setNewNodeType(null);
      setNewNodeName('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${activeProject.id}/files/${fileId}`);
    }
  };

  const handleRenameNode = async (e: React.FormEvent, file: ProjectFile) => {
    e.preventDefault();
    if (!activeProject || !renameFilePath.trim()) {
      setRenamingFileId(null);
      return;
    }
    const cleanPath = renameFilePath.trim().replace(/^\/+/, '');
    const name = cleanPath.split('/').pop() || cleanPath;
    try {
      await updateDoc(doc(db, 'projects', activeProject.id, 'files', file.id), {
        path: cleanPath,
        name,
        language: file.type === 'folder' ? 'plaintext' : detectLanguage(name),
        updatedAt: serverTimestamp(),
      });
      setRenamingFileId(null);
      pushToast({ title: 'Renamed successfully', variant: 'success' });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `projects/${activeProject.id}/files/${file.id}`);
    }
  };

  const handleDeleteNode = async (file: ProjectFile) => {
    if (!activeProject) return;
    try {
      await deleteDoc(doc(db, 'projects', activeProject.id, 'files', file.id));
      setOpenTabIds((prev) => prev.filter((id) => id !== file.id));
      if (activeTabId === file.id) {
        setActiveTabId(null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${activeProject.id}/files/${file.id}`);
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeProject || !firebaseUser) return;
    const text = await file.text();
    const fileId = `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    await setDoc(doc(db, 'projects', activeProject.id, 'files', fileId), {
      id: fileId,
      projectId: activeProject.id,
      ownerId: firebaseUser.uid,
      path: file.name,
      name: file.name,
      type: 'file',
      language: detectLanguage(file.name),
      content: text.slice(0, 200000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    openFileTab(fileId);
    e.target.value = '';
  };

  const handleExportProjectZip = async () => {
    if (!activeProject) return;
    const zip = new JSZip();
    for (const f of files) {
      if (f.type === 'file') {
        zip.file(f.path, getFileContent(f));
      }
    }
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeProject.name.replace(/[^a-zA-Z0-9_-]/g, '_')}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSnapshot = async () => {
    if (!activeProject || !firebaseUser) return;
    const verId = `ver-${Date.now()}`;
    await setDoc(doc(db, 'projects', activeProject.id, 'versions', verId), {
      id: verId,
      projectId: activeProject.id,
      ownerId: firebaseUser.uid,
      label: `Snapshot (${new Date().toLocaleTimeString()})`,
      fileCount: files.filter((f) => f.type === 'file').length,
      createdAt: serverTimestamp(),
    });
    pushToast({ title: 'Project snapshot saved', variant: 'success' });
  };

  const handleRunActive = useCallback(async () => {
    const targetFile = activeFile || files.find((f) => f.type === 'file') || null;
    if (!targetFile) return;
    const lang = targetFile.language;
    if (lang === 'html' || lang === 'css' || activeProject?.language === 'html') {
      setShowPreview(true);
      setShowBottomPanel(true);
      setBottomTab('output');
      setOutputLines(['[Preview] Updated sandboxed live browser preview.']);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setRunning(true);
    setShowBottomPanel(true);
    setBottomTab('output');
    setOutputLines([`Running ${targetFile.path} (${lang})...`]);

    try {
      let extraFiles: Record<string, string> | undefined;
      if (lang === 'dart') {
        const dartMap: Record<string, string> = {};
        for (const f of files) {
          if (f.type === 'file' && (f.language === 'dart' || f.name.endsWith('.dart'))) {
            dartMap[f.path] = getFileContent(f);
          }
        }
        extraFiles = dartMap;
      }

      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang,
          code: getFileContent(targetFile),
          files: extraFiles,
          stdin: stdinValue || undefined,
          timeoutMs: 3500,
        }),
        signal: controller.signal,
      });
      const data = await readApiJson<{
        stdout?: string;
        stderr?: string;
        error?: string;
        runtime?: string;
        durationMs?: number;
        exitCode?: number;
      }>(res);
      const lines: string[] = [];
      if (data.stdout) lines.push(...String(data.stdout).split('\n'));
      if (data.stderr) lines.push(`[stderr] ${data.stderr}`);
      if (data.error) lines.push(`[error] ${data.error}`);
      if (lines.length === 0) lines.push('(Finished with no output)');
      setOutputLines(lines);
      setDebugInfo(
        `Runtime: ${data.runtime || lang} | Duration: ${data.durationMs ?? 0}ms | Exit Code: ${data.exitCode ?? 0}`
      );
    } catch (err) {
      setOutputLines([err instanceof Error ? err.message : 'Execution stopped.']);
    } finally {
      setRunning(false);
    }
  }, [activeFile, files, activeProject?.language, getFileContent, stdinValue]);

  // F5 / Shift+F5 Run shortcut listener
  useEffect(() => {
    const handleRunShortcut = (e: KeyboardEvent) => {
      if (e.key !== 'F5') return;
      e.preventDefault();
      if (e.shiftKey) {
        if (running) {
          abortRef.current?.abort();
          setRunning(false);
        }
      } else {
        handleRunActive();
      }
    };
    window.addEventListener('keydown', handleRunShortcut);
    return () => window.removeEventListener('keydown', handleRunShortcut);
  }, [handleRunActive, running]);

  const handleCloseEditorTab = useCallback(
    (tabId?: string) => {
      const targetId = tabId ?? activeTabId;
      if (!targetId) return;
      const nextTabs = openTabIds.filter((tId) => tId !== targetId);
      setOpenTabIds(nextTabs);
      if (activeTabId === targetId) {
        setActiveTabId(nextTabs[0] || null);
      }
    },
    [activeTabId, openTabIds]
  );

  const handleCloseAllEditorTabs = useCallback(() => {
    setOpenTabIds([]);
    setActiveTabId(null);
  }, []);

  const handleRevertActiveFile = useCallback(() => {
    if (!activeFile) return;
    setDraftContents((prev) => {
      const next = { ...prev };
      delete next[activeFile.id];
      return next;
    });
    setDirtyIds((prev) => {
      const next = new Set(prev);
      next.delete(activeFile.id);
      return next;
    });
    if (editorRef.current) {
      isApplyingExtEditRef.current = true;
      editorRef.current.setValue(activeFile.content);
      isApplyingExtEditRef.current = false;
    }
    setSaveStatus('Saved');
    pushToast({ title: `Reverted ${activeFile.name}`, variant: 'info' });
  }, [activeFile, pushToast]);

  const handleSaveAsPath = useCallback(
    async (newPath: string) => {
      if (!activeProject || !firebaseUser || !activeFile) return;
      const cleanPath = newPath.trim().replace(/^\/+/, '');
      if (!cleanPath) return;
      const name = cleanPath.split('/').pop() || cleanPath;
      const content = editorRef.current ? editorRef.current.getValue() : getFileContent(activeFile);
      const fileId = `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      try {
        await setDoc(doc(db, 'projects', activeProject.id, 'files', fileId), {
          id: fileId,
          projectId: activeProject.id,
          ownerId: firebaseUser.uid,
          path: cleanPath,
          name,
          type: 'file',
          language: detectLanguage(name),
          content,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setShowSaveAsModal(false);
        openFileTab(fileId);
        pushToast({ title: `Saved as ${cleanPath}`, variant: 'success' });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `projects/${activeProject.id}/files/${fileId}`);
      }
    },
    [activeProject, firebaseUser, activeFile, getFileContent, openFileTab, pushToast]
  );

  const handleEditClipboardAction = useCallback(
    async (mode: 'cut' | 'copy' | 'paste') => {
      const editor = editorRef.current;
      if (!editor) return;
      const model = editor.getModel();
      const selection = editor.getSelection();
      if (!model || !selection) return;

      if (mode === 'copy' || mode === 'cut') {
        let targetRange = selection;
        if (selection.isEmpty()) {
          const line = selection.startLineNumber;
          targetRange = selection.setStartPosition(line, 1).setEndPosition(line, model.getLineMaxColumn(line));
        }
        const text = model.getValueInRange(targetRange);
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          // Ignore clipboard write rejection if unsupported
        }
        if (mode === 'cut') {
          editor.executeEdits('menu-cut', [{ range: targetRange, text: '', forceMoveMarkers: true }]);
        }
        editor.focus();
        return;
      }

      if (mode === 'paste') {
        try {
          const clipText = await navigator.clipboard.readText();
          if (clipText) {
            editor.executeEdits('menu-paste', [{ range: selection, text: clipText, forceMoveMarkers: true }]);
            editor.focus();
          }
        } catch {
          pushToast({
            title: 'Use Ctrl+V / Cmd+V to paste',
            description: 'Browser clipboard access requires keyboard paste shortcut inside the editor.',
            variant: 'info',
          });
        }
      }
    },
    [pushToast]
  );

  const handleAnalyzeWorkspace = useCallback(() => {
    const codeFiles = files.filter((f) => f.type === 'file');
    const allIssues: WorkspaceDiagnostic[] = [];
    for (const f of codeFiles) {
      allIssues.push(...runExtensionDiagnostics(getFileContent(f), f.language, f.path, activeExtIds));
    }
    setShowBottomPanel(true);
    setBottomTab('problems');
    setOutputLines([
      `Analyzed ${codeFiles.length} workspace file(s): found ${allIssues.length} diagnostic item(s).`,
    ]);
    pushToast({
      title: allIssues.length === 0 ? 'No workspace problems found' : `Found ${allIssues.length} diagnostic(s)`,
      variant: allIssues.length === 0 ? 'success' : 'info',
    });
  }, [files, getFileContent, activeExtIds, pushToast]);

  const webPreviewSrcDoc = useMemo(() => {
    const htmlFile = files.find((f) => f.name.endsWith('.html'));
    const cssFile = files.find((f) => f.name.endsWith('.css'));
    const jsFile = files.find((f) => f.name.endsWith('.js'));
    const htmlCode = htmlFile
      ? getFileContent(htmlFile)
      : '<p style="padding:16px;font-family:sans-serif;">No index.html found in project.</p>';
    const cssCode = cssFile ? getFileContent(cssFile) : '';
    const jsCode = jsFile ? getFileContent(jsFile) : '';
    const consoleBridge = `<script>(function(){const s=(l,a)=>{try{window.parent.postMessage({__cmaWorkspaceConsole:true,level:l,text:a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ')},'*')}catch(_){}};console.log=(...a)=>s('log',a);console.warn=(...a)=>s('warn',a);console.error=(...a)=>s('error',a);window.onerror=(m,_s,l)=>s('error',[m+' (line '+l+')']);})();</script>`;
    return `${htmlCode}\n<style>${cssCode}</style>\n${consoleBridge}\n<script>try{${jsCode}}catch(e){console.error(e&&e.message?e.message:String(e));}</script>`;
  }, [files, getFileContent]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ file: ProjectFile; line: number; preview: string }> = [];
    for (const f of files) {
      if (f.type !== 'file') continue;
      const lines = getFileContent(f).split('\n');
      lines.forEach((lineText, idx) => {
        if (lineText.toLowerCase().includes(q)) {
          results.push({ file: f, line: idx + 1, preview: lineText.trim() });
        }
      });
    }
    return results.slice(0, 40);
  }, [files, searchQuery, getFileContent]);

  const handleTerminalCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;
    setTerminalInput('');

    if (cmd === 'clear') {
      setTerminalLines([]);
      return;
    }
    if (cmd === 'help') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        'Available commands:',
        '  ls                    List workspace files',
        '  cat <path>            Print file content',
        '  touch <path>          Create a new file',
        '  ext list              List installed VS Code extensions',
        '  ext install <id>      Install an extension by ID',
        '  ext uninstall <id>    Uninstall an extension by ID',
        '  run                   Run active file',
        '  dart --version        Show Dart SDK runtime version',
        '  dart run [path]       Execute Dart file with workspace imports',
        '  dart analyze          Analyze workspace .dart files for errors',
        '  dart format [.]       Format workspace .dart files',
        '  dart pub get          Resolve pubspec.yaml dependencies',
        '  fvm list              List cached Flutter SDK versions',
        '  fvm releases          Show Flutter Stable/Beta/Main release channels',
        '  fvm install [ver]     Install Flutter SDK version into FVM cache',
        '  fvm use <ver>         Pin Flutter SDK version in .fvmrc & VS Code',
        '  fvm global <ver>      Set system-wide global Flutter SDK version',
        '  fvm flutter --version Show project-pinned Flutter & Dart version',
        '  fvm flutter doctor    Diagnose FVM, VS Code & workspace SDK health',
        '  fvm flutter pub get   Resolve project dependencies under FVM',
        '  fvm flutter run       Live-run project Dart entry via FVM SDK',
        '  fvm flutter build apk Verify & build Android APK output',
        '  sidekick status       Show Flutter Sidekick GUI workspace summary',
        '  git status            Show modified files & branch',
        '  save                  Save all dirty files',
        '  clear                 Clear terminal output',
      ]);
      return;
    }

    const readPinnedFvmVersion = (): string | null => {
      const fvmrcFile = files.find((f) => f.type === 'file' && (f.path === '.fvmrc' || f.name === '.fvmrc'));
      if (!fvmrcFile) return null;
      const content = getFileContent(fvmrcFile);
      try {
        const parsed = JSON.parse(content) as { flutter?: string };
        return parsed.flutter || null;
      } catch {
        const match = content.match(/"flutter"\s*:\s*"([^"]+)"/);
        return match ? match[1] : null;
      }
    };

    const pairedDartForFlutter = (flutterVer: string): string => {
      if (flutterVer.startsWith('3.19')) return '3.3.4';
      if (flutterVer.startsWith('3.22')) return '3.4.4';
      if (flutterVer.startsWith('3.24')) return '3.5.4';
      if (flutterVer.startsWith('3.27')) return '3.6.2';
      if (flutterVer.includes('beta') || flutterVer.startsWith('3.29')) return '3.7.0';
      return '3.6.0';
    };

    if (cmd === 'fvm --version' || cmd === 'fvm version') {
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, '3.2.1 (Flutter Sidekick FVM Engine)']);
      return;
    }

    if (cmd === 'fvm list') {
      const pinned = readPinnedFvmVersion();
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        'Cache Directory: ~/.fvm/versions',
        ...fvmInstalledSdks.map((v) => {
          const tags: string[] = [];
          if (v === fvmGlobalSdk) tags.push('global');
          if (v === pinned) tags.push('active in .fvmrc');
          return `  Flutter ${v.padEnd(10)} (Dart ${pairedDartForFlutter(v)})${tags.length ? `  [${tags.join(', ')}]` : ''}`;
        }),
      ]);
      return;
    }

    if (cmd === 'fvm releases') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        'Official Flutter SDK Releases:',
        '  stable  3.27.4  (Dart 3.6.2)  — Production Recommended',
        '  stable  3.24.5  (Dart 3.5.4)  — Long-Term Team Baseline',
        '  stable  3.22.3  (Dart 3.4.4)',
        '  stable  3.19.6  (Dart 3.3.4)',
        '  beta    3.29.0-beta (Dart 3.7.0) — Pre-release Testing',
        '  main    master  (Dart dev)    — Experimental Contributors',
      ]);
      return;
    }

    if (cmd === 'fvm install' || cmd.startsWith('fvm install ')) {
      const arg = cmd.slice('fvm install'.length).trim();
      const targetVer = arg || readPinnedFvmVersion() || fvmGlobalSdk;
      const alreadyCached = fvmInstalledSdks.includes(targetVer);
      if (!alreadyCached) {
        setFvmInstalledSdks((prev) => [...prev, targetVer]);
      }
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        alreadyCached
          ? `Flutter SDK ${targetVer} (Dart ${pairedDartForFlutter(targetVer)}) is already cached in FVM.`
          : `Downloading & caching Flutter SDK ${targetVer} (Dart ${pairedDartForFlutter(targetVer)})... Done!`,
      ]);
      return;
    }

    if (cmd.startsWith('fvm use ')) {
      const targetVer = cmd.slice('fvm use '.length).trim();
      if (!targetVer) {
        setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Usage: fvm use <version> (e.g. fvm use 3.24.5)']);
        return;
      }
      if (!fvmInstalledSdks.includes(targetVer)) {
        setFvmInstalledSdks((prev) => [...prev, targetVer]);
      }
      const fvmrcContent = JSON.stringify({ flutter: targetVer }, null, 2) + '\n';
      const existingFvmrc = files.find((f) => f.type === 'file' && (f.path === '.fvmrc' || f.name === '.fvmrc'));
      const existingVsCode = files.find((f) => f.type === 'file' && f.path === '.vscode/settings.json');
      const vscodeContent = JSON.stringify(
        {
          'dart.flutterSdkPath': '.fvm/flutter_sdk',
          'files.watcherExclude': { '**/.fvm': true },
        },
        null,
        2
      ) + '\n';

      if (activeProject && firebaseUser) {
        if (existingFvmrc) {
          setDraftContents((prev) => ({ ...prev, [existingFvmrc.id]: fvmrcContent }));
          await setDoc(
            doc(db, 'projects', activeProject.id, 'files', existingFvmrc.id),
            { content: fvmrcContent, updatedAt: serverTimestamp() },
            { merge: true }
          ).catch(() => {});
        } else {
          const fileId = `file-fvmrc-${Date.now()}`;
          await setDoc(doc(db, 'projects', activeProject.id, 'files', fileId), {
            id: fileId,
            projectId: activeProject.id,
            ownerId: firebaseUser.uid,
            path: '.fvmrc',
            name: '.fvmrc',
            type: 'file',
            language: 'json',
            content: fvmrcContent,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          }).catch(() => {});
        }

        if (!existingVsCode) {
          const vsId = `file-vscode-${Date.now()}`;
          await setDoc(doc(db, 'projects', activeProject.id, 'files', vsId), {
            id: vsId,
            projectId: activeProject.id,
            ownerId: firebaseUser.uid,
            path: '.vscode/settings.json',
            name: 'settings.json',
            type: 'file',
            language: 'json',
            content: vscodeContent,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          }).catch(() => {});
        }
      }
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Project now uses Flutter ${targetVer} (Dart ${pairedDartForFlutter(targetVer)}).`,
        'Updated .fvmrc and linked .fvm/flutter_sdk.',
      ]);
      return;
    }

    if (cmd.startsWith('fvm global ')) {
      const targetVer = cmd.slice('fvm global '.length).trim();
      if (!targetVer) {
        setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Usage: fvm global <version>']);
        return;
      }
      if (!fvmInstalledSdks.includes(targetVer)) {
        setFvmInstalledSdks((prev) => [...prev, targetVer]);
      }
      setFvmGlobalSdk(targetVer);
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Flutter ${targetVer} is now set as Global SDK.`,
      ]);
      return;
    }

    if (cmd === 'fvm flutter --version' || cmd === 'flutter --version') {
      const pinned = readPinnedFvmVersion();
      const ver = cmd.startsWith('fvm') ? pinned || fvmGlobalSdk : fvmGlobalSdk;
      const channel = ver.includes('beta') ? 'beta' : ver === 'main' ? 'main' : 'stable';
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Flutter ${ver} • channel ${channel} • ${pinned && cmd.startsWith('fvm') ? '.fvm/flutter_sdk' : 'global SDK'}`,
        `Tools • Dart ${pairedDartForFlutter(ver)} • DevTools 2.40.2`,
      ]);
      return;
    }

    if (cmd === 'fvm flutter doctor' || cmd === 'fvm flutter doctor -v' || cmd === 'flutter doctor' || cmd === 'flutter doctor -v') {
      const pinned = readPinnedFvmVersion();
      const activeSdk = pinned || fvmGlobalSdk;
      const vscodeSettingsFile = files.find((f) => f.type === 'file' && f.path === '.vscode/settings.json');
      const hasFvmPathInVsCode = vscodeSettingsFile ? getFileContent(vscodeSettingsFile).includes('.fvm/flutter_sdk') : false;
      const pubspec = files.find((f) => f.type === 'file' && (f.path === 'pubspec.yaml' || f.name === 'pubspec.yaml'));
      const verbose = cmd.endsWith('-v');
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Doctor summary (to see all details, run fvm flutter doctor -v):`,
        `[✓] Flutter (${pinned ? `Pinned via .fvmrc: ${pinned}` : `Global: ${activeSdk}`}, Dart ${pairedDartForFlutter(activeSdk)})`,
        `[✓] Sidekick FVM Cache (${fvmInstalledSdks.length} SDK versions cached)`,
        hasFvmPathInVsCode
          ? `[✓] VS Code (.vscode/settings.json -> dart.flutterSdkPath: ".fvm/flutter_sdk")`
          : `[!] VS Code .vscode/settings.json missing "dart.flutterSdkPath": ".fvm/flutter_sdk"`,
        pubspec ? `[✓] pubspec.yaml manifest verified` : `[!] pubspec.yaml not found in workspace`,
        ...(verbose
          ? [
              `    • Cache path: ~/.fvm/versions/${activeSdk}`,
              `    • Installed Extensions: ${installedIds.length} active`,
            ]
          : []),
      ]);
      return;
    }

    if (cmd === 'fvm flutter pub get' || cmd === 'flutter pub get') {
      const pinned = readPinnedFvmVersion() || fvmGlobalSdk;
      const pubspec = files.find((f) => f.type === 'file' && (f.path === 'pubspec.yaml' || f.name === 'pubspec.yaml'));
      const pubText = pubspec ? getFileContent(pubspec) : '';
      const depLines = pubText
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => /^[a-z0-9_]+:\s*\^?[\d.]+/i.test(l) && !l.startsWith('sdk:'));
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `[${pinned}] Running "flutter pub get" in ${activeProject?.name || 'workspace'}...`,
        ...(depLines.length > 0 ? depLines.map((d) => `+ ${d}`) : ['+ flutter (sdk)', '+ dart:core (built-in)']),
        'Got dependencies!',
      ]);
      return;
    }

    if (cmd === 'fvm flutter pub outdated' || cmd === 'flutter pub outdated') {
      const pinned = readPinnedFvmVersion() || fvmGlobalSdk;
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `[${pinned}] Checking package constraints in pubspec.yaml...`,
        'Package Name   Current   Upgradable   Resolvable   Latest',
        'fvm            3.2.1     3.2.1        3.2.1        3.2.1',
        'test           1.25.0    1.25.8       1.25.8       1.25.8',
        'All direct constraints are resolvable with current Dart SDK.',
      ]);
      return;
    }

    if (cmd === 'fvm flutter run' || cmd === 'flutter run') {
      const pinned = readPinnedFvmVersion() || fvmGlobalSdk;
      const dartFiles = files.filter((f) => f.type === 'file' && (f.language === 'dart' || f.name.endsWith('.dart')));
      const targetFile =
        (activeFile && (activeFile.language === 'dart' || activeFile.name.endsWith('.dart'))
          ? activeFile
          : dartFiles.find((f) => f.path === 'bin/main.dart' || f.path === 'lib/main.dart' || f.path === 'main.dart')) ||
        dartFiles[0];

      if (!targetFile) {
        setTerminalLines((prev) => [
          ...prev,
          `$ ${cmd}`,
          `[${pinned}] No .dart entry file found in workspace. Run "flutter create my_app" or add bin/main.dart.`,
        ]);
        return;
      }

      const dartMap: Record<string, string> = {};
      for (const df of dartFiles) {
        dartMap[df.path] = getFileContent(df);
      }

      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Launching ${targetFile.path} with Flutter ${pinned} (Dart ${pairedDartForFlutter(pinned)})...`,
      ]);
      try {
        const res = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language: 'dart',
            code: getFileContent(targetFile),
            files: dartMap,
            stdin: stdinValue || undefined,
            timeoutMs: 3500,
          }),
        });
        const data = await readApiJson<{
          stdout?: string;
          stderr?: string;
          error?: string;
          runtime?: string;
          durationMs?: number;
          exitCode?: number;
        }>(res);
        const outLines: string[] = [];
        if (data.stdout) outLines.push(...String(data.stdout).split('\n'));
        if (data.stderr) outLines.push(`[stderr] ${data.stderr}`);
        if (data.error) outLines.push(`[error] ${data.error}`);
        if (outLines.length === 0) outLines.push('(Finished with no output)');
        setOutputLines(outLines);
        setDebugInfo(`Runtime: Flutter ${pinned} (${data.runtime || 'Dart 3'}) | Duration: ${data.durationMs ?? 0}ms | Exit Code: ${data.exitCode ?? 0}`);
        setTerminalLines((prev) => [
          ...prev,
          ...outLines,
          `[Flutter ${pinned}] Application finished with exit code ${data.exitCode ?? 0} (${data.durationMs ?? 0}ms)`,
        ]);
      } catch (err) {
        setTerminalLines((prev) => [
          ...prev,
          `[error] ${err instanceof Error ? err.message : 'FVM Flutter run failed.'}`,
        ]);
      }
      return;
    }

    if (cmd === 'fvm flutter build apk' || cmd === 'fvm flutter build appbundle') {
      const pinned = readPinnedFvmVersion() || fvmGlobalSdk;
      const isBundle = cmd.endsWith('appbundle');
      const artifact = isBundle
        ? 'build/app/outputs/bundle/release/app-release.aab'
        : 'build/app/outputs/flutter-apk/app-release.apk';
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `[Flutter ${pinned} | Dart ${pairedDartForFlutter(pinned)}] Compiling release artifacts...`,
        `Running Gradle task '${isBundle ? 'bundleRelease' : 'assembleRelease'}'...`,
        `✓ Built ${artifact}.`,
      ]);
      return;
    }

    if (cmd.startsWith('flutter create ') && activeProject && firebaseUser) {
      const rawName = cmd.slice('flutter create '.length).trim().replace(/[^a-zA-Z0-9_-]/g, '');
      if (!rawName) return;
      const starterMain = `void main() {\n  print('Flutter Sidekick Project "${rawName}" running on Dart 3!');\n}\n`;
      const mainId = `file-${Date.now()}-main`;
      const fvmId = `file-${Date.now()}-fvmrc`;
      await Promise.all([
        setDoc(doc(db, 'projects', activeProject.id, 'files', mainId), {
          id: mainId,
          projectId: activeProject.id,
          ownerId: firebaseUser.uid,
          path: `${rawName}/lib/main.dart`,
          name: 'main.dart',
          type: 'file',
          language: 'dart',
          content: starterMain,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }),
        setDoc(doc(db, 'projects', activeProject.id, 'files', fvmId), {
          id: fvmId,
          projectId: activeProject.id,
          ownerId: firebaseUser.uid,
          path: `${rawName}/.fvmrc`,
          name: '.fvmrc',
          type: 'file',
          language: 'json',
          content: JSON.stringify({ flutter: fvmGlobalSdk }, null, 2) + '\n',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }),
      ]);
      openFileTab(mainId);
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Created ${rawName}/lib/main.dart and ${rawName}/.fvmrc (Flutter ${fvmGlobalSdk}).`,
      ]);
      return;
    }

    if (cmd === 'sidekick status' || cmd === 'sidekick') {
      const pinned = readPinnedFvmVersion();
      const vscodeSettingsFile = files.find((f) => f.type === 'file' && f.path === '.vscode/settings.json');
      const sdkPathOk = vscodeSettingsFile ? getFileContent(vscodeSettingsFile).includes('.fvm/flutter_sdk') : false;
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        'Flutter Sidekick GUI Status:',
        `  Workspace:   ${activeProject?.name || 'Local Workspace'}`,
        `  Pinned SDK:  ${pinned ? `${pinned} (from .fvmrc)` : 'Not pinned — run "fvm use 3.24.5"'}`,
        `  Global SDK:  ${fvmGlobalSdk}`,
        `  Cached SDKs: ${fvmInstalledSdks.join(', ')}`,
        `  VS Code SDK: ${sdkPathOk ? '.fvm/flutter_sdk (Configured)' : 'Needs .vscode/settings.json'}`,
      ]);
      return;
    }
    if (cmd === 'dart --version' || cmd === 'dart version') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        'Dart SDK version: 3.6.0 (stable) on "linux_x64" (Sandbox VM)',
      ]);
      return;
    }
    if (cmd === 'dart pub get') {
      const pubspec = files.find((f) => f.type === 'file' && (f.path === 'pubspec.yaml' || f.name === 'pubspec.yaml'));
      const pubText = pubspec ? getFileContent(pubspec) : '';
      const depLines = pubText
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => /^[a-z0-9_]+:\s*\^?[\d.]+/i.test(l) && !l.startsWith('sdk:'));
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        'Resolving dependencies...',
        ...(depLines.length > 0 ? depLines.map((d) => `+ ${d}`) : ['+ dart:core (built-in)']),
        'Got dependencies!',
      ]);
      return;
    }
    if (cmd === 'dart analyze') {
      const dartFiles = files.filter((f) => f.type === 'file' && (f.language === 'dart' || f.name.endsWith('.dart')));
      if (dartFiles.length === 0) {
        setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'No .dart files found in workspace.']);
        return;
      }
      const analyzerExts = new Set(activeExtIds);
      analyzerExts.add('dart-code.dart-code');
      const issues: WorkspaceDiagnostic[] = [];
      for (const df of dartFiles) {
        issues.push(...runExtensionDiagnostics(getFileContent(df), 'dart', df.path, analyzerExts));
      }
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Analyzing ${dartFiles.length} Dart file(s)...`,
        ...(issues.length === 0
          ? ['No issues found!']
          : issues.map((d) => `  ${d.severity.toLowerCase()} • ${d.file}:${d.line}:${d.column} • ${d.message}`)),
      ]);
      return;
    }
    if (cmd === 'dart format' || cmd.startsWith('dart format ')) {
      const targetArg = cmd.slice('dart format'.length).trim();
      const dartFiles = files.filter(
        (f) =>
          f.type === 'file' &&
          (f.language === 'dart' || f.name.endsWith('.dart')) &&
          (!targetArg || targetArg === '.' || f.path === targetArg || f.name === targetArg)
      );
      if (dartFiles.length === 0) {
        setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'No matching .dart files to format.']);
        return;
      }
      let changedCount = 0;
      const nextDrafts: Record<string, string> = {};
      const nextDirtyIds: string[] = [];
      for (const df of dartFiles) {
        const cur = getFileContent(df);
        const formatted = formatCodeWithExtensions(cur, 'dart', editorSettings.tabSize);
        if (formatted !== cur) {
          changedCount += 1;
          nextDrafts[df.id] = formatted;
          nextDirtyIds.push(df.id);
          if (activeFile?.id === df.id && editorRef.current) {
            isApplyingExtEditRef.current = true;
            editorRef.current.setValue(formatted);
            isApplyingExtEditRef.current = false;
          }
        }
      }
      if (changedCount > 0) {
        setDraftContents((prev) => ({ ...prev, ...nextDrafts }));
        setDirtyIds((prev) => {
          const next = new Set(prev);
          nextDirtyIds.forEach((id) => next.add(id));
          return next;
        });
        setSaveStatus('Unsaved');
      }
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Formatted ${dartFiles.length} file(s) (${changedCount} changed).`,
      ]);
      return;
    }
    if (cmd === 'dart run' || cmd.startsWith('dart run ')) {
      const targetArg = cmd.slice('dart run'.length).trim();
      const dartFiles = files.filter((f) => f.type === 'file' && (f.language === 'dart' || f.name.endsWith('.dart')));
      const targetFile =
        (targetArg
          ? dartFiles.find((f) => f.path === targetArg || f.name === targetArg)
          : activeFile && (activeFile.language === 'dart' || activeFile.name.endsWith('.dart'))
          ? activeFile
          : dartFiles.find((f) => f.path === 'bin/main.dart' || f.path === 'main.dart')) || dartFiles[0];
      if (!targetFile) {
        setTerminalLines((prev) => [
          ...prev,
          `$ ${cmd}`,
          targetArg ? `Target file "${targetArg}" not found.` : 'No .dart file found in workspace.',
        ]);
        return;
      }
      const dartMap: Record<string, string> = {};
      for (const df of dartFiles) {
        dartMap[df.path] = getFileContent(df);
      }
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, `Compiling & running ${targetFile.path}...`]);
      try {
        const res = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            language: 'dart',
            code: getFileContent(targetFile),
            files: dartMap,
            stdin: stdinValue || undefined,
            timeoutMs: 3500,
          }),
        });
        const data = await readApiJson<{
          stdout?: string;
          stderr?: string;
          error?: string;
          runtime?: string;
          durationMs?: number;
          exitCode?: number;
        }>(res);
        const outLines: string[] = [];
        if (data.stdout) outLines.push(...String(data.stdout).split('\n'));
        if (data.stderr) outLines.push(`[stderr] ${data.stderr}`);
        if (data.error) outLines.push(`[error] ${data.error}`);
        if (outLines.length === 0) outLines.push('(Finished with no output)');
        setOutputLines(outLines);
        setDebugInfo(`Runtime: ${data.runtime || 'Dart 3'} | Duration: ${data.durationMs ?? 0}ms | Exit Code: ${data.exitCode ?? 0}`);
        setTerminalLines((prev) => [
          ...prev,
          ...outLines,
          `Exited with code ${data.exitCode ?? 0} (${data.durationMs ?? 0}ms)`,
        ]);
      } catch (err) {
        setTerminalLines((prev) => [
          ...prev,
          `[error] ${err instanceof Error ? err.message : 'Dart execution failed.'}`,
        ]);
      }
      return;
    }
    if (cmd === 'ls') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        files.map((f) => f.path).join('  ') || '(empty)',
      ]);
      return;
    }
    if (cmd.startsWith('cat ')) {
      const targetPath = cmd.slice(4).trim();
      const target = files.find((f) => f.path === targetPath && f.type === 'file');
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        target ? getFileContent(target) : `cat: ${targetPath}: No such file`,
      ]);
      return;
    }
    if (cmd.startsWith('touch ') && activeProject && firebaseUser) {
      const cleanPath = cmd.slice(6).trim().replace(/^\/+/, '');
      if (!cleanPath) return;
      const name = cleanPath.split('/').pop() || cleanPath;
      const fileId = `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      await setDoc(doc(db, 'projects', activeProject.id, 'files', fileId), {
        id: fileId,
        projectId: activeProject.id,
        ownerId: firebaseUser.uid,
        path: cleanPath,
        name,
        type: 'file',
        language: detectLanguage(name),
        content: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      openFileTab(fileId);
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, `Created ${cleanPath}`]);
      return;
    }
    if (cmd === 'ext list' || cmd === 'code --list-extensions') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        ...(installedIds.length > 0 ? installedIds : ['(no extensions installed)']),
      ]);
      return;
    }
    if (cmd.startsWith('ext install ') || cmd.startsWith('code --install-extension ')) {
      const extId = cmd.replace(/^(ext install |code --install-extension )/, '').trim();
      const found = getExtensionById(extId);
      if (found) {
        handleInstallExtension(extId);
        setTerminalLines((prev) => [
          ...prev,
          `$ ${cmd}`,
          `Installed ${found.displayName} (${found.id} v${found.version})`,
        ]);
      } else {
        setTerminalLines((prev) => [
          ...prev,
          `$ ${cmd}`,
          `Extension "${extId}" not found. Open Extensions sidebar to browse available extensions.`,
        ]);
      }
      return;
    }
    if (cmd.startsWith('ext uninstall ') || cmd.startsWith('code --uninstall-extension ')) {
      const extId = cmd.replace(/^(ext uninstall |code --uninstall-extension )/, '').trim();
      handleUninstallExtension(extId);
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, `Uninstalled ${extId}`]);
      return;
    }
    if (cmd === 'git status') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `On branch ${activeProject?.githubBranch || 'main'} | Modified files: ${dirtyIds.size}`,
      ]);
      return;
    }
    if (cmd === 'run') {
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Executing active file...']);
      handleRunActive();
      return;
    }
    if (cmd === 'save') {
      await saveAllFiles();
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Saved all open files.']);
      return;
    }
    setTerminalLines((prev) => [
      ...prev,
      `$ ${cmd}`,
      `zsh: command not found: ${cmd.split(' ')[0]} (type "help")`,
    ]);
  };

  // Command Palette registry
  const paletteCommands = useMemo<PaletteCommand[]>(() => {
    const cmds: PaletteCommand[] = [
      {
        id: 'file.new',
        category: 'File',
        label: 'New File in Workspace',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('explorer');
          setNewNodeType('file');
        },
      },
      {
        id: 'file.newFolder',
        category: 'File',
        label: 'New Folder in Workspace',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('explorer');
          setNewNodeType('folder');
        },
      },
      {
        id: 'file.saveAll',
        category: 'File',
        label: 'Save All Files',
        shortcut: 'Ctrl+S',
        action: () => saveAllFiles(),
      },
      {
        id: 'editor.format',
        category: 'Editor',
        label: 'Format Document (Prettier)',
        shortcut: 'Shift+Alt+F',
        action: () => formatActiveDocument(),
      },
      {
        id: 'editor.find',
        category: 'Edit',
        label: 'Find and Replace in Active File',
        shortcut: 'Ctrl+H',
        action: () => editorRef.current?.getAction('editor.action.startFindReplaceAction')?.run(),
      },
      {
        id: 'view.explorer',
        category: 'View',
        label: 'Show Explorer',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('explorer');
        },
      },
      {
        id: 'view.search',
        category: 'View',
        label: 'Show Search',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('search');
        },
      },
      {
        id: 'view.sourceControl',
        category: 'View',
        label: 'Show Source Control',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('source');
        },
      },
      {
        id: 'view.runDebug',
        category: 'View',
        label: 'Show Run & Debug',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('run');
        },
      },
      {
        id: 'view.extensions',
        category: 'Extensions',
        label: 'Install Extensions (Marketplace)',
        shortcut: 'Ctrl+Shift+X',
        action: () => {
          setShowSidebarDesktop(true);
          setSidebarView('extensions');
        },
      },
      {
        id: 'view.toggleSidebar',
        category: 'View',
        label: 'Toggle Primary Side Bar',
        shortcut: 'Ctrl+B',
        action: () => setShowSidebarDesktop((s) => !s),
      },
      {
        id: 'view.togglePanel',
        category: 'View',
        label: 'Toggle Bottom Panel (Terminal / Problems)',
        shortcut: 'Ctrl+J',
        action: () => setShowBottomPanel((b) => !b),
      },
      {
        id: 'view.togglePreview',
        category: 'Live Server',
        label: 'Toggle Sandboxed Live Preview',
        action: () => setShowPreview((p) => !p),
      },
      {
        id: 'file.quickOpen',
        category: 'File',
        label: 'Quick Open File...',
        shortcut: 'Ctrl+P',
        action: () => setShowQuickOpen(true),
      },
      {
        id: 'file.autoSave',
        category: 'File',
        label: 'Toggle Auto Save',
        action: () =>
          persistEditorSettings(
            (s) => ({ ...s, autoSave: s.autoSave === false }),
            true
          ),
      },
      {
        id: 'view.zenMode',
        category: 'View',
        label: 'Toggle Zen Mode',
        shortcut: 'Ctrl+K Z',
        action: () => setZenMode((z) => !z),
      },
      {
        id: 'view.statusBar',
        category: 'View',
        label: 'Toggle Status Bar Visibility',
        action: () => setShowStatusBar((s) => !s),
      },
      {
        id: 'view.wordWrap',
        category: 'View',
        label: 'Toggle Word Wrap',
        shortcut: 'Alt+Z',
        action: () =>
          persistEditorSettings((s) => ({
            ...s,
            wordWrap: s.wordWrap === 'on' ? 'off' : 'on',
          })),
      },
      {
        id: 'view.zoomIn',
        category: 'View',
        label: 'Editor Zoom In',
        shortcut: 'Ctrl+=',
        action: () =>
          persistEditorSettings((s) => ({ ...s, fontSize: Math.min(24, s.fontSize + 1) })),
      },
      {
        id: 'view.zoomOut',
        category: 'View',
        label: 'Editor Zoom Out',
        shortcut: 'Ctrl+-',
        action: () =>
          persistEditorSettings((s) => ({ ...s, fontSize: Math.max(10, s.fontSize - 1) })),
      },
      {
        id: 'view.zoomReset',
        category: 'View',
        label: 'Editor Reset Zoom',
        shortcut: 'Ctrl+0',
        action: () => persistEditorSettings((s) => ({ ...s, fontSize: 14 })),
      },
      {
        id: 'edit.gotoLine',
        category: 'Edit',
        label: 'Go to Line/Column...',
        shortcut: 'Ctrl+G',
        action: () => editorRef.current?.getAction('editor.action.gotoLine')?.run(),
      },
      {
        id: 'edit.commentLine',
        category: 'Edit',
        label: 'Toggle Line Comment',
        shortcut: 'Ctrl+/',
        action: () => editorRef.current?.getAction('editor.action.commentLine')?.run(),
      },
      {
        id: 'run.active',
        category: 'Run',
        label: 'Run Active File',
        shortcut: 'F5',
        action: () => handleRunActive(),
      },
      {
        id: 'run.analyze',
        category: 'Run',
        label: 'Analyze Workspace Diagnostics',
        action: () => handleAnalyzeWorkspace(),
      },
      {
        id: 'help.shortcuts',
        category: 'Help',
        label: 'Keyboard Shortcuts Reference',
        action: () => setShowShortcutsModal(true),
      },
      {
        id: 'help.about',
        category: 'Help',
        label: 'About VS Code Workspace',
        action: () => setShowAboutModal(true),
      },
    ];

    // Add installed Color Themes to Command Palette
    for (const opt of installedThemeOptions) {
      cmds.push({
        id: `theme.${opt.id}`,
        category: 'Preferences',
        label: `Color Theme: ${opt.label}`,
        action: () => handleApplyColorTheme(opt.id),
      });
    }

    // Add quick-install commands for uninstalled popular extensions
    for (const ext of VSCODE_EXTENSIONS_CATALOG) {
      const isInstalled = installedIds.includes(ext.id);
      cmds.push({
        id: `ext.toggle.${ext.id}`,
        category: 'Extensions',
        label: `${isInstalled ? 'Open' : 'Install'} ${ext.displayName}`,
        action: () => {
          if (!isInstalled) handleInstallExtension(ext.id);
          openExtensionTab(ext.id);
        },
      });
    }

    return cmds;
  }, [
    saveAllFiles,
    formatActiveDocument,
    handleRunActive,
    handleAnalyzeWorkspace,
    persistEditorSettings,
    installedThemeOptions,
    handleApplyColorTheme,
    installedIds,
    handleInstallExtension,
    openExtensionTab,
  ]);

  const localizedSaveStatus =
    saveStatus === 'Saved'
      ? t('ws.saved')
      : saveStatus === 'Saving...'
      ? t('ws.saving')
      : saveStatus === 'Save Failed'
      ? t('ws.saveFailed')
      : t('ws.unsaved');

  const renderTreeNodes = (nodes: TreeNode[], depth = 0): React.ReactNode => {
    return nodes.map((node) => {
      if (node.isFolder) {
        const isCollapsed = collapsedFolders.has(node.path);
        const badge = getFileBadge(
          node.name,
          true,
          editorSettings.iconThemeId,
          activeExtIds
        );
        return (
          <div key={`folder:${node.path}`}>
            <div
              onClick={() =>
                setCollapsedFolders((prev) => {
                  const next = new Set(prev);
                  if (next.has(node.path)) next.delete(node.path);
                  else next.add(node.path);
                  return next;
                })
              }
              style={{ paddingLeft: `${8 + depth * 12}px` }}
              className="group flex items-center justify-between gap-1.5 pr-2 py-1 rounded text-xs cursor-pointer text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
            >
              <span className="flex items-center gap-1.5 min-w-0 truncate">
                {isCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                )}
                {isCollapsed ? (
                  <Folder className="w-3.5 h-3.5 shrink-0" style={{ color: badge.color }} />
                ) : (
                  <FolderOpen className="w-3.5 h-3.5 shrink-0" style={{ color: badge.color }} />
                )}
                <span className="truncate font-medium">{node.name}</span>
              </span>
              {node.file && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteNode(node.file!);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-400 hover:text-rose-500"
                  aria-label={`Delete folder ${node.name}`}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
            </div>
            {!isCollapsed && renderTreeNodes(node.children, depth + 1)}
          </div>
        );
      }

      const file = node.file!;
      const selected = activeTabId === file.id;
      const dirty = dirtyIds.has(file.id);
      const badge = getFileBadge(
        file.name,
        false,
        editorSettings.iconThemeId,
        activeExtIds
      );

      if (renamingFileId === file.id) {
        return (
          <form
            key={file.id}
            onSubmit={(e) => handleRenameNode(e, file)}
            style={{ paddingLeft: `${8 + depth * 12}px` }}
            className="flex items-center gap-1 pr-1.5 py-1"
          >
            <input
              type="text"
              autoFocus
              value={renameFilePath}
              onChange={(e) => setRenameFilePath(e.target.value)}
              className="flex-1 min-w-0 px-2 py-0.5 text-xs rounded border border-blue-500 bg-white dark:bg-[#0D1117]"
            />
            <button type="submit" className="px-1.5 py-0.5 text-[11px] rounded bg-blue-600 text-white">
              {t('ws.ok')}
            </button>
          </form>
        );
      }

      return (
        <div
          key={file.id}
          onClick={() => openFileTab(file.id)}
          style={{ paddingLeft: `${12 + depth * 12}px` }}
          className={`group flex items-center justify-between gap-2 pr-2 py-1 rounded text-xs cursor-pointer ${
            selected
              ? 'bg-blue-600/15 text-blue-600 dark:text-blue-300 font-medium'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
          }`}
        >
          <span className="flex items-center gap-1.5 min-w-0 truncate">
            <span
              className="text-[9px] font-mono font-bold px-1 rounded shrink-0"
              style={{
                color: badge.color,
                backgroundColor: `${badge.color}1A`,
              }}
            >
              {badge.label}
            </span>
            <span className="truncate">{node.name}</span>
            {dirty && <span className="text-[10px] text-amber-500 font-bold">M</span>}
          </span>
          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setRenamingFileId(file.id);
                setRenameFilePath(file.path);
              }}
              className="p-0.5 text-slate-400 hover:text-blue-500"
              aria-label={`Rename ${file.name}`}
            >
              <Edit3 className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteNode(file);
              }}
              className="p-0.5 text-slate-400 hover:text-rose-500"
              aria-label={`Delete ${file.name}`}
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </div>
      );
    });
  };

  if (!firebaseUser || !isVerified) {
    return (
      <div className="min-h-screen bg-[#0D1117] text-[#F0F6FC] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <BrandLogo size="xl" showText={false} />
        <LanguageToggle />
        <h1 className="text-2xl font-bold">{t('ws.signInTitle')}</h1>
        <p className="text-sm text-[#8B949E] max-w-md">{t('ws.signInDesc')}</p>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
          >
            {t('common.signIn')}
          </Link>
          <Link
            to="/playground"
            className="px-5 py-2.5 text-xs font-semibold rounded-lg border border-slate-700 hover:bg-slate-800 transition-all active:scale-95"
          >
            {t('ws.tryGuestPlayground')}
          </Link>
        </div>
      </div>
    );
  }

  if (!activeProject) {
    return (
      <div className="min-h-screen bg-[#0D1117] text-[#F0F6FC] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <BrandLogo size="xl" showText={false} />
        <LanguageToggle />
        <h1 className="text-2xl font-bold">{t('ws.initTitle')}</h1>
        <p className="text-sm text-[#8B949E] max-w-md">{t('ws.initDesc')}</p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={async () => {
              const id = await createProject('starter-web-app', 'web-starter');
              navigate(`/workspace/${id}`);
            }}
            className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            {t('ws.createStarterBtn')}
          </button>
          <Link
            to="/projects"
            className="px-5 py-2.5 text-xs font-semibold rounded-lg border border-slate-700 transition-all active:scale-95"
          >
            {t('ws.chooseTemplate')}
          </Link>
        </div>
      </div>
    );
  }

  const sidebarInlineStyle = activeThemeSpec
    ? { backgroundColor: activeThemeSpec.sidebarBg }
    : undefined;
  const activityBarInlineStyle = activeThemeSpec
    ? { backgroundColor: activeThemeSpec.activityBarBg }
    : undefined;
  const statusBarInlineStyle = activeThemeSpec
    ? { backgroundColor: activeThemeSpec.statusBarBg }
    : undefined;

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] overflow-hidden">
      {/* VS Code Title / Menu Bar */}
      <header
        ref={menuBarRef}
        className="h-11 px-2 sm:px-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] flex items-center justify-between gap-1.5 sm:gap-2 shrink-0 relative z-30 w-full overflow-visible"
      >
        {/* Hidden File Upload Trigger for File -> Upload File */}
        <input
          ref={menuUploadInputRef}
          type="file"
          onChange={handleUploadFile}
          className="hidden"
        />

        {/* Left: Brand + Full Visual Studio Code Menu Bar */}
        <div className="flex items-center gap-1 min-w-0 shrink-0">
          <Link
            to="/dashboard"
            title={t('nav.dashboard')}
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-tight px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap shrink-0"
          >
            <BrandLogo size="xs" showText={false} />
            <span className="hidden xl:inline">{t('ws.academy')}</span>
          </Link>

          <WorkspaceMenuBar
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            activeFile={activeFile}
            openTabsCount={openTabIds.length}
            dirtyCount={dirtyIds.size}
            running={running}
            showSidebar={showSidebarDesktop && !zenMode}
            showBottomPanel={showBottomPanel && !zenMode}
            showStatusBar={showStatusBar && !zenMode}
            showPreview={showPreview}
            zenMode={zenMode}
            bottomTab={bottomTab}
            editorSettings={editorSettings}
            installedIds={installedIds}
            disabledIds={disabledIds}
            onNewFile={() => {
              setZenMode(false);
              setShowSidebarDesktop(true);
              setSidebarView('explorer');
              setNewNodeType('file');
            }}
            onNewFolder={() => {
              setZenMode(false);
              setShowSidebarDesktop(true);
              setSidebarView('explorer');
              setNewNodeType('folder');
            }}
            onQuickOpen={() => setShowQuickOpen(true)}
            onOpenProjectList={() => navigate('/projects')}
            onTriggerUpload={() => menuUploadInputRef.current?.click()}
            onSave={() => {
              if (activeFile) saveFileById(activeFile.id);
            }}
            onSaveAs={() => {
              if (activeFile) setShowSaveAsModal(true);
            }}
            onSaveAll={() => saveAllFiles()}
            onToggleAutoSave={() => {
              const nextEnabled = editorSettings.autoSave === false;
              persistEditorSettings((s) => ({ ...s, autoSave: nextEnabled }), true);
              pushToast({
                title: nextEnabled ? 'Auto Save enabled' : 'Auto Save disabled',
                variant: 'info',
              });
            }}
            onRevertFile={handleRevertActiveFile}
            onCloseEditor={() => handleCloseEditorTab()}
            onCloseAllEditors={handleCloseAllEditorTabs}
            onSaveSnapshot={handleSaveSnapshot}
            onExportZip={handleExportProjectZip}
            onUndo={() => editorRef.current?.trigger('menu', 'undo', null)}
            onRedo={() => editorRef.current?.trigger('menu', 'redo', null)}
            onCut={() => handleEditClipboardAction('cut')}
            onCopy={() => handleEditClipboardAction('copy')}
            onPaste={() => handleEditClipboardAction('paste')}
            onFind={() => editorRef.current?.getAction('actions.find')?.run()}
            onReplace={() => editorRef.current?.getAction('editor.action.startFindReplaceAction')?.run()}
            onFindInFiles={() => {
              setZenMode(false);
              setShowSidebarDesktop(true);
              setSidebarView('search');
              window.setTimeout(() => searchSidebarInputRef.current?.focus(), 40);
            }}
            onToggleLineComment={() => editorRef.current?.getAction('editor.action.commentLine')?.run()}
            onToggleBlockComment={() => editorRef.current?.getAction('editor.action.blockComment')?.run()}
            onFormatDocument={formatActiveDocument}
            onSelectAll={() => {
              const editor = editorRef.current;
              const model = editor?.getModel();
              if (editor && model) {
                editor.setSelection(model.getFullModelRange());
                editor.focus();
              }
            }}
            onGoToLine={() => editorRef.current?.getAction('editor.action.gotoLine')?.run()}
            onOpenCommandPalette={() => setShowCommandPalette(true)}
            onOpenSidebarView={(view) => {
              setZenMode(false);
              setShowSidebarDesktop(true);
              setSidebarView(view);
            }}
            onToggleSidebar={() => {
              setZenMode(false);
              setShowSidebarDesktop((s) => !s);
            }}
            onToggleBottomPanel={() => {
              setZenMode(false);
              setShowBottomPanel((b) => !b);
            }}
            onToggleStatusBar={() => {
              setZenMode(false);
              setShowStatusBar((s) => !s);
            }}
            onTogglePreview={() => setShowPreview((p) => !p)}
            onToggleZenMode={() => setZenMode((z) => !z)}
            onToggleWordWrap={() =>
              persistEditorSettings((s) => ({
                ...s,
                wordWrap: s.wordWrap === 'on' ? 'off' : 'on',
              }))
            }
            onToggleMinimap={() =>
              persistEditorSettings((s) => ({ ...s, minimap: !s.minimap }))
            }
            onToggleIndentGuides={() =>
              persistEditorSettings((s) => ({
                ...s,
                indentGuides: s.indentGuides === false,
              }))
            }
            onZoomIn={() =>
              persistEditorSettings((s) => ({
                ...s,
                fontSize: Math.min(24, s.fontSize + 1),
              }))
            }
            onZoomOut={() =>
              persistEditorSettings((s) => ({
                ...s,
                fontSize: Math.max(10, s.fontSize - 1),
              }))
            }
            onResetZoom={() =>
              persistEditorSettings((s) => ({ ...s, fontSize: 14 }))
            }
            onOpenBottomTab={(tab) => {
              setZenMode(false);
              setShowBottomPanel(true);
              setBottomTab(tab);
            }}
            onStartDebugging={() => {
              setDebugInfo('Debugging session started...');
              handleRunActive();
            }}
            onRunWithoutDebugging={() => handleRunActive()}
            onStopExecution={() => {
              abortRef.current?.abort();
              setRunning(false);
              setOutputLines((prev) => [...prev, '[stopped] Execution aborted by user.']);
            }}
            onRestartExecution={() => {
              abortRef.current?.abort();
              window.setTimeout(() => handleRunActive(), 50);
            }}
            onAnalyzeWorkspace={handleAnalyzeWorkspace}
            onClearConsole={() => {
              setOutputLines([]);
              setTerminalLines([]);
            }}
            onOpenExtensionTab={openExtensionTab}
            onInstallOrEnableExtension={(extId) => {
              const isInstalled = installedIds.includes(extId);
              if (!isInstalled) {
                handleInstallExtension(extId);
              } else {
                handleToggleDisableExtension(extId);
              }
            }}
            onOpenWelcome={() => setShowWelcomeModal(true)}
            onOpenKeyboardShortcuts={() => setShowShortcutsModal(true)}
            onPrintTerminalHelp={() => {
              setZenMode(false);
              setShowBottomPanel(true);
              setBottomTab('terminal');
              setTerminalLines((prev) => [
                ...prev,
                '$ help',
                'Commands: ls, cat <path>, touch <path>, run, dart --version, dart run, dart analyze, dart format, dart pub get, ext list, git status, save, clear',
              ]);
            }}
            onNavigateCourses={() => navigate('/courses')}
            onNavigateDartTrack={() => navigate('/courses/course-dart-mastery')}
            onCheckUpdates={() =>
              pushToast({
                title: 'VS Code Workspace Up to Date',
                description: `Monaco Editor + Dart 3.6 Sandbox + ${VSCODE_EXTENSIONS_CATALOG.length} Marketplace Extensions active.`,
                variant: 'success',
              })
            }
            onOpenAbout={() => setShowAboutModal(true)}
          />
        </div>

        {/* Center: Command Palette Search Box + Project Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 justify-center max-w-lg">
          <select
            aria-label="Switch project"
            value={activeProject.id}
            onChange={(e) => navigate(`/workspace/${e.target.value}`)}
            className="text-xs font-semibold bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-700 rounded px-1.5 sm:px-2 py-1 w-full max-w-[105px] sm:max-w-[160px] min-w-0 truncate"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id} className="bg-white dark:bg-[#161B22]">
                {p.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowCommandPalette(true)}
            className="hidden sm:flex items-center justify-center gap-2 flex-1 max-w-xs px-3 py-1 text-[11px] rounded-md border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-[#0D1117] text-slate-500 dark:text-[#8B949E] hover:border-blue-500/60 hover:text-slate-900 dark:hover:text-white truncate whitespace-nowrap"
          >
            <Command className="w-3 h-3 shrink-0" />
            <span className="truncate">{t('ws.commandPaletteHint')}</span>
          </button>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-1 shrink-0">
          {zenMode && (
            <button
              type="button"
              onClick={() => setZenMode(false)}
              className="px-2 py-1 text-[11px] font-semibold rounded border border-blue-500/40 bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white whitespace-nowrap shrink-0"
            >
              Exit Zen Mode
            </button>
          )}
          <button
            type="button"
            onClick={running ? () => abortRef.current?.abort() : handleRunActive}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
              running ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {running ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{running ? t('common.stop') : t('common.run')}</span>
          </button>

          <button
            type="button"
            onClick={() => activeFile && saveFileById(activeFile.id)}
            title="Save (Ctrl/Cmd+S)"
            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{t('common.save')}</span>
          </button>

          <button
            type="button"
            onClick={() => editorRef.current?.trigger('', 'undo', null)}
            title="Undo"
            className="hidden lg:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editorRef.current?.trigger('', 'redo', null)}
            title="Redo"
            className="hidden lg:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={formatActiveDocument}
            title={t('ws.format')}
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap shrink-0"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{t('ws.format')}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            title={t('ws.preview')}
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              showPreview ? 'bg-blue-600/15 text-blue-500' : 'hover:bg-slate-100 dark:hover:bg-[#1C2128]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{t('ws.preview')}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBottomPanel((b) => !b)}
            title={t('ws.togglePanel')}
            className="hidden lg:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <PanelBottom className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShowSidebarDesktop((s) => !s)}
            aria-label={t('ws.toggleSidebar')}
            title={t('ws.toggleSidebar')}
            className="hidden lg:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Menu className="w-4 h-4" />
          </button>

          <LanguageToggle compact />
        </div>
      </header>

      {/* Mobile Workspace Switcher */}
      <div className="lg:hidden grid grid-cols-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-xs font-medium">
        {(
          [
            { id: 'files', label: t('ws.tabFiles'), action: () => setMobilePanel('files') },
            { id: 'editor', label: t('ws.tabEditor'), action: () => setMobilePanel('editor') },
            { id: 'output', label: t('ws.tabOutput'), action: () => setMobilePanel('output') },
            {
              id: 'extensions',
              label: t('ws.extCount'),
              action: () => {
                setSidebarView('extensions');
                setMobilePanel('files');
              },
            },
          ] as const
        ).map((tab) => {
          const active =
            tab.id === 'extensions'
              ? mobilePanel === 'files' && sidebarView === 'extensions'
              : mobilePanel === tab.id && !(tab.id === 'files' && sidebarView === 'extensions');
          return (
            <button
              key={tab.id}
              type="button"
              onClick={tab.action}
              className={`py-2 whitespace-nowrap ${
                active ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' : 'text-slate-500'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main VS Code Body */}
      <div className="flex-1 flex min-h-0">
        {/* Activity Bar + Primary Side Bar */}
        <div
          style={sidebarInlineStyle}
          className={`${
            mobilePanel === 'files' && !zenMode ? 'flex w-full' : 'hidden'
          } ${showSidebarDesktop && !zenMode ? 'lg:flex lg:w-76' : 'lg:hidden'} border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] shrink-0`}
        >
          {/* Activity Bar */}
          <div
            style={activityBarInlineStyle}
            className="w-12 border-r border-slate-200 dark:border-slate-800 flex flex-col items-center justify-between py-2.5 bg-slate-50 dark:bg-[#0D1117]/60 shrink-0"
          >
            <div className="flex flex-col items-center gap-2">
              {(
                [
                  { id: 'explorer', icon: FileCode2, label: t('ws.explorer'), badge: 0 },
                  { id: 'search', icon: Search, label: t('ws.search'), badge: 0 },
                  { id: 'source', icon: GitBranch, label: t('ws.sourceControl'), badge: dirtyIds.size },
                  { id: 'run', icon: BugPlay, label: t('ws.runDebug'), badge: 0 },
                  {
                    id: 'extensions',
                    icon: Blocks,
                    label: t('ws.extensions'),
                    badge: installedIds.length,
                  },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = sidebarView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => setSidebarView(item.id)}
                    className={`relative p-2.5 rounded-lg transition-colors ${
                      active
                        ? 'bg-blue-600/15 text-blue-500'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.badge > 0 && (
                      <span className="absolute -bottom-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-blue-600 text-white text-[9px] font-bold font-mono flex items-center justify-center tabular-nums">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                title={t('ws.openCommandPalette')}
                onClick={() => setShowCommandPalette(true)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <Command className="w-4 h-4" />
              </button>
              <button
                type="button"
                title={t('ws.preferences')}
                onClick={() => setSidebarView('settings')}
                className={`p-2 rounded-lg transition-colors ${
                  sidebarView === 'settings'
                    ? 'bg-blue-600/15 text-blue-500'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sidebar Drawer Panel */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {sidebarView === 'explorer' && (
              <>
                <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]">
                    {t('ws.explorer')}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="New File"
                      onClick={() => setNewNodeType('file')}
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                    >
                      <FilePlus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      title="New Folder"
                      onClick={() => setNewNodeType('folder')}
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                    >
                      <FolderPlus className="w-3.5 h-3.5" />
                    </button>
                    <label
                      title="Upload File"
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <input type="file" onChange={handleUploadFile} className="hidden" />
                    </label>
                    <button
                      type="button"
                      title="Download ZIP"
                      onClick={handleExportProjectZip}
                      className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {newNodeType && (
                  <form
                    onSubmit={handleCreateNode}
                    className="p-2 border-b border-slate-200 dark:border-slate-800 flex gap-1"
                  >
                    <input
                      type="text"
                      autoFocus
                      value={newNodeName}
                      onChange={(e) => setNewNodeName(e.target.value)}
                      placeholder={newNodeType === 'file' ? 'src/app.js' : 'src/components'}
                      className="flex-1 min-w-0 px-2 py-1 text-xs rounded border border-blue-500 bg-white dark:bg-[#0D1117]"
                    />
                    <button type="submit" className="px-2 py-1 text-xs rounded bg-blue-600 text-white">
                      {t('ws.add')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNewNodeType(null);
                        setNewNodeName('');
                      }}
                      className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      aria-label="Cancel new node"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}

                <div className="flex-1 overflow-y-auto">
                  {/* Project Root Tree Section */}
                  <button
                    type="button"
                    onClick={() => setShowExplorerFiles((v) => !v)}
                    className="w-full px-2 py-1.5 bg-slate-100/80 dark:bg-[#0D1117]/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]"
                  >
                    <span className="inline-flex items-center gap-1 truncate">
                      {showExplorerFiles ? (
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span className="truncate">{activeProject.name}</span>
                    </span>
                    <span className="font-mono text-[10px] tabular-nums">{files.length}</span>
                  </button>

                  {showExplorerFiles && (
                    <div className="p-1 space-y-0.5">{renderTreeNodes(explorerTree)}</div>
                  )}

                  {/* TODO Tree Section (when gruntfuggly.todo-tree is active) */}
                  {activeExtIds.has('gruntfuggly.todo-tree') && (
                    <div className="mt-2 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setShowTodoSection((v) => !v)}
                        className="w-full px-2 py-1.5 bg-slate-100/80 dark:bg-[#0D1117]/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]"
                      >
                        <span className="inline-flex items-center gap-1">
                          {showTodoSection ? (
                            <ChevronDown className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5" />
                          )}
                          <ListTodo className="w-3.5 h-3.5 text-amber-400" />
                          {t('ws.todoTree')}
                        </span>
                        <span className="font-mono text-[10px] tabular-nums">{todoItems.length}</span>
                      </button>

                      {showTodoSection && (
                        <div className="p-1.5 space-y-1">
                          {todoItems.length === 0 ? (
                            <p className="px-2 py-1 text-[11px] text-slate-500">{t('ws.noTodos')}</p>
                          ) : (
                            todoItems.map((item, idx) => (
                              <button
                                key={`${item.fileId}-${item.line}-${idx}`}
                                type="button"
                                onClick={() => jumpToFileLine(item.fileId, item.line)}
                                className="w-full text-left px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] text-[11px] space-y-0.5"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono font-bold text-amber-400">
                                    {item.tag}
                                  </span>
                                  <span className="text-[10px] font-mono text-slate-400 truncate">
                                    {item.filePath}:{item.line}
                                  </span>
                                </div>
                                <p className="truncate text-slate-600 dark:text-slate-300">
                                  {item.text}
                                </p>
                              </button>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Snapshots Footer */}
                <div className="p-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleSaveSnapshot}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                    >
                      <History className="w-3.5 h-3.5" />
                      {t('ws.snapshot')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowVersions((v) => !v)}
                      className="px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] tabular-nums"
                      title={t('ws.versions')}
                    >
                      {versions.length}
                    </button>
                  </div>
                  {showVersions && (
                    <div className="max-h-28 overflow-y-auto space-y-1 text-[11px] text-slate-500 dark:text-[#8B949E]">
                      {versions.length === 0 ? (
                        <p>{t('ws.noSnapshots')}</p>
                      ) : (
                        versions.map((v) => (
                          <div key={v.id} className="flex items-center justify-between gap-2 px-1">
                            <span className="truncate">{v.label}</span>
                            <span className="font-mono shrink-0 tabular-nums">{v.fileCount}f</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </>
            )}

            {sidebarView === 'search' && (
              <div className="p-3 space-y-3 overflow-y-auto">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]">
                  {t('ws.searchWorkspace')}
                </p>
                <input
                  ref={searchSidebarInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('ws.findAcrossFiles')}
                  className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
                <div className="space-y-1.5">
                  {searchMatches.map((m, idx) => (
                    <button
                      key={`${m.file.id}-${m.line}-${idx}`}
                      type="button"
                      onClick={() => jumpToFileLine(m.file.id, m.line)}
                      className="w-full text-left p-2 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] space-y-0.5"
                    >
                      <p className="text-[11px] font-semibold text-blue-500">
                        {m.file.path}:{m.line}
                      </p>
                      <p className="text-[11px] font-mono truncate text-slate-600 dark:text-[#8B949E]">
                        {m.preview}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {sidebarView === 'source' && (
              <div className="p-3 space-y-3 overflow-y-auto text-xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]">
                  {t('ws.sourceControl')}
                </p>
                <div className="p-2.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1117] space-y-1">
                  <p className="text-slate-500 dark:text-[#8B949E]">
                    {t('ws.linkedRepo')}:{' '}
                    <span className="text-slate-900 dark:text-slate-200 font-medium">
                      {activeProject.githubRepo || t('ws.notLinked')}
                    </span>
                  </p>
                  <p className="text-slate-500 dark:text-[#8B949E]">
                    {t('ws.branch')}:{' '}
                    <span className="font-mono text-blue-500">
                      {activeProject.githubBranch || 'main'}
                    </span>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>Changes</span>
                    <span className="font-mono tabular-nums">{dirtyIds.size}</span>
                  </div>
                  {dirtyIds.size === 0 ? (
                    <p className="text-[11px] text-slate-500">Working tree clean.</p>
                  ) : (
                    Array.from(dirtyIds).map((id) => {
                      const f = files.find((item) => item.id === id);
                      if (!f) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => openFileTab(id)}
                          className="w-full flex items-center justify-between px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                        >
                          <span className="truncate">{f.path}</span>
                          <span className="text-[10px] font-mono text-amber-500 font-bold">M</span>
                        </button>
                      );
                    })
                  )}
                </div>

                {activeExtIds.has('eamodio.gitlens') && (
                  <div className="p-2.5 rounded border border-indigo-500/30 bg-indigo-500/5 space-y-1">
                    <p className="text-[11px] font-bold text-indigo-400">GitLens Active</p>
                    <p className="text-[11px] text-slate-500 dark:text-[#8B949E] tabular-nums">
                      Tracking {files.filter((f) => f.type === 'file').length} project files ·{' '}
                      {versions.length} local snapshots
                    </p>
                  </div>
                )}

                <Link
                  to={`/github?project=${activeProject.id}`}
                  className="block w-full text-center px-3 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
                >
                  {t('ws.openGithubSync')}
                </Link>
              </div>
            )}

            {sidebarView === 'run' && (
              <div className="p-3 space-y-3 overflow-y-auto text-xs">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]">
                  {t('ws.runDebug')}
                </p>
                <div className="p-2.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1117] space-y-1.5">
                  <p className="text-[11px] text-slate-500">Target File:</p>
                  <p className="font-mono font-semibold text-blue-500 truncate">
                    {activeFile ? `${activeFile.path} (${activeFile.language})` : 'No file selected'}
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-500">Standard Input (stdin):</label>
                  <textarea
                    rows={3}
                    value={stdinValue}
                    onChange={(e) => setStdinValue(e.target.value)}
                    placeholder={t('ws.stdinHint')}
                    className="w-full px-2 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>

                <button
                  type="button"
                  onClick={running ? () => abortRef.current?.abort() : handleRunActive}
                  className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md ${
                    running
                      ? 'bg-rose-600 text-white'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {running ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {running ? t('common.stop') : t('ws.runActiveFile')}
                </button>

                <div className="p-2.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1117] space-y-1">
                  <p className="text-[11px] font-semibold text-slate-500">Last Execution</p>
                  <p className="text-[11px] font-mono text-slate-700 dark:text-slate-300">
                    {debugInfo}
                  </p>
                </div>
              </div>
            )}

            {sidebarView === 'extensions' && (
              <ExtensionsSidebar
                installedIds={installedIds}
                disabledIds={disabledIds}
                activeColorThemeId={editorSettings.colorThemeId}
                activeIconThemeId={editorSettings.iconThemeId}
                onInstall={handleInstallExtension}
                onUninstall={handleUninstallExtension}
                onToggleDisable={handleToggleDisableExtension}
                onApplyColorTheme={handleApplyColorTheme}
                onApplyIconTheme={handleApplyIconTheme}
                onOpenExtension={openExtensionTab}
              />
            )}

            {sidebarView === 'settings' && (
              <div className="p-3 space-y-3 overflow-y-auto text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-slate-600 dark:text-[#8B949E]">
                  <Sliders className="w-3.5 h-3.5" />
                  {t('ws.preferences')}
                </div>

                <div className="space-y-1">
                  <label>{t('ws.colorTheme')}</label>
                  <select
                    value={editorSettings.colorThemeId || 'default-dark'}
                    onChange={(e) => handleApplyColorTheme(e.target.value)}
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    {installedThemeOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label>{t('ws.fileIconTheme')}</label>
                  <select
                    value={editorSettings.iconThemeId || 'none'}
                    onChange={(e) => handleApplyIconTheme(e.target.value)}
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    <option value="none">Minimal Default</option>
                    {activeExtIds.has('pkief.material-icon-theme') && (
                      <option value="pkief.material-icon-theme">Material Icon Theme</option>
                    )}
                    {activeExtIds.has('vscode-icons-team.vscode-icons') && (
                      <option value="vscode-icons-team.vscode-icons">vscode-icons</option>
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="tabular-nums">
                    {t('ws.fontSize')} ({editorSettings.fontSize}px)
                  </label>
                  <input
                    type="range"
                    min={12}
                    max={22}
                    value={editorSettings.fontSize}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, fontSize: Number(e.target.value) }))
                    }
                    className="w-full"
                  />
                </div>

                <div className="space-y-1">
                  <label>{t('ws.fontFamily')}</label>
                  <select
                    value={editorSettings.fontFamily}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, fontFamily: e.target.value }))
                    }
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    <option value="'JetBrains Mono', monospace">JetBrains Mono</option>
                    <option value="'Fira Code', monospace">Fira Code</option>
                    <option value="'Cascadia Code', monospace">Cascadia Code</option>
                    <option value="monospace">System Monospace</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="tabular-nums">
                    {t('ws.lineHeight')} ({editorSettings.lineHeight}px)
                  </label>
                  <input
                    type="range"
                    min={18}
                    max={30}
                    value={editorSettings.lineHeight}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, lineHeight: Number(e.target.value) }))
                    }
                    className="w-full"
                  />
                </div>

                <div className="space-y-1">
                  <label>{t('ws.tabSize')}</label>
                  <select
                    value={editorSettings.tabSize}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, tabSize: Number(e.target.value) }))
                    }
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    <option value={2}>2 {t('ws.spaces')}</option>
                    <option value={4}>4 {t('ws.spaces')}</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label>{t('ws.wordWrap')}</label>
                  <select
                    value={editorSettings.wordWrap}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({
                        ...s,
                        wordWrap: e.target.value as 'on' | 'off',
                      }))
                    }
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    <option value="off">{t('ws.off')}</option>
                    <option value="on">{t('ws.on')}</option>
                  </select>
                </div>

                <label className="flex items-center justify-between">
                  <span>{t('ws.showMinimap')}</span>
                  <input
                    type="checkbox"
                    checked={editorSettings.minimap}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, minimap: e.target.checked }))
                    }
                  />
                </label>

                <label className="flex items-center justify-between">
                  <span>{t('ws.formatOnSave')}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(editorSettings.formatOnSave)}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, formatOnSave: e.target.checked }))
                    }
                  />
                </label>

                <label className="flex items-center justify-between">
                  <span>{t('ws.autoCloseTags')}</span>
                  <input
                    type="checkbox"
                    checked={editorSettings.autoCloseTags !== false}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, autoCloseTags: e.target.checked }))
                    }
                  />
                </label>

                <label className="flex items-center justify-between">
                  <span>{t('ws.indentGuides')}</span>
                  <input
                    type="checkbox"
                    checked={editorSettings.indentGuides !== false}
                    onChange={(e) =>
                      persistEditorSettings((s) => ({ ...s, indentGuides: e.target.checked }))
                    }
                  />
                </label>

                <button
                  type="button"
                  onClick={async () => {
                    await updateUserProfile({ editorSettings });
                    pushToast({ title: 'Editor settings saved', variant: 'success' });
                  }}
                  className="w-full px-3 py-1.5 font-semibold rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  {t('ws.savePreferences')}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Center Editor + Preview + Bottom Panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Open Editor Tabs (Files + Extension Detail Tabs) */}
          <div
            className={`${
              mobilePanel === 'editor' ? 'flex' : 'hidden lg:flex'
            } h-9 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#161B22] overflow-x-auto shrink-0`}
          >
            {openTabIds.map((id) => {
              const active = id === activeTabId;

              if (id.startsWith(EXT_TAB_PREFIX)) {
                const extId = id.slice(EXT_TAB_PREFIX.length);
                const ext = getExtensionById(extId);
                if (!ext) return null;
                return (
                  <div
                    key={id}
                    onClick={() => setActiveTabId(id)}
                    className={`flex items-center gap-2 px-3 border-r border-t-2 border-slate-200 dark:border-slate-800 text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-t-blue-500 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] font-medium'
                        : 'border-t-transparent text-slate-600 dark:text-[#8B949E]'
                    }`}
                  >
                    <Blocks className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span>Extension: {ext.displayName}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const nextTabs = openTabIds.filter((tId) => tId !== id);
                        setOpenTabIds(nextTabs);
                        if (activeTabId === id) {
                          setActiveTabId(nextTabs[0] || null);
                        }
                      }}
                      className="hover:text-rose-500"
                      aria-label={`Close ${ext.displayName}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              }

              const file = files.find((f) => f.id === id);
              if (!file) return null;
              const dirty = dirtyIds.has(id);
              const badge = getFileBadge(
                file.name,
                false,
                editorSettings.iconThemeId,
                activeExtIds
              );

              return (
                <div
                  key={id}
                  onClick={() => setActiveTabId(id)}
                  className={`flex items-center gap-2 px-3 border-r border-t-2 border-slate-200 dark:border-slate-800 text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'border-t-blue-500 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] font-medium'
                      : 'border-t-transparent text-slate-600 dark:text-[#8B949E]'
                  }`}
                >
                  <span
                    className="text-[9px] font-mono font-bold"
                    style={{ color: badge.color }}
                  >
                    {badge.label}
                  </span>
                  <span>{file.name}</span>
                  {dirty && <span className="text-amber-500 font-bold">●</span>}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const nextTabs = openTabIds.filter((tId) => tId !== id);
                      setOpenTabIds(nextTabs);
                      if (activeTabId === id) {
                        setActiveTabId(nextTabs[0] || null);
                      }
                    }}
                    className="hover:text-rose-500"
                    aria-label={`Close ${file.name}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Breadcrumbs Bar */}
          {(activeFile || activeExtension) && (
            <div
              className={`${
                mobilePanel === 'editor' ? 'flex' : 'hidden lg:flex'
              } h-6 px-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1117] items-center justify-between text-[11px] text-slate-500 dark:text-[#8B949E] shrink-0`}
            >
              <div className="flex items-center gap-1 truncate">
                <span className="truncate">{activeProject.name}</span>
                {activeExtension ? (
                  <>
                    <ChevronRight className="w-3 h-3 shrink-0" />
                    <span>Extensions</span>
                    <ChevronRight className="w-3 h-3 shrink-0" />
                    <span className="text-slate-900 dark:text-slate-200 font-medium truncate">
                      {activeExtension.displayName}
                    </span>
                  </>
                ) : (
                  activeFile?.path.split('/').map((seg, idx, arr) => (
                    <React.Fragment key={`${seg}-${idx}`}>
                      <ChevronRight className="w-3 h-3 shrink-0" />
                      <span
                        className={
                          idx === arr.length - 1
                            ? 'text-slate-900 dark:text-slate-200 font-medium truncate'
                            : 'truncate'
                        }
                      >
                        {seg}
                      </span>
                    </React.Fragment>
                  ))
                )}
              </div>
              <span className="font-mono text-[10px] shrink-0 hidden sm:inline">
                {localizedSaveStatus}
              </span>
            </div>
          )}

          {/* Editor / Extension Detail + Optional Live Preview Split */}
          <div className="flex-1 flex min-h-0">
            <div
              className={`${
                mobilePanel === 'editor' ? 'flex-1' : 'hidden lg:block lg:flex-1'
              } min-w-0 h-full`}
            >
              {activeExtension ? (
                <ExtensionDetailView
                  extension={activeExtension}
                  isInstalled={installedIds.includes(activeExtension.id)}
                  isDisabled={disabledIds.includes(activeExtension.id)}
                  activeColorThemeId={editorSettings.colorThemeId}
                  activeIconThemeId={editorSettings.iconThemeId}
                  onInstall={handleInstallExtension}
                  onUninstall={handleUninstallExtension}
                  onToggleDisable={handleToggleDisableExtension}
                  onApplyColorTheme={handleApplyColorTheme}
                  onApplyIconTheme={handleApplyIconTheme}
                />
              ) : activeFile ? (
                <Editor
                  height="100%"
                  path={activeFile.path}
                  language={activeFile.language}
                  theme={activeThemeResolution.monacoThemeName}
                  value={getFileContent(activeFile)}
                  onChange={handleEditorChange}
                  onMount={handleEditorMount}
                  options={{
                    fontSize: editorSettings.fontSize,
                    fontFamily: editorSettings.fontFamily,
                    tabSize: editorSettings.tabSize,
                    lineHeight: editorSettings.lineHeight,
                    wordWrap: editorSettings.wordWrap,
                    minimap: { enabled: editorSettings.minimap },
                    automaticLayout: true,
                    folding: true,
                    bracketPairColorization: { enabled: true },
                    guides: {
                      indentation: editorSettings.indentGuides !== false,
                      bracketPairs: true,
                    },
                    suggestOnTriggerCharacters: true,
                    quickSuggestions: true,
                  }}
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center gap-3 p-6 text-center text-sm text-slate-500">
                  <p>{t('ws.selectFileHint')}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSidebarDesktop(true);
                      setSidebarView('extensions');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                  >
                    <Blocks className="w-3.5 h-3.5 text-blue-500" />
                    {t('ws.openExtensions')}
                  </button>
                </div>
              )}
            </div>

            {showPreview && (
              <div className="w-full lg:w-[42%] border-l border-slate-200 dark:border-slate-800 bg-white flex flex-col">
                <div className="px-3 py-1.5 bg-slate-100 dark:bg-[#161B22] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300 inline-flex items-center gap-2">
                    {t('ws.livePreview')}
                    {liveServerRunning && (
                      <span className="text-[10px] font-mono text-emerald-500">:5500</span>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPreview(false);
                      setLiveServerRunning(false);
                    }}
                    className="text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <iframe
                  title="Workspace Live Preview"
                  sandbox="allow-scripts"
                  srcDoc={webPreviewSrcDoc}
                  className="flex-1 w-full bg-white"
                />
              </div>
            )}
          </div>

          {/* Bottom Panel: Terminal / Output / Problems / Debug Console */}
          {!zenMode && (showBottomPanel || mobilePanel === 'output') && (
            <div
              className={`${
                mobilePanel === 'output' ? 'flex-1' : 'hidden lg:flex h-44'
              } flex-col border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] shrink-0`}
            >
              <div className="px-3 h-8 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-medium">
                <div className="flex items-center gap-5 h-full">
                  {(
                    [
                      { id: 'terminal', label: t('ws.terminal') },
                      { id: 'output', label: t('ws.output') },
                      {
                        id: 'problems',
                        label: `${t('ws.problems')} (${combinedProblems.length})`,
                      },
                      { id: 'debug', label: t('ws.debug') },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setBottomTab(tab.id)}
                      className={`h-full border-b-2 transition-colors whitespace-nowrap tabular-nums ${
                        bottomTab === tab.id
                          ? 'border-blue-600 text-slate-900 dark:text-[#F0F6FC]'
                          : 'border-transparent text-slate-500 dark:text-[#8B949E]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowBottomPanel(false)}
                  className="hidden lg:inline-flex p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  aria-label="Hide Bottom Panel"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 font-mono text-xs bg-[#0D1117] text-[#F0F6FC]">
                {bottomTab === 'terminal' && (
                  <div className="space-y-1">
                    {terminalLines.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap text-slate-300">
                        {line}
                      </div>
                    ))}
                    <form onSubmit={handleTerminalCommand} className="flex items-center gap-2 pt-1">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <input
                        type="text"
                        value={terminalInput}
                        onChange={(e) => setTerminalInput(e.target.value)}
                        placeholder={t('ws.enterCommand')}
                        className="flex-1 bg-transparent focus:outline-none text-emerald-300"
                      />
                    </form>
                  </div>
                )}

                {bottomTab === 'output' && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 pb-1.5 border-b border-slate-800">
                      <span className="text-[11px] text-[#8B949E] shrink-0">stdin:</span>
                      <input
                        type="text"
                        value={stdinValue}
                        onChange={(e) => setStdinValue(e.target.value)}
                        placeholder={t('ws.stdinHint')}
                        className="flex-1 bg-transparent text-xs text-slate-200 focus:outline-none"
                      />
                    </div>
                    {outputLines.length === 0 ? (
                      <p className="text-slate-500">{t('ws.clickRunHint')}</p>
                    ) : (
                      outputLines.map((line, i) => (
                        <div
                          key={i}
                          className={
                            line.startsWith('[stderr]') || line.startsWith('[error]')
                              ? 'text-rose-400'
                              : line.startsWith('[warn]')
                              ? 'text-amber-300'
                              : 'text-emerald-300'
                          }
                        >
                          {line}
                        </div>
                      ))
                    )}
                  </div>
                )}

                {bottomTab === 'problems' && (
                  <div className="space-y-1">
                    {combinedProblems.length === 0 ? (
                      <p className="text-emerald-400 inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {t('ws.noProblems')}
                      </p>
                    ) : (
                      combinedProblems.map((p, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            if (activeFile) {
                              jumpToFileLine(activeFile.id, p.line, p.column);
                            }
                          }}
                          className={`w-full text-left flex items-center gap-2 px-1.5 py-0.5 rounded hover:bg-slate-800/70 ${
                            p.severity === 'Error'
                              ? 'text-rose-400'
                              : p.severity === 'Warning'
                              ? 'text-amber-300'
                              : 'text-sky-300'
                          }`}
                        >
                          {p.severity === 'Error' ? (
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          ) : p.severity === 'Warning' ? (
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Info className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="truncate">
                            [{p.source}] {p.file}:{p.line}:{p.column} — {p.message}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}

                {bottomTab === 'debug' && <p className="text-slate-300">{debugInfo}</p>}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* VS Code Bottom Status Bar */}
      {showStatusBar && !zenMode && (
      <footer
        style={statusBarInlineStyle}
        className="h-6 px-2.5 bg-[#007ACC] text-white text-[11px] flex items-center justify-between gap-3 shrink-0 select-none"
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              setShowSidebarDesktop(true);
              setSidebarView('source');
            }}
            className="inline-flex items-center gap-1 hover:bg-white/15 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
          >
            <GitBranch className="w-3 h-3" />
            <span>{activeProject.githubBranch || 'main'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowBottomPanel(true);
              setBottomTab('problems');
            }}
            className="inline-flex items-center gap-2 hover:bg-white/15 px-1.5 py-0.5 rounded tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errorCount}
            </span>
            <span className="inline-flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              {warningCount}
            </span>
          </button>

          {activeExtIds.has('ritwickdey.liveserver') && (
            <button
              type="button"
              onClick={() => {
                const next = !liveServerRunning;
                setLiveServerRunning(next);
                setShowPreview(next);
              }}
              className="inline-flex items-center gap-1 hover:bg-white/15 px-1.5 py-0.5 rounded font-medium whitespace-nowrap shrink-0"
            >
              <Radio className="w-3 h-3" />
              <span>{liveServerRunning ? t('ws.livePort') : t('ws.goLive')}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0 tabular-nums">
          {activeFile && (
            <>
              <span className="hidden sm:inline">
                Ln {cursorPos.line}, Col {cursorPos.column}
              </span>
              <span className="hidden md:inline">
                {t('ws.spacesLabel')}: {editorSettings.tabSize}
              </span>
              <span className="hidden lg:inline">UTF-8</span>
              <span className="uppercase">{activeFile.language}</span>
            </>
          )}

          {activeExtIds.has('esbenp.prettier-vscode') && (
            <button
              type="button"
              onClick={formatActiveDocument}
              className="hidden sm:inline-flex items-center gap-1 hover:bg-white/15 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
              title="Format with Prettier"
            >
              <Check className="w-3 h-3" />
              <span>Prettier</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setShowSidebarDesktop(true);
              setSidebarView('extensions');
            }}
            className="inline-flex items-center gap-1 hover:bg-white/15 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
          >
            <Blocks className="w-3 h-3" />
            <span>
              {installedIds.length} {t('ws.extCount')}
            </span>
          </button>
        </div>
      </footer>
      )}

      {/* Command Palette Overlay */}
      <CommandPaletteModal
        open={showCommandPalette}
        commands={paletteCommands}
        onClose={() => setShowCommandPalette(false)}
      />

      {/* Quick Open File Modal (Ctrl+P) */}
      <QuickOpenModal
        open={showQuickOpen}
        files={files}
        iconThemeId={editorSettings.iconThemeId}
        activeExtIds={activeExtIds}
        onSelectFile={openFileTab}
        onClose={() => setShowQuickOpen(false)}
      />

      {/* Save As Modal */}
      <SaveAsModal
        open={showSaveAsModal}
        defaultPath={activeFile ? activeFile.path : ''}
        onConfirm={handleSaveAsPath}
        onClose={() => setShowSaveAsModal(false)}
      />

      {/* Keyboard Shortcuts Reference Modal */}
      <KeyboardShortcutsModal
        open={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
      />

      {/* Welcome & Quick Start Modal */}
      <WelcomeTourModal
        open={showWelcomeModal}
        onClose={() => setShowWelcomeModal(false)}
        onNewFile={() => {
          setShowSidebarDesktop(true);
          setSidebarView('explorer');
          setNewNodeType('file');
        }}
        onQuickOpen={() => setShowQuickOpen(true)}
        onOpenExtensions={() => {
          setShowSidebarDesktop(true);
          setSidebarView('extensions');
        }}
        onOpenCommandPalette={() => setShowCommandPalette(true)}
        onOpenTerminalHelp={() => {
          setShowBottomPanel(true);
          setBottomTab('terminal');
        }}
        onNavigateCourses={() => navigate('/courses')}
      />

      {/* About VS Code Workspace Modal */}
      <AboutWorkspaceModal
        open={showAboutModal}
        installedExtensionsCount={installedIds.length}
        onClose={() => setShowAboutModal(false)}
      />
    </div>
  );
}
