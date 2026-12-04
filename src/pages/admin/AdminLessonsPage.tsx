import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eye,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { LessonUploadModal, type UploadMode } from '../../components/admin/LessonUploadModal';
import { RichLessonContent } from '../../components/lessons/RichLessonContent';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { SEED_COURSES, SEED_LESSONS } from '../../data/curriculumSeed';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { compactBlocksToLimit, sanitizeLessonForFirestore } from '../../lib/lessonParser';
import type { Lesson, LessonBlock, LessonBlockType } from '../../types/academy';

const BLOCK_TYPES: Array<{ type: LessonBlockType; label: string }> = [
  { type: 'heading', label: 'Heading' },
  { type: 'paragraph', label: 'Paragraph' },
  { type: 'code', label: 'Code Block' },
  { type: 'explanation', label: 'Explanation' },
  { type: 'info', label: 'Info Box' },
  { type: 'warning', label: 'Warning Box' },
  { type: 'image', label: 'Image' },
  { type: 'video', label: 'Video Embed' },
  { type: 'exercise', label: 'Exercise' },
  { type: 'quiz', label: 'Quiz' },
  { type: 'downloadable', label: 'Downloadable' },
];

export function AdminLessonsPage() {
  const { courses, pushToast } = useAcademy();
  const { t, localizeCourse, localizeLesson } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramCourseId = searchParams.get('courseId') || '';
  const [selectedCourseId, setSelectedCourseId] = useState(
    paramCourseId || courses[0]?.id || ''
  );
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [lessonSearch, setLessonSearch] = useState('');
  const [editing, setEditing] = useState<Lesson | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Upload modal state
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<UploadMode>('new_lessons');

  // Lesson metadata & blocks state
  const [title, setTitle] = useState('');
  const [orderIndex, setOrderIndex] = useState<number>(1);
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [description, setDescription] = useState('');
  const [objectivesText, setObjectivesText] = useState('');
  const [mistakesText, setMistakesText] = useState('');
  const [expectedOutput, setExpectedOutput] = useState('');
  const [summary, setSummary] = useState('');
  const [published, setPublished] = useState(true);
  const [blocks, setBlocks] = useState<LessonBlock[]>([]);

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) || courses[0],
    [courses, selectedCourseId]
  );

  useEffect(() => {
    if (paramCourseId && courses.some((c) => c.id === paramCourseId)) {
      setSelectedCourseId(paramCourseId);
    } else if (!selectedCourseId && courses[0]) {
      setSelectedCourseId(courses[0].id);
    }
  }, [paramCourseId, courses, selectedCourseId]);

  const applyLessonToForm = useCallback((lesson: Lesson) => {
    setEditing(lesson);
    setTitle(lesson.title);
    setOrderIndex(typeof lesson.orderIndex === 'number' ? lesson.orderIndex : 1);
    setDurationMinutes(lesson.durationMinutes || 25);
    setDescription(lesson.description);
    setObjectivesText((lesson.objectives || []).join('\n'));
    setMistakesText((lesson.commonMistakes || []).join('\n'));
    setExpectedOutput(lesson.expectedOutput || '');
    setSummary(lesson.summary || '');
    setPublished(lesson.published);
    setBlocks(lesson.blocks || []);
    setPreviewMode(false);
  }, []);

  const startNewLesson = useCallback(
    (nextOrder?: number) => {
      setEditing(null);
      setTitle('');
      setOrderIndex(typeof nextOrder === 'number' ? nextOrder : lessons.length + 1);
      setDurationMinutes(25);
      setDescription('');
      setObjectivesText('Master core concepts\nComplete practical coding exercises');
      setMistakesText('Verify edge cases before deploying');
      setExpectedOutput('');
      setSummary('');
      setPublished(true);
      setBlocks([
        { id: `b-${Date.now()}`, type: 'heading', title: 'Overview' },
        { id: `b-${Date.now() + 1}`, type: 'paragraph', content: '' },
      ]);
      setPreviewMode(false);
    },
    [lessons.length]
  );

  const loadLessons = useCallback(
    async (cid: string, preferredLessonId?: string) => {
      if (!cid) return;
      const courseObj = courses.find((c) => c.id === cid);
      const deletedSeeds = new Set(courseObj?.deletedSeedLessonIds || []);
      const seedList = (SEED_LESSONS[cid] || []).filter((s) => !deletedSeeds.has(s.id));

      let loaded: Lesson[] = [];
      try {
        const snap = await getDocs(
          query(collection(db, 'courses', cid, 'lessons'), orderBy('orderIndex', 'asc'))
        );
        if (!snap.empty) {
          const byId = new Map<string, Lesson>();
          for (const s of seedList) byId.set(s.id, s);
          for (const d of snap.docs) {
            const l = d.data() as Lesson;
            const seeded = byId.get(l.id);
            const isStaleStarter =
              seeded &&
              (l.id === 'lesson-css3-1' ||
                l.id === 'lesson-css3-2' ||
                l.id === 'lesson-course-git-github-1' ||
                l.id === 'lesson-html5-1' ||
                l.id === 'lesson-html5-2' ||
                l.id === 'lesson-js-1' ||
                l.id === 'lesson-js-2' ||
                l.id === 'lesson-course-php-backend-1' ||
                l.id === 'lesson-html5-0-complete-guide') &&
              (l.blocks?.length || 0) <= 8 &&
              seeded.blocks.length > 8;
            if (!isStaleStarter) {
              byId.set(l.id, l);
            }
          }
          loaded = Array.from(byId.values()).sort((a, b) => a.orderIndex - b.orderIndex);
        } else {
          loaded = [...seedList].sort((a, b) => a.orderIndex - b.orderIndex);
        }
      } catch {
        loaded = [...seedList].sort((a, b) => a.orderIndex - b.orderIndex);
      }

      setLessons(loaded);
      const match =
        (preferredLessonId && loaded.find((l) => l.id === preferredLessonId)) ||
        (editing && loaded.find((l) => l.id === editing.id)) ||
        loaded[0];
      if (match) {
        applyLessonToForm(match);
      } else {
        startNewLesson(1);
      }
    },
    [courses, applyLessonToForm, startNewLesson, editing]
  );

  useEffect(() => {
    if (selectedCourseId) {
      setConfirmDeleteId(null);
      loadLessons(selectedCourseId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCourseId]);

  const ensureParentCourseExists = async (cid: string) => {
    const courseRef = doc(db, 'courses', cid);
    const snap = await getDoc(courseRef);
    if (!snap.exists()) {
      const seedCourse =
        courses.find((c) => c.id === cid) || SEED_COURSES.find((c) => c.id === cid);
      if (seedCourse) {
        await setDoc(courseRef, {
          ...seedCourse,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
  };

  const addBlock = (type: LessonBlockType) => {
    if (blocks.length >= 50) {
      pushToast({
        title: 'Maximum 50 blocks per lesson reached',
        description: 'Merge smaller sections or create a next lesson in the syllabus.',
        variant: 'info',
      });
      return;
    }
    const defaultLang = selectedCourse?.language || 'javascript';
    const newBlock: LessonBlock = {
      id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      title: type === 'code' ? 'Code Example' : type === 'quiz' ? 'Knowledge Check' : '',
      content: '',
      ...(type === 'code' || type === 'exercise' ? { language: defaultLang } : {}),
      ...(type === 'exercise' ? { starterCode: '', expectedOutput: '' } : {}),
      ...(type === 'quiz'
        ? {
            questions: [
              {
                question: 'Sample question?',
                options: ['Option A', 'Option B', 'Option C', 'Option D'],
                correctIndex: 0,
                explanation: 'Option A is correct.',
              },
            ],
          }
        : {}),
    };
    setBlocks((prev) => [...prev, newBlock]);
  };

  const updateBlock = (id: string, patch: Partial<LessonBlock>) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const moveBlock = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= blocks.length) return;
    setBlocks((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const duplicateBlock = (index: number) => {
    if (blocks.length >= 50) return;
    setBlocks((prev) => {
      const source = prev[index];
      const copy: LessonBlock = {
        ...source,
        id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        ...(source.questions ? { questions: source.questions.map((q) => ({ ...q, options: [...q.options] })) } : {}),
      };
      const next = [...prev];
      next.splice(index + 1, 0, copy);
      return next;
    });
  };

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleAppliedBlocks = (incoming: LessonBlock[], mode: 'append' | 'replace') => {
    if (mode === 'replace') {
      const { blocks: safe } = compactBlocksToLimit(incoming, 50);
      setBlocks(safe);
    } else {
      const { blocks: safe } = compactBlocksToLimit([...blocks, ...incoming], 50);
      setBlocks(safe);
    }
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId) return;

    setSaving(true);
    const lessonId = editing?.id || `lesson-${Date.now()}`;
    const objectives = objectivesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const commonMistakes = mistakesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const sanitized = sanitizeLessonForFirestore(
      {
        id: lessonId,
        orderIndex,
        title,
        description,
        objectives,
        commonMistakes,
        expectedOutput,
        summary,
        durationMinutes,
        published,
        blocks,
      },
      selectedCourseId,
      orderIndex,
      selectedCourse?.language || 'javascript'
    );

    try {
      await ensureParentCourseExists(selectedCourseId);
      const lessonRef = doc(db, 'courses', selectedCourseId, 'lessons', sanitized.id);
      const existingSnap = await getDoc(lessonRef);
      const existingCreatedAt = existingSnap.exists() ? existingSnap.data()?.createdAt : null;

      await setDoc(lessonRef, {
        ...sanitized,
        createdAt: existingCreatedAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const isNew = !lessons.some((l) => l.id === sanitized.id);
      await updateDoc(doc(db, 'courses', selectedCourseId), {
        lessonCount: isNew ? lessons.length + 1 : lessons.length,
        updatedAt: serverTimestamp(),
      }).catch(() => {});

      pushToast({ title: 'Lesson saved to Firestore', description: sanitized.title, variant: 'success' });
      await loadLessons(selectedCourseId, sanitized.id);
    } catch (err) {
      handleFirestoreError(
        err,
        OperationType.WRITE,
        `courses/${selectedCourseId}/lessons/${sanitized.id}`
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReorder = async (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= lessons.length) return;
    const reordered = [...lessons];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    setLessons(reordered);

    try {
      await ensureParentCourseExists(selectedCourseId);
      for (let i = 0; i < reordered.length; i++) {
        const l = reordered[i];
        const lRef = doc(db, 'courses', selectedCourseId, 'lessons', l.id);
        const snap = await getDoc(lRef);
        const sanitized = sanitizeLessonForFirestore(
          { ...l, orderIndex: i + 1 },
          selectedCourseId,
          i + 1,
          selectedCourse?.language || 'javascript'
        );
        await setDoc(lRef, {
          ...sanitized,
          createdAt: snap.exists() && snap.data()?.createdAt ? snap.data().createdAt : serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      pushToast({ title: 'Lesson order updated', variant: 'info' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `courses/${selectedCourseId}/lessons`);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    try {
      await ensureParentCourseExists(selectedCourseId);
      await deleteDoc(doc(db, 'courses', selectedCourseId, 'lessons', lessonId)).catch(() => {});

      const isSeedLesson = (SEED_LESSONS[selectedCourseId] || []).some((s) => s.id === lessonId);
      const nextRemaining = lessons.filter((l) => l.id !== lessonId);
      const coursePatch: Record<string, unknown> = {
        lessonCount: nextRemaining.length,
        updatedAt: serverTimestamp(),
      };
      if (isSeedLesson) {
        const currentDeleted = selectedCourse?.deletedSeedLessonIds || [];
        if (!currentDeleted.includes(lessonId)) {
          coursePatch.deletedSeedLessonIds = [...currentDeleted, lessonId].slice(0, 100);
        }
      }
      await updateDoc(doc(db, 'courses', selectedCourseId), coursePatch).catch(() => {});

      setConfirmDeleteId(null);
      pushToast({ title: 'Lesson deleted from course library', variant: 'info' });
      await loadLessons(selectedCourseId);
    } catch (err) {
      handleFirestoreError(
        err,
        OperationType.DELETE,
        `courses/${selectedCourseId}/lessons/${lessonId}`
      );
    }
  };

  const exportLessonJson = (lesson: Lesson) => {
    const clean = {
      id: lesson.id,
      orderIndex: lesson.orderIndex,
      title: lesson.title,
      description: lesson.description,
      durationMinutes: lesson.durationMinutes || 25,
      published: lesson.published,
      objectives: lesson.objectives || [],
      commonMistakes: lesson.commonMistakes || [],
      expectedOutput: lesson.expectedOutput || '',
      summary: lesson.summary || '',
      blocks: lesson.blocks || [],
    };
    const blob = new Blob([JSON.stringify(clean, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lesson.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLessons = useMemo(() => {
    const q = lessonSearch.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter((l) => {
      const loc = localizeLesson(l);
      return (
        l.title.toLowerCase().includes(q) ||
        loc.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
      );
    });
  }, [lessons, lessonSearch, localizeLesson]);

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.lessonsTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('common.lessons') }]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setUploadMode('new_lessons');
                setUploadOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-500/40 bg-blue-600/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600/20 whitespace-nowrap"
            >
              <Upload className="w-3.5 h-3.5" />
              {t('admin.uploadLesson')}
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5" />
              {previewMode ? t('admin.editMode') : t('admin.previewLesson')}
            </button>
            <button
              type="button"
              onClick={() => startNewLesson(lessons.length + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              {t('admin.newLesson')}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Course Library & Syllabus Navigator */}
          <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-4 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold">{t('admin.selectCourse')}</label>
              <select
                value={selectedCourseId}
                onChange={(e) => {
                  const cid = e.target.value;
                  setSelectedCourseId(cid);
                  setSearchParams({ courseId: cid });
                }}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {localizeCourse(c).title}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={lessonSearch}
                onChange={(e) => setLessonSearch(e.target.value)}
                placeholder={t('courses.searchPlaceholder')}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-500 dark:text-[#8B949E] tabular-nums">
                  {t('admin.courseLessonsCount', { count: lessons.length })}
                </p>
              </div>

              {filteredLessons.length === 0 ? (
                <div className="p-4 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
                  <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                    No lessons in this course library yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadMode('new_lessons');
                      setUploadOpen(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {t('admin.uploadLesson')}
                  </button>
                </div>
              ) : (
                filteredLessons.map((l, idx) => {
                  const localized = localizeLesson(l);
                  const isActive = editing?.id === l.id;
                  const isConfirmingDelete = confirmDeleteId === l.id;
                  return (
                    <div
                      key={l.id}
                      onClick={() => applyLessonToForm(l)}
                      className={`p-3 rounded-lg border cursor-pointer space-y-2 transition-colors ${
                        isActive
                          ? 'border-blue-600 bg-blue-600/10'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#1C2128]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">
                            {String(idx + 1).padStart(2, '0')}. {localized.title}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-[#8B949E] tabular-nums mt-0.5">
                            {l.published ? t('admin.published') : t('admin.draft')} ·{' '}
                            {l.blocks?.length || 0} blocks · {l.durationMinutes || 20}m
                          </p>
                        </div>

                        <div
                          className="flex items-center gap-0.5 shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => handleReorder(idx, -1)}
                            title="Move up"
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-blue-500"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReorder(idx, 1)}
                            title="Move down"
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-blue-500"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => exportLessonJson(l)}
                            title={t('admin.exportJson')}
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-emerald-500"
                          >
                            <Download className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(isConfirmingDelete ? null : l.id)}
                            title={t('common.delete')}
                            className="p-1 rounded hover:bg-rose-100 dark:hover:bg-rose-950/40 text-rose-500"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {isConfirmingDelete && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="pt-2 border-t border-rose-200 dark:border-rose-900/50 flex items-center justify-between gap-2 text-[11px]"
                        >
                          <span className="text-rose-600 dark:text-rose-400 font-medium">
                            {t('admin.confirmDeleteLesson')}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDeleteLesson(l.id)}
                              className="px-2 py-1 rounded bg-rose-600 text-white font-semibold"
                            >
                              <Check className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          {/* Detailed Lesson Content Builder / Live Student Preview */}
          <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 sm:p-6">
            {previewMode ? (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-mono text-blue-500 tabular-nums">
                    Order #{orderIndex} · {durationMinutes} min · {blocks.length} blocks
                  </p>
                  <h2 className="text-2xl font-bold">{title || 'Untitled Lesson'}</h2>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">{description}</p>
                </div>
                <div className="space-y-4">
                  {blocks.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-mono text-blue-500 uppercase">
                          {b.type}
                          {b.language ? ` · ${b.language}` : ''}
                        </p>
                        {b.fileName && (
                          <span className="text-[11px] font-mono text-slate-500">{b.fileName}</span>
                        )}
                      </div>
                      {b.title && <h4 className="font-semibold text-sm">{b.title}</h4>}
                      {b.type === 'code' || b.type === 'exercise' ? (
                        <>
                          {b.content && b.type === 'exercise' && (
                            <RichLessonContent content={b.content} compact />
                          )}
                          {(b.starterCode || b.content) && (
                            <pre className="text-xs whitespace-pre-wrap font-mono text-slate-700 dark:text-[#C9D1D9] bg-slate-50 dark:bg-[#0D1117] p-3 rounded-lg overflow-x-auto">
                              {b.type === 'exercise' ? b.starterCode || b.content : b.content}
                            </pre>
                          )}
                        </>
                      ) : (
                        b.content && <RichLessonContent content={b.content} compact />
                      )}
                      {b.expectedOutput && (
                        <p className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                          Expected output: {b.expectedOutput}
                        </p>
                      )}
                      {b.type === 'quiz' && b.questions && b.questions.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {b.questions.map((q, qi) => (
                            <div key={qi} className="text-xs space-y-1">
                              <p className="font-semibold">
                                Q{qi + 1}. {q.question || 'Untitled question'}
                              </p>
                              <ul className="list-disc pl-5 text-slate-600 dark:text-[#8B949E]">
                                {q.options.map((opt, oi) => (
                                  <li
                                    key={oi}
                                    className={
                                      oi === q.correctIndex
                                        ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                                        : ''
                                    }
                                  >
                                    {opt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveLesson} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h3 className="text-base font-bold">{t('admin.lessonDetails')}</h3>
                    <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                      {editing ? `ID: ${editing.id}` : 'New Syllabus Lesson'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {editing && (
                      <button
                        type="button"
                        onClick={() => exportLessonJson(editing)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {t('admin.exportJson')}
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                      {saving ? t('common.saving') : t('admin.saveLesson')}
                    </button>
                  </div>
                </div>

                {/* Title, Order, Duration, Published */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-6 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-medium">Lesson Title</label>
                      <span className="text-[11px] font-mono tabular-nums text-slate-400">
                        {title.length}/160
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={160}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. CSS Grid Architecture & Fluid Tracks"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                  <div className="sm:col-span-3 space-y-1.5">
                    <label className="block text-xs font-medium">{t('admin.orderNum')}</label>
                    <input
                      type="number"
                      min={0}
                      max={500}
                      value={orderIndex}
                      onChange={(e) => setOrderIndex(Number(e.target.value) || 0)}
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                  <div className="sm:col-span-3 space-y-1.5">
                    <label className="block text-xs font-medium">{t('admin.durationMin')}</label>
                    <input
                      type="number"
                      min={1}
                      max={600}
                      value={durationMinutes}
                      onChange={(e) => setDurationMinutes(Number(e.target.value) || 15)}
                      className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={published}
                      onChange={(e) => setPublished(e.target.checked)}
                    />
                    {t('admin.publishedStudents')}
                  </label>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium">{t('projects.descLabel')}</label>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      {description.length}/1000
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    required
                    maxLength={1000}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">
                      {t('admin.objectivesLabel')}
                    </label>
                    <textarea
                      rows={3}
                      value={objectivesText}
                      onChange={(e) => setObjectivesText(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">{t('admin.mistakesLabel')}</label>
                    <textarea
                      rows={3}
                      value={mistakesText}
                      onChange={(e) => setMistakesText(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                </div>

                {/* Detailed Lesson Content Blocks Toolbar */}
                <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                      {t('admin.detailedBlocks')} ({blocks.length}/50)
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setUploadMode('append_blocks');
                        setUploadOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold rounded-md border border-blue-500/40 bg-blue-600/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600/20"
                    >
                      <Upload className="w-3 h-3" />
                      {t('admin.uploadBlocks')}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {BLOCK_TYPES.map((bt) => (
                      <button
                        key={bt.type}
                        type="button"
                        onClick={() => addBlock(bt.type)}
                        className="px-2.5 py-1 text-[11px] font-medium rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                      >
                        + {bt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Detailed Block Cards */}
                <div className="space-y-3">
                  {blocks.map((block, i) => (
                    <div
                      key={block.id}
                      className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2128] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-blue-500 tabular-nums">
                          {i + 1}. {block.type}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveBlock(i, -1)}
                            disabled={i === 0}
                            title="Move block up"
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveBlock(i, 1)}
                            disabled={i === blocks.length - 1}
                            title="Move block down"
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => duplicateBlock(i)}
                            title="Duplicate block"
                            className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeBlock(block.id)}
                            title="Delete block"
                            className="p-1 rounded text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={block.title || ''}
                        onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                        placeholder="Block heading / title (optional)"
                        className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                      />

                      {(block.type === 'code' || block.type === 'exercise') && (
                        <input
                          type="text"
                          value={block.language || 'javascript'}
                          onChange={(e) => updateBlock(block.id, { language: e.target.value })}
                          placeholder="Language (e.g. html, css, javascript, python)"
                          className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                        />
                      )}

                      {block.type === 'image' && (
                        <input
                          type="text"
                          value={block.imageUrl || ''}
                          onChange={(e) => updateBlock(block.id, { imageUrl: e.target.value })}
                          placeholder="Image URL"
                          className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                        />
                      )}

                      {block.type === 'video' && (
                        <input
                          type="text"
                          value={block.videoUrl || ''}
                          onChange={(e) => updateBlock(block.id, { videoUrl: e.target.value })}
                          placeholder="Embed Video URL"
                          className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                        />
                      )}

                      {block.type === 'downloadable' && (
                        <input
                          type="text"
                          value={block.fileName || ''}
                          onChange={(e) => updateBlock(block.id, { fileName: e.target.value })}
                          placeholder="File name (e.g. starter.css)"
                          className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                        />
                      )}

                      {block.type === 'exercise' ? (
                        <div className="space-y-2">
                          <textarea
                            rows={2}
                            value={block.content || ''}
                            onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                            placeholder="Exercise instructions..."
                            className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                          />
                          <textarea
                            rows={4}
                            value={block.starterCode || ''}
                            onChange={(e) => updateBlock(block.id, { starterCode: e.target.value })}
                            placeholder="Starter code..."
                            className="w-full px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                          />
                          <input
                            type="text"
                            value={block.expectedOutput || ''}
                            onChange={(e) =>
                              updateBlock(block.id, { expectedOutput: e.target.value })
                            }
                            placeholder="Expected output..."
                            className="w-full px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                          />
                        </div>
                      ) : block.type === 'quiz' ? (
                        <div className="space-y-2.5">
                          {(block.questions || []).map((q, qi) => (
                            <div
                              key={qi}
                              className="space-y-2 p-2.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[11px] font-mono text-slate-500">
                                  Question {qi + 1}
                                </span>
                                {(block.questions || []).length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const nextQs = (block.questions || []).filter(
                                        (_, idx) => idx !== qi
                                      );
                                      updateBlock(block.id, { questions: nextQs });
                                    }}
                                    className="text-[11px] text-rose-500 hover:underline"
                                  >
                                    Remove Question
                                  </button>
                                )}
                              </div>
                              <input
                                type="text"
                                value={q.question}
                                onChange={(e) => {
                                  const nextQs = [...(block.questions || [])];
                                  nextQs[qi] = { ...q, question: e.target.value };
                                  updateBlock(block.id, { questions: nextQs });
                                }}
                                placeholder="Quiz question prompt"
                                className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-transparent"
                              />
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {q.options.map((opt, oi) => (
                                  <div key={oi} className="flex items-center gap-1.5">
                                    <input
                                      type="radio"
                                      name={`correct-${block.id}-${qi}`}
                                      checked={q.correctIndex === oi}
                                      onChange={() => {
                                        const nextQs = [...(block.questions || [])];
                                        nextQs[qi] = { ...q, correctIndex: oi };
                                        updateBlock(block.id, { questions: nextQs });
                                      }}
                                    />
                                    <input
                                      type="text"
                                      value={opt}
                                      onChange={(e) => {
                                        const nextOpts = [...q.options];
                                        nextOpts[oi] = e.target.value;
                                        const nextQs = [...(block.questions || [])];
                                        nextQs[qi] = { ...q, options: nextOpts };
                                        updateBlock(block.id, { questions: nextQs });
                                      }}
                                      placeholder={`Option ${oi + 1}`}
                                      className="flex-1 px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 bg-transparent"
                                    />
                                  </div>
                                ))}
                              </div>
                              <input
                                type="text"
                                value={q.explanation || ''}
                                onChange={(e) => {
                                  const nextQs = [...(block.questions || [])];
                                  nextQs[qi] = { ...q, explanation: e.target.value };
                                  updateBlock(block.id, { questions: nextQs });
                                }}
                                placeholder="Explanation shown after checking answer"
                                className="w-full px-2.5 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 bg-transparent"
                              />
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const nextQs = [
                                ...(block.questions || []),
                                {
                                  question: 'New question?',
                                  options: ['Option A', 'Option B', 'Option C', 'Option D'],
                                  correctIndex: 0,
                                  explanation: 'Explanation for correct option.',
                                },
                              ];
                              updateBlock(block.id, { questions: nextQs });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Plus className="w-3 h-3" />
                            Add Quiz Question
                          </button>
                        </div>
                      ) : (
                        block.type !== 'heading' && (
                          <textarea
                            rows={block.type === 'code' ? 6 : 4}
                            value={block.content || ''}
                            onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                            placeholder="Enter Markdown prose, tables, lists, or code..."
                            className="w-full px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                          />
                        )
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">{t('lesson.expectedOutput')}</label>
                    <input
                      type="text"
                      maxLength={2000}
                      value={expectedOutput}
                      onChange={(e) => setExpectedOutput(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">{t('lesson.summary')}</label>
                    <input
                      type="text"
                      maxLength={2000}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                  >
                    {saving ? t('common.saving') : t('admin.saveLesson')}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>

        <LessonUploadModal
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          courses={courses}
          initialCourseId={selectedCourseId}
          lessonsInCourse={lessons}
          activeLesson={editing}
          initialMode={uploadMode}
          onAppliedBlocksToEditor={handleAppliedBlocks}
          onUploadComplete={async (targetCid, uploadedLessonId) => {
            if (targetCid !== selectedCourseId) {
              setSelectedCourseId(targetCid);
              setSearchParams({ courseId: targetCid });
            } else {
              await loadLessons(targetCid, uploadedLessonId);
            }
          }}
          pushToast={pushToast}
        />
      </AppShell>
    </AdminGuard>
  );
}
