import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  CheckCircle2,
  ExternalLink,
  GitCommit,
  KeyRound,
  Link2,
  Loader2,
  Plus,
  RefreshCw,
  Unlink,
  UploadCloud,
  DownloadCloud,
} from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { ComposedModuleIcon3D } from '../../components/ui/ComposedModuleIcon3D';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { readApiJson } from '../../lib/api';
import { db } from '../../lib/firebase';
import type { ProjectFile } from '../../types/academy';

interface GithubRepoItem {
  id: number;
  name: string;
  fullName: string;
  isPrivate: boolean;
  defaultBranch: string;
  htmlUrl: string;
  description: string;
}

interface GithubCommitItem {
  sha: string;
  message: string;
  author: string;
  date: string;
  url: string;
}

export function GithubIntegrationPage() {
  const [searchParams] = useSearchParams();
  const { firebaseUser, isVerified, getAuthHeaders } = useAuth();
  const { projects, syncHistory, createNotification, unlockAchievement, pushToast } = useAcademy();
  const { t } = useLanguage();

  const [oauthConfigured, setOauthConfigured] = useState(false);
  const [callbackUrl, setCallbackUrl] = useState('');
  const [connected, setConnected] = useState(false);
  const [ghUser, setGhUser] = useState<{ username: string; avatarUrl: string } | null>(null);
  const [patInput, setPatInput] = useState('');
  const [showPatBox, setShowPatBox] = useState(false);
  const [connectingToken, setConnectingToken] = useState(false);
  const [connectError, setConnectError] = useState('');

  const [repos, setRepos] = useState<GithubRepoItem[]>([]);
  const [selectedRepo, setSelectedRepo] = useState('');
  const [branches, setBranches] = useState<string[]>(['main']);
  const [selectedBranch, setSelectedBranch] = useState('main');
  const [commits, setCommits] = useState<GithubCommitItem[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project') || '');
  const [commitMessage, setCommitMessage] = useState('Sync project from Code Master Academy');

  const [newRepoName, setNewRepoName] = useState('');
  const [newRepoPrivate, setNewRepoPrivate] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [creatingRepo, setCreatingRepo] = useState(false);

  useEffect(() => {
    if (!selectedProjectId && projects.length > 0) {
      setSelectedProjectId(projects[0].id);
    }
  }, [projects, selectedProjectId]);

  const loadStatusAndRepos = useCallback(async () => {
    if (!firebaseUser || !isVerified) return;
    const headers = await getAuthHeaders();
    const cfgRes = await fetch('/api/github/config');
    if (cfgRes.ok) {
      const cfg = await readApiJson<{ oauthConfigured?: boolean; callbackUrl?: string }>(cfgRes);
      setOauthConfigured(Boolean(cfg.oauthConfigured));
      setCallbackUrl(cfg.callbackUrl || `${window.location.origin}/auth/github/callback`);
    }

    const statusRes = await fetch('/api/github/status', { headers });
    if (statusRes.ok) {
      const st = await readApiJson<{
        connected?: boolean;
        username?: string;
        avatarUrl?: string;
        connectedAt?: string;
      }>(statusRes);
      setConnected(Boolean(st.connected));
      if (st.connected) {
        setGhUser({ username: st.username || '', avatarUrl: st.avatarUrl || '' });
        await updateDoc(doc(db, 'users', firebaseUser.uid, 'private', 'info'), {
          githubUsername: st.username,
          githubAvatarUrl: st.avatarUrl,
          githubConnectedAt: st.connectedAt,
          updatedAt: serverTimestamp(),
        }).catch(() => {});

        const reposRes = await fetch('/api/github/repos', { headers });
        if (reposRes.ok) {
          const rJson = await readApiJson<{ repos?: GithubRepoItem[] }>(reposRes);
          const list = rJson.repos || [];
          setRepos(list);
          if (list[0]) {
            setSelectedRepo((prev) => prev || list[0].fullName);
            setSelectedBranch((prev) => prev || list[0].defaultBranch || 'main');
          }
        }
      } else {
        setGhUser(null);
      }
    }
  }, [firebaseUser, isVerified, getAuthHeaders]);

  useEffect(() => {
    loadStatusAndRepos();
  }, [loadStatusAndRepos]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.origin !== window.location.origin &&
        !event.origin.endsWith('.run.app') &&
        !event.origin.includes('localhost')
      ) {
        return;
      }
      if (event.data?.type === 'GITHUB_OAUTH_SUCCESS') {
        setConnectError('');
        pushToast({
          title: 'GitHub Connected',
          description: `Authenticated as ${event.data.username}`,
          variant: 'success',
        });
        loadStatusAndRepos();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [loadStatusAndRepos, pushToast]);

  const loadRepoDetails = useCallback(
    async (repoFullName: string, branch: string) => {
      if (!repoFullName || !connected) return;
      const headers = await getAuthHeaders();
      const [brRes, cmRes] = await Promise.all([
        fetch(`/api/github/branches?repo=${encodeURIComponent(repoFullName)}`, { headers }),
        fetch(`/api/github/commits?repo=${encodeURIComponent(repoFullName)}&branch=${encodeURIComponent(branch)}`, { headers }),
      ]);
      if (brRes.ok) {
        const bJson = await readApiJson<{ branches?: string[] }>(brRes);
        if (bJson.branches?.length) {
          setBranches(bJson.branches);
          if (!bJson.branches.includes(branch)) {
            setSelectedBranch(bJson.branches[0]);
          }
        } else {
          setBranches([branch || 'main']);
        }
      }
      if (cmRes.ok) {
        const cJson = await readApiJson<{ commits?: GithubCommitItem[] }>(cmRes);
        setCommits(cJson.commits || []);
      } else {
        setCommits([]);
      }
    },
    [connected, getAuthHeaders]
  );

  useEffect(() => {
    if (selectedRepo && connected) {
      loadRepoDetails(selectedRepo, selectedBranch);
    }
  }, [selectedRepo, selectedBranch, connected, loadRepoDetails]);

  const handleOAuthConnect = async () => {
    setConnectError('');
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/github/auth-url', { headers });
      const data = await readApiJson<{ url?: string }>(res);
      if (!res.ok || !data.url) {
        setShowPatBox(true);
        pushToast({
          title: 'GitHub OAuth App not configured',
          description: 'Connect your personal GitHub account using a Personal Access Token below.',
          variant: 'info',
        });
        return;
      }
      const popup = window.open(data.url, 'github_oauth_popup', 'width=620,height=720');
      if (!popup) {
        pushToast({ title: 'Popup blocked', description: 'Allow popups to connect GitHub.', variant: 'error' });
      }
    } catch (err) {
      pushToast({
        title: 'OAuth request failed',
        description: err instanceof Error ? err.message : 'Unable to start GitHub OAuth.',
        variant: 'error',
      });
    }
  };

  const handleConnectToken = async (e: React.FormEvent) => {
    e.preventDefault();
    setConnectError('');
    if (!patInput.trim()) {
      setConnectError('Please paste your GitHub Personal Access Token.');
      return;
    }
    setConnectingToken(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/github/connect-token', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: patInput.trim() }),
      });
      const data = await readApiJson<{ username?: string; error?: string }>(res);
      if (!res.ok) {
        setConnectError(data.error || 'GitHub token verification failed.');
        pushToast({ title: 'Connection failed', description: data.error, variant: 'error' });
        return;
      }
      setPatInput('');
      setShowPatBox(false);
      pushToast({ title: `Connected to GitHub as @${data.username}`, variant: 'success' });
      await loadStatusAndRepos();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach server.';
      setConnectError(msg);
      pushToast({ title: 'Connection failed', description: msg, variant: 'error' });
    } finally {
      setConnectingToken(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      const headers = await getAuthHeaders();
      await fetch('/api/github/disconnect', { method: 'POST', headers });
      if (firebaseUser) {
        await updateDoc(doc(db, 'users', firebaseUser.uid, 'private', 'info'), {
          githubUsername: '',
          githubAvatarUrl: '',
          githubConnectedAt: '',
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
      setConnected(false);
      setGhUser(null);
      setRepos([]);
      setSelectedRepo('');
      setCommits([]);
      pushToast({ title: 'GitHub account disconnected', variant: 'info' });
    } catch (err) {
      pushToast({
        title: 'Disconnect failed',
        description: err instanceof Error ? err.message : 'Please try again.',
        variant: 'error',
      });
    }
  };

  const handleCreateRepo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRepoName.trim() || creatingRepo) return;
    setCreatingRepo(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/github/repos/create', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newRepoName.trim(), isPrivate: newRepoPrivate }),
      });
      const data = await readApiJson<{ repo?: GithubRepoItem; error?: string }>(res);
      if (!res.ok || !data.repo) {
        pushToast({ title: 'Create repo failed', description: data.error, variant: 'error' });
        return;
      }
      setNewRepoName('');
      setSelectedRepo(data.repo.fullName);
      setSelectedBranch(data.repo.defaultBranch || 'main');
      pushToast({ title: 'Repository created', description: data.repo.fullName, variant: 'success' });
      await loadStatusAndRepos();
    } catch (err) {
      pushToast({
        title: 'Create repo failed',
        description: err instanceof Error ? err.message : 'Unable to create repository.',
        variant: 'error',
      });
    } finally {
      setCreatingRepo(false);
    }
  };

  const recordSync = async (action: 'push' | 'pull', status: 'success' | 'failed', message: string) => {
    if (!firebaseUser) return;
    const proj = projects.find((p) => p.id === selectedProjectId);
    const syncId = `sync-${Date.now()}`;
    await setDoc(doc(db, 'users', firebaseUser.uid, 'githubSyncHistory', syncId), {
      id: syncId,
      userId: firebaseUser.uid,
      projectId: selectedProjectId,
      projectName: proj?.name || 'Project',
      repoFullName: selectedRepo,
      branch: selectedBranch,
      action,
      commitMessage: message,
      status,
      syncedAt: serverTimestamp(),
    });
  };

  const handlePushProject = async () => {
    if (!selectedProjectId || !selectedRepo || !firebaseUser) return;
    setSyncing(true);
    try {
      const filesSnap = await getDocs(
        query(collection(db, 'projects', selectedProjectId, 'files'), where('ownerId', '==', firebaseUser.uid))
      );
      const payloadFiles = filesSnap.docs
        .map((d) => d.data() as ProjectFile)
        .filter((f) => f.type === 'file')
        .map((f) => ({ path: f.path, content: f.content || '' }));

      if (payloadFiles.length === 0) {
        pushToast({
          title: 'Project has no files to push',
          description: 'Open the project in VS Code Workspace and add at least one file first.',
          variant: 'info',
        });
        return;
      }

      const headers = await getAuthHeaders();
      const res = await fetch('/api/github/push', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          repoFullName: selectedRepo,
          branch: selectedBranch,
          commitMessage,
          files: payloadFiles,
        }),
      });
      const data = await readApiJson<{ syncedAt?: string; filesSynced?: number; error?: string }>(res);
      if (!res.ok) {
        await recordSync('push', 'failed', data.error || 'Push failed');
        await createNotification({
          type: 'github_sync_failed',
          title: 'GitHub Sync Failed',
          message: data.error || 'Could not push project files.',
          link: '/github',
        });
        pushToast({ title: 'Push failed', description: data.error, variant: 'error' });
        return;
      }

      await updateDoc(doc(db, 'projects', selectedProjectId), {
        githubRepo: selectedRepo,
        githubBranch: selectedBranch,
        lastSyncedAt: data.syncedAt,
        updatedAt: serverTimestamp(),
      });
      await recordSync('push', 'success', commitMessage);
      await createNotification({
        type: 'github_sync_success',
        title: 'GitHub Sync Successful',
        message: `Pushed ${data.filesSynced} files to ${selectedRepo} (${selectedBranch}).`,
        link: '/github',
      });
      await unlockAchievement('github-sync', 'Open Source Sync', 'Synchronized a project to a GitHub repository.');
      pushToast({ title: 'Pushed to GitHub', description: `${data.filesSynced} files committed.`, variant: 'success' });
      await loadRepoDetails(selectedRepo, selectedBranch);
    } catch (err) {
      pushToast({
        title: 'Push failed',
        description: err instanceof Error ? err.message : 'Unable to push project to GitHub.',
        variant: 'error',
      });
    } finally {
      setSyncing(false);
    }
  };

  const handlePullProject = async () => {
    if (!selectedProjectId || !selectedRepo || !firebaseUser) return;
    setSyncing(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/github/pull', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoFullName: selectedRepo, branch: selectedBranch }),
      });
      const data = await readApiJson<{ files?: Array<{ path: string; content: string }>; error?: string }>(res);
      if (!res.ok) {
        await recordSync('pull', 'failed', data.error || 'Pull failed');
        pushToast({ title: 'Pull failed', description: data.error, variant: 'error' });
        return;
      }
      const pulled = (data.files || []) as Array<{ path: string; content: string }>;
      const existingSnap = await getDocs(
        query(collection(db, 'projects', selectedProjectId, 'files'), where('ownerId', '==', firebaseUser.uid))
      );
      const existingIds = new Set(existingSnap.docs.map((d) => d.id));

      const langMap: Record<string, string> = {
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
        php: 'php',
        java: 'java',
        c: 'c',
        cpp: 'cpp',
        cs: 'csharp',
        sql: 'sql',
        json: 'json',
        md: 'markdown',
      };
      for (const f of pulled) {
        const fileId = `file-${f.path.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80)}`;
        const name = f.path.split('/').pop() || f.path;
        const ext = name.split('.').pop()?.toLowerCase() || '';
        const fileRef = doc(db, 'projects', selectedProjectId, 'files', fileId);
        if (existingIds.has(fileId)) {
          await updateDoc(fileRef, {
            path: f.path,
            name,
            language: langMap[ext] || 'plaintext',
            content: f.content,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(fileRef, {
            id: fileId,
            projectId: selectedProjectId,
            ownerId: firebaseUser.uid,
            path: f.path,
            name,
            type: 'file',
            language: langMap[ext] || 'plaintext',
            content: f.content,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      await recordSync('pull', 'success', `Pulled ${pulled.length} files from ${selectedBranch}`);
      pushToast({ title: 'Pulled from GitHub', description: `${pulled.length} files updated.`, variant: 'success' });
    } catch (err) {
      pushToast({
        title: 'Pull failed',
        description: err instanceof Error ? err.message : 'Unable to pull files from GitHub.',
        variant: 'error',
      });
    } finally {
      setSyncing(false);
    }
  };

  if (!firebaseUser || !isVerified) {
    return (
      <AppShell title={t('nav.githubSync')}>
        <div className="p-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-center space-y-4">
          <h2 className="text-lg font-semibold">{t('github.signInTitle')}</h2>
          <Link to="/login" className="inline-block px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95">
            {t('common.signIn')}
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={t('github.title')} breadcrumbs={[{ label: t('github.breadcrumb') }]}>
      <div className="space-y-6">
        {/* Account Connection Card */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {connected && ghUser ? (
                <img
                  src={ghUser.avatarUrl}
                  alt={ghUser.username}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full border border-slate-700"
                />
              ) : (
                <ComposedModuleIcon3D module="github" size="lg" />
              )}
              <div>
                <h2 className="text-base font-semibold">
                  {connected && ghUser ? t('github.connectedAs', { username: ghUser.username }) : t('github.connectPrompt')}
                </h2>
                <p className="text-xs text-slate-600 dark:text-[#8B949E]">
                  {connected ? t('github.connectedDesc') : t('github.connectDesc')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {connected ? (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleDisconnect}
                  className="module-btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  <Unlink className="w-3.5 h-3.5" />
                  {t('github.disconnect')}
                </motion.button>
              ) : (
                <>
                  {oauthConfigured && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={handleOAuthConnect}
                      className="module-btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      {t('github.connectOauth')}
                    </motion.button>
                  )}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setShowPatBox((s) => !s)}
                    className={`module-btn-shimmer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg ${
                      oauthConfigured
                        ? 'border border-slate-300 dark:border-slate-700'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    {t('github.useToken')}
                  </motion.button>
                </>
              )}
            </div>
          </div>

          {!connected && (showPatBox || !oauthConfigured) && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1117] p-4 space-y-3">
                <p className="text-xs font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {t('github.personalGuideTitle')}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 dark:text-[#8B949E]">
                  <span>{t('github.step1Text')}</span>
                  <a
                    href="https://github.com/settings/tokens/new?scopes=repo,read:user&description=Code%20Master%20Academy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t('github.generateTokenBtn')}
                  </a>
                </div>
                <p className="text-xs text-slate-600 dark:text-[#8B949E]">{t('github.step2Text')}</p>
              </div>

              {connectError && (
                <div className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300">
                  {connectError}
                </div>
              )}

              <form onSubmit={handleConnectToken} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="password"
                  required
                  value={patInput}
                  onChange={(e) => setPatInput(e.target.value)}
                  placeholder={t('github.patPlaceholder')}
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] font-mono"
                />
                <button
                  type="submit"
                  disabled={connectingToken || !patInput.trim()}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:opacity-95 disabled:opacity-60"
                >
                  {connectingToken && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {connectingToken ? t('github.connecting') : t('github.verifyConnect')}
                </button>
              </form>

              {!oauthConfigured && callbackUrl && (
                <p className="text-[11px] text-slate-500 dark:text-[#8B949E]">
                  {t('github.adminOauthNote')}:{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0D1117] font-mono">
                    {callbackUrl}
                  </code>
                </p>
              )}
            </div>
          )}
        </section>

        {/* Sync Workflow Panel */}
        {connected && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{t('github.syncProject')}</h3>
                <button
                  type="button"
                  onClick={loadStatusAndRepos}
                  className="inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  {t('github.refreshRepos')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('github.academyProject')}</label>
                  {projects.length === 0 ? (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30">
                      <span>{t('github.noProjectsHint')}</span>
                      <Link to="/projects" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline shrink-0">
                        {t('github.createProjectLink')}
                      </Link>
                    </div>
                  ) : (
                    <select
                      value={selectedProjectId}
                      onChange={(e) => setSelectedProjectId(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('github.targetRepo')}</label>
                  <select
                    value={selectedRepo}
                    onChange={(e) => {
                      const nextRepo = e.target.value;
                      setSelectedRepo(nextRepo);
                      const repoMeta = repos.find((r) => r.fullName === nextRepo);
                      if (repoMeta?.defaultBranch) {
                        setSelectedBranch(repoMeta.defaultBranch);
                      }
                      setCommits([]);
                    }}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    {repos.map((r) => (
                      <option key={r.id} value={r.fullName}>
                        {r.fullName} {r.isPrivate ? `(${t('github.private')})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('github.branch')}</label>
                  <select
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    {branches.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="block text-xs font-medium">{t('github.commitMessage')}</label>
                  <input
                    type="text"
                    value={commitMessage}
                    onChange={(e) => setCommitMessage(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  disabled={syncing || !selectedProjectId || !selectedRepo}
                  onClick={handlePushProject}
                  className="module-btn-shimmer inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  <UploadCloud className="w-4 h-4" />
                  {syncing ? t('github.syncing') : t('github.pushBtn')}
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.94 }}
                  disabled={syncing || !selectedProjectId || !selectedRepo}
                  onClick={handlePullProject}
                  className="module-btn-shimmer inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] disabled:opacity-50"
                >
                  <DownloadCloud className="w-4 h-4" />
                  {t('github.pullBtn')}
                </motion.button>
              </div>

              {/* Create New Repository Inline */}
              <form
                onSubmit={handleCreateRepo}
                className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3"
              >
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('github.createRepoTitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newRepoName}
                    onChange={(e) => setNewRepoName(e.target.value)}
                    placeholder="new-repository-name"
                    className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                  <label className="inline-flex items-center gap-1.5 text-xs px-2">
                    <input
                      type="checkbox"
                      checked={newRepoPrivate}
                      onChange={(e) => setNewRepoPrivate(e.target.checked)}
                    />
                    {t('github.private')}
                  </label>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    disabled={creatingRepo || !newRepoName.trim()}
                    className="module-btn-shimmer inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-violet-600 text-white disabled:opacity-60"
                  >
                    {creatingRepo ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                    {t('github.createRepoBtn')}
                  </motion.button>
                </div>
              </form>
            </section>

            {/* Commit History */}
            <section className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
              <h3 className="text-base font-semibold">{t('github.recentCommits', { branch: selectedBranch })}</h3>
              {commits.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('github.selectRepoHint')}
                </p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-80 overflow-y-auto">
                  {commits.map((c) => (
                    <div key={c.sha} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-medium text-slate-900 dark:text-[#F0F6FC] truncate">
                          {c.message}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-[#8B949E]">
                          <span className="font-mono">{c.sha}</span> · {c.author}
                        </p>
                      </div>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-blue-500 shrink-0"
                        aria-label="View commit on GitHub"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* Sync History Log */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
          <h3 className="text-base font-semibold">{t('github.syncHistory')}</h3>
          {syncHistory.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-[#8B949E]">{t('github.noSyncHistory')}</p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {syncHistory.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <GitCommit className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium truncate">
                        {item.projectName} → {item.repoFullName} ({item.branch})
                      </p>
                      <p className="text-slate-500 dark:text-[#8B949E] truncate">
                        {item.action.toUpperCase()} · {item.commitMessage}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-medium shrink-0 ${
                      item.status === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
