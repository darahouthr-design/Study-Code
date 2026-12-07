import React, { useEffect, useState } from 'react';
import { deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import type { DifficultyLevel, Exercise } from '../../types/academy';

export function AdminExercisesPage() {
  const { courses, exercises, pushToast } = useAcademy();
  const { t, localizeCourse, localizeExercise, localizeLevel } = useLanguage();
  const [editing, setEditing] = useState<Exercise | null>(null);
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState(courses[0]?.id || 'course-python-mastery');
  const [language, setLanguage] = useState('python');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Elementary');
  const [points, setPoints] = useState(50);
  const [timeLimitMs, setTimeLimitMs] = useState(3000);
  const [description, setDescription] = useState('');
  const [starterCode, setStarterCode] = useState('');
  const [expectedOutput, setExpectedOutput] = useState('');

  useEffect(() => {
    if (!courseId && courses[0]?.id) {
      setCourseId(courses[0].id);
    }
  }, [courses, courseId]);

  const resetForm = () => {
    setEditing(null);
    setTitle('');
    setDescription('');
    setStarterCode('');
    setExpectedOutput('');
    setPoints(50);
    setTimeLimitMs(3000);
  };

  const startEdit = (ex: Exercise) => {
    setEditing(ex);
    setTitle(ex.title);
    setCourseId(ex.courseId);
    setLanguage(ex.language);
    setDifficulty(ex.difficulty);
    setPoints(ex.points);
    setTimeLimitMs(ex.timeLimitMs || 3000);
    setDescription(ex.description);
    setStarterCode(ex.starterCode);
    setExpectedOutput(ex.expectedOutput);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = editing?.id || `ex-${Date.now()}`;
    try {
      if (editing) {
        await updateDoc(doc(db, 'exercises', id), {
          courseId,
          title: title.trim(),
          description: description.trim(),
          language,
          difficulty,
          points: Number(points),
          timeLimitMs: Number(timeLimitMs),
          starterCode,
          expectedOutput: expectedOutput.trim(),
          updatedAt: serverTimestamp(),
        });
        pushToast({ title: 'Coding challenge updated', variant: 'success' });
      } else {
        await setDoc(doc(db, 'exercises', id), {
          id,
          courseId,
          title: title.trim(),
          description: description.trim(),
          language,
          difficulty,
          points: Number(points),
          timeLimitMs: Number(timeLimitMs),
          starterCode,
          expectedOutput: expectedOutput.trim(),
          published: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast({ title: 'Coding challenge created', variant: 'success' });
      }
      resetForm();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `exercises/${id}`);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'exercises', id));
      if (editing?.id === id) resetForm();
      pushToast({ title: 'Exercise removed', variant: 'info' });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `exercises/${id}`);
    }
  };

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.exercisesTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('admin.cardExercises') }]}
      >
        <div className="space-y-6">
          <form
            onSubmit={handleSave}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold">
                {editing ? t('admin.editChallenge', { title: editing.title }) : t('admin.createChallenge')}
              </h2>
              {editing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  {t('admin.cancelEdit')}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('projects.nameLabel')}</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('admin.cardCourses')}</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {localizeCourse(c).title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('common.language')}</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  <option value="python">Python</option>
                  <option value="dart">Dart 3</option>
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="c">C</option>
                  <option value="cpp">C++</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('courses.allLevels')}</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  {['Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Professional'].map((d) => (
                    <option key={d} value={d}>
                      {localizeLevel(d)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">Points (XP)</label>
                <input
                  type="number"
                  min={10}
                  max={5000}
                  value={points}
                  onChange={(e) => setPoints(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">Time Limit (ms)</label>
                <input
                  type="number"
                  min={500}
                  max={10000}
                  value={timeLimitMs}
                  onChange={(e) => setTimeLimitMs(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium">{t('projects.descLabel')}</label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">Starter Code</label>
                <textarea
                  rows={4}
                  required
                  value={starterCode}
                  onChange={(e) => setStarterCode(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('lesson.expectedOutput')}</label>
                <textarea
                  rows={4}
                  required
                  value={expectedOutput}
                  onChange={(e) => setExpectedOutput(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              <Plus className="w-3.5 h-3.5" />
              {editing ? t('admin.updateChallenge') : t('admin.addChallenge')}
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] divide-y divide-slate-200 dark:divide-slate-800">
            {exercises.map((rawEx) => {
              const ex = localizeExercise(rawEx);
              return (
                <div key={ex.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">{ex.title}</p>
                    <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                      {ex.language} · {localizeLevel(ex.difficulty)} · {ex.points} XP · {ex.timeLimitMs || 3000}ms
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEdit(rawEx)}
                      className="p-1.5 text-slate-500 hover:text-blue-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                      title={t('common.edit')}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(ex.id)}
                      className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded"
                      title={t('common.delete')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
