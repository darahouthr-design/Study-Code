import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import JSZip from 'jszip';
import { collection, doc, getDocs, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import {
  Copy,
  Download,
  Edit3,
  GitBranch,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Button3D } from '../../components/ui/Button3D';
import { ComposedModuleIcon3D } from '../../components/ui/ComposedModuleIcon3D';
import { useAcademy } from '../../contexts/AcademyContext';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db } from '../../lib/firebase';
import { PROJECT_TEMPLATES } from '../../data/curriculumSeed';
import type { Project, ProjectFile } from '../../types/academy';

export function ProjectsPage() {
  const { firebaseUser, isVerified } = useAuth();
  const { projects, createProject, renameProject, duplicateProject, deleteProject, pushToast } =
    useAcademy();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [showNewModal, setShowNewModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [templateId, setTemplateId] = useState(PROJECT_TEMPLATES[0].id);
  const [creating, setCreating] = useState(false);

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  if (!firebaseUser || !isVerified) {
    return (
      <AppShell title={t('nav.myProjects')}>
        <div className="p-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-center space-y-4">
          <h2 className="text-lg font-semibold">{t('projects.signInTitle')}</h2>
          <p className="text-sm text-slate-600 dark:text-[#8B949E] max-w-md mx-auto">
            {t('projects.signInDesc')}
          </p>
          <Link
            to="/login"
            className="inline-block px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
          >
            {t('common.signIn')}
          </Link>
        </div>
      </AppShell>
    );
  }

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const id = await createProject(newName || 'my-academy-project', templateId, newDesc);
      setShowNewModal(false);
      setNewName('');
      setNewDesc('');
      navigate(`/workspace/${id}`);
    } finally {
      setCreating(false);
    }
  };

  const handleExportZip = async (project: Project) => {
    if (!firebaseUser) return;
    try {
      const snap = await getDocs(
        query(collection(db, 'projects', project.id, 'files'), where('ownerId', '==', firebaseUser.uid))
      );
      const zip = new JSZip();
      snap.docs.forEach((d) => {
        const f = d.data() as ProjectFile;
        if (f.type === 'file') {
          zip.file(f.path, f.content || '');
        }
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.name.replace(/[^a-zA-Z0-9_-]/g, '_')}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      pushToast({ title: 'Project exported as ZIP', variant: 'success' });
    } catch {
      pushToast({ title: 'Export failed', description: 'Unable to export project files.', variant: 'error' });
    }
  };

  const handleDelete = async (project: Project) => {
    if (deletingId) return;
    setDeletingId(project.id);
    try {
      await deleteProject(project.id);
    } catch {
      pushToast({
        title: 'Unable to delete project',
        description: `Could not remove "${project.name}". Please try again.`,
        variant: 'error',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleImportZip = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !firebaseUser) return;
    try {
      const zip = await JSZip.loadAsync(file);
      const entries = Object.values(zip.files).filter((entry) => !entry.dir).slice(0, 40);
      if (entries.length === 0) {
        pushToast({ title: 'Empty archive', description: 'No files found in the selected ZIP.', variant: 'error' });
        return;
      }

      const projId = `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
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
        cc: 'cpp',
        cs: 'csharp',
        sql: 'sql',
        json: 'json',
        md: 'markdown',
      };
      const firstExt = entries[0].name.split('.').pop()?.toLowerCase() || '';

      await setDoc(doc(db, 'projects', projId), {
        id: projId,
        ownerId: firebaseUser.uid,
        name: file.name.replace(/\.zip$/i, '') || 'imported-project',
        description: 'Imported from ZIP archive',
        template: 'zip-import',
        language: langMap[firstExt] || 'html',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      for (const entry of entries) {
        const content = await entry.async('string');
        const fileId = `file-${Math.random().toString(36).slice(2, 9)}`;
        const cleanPath = entry.name.replace(/^\/+/, '');
        const name = cleanPath.split('/').pop() || cleanPath;
        const ext = name.split('.').pop()?.toLowerCase() || '';
        await setDoc(doc(db, 'projects', projId, 'files', fileId), {
          id: fileId,
          projectId: projId,
          ownerId: firebaseUser.uid,
          path: cleanPath,
          name,
          type: 'file',
          language: langMap[ext] || 'plaintext',
          content: content.slice(0, 200000),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      pushToast({ title: 'Project imported', description: `${entries.length} files loaded.`, variant: 'success' });
      navigate(`/workspace/${projId}`);
    } catch {
      pushToast({ title: 'Import failed', description: 'Please upload a valid .zip archive.', variant: 'error' });
    }
    e.target.value = '';
  };

  return (
    <AppShell
      title={t('nav.myProjects')}
      breadcrumbs={[{ label: t('projects.breadcrumb') }]}
      actions={
        <div className="flex items-center gap-2">
          <motion.label
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.94 }}
            className="module-btn-shimmer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            {t('projects.importZip')}
            <input type="file" accept=".zip" onChange={handleImportZip} className="hidden" />
          </motion.label>
          <Button3D
            onClick={() => setShowNewModal(true)}
            variant="primary"
            size="sm"
            icon={<Plus className="w-3.5 h-3.5" />}
          >
            {t('projects.newProject')}
          </Button3D>
        </div>
      }
    >
      <div className="space-y-6">
        {showNewModal && (
          <motion.form
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleCreate}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">{t('projects.createTitle')}</h2>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setShowNewModal(false)}
                className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                {t('common.cancel')}
              </motion.button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('projects.nameLabel')}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="my-fullstack-app"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('projects.templateLabel')}</label>
                <select
                  value={templateId}
                  onChange={(e) => setTemplateId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  {PROJECT_TEMPLATES.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-medium">{t('projects.descLabel')}</label>
              <input
                type="text"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder={t('projects.notesPlaceholder')}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              disabled={creating}
              className="module-btn-shimmer px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {creating ? t('projects.creating') : t('projects.createOpen')}
            </motion.button>
          </motion.form>
        )}

        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-12 text-center space-y-4"
          >
            <div className="flex justify-center">
              <ComposedModuleIcon3D module="projects" size="lg" />
            </div>
            <h2 className="text-base font-semibold">{t('projects.noneYet')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#8B949E]">
              {t('projects.noneDesc')}
            </p>
            <Button3D onClick={() => setShowNewModal(true)} variant="primary" size="sm">
              {t('projects.createFirst')}
            </Button3D>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((proj, idx) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18, delay: Math.min(idx * 0.04, 0.2) }}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 flex flex-col justify-between space-y-4 hover:border-blue-500/40 transition-colors"
              >
                <div className="space-y-2">
                  {renamingId === proj.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={renameValue}
                        onChange={(e) => setRenameValue(e.target.value)}
                        className="flex-1 px-2.5 py-1 text-sm rounded border border-blue-500 bg-white dark:bg-[#0D1117]"
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={async () => {
                          if (renameValue.trim()) {
                            await renameProject(proj.id, renameValue);
                          }
                          setRenamingId(null);
                        }}
                        className="px-2.5 py-1 text-xs font-semibold rounded bg-blue-600 text-white"
                      >
                        {t('common.save')}
                      </motion.button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ComposedModuleIcon3D module="projects" size="xs" interactive={false} />
                      <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC] truncate">
                        {proj.name}
                      </h3>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                    {proj.language} · {proj.githubRepo || t('projects.notLinked')}
                  </p>
                  {proj.description && (
                    <p className="text-xs text-slate-600 dark:text-[#8B949E] line-clamp-2">
                      {proj.description}
                    </p>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Button3D
                      to={`/workspace/${proj.id}`}
                      variant="primary"
                      size="sm"
                      fullWidth
                      className="flex-1"
                    >
                      {t('projects.openIde')}
                    </Button3D>
                    <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                      <Link
                        to={`/github?project=${proj.id}`}
                        className="module-btn-shimmer inline-flex p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                        title={t('nav.githubSync')}
                      >
                        <GitBranch className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#8B949E]">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => {
                        setRenamingId(proj.id);
                        setRenameValue(proj.name);
                      }}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> {t('common.rename')}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => duplicateProject(proj)}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Copy className="w-3.5 h-3.5" /> {t('common.duplicate')}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleExportZip(proj)}
                      className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Download className="w-3.5 h-3.5" /> {t('projects.zipLabel')}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleDelete(proj)}
                      disabled={deletingId === proj.id}
                      className="inline-flex items-center gap-1 hover:text-rose-500 disabled:opacity-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />{' '}
                      {deletingId === proj.id ? '...' : t('common.delete')}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
