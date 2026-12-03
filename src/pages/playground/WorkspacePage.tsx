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
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  FileCode2,
  FilePlus,
  Folder,
  FolderPlus,
  GitBranch,
  History,
  Menu,
  Play,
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
import type { EditorSettings, ProjectFile, ProjectVersion } from '../../types/academy';

type SidebarView = 'explorer' | 'search' | 'source' | 'settings';
type BottomTab = 'terminal' | 'output' | 'problems' | 'debug';
type SaveStatus = 'Saved' | 'Saving...' | 'Save Failed' | 'Unsaved';

function detectLanguage(filename: string): string {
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
  const [activeFileId, setActiveFileId] = useState<string | null>(null);
  const [draftContents, setDraftContents] = useState<Record<string, string>>({});
  const [dirtyIds, setDirtyIds] = useState<Set<string>>(new Set());
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('Saved');

  const [sidebarView, setSidebarView] = useState<SidebarView>('explorer');
  const [mobilePanel, setMobilePanel] = useState<'editor' | 'files' | 'output'>('editor');
  const [showSidebarDesktop, setShowSidebarDesktop] = useState(true);
  const [bottomTab, setBottomTab] = useState<BottomTab>('output');
  const [showPreview, setShowPreview] = useState(false);

  const [newNodeType, setNewNodeType] = useState<'file' | 'folder' | null>(null);
  const [newNodeName, setNewNodeName] = useState('');
  const [renamingFileId, setRenamingFileId] = useState<string | null>(null);
  const [renameFilePath, setRenameFilePath] = useState('');
  const [versions, setVersions] = useState<ProjectVersion[]>([]);
  const [showVersions, setShowVersions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [editorSettings, setEditorSettings] = useState<EditorSettings>(() => ({
    ...DEFAULT_EDITOR_SETTINGS,
    ...(profile?.editorSettings || {}),
    theme: theme === 'dark' ? 'vs-dark' : 'light',
  }));

  const [running, setRunning] = useState(false);
  const [stdinValue, setStdinValue] = useState('');
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const [terminalLines, setTerminalLines] = useState<string[]>([
    'Code Master Academy Integrated Terminal',
    'Type "help", "ls", "run", or "clear".',
  ]);
  const [terminalInput, setTerminalInput] = useState('');
  const [problems, setProblems] = useState<Array<{ file: string; line: number; message: string; severity: string }>>([]);
  const [debugInfo, setDebugInfo] = useState<string>('No active execution telemetry.');

  const editorRef = useRef<MonacoType.editor.IStandaloneCodeEditor | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (profile?.editorSettings) {
      setEditorSettings(profile.editorSettings);
    }
  }, [profile?.editorSettings]);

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

  // Subscribe to active project's files
  useEffect(() => {
    if (!activeProject || !firebaseUser || !isVerified) {
      setFiles([]);
      setOpenTabIds([]);
      setActiveFileId(null);
      return;
    }

    const unsub = onSnapshot(
      collection(db, 'projects', activeProject.id, 'files'),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as ProjectFile);
        list.sort((a, b) => {
          if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
          return a.path.localeCompare(b.path);
        });
        setFiles(list);

        const firstFile = list.find((f) => f.type === 'file');
        setOpenTabIds((prev) => {
          const valid = prev.filter((id) => list.some((f) => f.id === id));
          if (valid.length === 0 && firstFile) return [firstFile.id];
          return valid;
        });
        setActiveFileId((prev) => {
          if (prev && list.some((f) => f.id === prev)) return prev;
          return firstFile?.id || null;
        });
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `projects/${activeProject.id}/files`)
    );

    const unsubVersions = onSnapshot(
      query(collection(db, 'projects', activeProject.id, 'versions'), orderBy('createdAt', 'desc')),
      (snap) => setVersions(snap.docs.map((d) => d.data() as ProjectVersion)),
      () => {}
    );

    return () => {
      unsub();
      unsubVersions();
    };
  }, [activeProject?.id, firebaseUser, isVerified]);

  const activeFile = useMemo(
    () => files.find((f) => f.id === activeFileId) || null,
    [files, activeFileId]
  );

  const getFileContent = useCallback(
    (file: ProjectFile) => {
      return draftContents[file.id] !== undefined ? draftContents[file.id] : file.content;
    },
    [draftContents]
  );

  const saveFileById = useCallback(
    async (fileId: string, contentOverride?: string) => {
      if (!activeProject || !firebaseUser) return;
      const target = files.find((f) => f.id === fileId);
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
    [activeProject, firebaseUser, files, draftContents]
  );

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
    const targetId = activeFile.id;
    saveTimerRef.current = window.setTimeout(() => {
      saveFileById(targetId, nextVal);
    }, 900);
  };

  const handleEditorMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      if (activeFile) {
        saveFileById(activeFile.id, editor.getValue());
      }
    });
    monaco.editor.onDidChangeMarkers(() => {
      const model = editor.getModel();
      if (!model) return;
      const markers = monaco.editor.getModelMarkers({ resource: model.uri });
      setProblems(
        markers.map((m: { startLineNumber: number; message: string; severity: number }) => ({
          file: activeFile?.path || 'active',
          line: m.startLineNumber,
          message: m.message,
          severity: m.severity === 8 ? 'Error' : 'Warning',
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
        setOpenTabIds((prev) => [...prev, fileId]);
        setActiveFileId(fileId);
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
      if (activeFileId === file.id) {
        setActiveFileId(null);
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
    setOpenTabIds((prev) => [...prev, fileId]);
    setActiveFileId(fileId);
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

  const handleRunActive = async () => {
    if (!activeFile) return;
    const lang = activeFile.language;
    if (lang === 'html' || lang === 'css' || activeProject?.language === 'html') {
      setShowPreview(true);
      setBottomTab('output');
      setOutputLines(['[Preview] Updated sandboxed live browser preview.']);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setRunning(true);
    setBottomTab('output');
    setOutputLines([`Running ${activeFile.path} (${lang})...`]);

    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang,
          code: getFileContent(activeFile),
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
  };

  const webPreviewSrcDoc = useMemo(() => {
    const htmlFile = files.find((f) => f.name.endsWith('.html'));
    const cssFile = files.find((f) => f.name.endsWith('.css'));
    const jsFile = files.find((f) => f.name.endsWith('.js'));
    const htmlCode = htmlFile ? getFileContent(htmlFile) : '<p style="padding:16px;font-family:sans-serif;">No index.html found in project.</p>';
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

  const handleTerminalCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim();
    if (!cmd) return;
    setTerminalInput('');
    if (cmd === 'clear') {
      setTerminalLines([]);
      return;
    }
    if (cmd === 'help') {
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Commands: ls, run, git status, save, clear']);
      return;
    }
    if (cmd === 'ls') {
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, files.map((f) => f.path).join('  ') || '(empty)']);
      return;
    }
    if (cmd === 'git status') {
      setTerminalLines((prev) => [
        ...prev,
        `$ ${cmd}`,
        `Branch: ${activeProject?.githubBranch || 'main'} | Modified files: ${dirtyIds.size}`,
      ]);
      return;
    }
    if (cmd === 'run') {
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Executing active file...']);
      handleRunActive();
      return;
    }
    if (cmd === 'save') {
      saveAllFiles();
      setTerminalLines((prev) => [...prev, `$ ${cmd}`, 'Saved all open files.']);
      return;
    }
    setTerminalLines((prev) => [...prev, `$ ${cmd}`, `Command executed: ${cmd}`]);
  };

  const localizedSaveStatus =
    saveStatus === 'Saved'
      ? t('ws.saved')
      : saveStatus === 'Saving...'
      ? t('ws.saving')
      : saveStatus === 'Save Failed'
      ? t('ws.saveFailed')
      : t('ws.unsaved');

  if (!firebaseUser || !isVerified) {
    return (
      <div className="min-h-screen bg-[#0D1117] text-[#F0F6FC] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <BrandLogo size="xl" showText={false} />
        <LanguageToggle />
        <h1 className="text-2xl font-bold">{t('ws.signInTitle')}</h1>
        <p className="text-sm text-[#8B949E] max-w-md">
          {t('ws.signInDesc')}
        </p>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95">
            {t('common.signIn')}
          </Link>
          <Link to="/playground" className="px-5 py-2.5 text-xs font-semibold rounded-lg border border-slate-700 hover:bg-slate-800 transition-all active:scale-95">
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
        <p className="text-sm text-[#8B949E] max-w-md">
          {t('ws.initDesc')}
        </p>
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
          <Link to="/projects" className="px-5 py-2.5 text-xs font-semibold rounded-lg border border-slate-700 transition-all active:scale-95">
            {t('ws.chooseTemplate')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] overflow-hidden">
      {/* IDE Top Toolbar */}
      <header className="h-12 px-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-tight px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
          >
            <BrandLogo size="xs" showText={false} />
            <span>{t('ws.academy')}</span>
          </Link>
          <span className="text-slate-400">/</span>
          <select
            aria-label="Switch project"
            value={activeProject.id}
            onChange={(e) => navigate(`/workspace/${e.target.value}`)}
            className="text-xs font-semibold bg-transparent border border-slate-200 dark:border-slate-700 rounded px-2 py-1 max-w-[160px] truncate"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id} className="bg-white dark:bg-[#161B22]">
                {p.name}
              </option>
            ))}
          </select>
          <span className="hidden sm:inline text-[11px] font-mono text-slate-500 dark:text-[#8B949E] ml-2">
            {localizedSaveStatus}
          </span>
        </div>

        {/* Center/Right Toolbar Controls */}
        <div className="flex items-center gap-1 overflow-x-auto">
          <button
            type="button"
            onClick={running ? () => abortRef.current?.abort() : handleRunActive}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap ${
              running ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {running ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? t('common.stop') : t('common.run')}</span>
          </button>

          <button
            type="button"
            onClick={() => activeFile && saveFileById(activeFile.id)}
            title="Save (Ctrl/Cmd+S)"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t('common.save')}</span>
          </button>

          <button
            type="button"
            onClick={saveAllFiles}
            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
          >
            {t('ws.saveAll')}
          </button>

          <button
            type="button"
            onClick={() => editorRef.current?.trigger('', 'undo', null)}
            title="Undo"
            className="hidden sm:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editorRef.current?.trigger('', 'redo', null)}
            title="Redo"
            className="hidden sm:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => editorRef.current?.getAction('editor.action.formatDocument')?.run()}
            title={t('ws.format')}
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 text-xs rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Wand2 className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t('ws.format')}</span>
          </button>

          <button
            type="button"
            onClick={() => editorRef.current?.getAction('editor.action.startFindReplaceAction')?.run()}
            title="Find and Replace (Ctrl/Cmd+H)"
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1.5 text-xs rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t('ws.find')}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              showPreview ? 'bg-blue-600/15 text-blue-500' : 'hover:bg-slate-100 dark:hover:bg-[#1C2128]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t('ws.preview')}</span>
          </button>

          <LanguageToggle compact />

          <button
            type="button"
            onClick={() => setShowSidebarDesktop((s) => !s)}
            aria-label="Toggle Explorer"
            className="hidden lg:inline-flex p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Workspace Switcher */}
      <div className="lg:hidden grid grid-cols-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-xs font-medium">
        {(
          [
            { id: 'files', label: t('ws.tabFiles') },
            { id: 'editor', label: t('ws.tabEditor') },
            { id: 'output', label: t('ws.tabOutput') },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobilePanel(tab.id)}
            className={`py-2 ${
              mobilePanel === tab.id ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600' : 'text-slate-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main VS Code Body */}
      <div className="flex-1 flex min-h-0">
        {/* Activity Bar + Sidebar */}
        <div
          className={`${
            mobilePanel === 'files' ? 'flex w-full' : 'hidden'
          } ${showSidebarDesktop ? 'lg:flex lg:w-72' : 'lg:hidden'} border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] shrink-0`}
        >
          {/* Activity Bar */}
          <div className="w-12 border-r border-slate-200 dark:border-slate-800 flex flex-col items-center py-3 gap-3">
            {[
              { id: 'explorer' as const, icon: FileCode2, label: t('ws.explorer') },
              { id: 'search' as const, icon: Search, label: t('ws.search') },
              { id: 'source' as const, icon: GitBranch, label: t('ws.sourceControl') },
              { id: 'settings' as const, icon: Settings, label: t('ws.preferences') },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  onClick={() => setSidebarView(item.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    sidebarView === item.id
                      ? 'bg-blue-600/15 text-blue-600 dark:text-blue-400'
                      : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              );
            })}
          </div>

          {/* Sidebar Drawer Panel */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {sidebarView === 'explorer' && (
              <>
                <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 dark:text-[#8B949E]">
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
                    <label title="Upload File" className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] cursor-pointer">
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
                  <form onSubmit={handleCreateNode} className="p-2 border-b border-slate-200 dark:border-slate-800 flex gap-1">
                    <input
                      type="text"
                      autoFocus
                      value={newNodeName}
                      onChange={(e) => setNewNodeName(e.target.value)}
                      placeholder={newNodeType === 'file' ? 'app.py' : 'src/utils'}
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

                <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
                  {files.map((file) => {
                    const selected = activeFileId === file.id;
                    const dirty = dirtyIds.has(file.id);
                    if (renamingFileId === file.id) {
                      return (
                        <form
                          key={file.id}
                          onSubmit={(e) => handleRenameNode(e, file)}
                          className="flex items-center gap-1 px-1.5 py-1"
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
                        className={`group flex items-center justify-between gap-2 px-2 py-1.5 rounded text-xs cursor-pointer ${
                          selected
                            ? 'bg-blue-600/15 text-blue-600 dark:text-blue-400 font-medium'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                        }`}
                        onClick={() => {
                          if (file.type === 'file') {
                            if (!openTabIds.includes(file.id)) {
                              setOpenTabIds((prev) => [...prev, file.id]);
                            }
                            setActiveFileId(file.id);
                            setMobilePanel('editor');
                          }
                        }}
                      >
                        <span className="flex items-center gap-2 truncate">
                          {file.type === 'folder' ? (
                            <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          ) : (
                            <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="truncate">{file.path}</span>
                          {dirty && <span className="text-[10px] text-amber-500">*</span>}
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
                  })}
                </div>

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
                      className="px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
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
                            <span className="font-mono shrink-0">{v.fileCount}f</span>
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
                <p className="text-xs font-semibold text-slate-600 dark:text-[#8B949E]">{t('ws.searchWorkspace')}</p>
                <input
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
                      onClick={() => {
                        if (!openTabIds.includes(m.file.id)) setOpenTabIds((p) => [...p, m.file.id]);
                        setActiveFileId(m.file.id);
                        setMobilePanel('editor');
                      }}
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
              <div className="p-3 space-y-3">
                <p className="text-xs font-semibold text-slate-600 dark:text-[#8B949E]">{t('ws.sourceControl')}</p>
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('ws.linkedRepo')}: {activeProject.githubRepo || t('ws.notLinked')}
                </p>
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('ws.branch')}: {activeProject.githubBranch || 'main'}
                </p>
                <Link
                  to={`/github?project=${activeProject.id}`}
                  className="block w-full text-center px-3 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
                >
                  {t('ws.openGithubSync')}
                </Link>
              </div>
            )}

            {sidebarView === 'settings' && (
              <div className="p-3 space-y-3 overflow-y-auto text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-slate-600 dark:text-[#8B949E]">
                  <Sliders className="w-3.5 h-3.5" />
                  {t('ws.preferences')}
                </div>
                <div className="space-y-1">
                  <label>{t('ws.fontSize')} ({editorSettings.fontSize}px)</label>
                  <input
                    type="range"
                    min={12}
                    max={22}
                    value={editorSettings.fontSize}
                    onChange={(e) =>
                      setEditorSettings((s) => ({ ...s, fontSize: Number(e.target.value) }))
                    }
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label>{t('ws.fontFamily')}</label>
                  <select
                    value={editorSettings.fontFamily}
                    onChange={(e) =>
                      setEditorSettings((s) => ({ ...s, fontFamily: e.target.value }))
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
                  <label>{t('ws.lineHeight')} ({editorSettings.lineHeight}px)</label>
                  <input
                    type="range"
                    min={18}
                    max={30}
                    value={editorSettings.lineHeight}
                    onChange={(e) =>
                      setEditorSettings((s) => ({ ...s, lineHeight: Number(e.target.value) }))
                    }
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label>{t('ws.tabSize')}</label>
                  <select
                    value={editorSettings.tabSize}
                    onChange={(e) =>
                      setEditorSettings((s) => ({ ...s, tabSize: Number(e.target.value) }))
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
                      setEditorSettings((s) => ({ ...s, wordWrap: e.target.value as 'on' | 'off' }))
                    }
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    <option value="off">{t('ws.off')}</option>
                    <option value="on">{t('ws.on')}</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label>{t('ws.editorTheme')}</label>
                  <select
                    value={editorSettings.theme}
                    onChange={(e) =>
                      setEditorSettings((s) => ({ ...s, theme: e.target.value as 'vs-dark' | 'light' }))
                    }
                    className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    <option value="vs-dark">VS Code Dark</option>
                    <option value="light">VS Code Light</option>
                  </select>
                </div>
                <label className="flex items-center justify-between">
                  <span>{t('ws.showMinimap')}</span>
                  <input
                    type="checkbox"
                    checked={editorSettings.minimap}
                    onChange={(e) =>
                      setEditorSettings((s) => ({ ...s, minimap: e.target.checked }))
                    }
                  />
                </label>
                <button
                  type="button"
                  onClick={async () => {
                    await updateUserProfile({ editorSettings });
                    pushToast({ title: 'Editor settings saved', variant: 'success' });
                  }}
                  className="w-full px-3 py-1.5 font-semibold rounded bg-blue-600 text-white"
                >
                  {t('ws.savePreferences')}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Center Editor + Preview + Bottom Panel */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Open Editor Tabs */}
          <div
            className={`${
              mobilePanel === 'editor' ? 'flex' : 'hidden lg:flex'
            } h-9 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#161B22] overflow-x-auto shrink-0`}
          >
            {openTabIds.map((id) => {
              const file = files.find((f) => f.id === id);
              if (!file) return null;
              const active = id === activeFileId;
              const dirty = dirtyIds.has(id);
              return (
                <div
                  key={id}
                  onClick={() => setActiveFileId(id)}
                  className={`flex items-center gap-2 px-3 border-r border-slate-200 dark:border-slate-800 text-xs cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] font-medium'
                      : 'text-slate-600 dark:text-[#8B949E]'
                  }`}
                >
                  <span>{file.name}</span>
                  {dirty && <span className="text-amber-500">*</span>}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const nextTabs = openTabIds.filter((t) => t !== id);
                      setOpenTabIds(nextTabs);
                      if (activeFileId === id) {
                        setActiveFileId(nextTabs[0] || null);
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

          {/* Editor + Optional Live Preview Split */}
          <div className="flex-1 flex min-h-0">
            <div
              className={`${
                mobilePanel === 'editor' ? 'flex-1' : 'hidden lg:block lg:flex-1'
              } min-w-0 h-full`}
            >
              {activeFile ? (
                <Editor
                  height="100%"
                  path={activeFile.path}
                  language={activeFile.language}
                  theme={editorSettings.theme}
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
                  }}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-slate-500">
                  {t('ws.selectFileHint')}
                </div>
              )}
            </div>

            {showPreview && (
              <div className="w-full lg:w-[42%] border-l border-slate-200 dark:border-slate-800 bg-white flex flex-col">
                <div className="px-3 py-1.5 bg-slate-100 dark:bg-[#161B22] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{t('ws.livePreview')}</span>
                  <button type="button" onClick={() => setShowPreview(false)} className="text-slate-500 hover:text-white">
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
          <div
            className={`${
              mobilePanel === 'output' ? 'flex-1' : 'hidden lg:flex h-48'
            } flex-col border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] shrink-0`}
          >
            <div className="px-3 h-9 border-b border-slate-200 dark:border-slate-800 flex items-center gap-5 text-xs font-medium">
              {(
                [
                  { id: 'terminal', label: t('ws.terminal') },
                  { id: 'output', label: t('ws.output') },
                  { id: 'problems', label: `${t('ws.problems')} (${problems.length})` },
                  { id: 'debug', label: t('ws.debug') },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBottomTab(tab.id)}
                  className={`h-full border-b-2 transition-colors whitespace-nowrap ${
                    bottomTab === tab.id
                      ? 'border-blue-600 text-slate-900 dark:text-[#F0F6FC]'
                      : 'border-transparent text-slate-500 dark:text-[#8B949E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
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
                  {problems.length === 0 ? (
                    <p className="text-emerald-400 inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {t('ws.noProblems')}
                    </p>
                  ) : (
                    problems.map((p, i) => (
                      <div key={i} className="flex items-center gap-2 text-amber-300">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          {p.file}:{p.line} — [{p.severity}] {p.message}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}

              {bottomTab === 'debug' && <p className="text-slate-300">{debugInfo}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
