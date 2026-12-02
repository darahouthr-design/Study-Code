import React, { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { ArrowDown, ArrowUp, Eye, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { SEED_LESSONS } from '../../data/curriculumSeed';
import { RichLessonContent } from '../../components/lessons/RichLessonContent';
import type { Lesson, LessonBlock, LessonBlockType } from '../../types/academy';

const BLOCK_TYPES: Array<{ type: LessonBlockType; label: string }> = [
  { type: 'heading', label: 'Heading' },
  { type: 'paragraph', label: 'Paragraph' },
  { type: 'code', label: 'Code Block' },
  { type: 'explanation', label: 'Code Explanation' },
  { type: 'info', label: 'Information Box' },
  { type: 'warning', label: 'Warning Box' },
  { type: 'image', label: 'Image' },
  { type: 'video', label: 'Video Embed' },
  { type: 'exercise', label: 'Exercise' },
  { type: 'quiz', label: 'Quiz' },
  { type: 'downloadable', label: 'Downloadable File' },
];

export function AdminLessonsPage() {
  const { courses, pushToast } = useAcademy();
  const { t, localizeCourse } = useLanguage();
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [editing, setEditing] = useState<Lesson | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expectedOutput, setExpectedOutput] = useState('');
  const [summary, setSummary] = useState('');
  const [published, setPublished] = useState(true);
  const [blocks, setBlocks] = useState<LessonBlock[]>([]);

  useEffect(() => {
    if (!selectedCourseId && courses[0]) {
      setSelectedCourseId(courses[0].id);
    }
  }, [courses, selectedCourseId]);

  const loadLessons = async (cid: string) => {
    if (!cid) return;
    const seedList = SEED_LESSONS[cid] || [];
    try {
      const snap = await getDocs(query(collection(db, 'courses', cid, 'lessons'), orderBy('orderIndex', 'asc')));
      if (!snap.empty) {
        const byId = new Map<string, Lesson>();
        for (const s of seedList) byId.set(s.id, s);
        for (const d of snap.docs) {
          const l = d.data() as Lesson;
          byId.set(l.id, l);
        }
        setLessons(Array.from(byId.values()).sort((a, b) => a.orderIndex - b.orderIndex));
      } else {
        setLessons([...seedList].sort((a, b) => a.orderIndex - b.orderIndex));
      }
    } catch {
      setLessons([...seedList].sort((a, b) => a.orderIndex - b.orderIndex));
    }
  };

  useEffect(() => {
    if (selectedCourseId) loadLessons(selectedCourseId);
  }, [selectedCourseId]);

  const startNewLesson = () => {
    setEditing(null);
    setTitle('');
    setDescription('');
    setExpectedOutput('');
    setSummary('');
    setPublished(true);
    setBlocks([
      { id: `b-${Date.now()}`, type: 'heading', title: 'Overview' },
      { id: `b-${Date.now() + 1}`, type: 'paragraph', content: '' },
    ]);
    setPreviewMode(false);
  };

  const selectLesson = (lesson: Lesson) => {
    setEditing(lesson);
    setTitle(lesson.title);
    setDescription(lesson.description);
    setExpectedOutput(lesson.expectedOutput || '');
    setSummary(lesson.summary || '');
    setPublished(lesson.published);
    setBlocks(lesson.blocks || []);
    setPreviewMode(false);
  };

  const addBlock = (type: LessonBlockType) => {
    const newBlock: LessonBlock = {
      id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      title: type === 'code' ? 'Code Example' : type === 'quiz' ? 'Quick Quiz' : '',
      content: '',
      language: 'javascript',
      ...(type === 'quiz'
        ? {
            questions: [
              {
                question: 'Sample question?',
                options: ['Option A', 'Option B', 'Option C'],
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

  const removeBlock = (id: string) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId) return;
    const lessonId = editing?.id || `lesson-${Date.now()}`;
    const orderIndex = editing?.orderIndex ?? lessons.length + 1;

    try {
      await setDoc(doc(db, 'courses', selectedCourseId, 'lessons', lessonId), {
        id: lessonId,
        courseId: selectedCourseId,
        orderIndex,
        title: title.trim(),
        description: description.trim(),
        objectives: ['Master lesson concepts', 'Complete practical code exercises'],
        blocks,
        expectedOutput: expectedOutput.trim(),
        commonMistakes: ['Verify input bounds before processing'],
        summary: summary.trim(),
        durationMinutes: 20,
        published,
        createdAt: editing?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'courses', selectedCourseId), {
        lessonCount: editing ? lessons.length : lessons.length + 1,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
      pushToast({ title: 'Lesson saved to Firestore', variant: 'success' });
      await loadLessons(selectedCourseId);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `courses/${selectedCourseId}/lessons/${lessonId}`);
    }
  };

  const handleReorder = async (index: number, dir: -1 | 1) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= lessons.length) return;
    const reordered = [...lessons];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    setLessons(reordered);

    for (let i = 0; i < reordered.length; i++) {
      const l = reordered[i];
      await updateDoc(doc(db, 'courses', selectedCourseId, 'lessons', l.id), {
        orderIndex: i + 1,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
    }
    pushToast({ title: 'Lesson order updated', variant: 'info' });
  };

  const handleDeleteLesson = async (lessonId: string) => {
    try {
      await deleteDoc(doc(db, 'courses', selectedCourseId, 'lessons', lessonId));
      pushToast({ title: 'Lesson deleted', variant: 'info' });
      await loadLessons(selectedCourseId);
      startNewLesson();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${selectedCourseId}/lessons/${lessonId}`);
    }
  };

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.lessonsTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('common.lessons') }]}
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700"
            >
              <Eye className="w-3.5 h-3.5" />
              {previewMode ? t('admin.editMode') : t('admin.previewLesson')}
            </button>
            <button
              type="button"
              onClick={startNewLesson}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white"
            >
              <Plus className="w-3.5 h-3.5" />
              {t('admin.newLesson')}
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Course & Lessons Selector */}
          <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-4 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium">{t('admin.selectCourse')}</label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {localizeCourse(c).title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-[#8B949E]">
                {t('admin.courseLessonsCount', { count: lessons.length })}
              </p>
              {lessons.map((l, idx) => (
                <div
                  key={l.id}
                  onClick={() => selectLesson(l)}
                  className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between gap-2 ${
                    editing?.id === l.id
                      ? 'border-blue-600 bg-blue-600/10'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#1C2128]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">
                      {idx + 1}. {l.title}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {l.published ? t('admin.published') : t('admin.draft')} · {l.blocks?.length || 0} blocks
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button type="button" onClick={() => handleReorder(idx, -1)} className="p-1 hover:text-blue-500">
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button type="button" onClick={() => handleReorder(idx, 1)} className="p-1 hover:text-blue-500">
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button type="button" onClick={() => handleDeleteLesson(l.id)} className="p-1 hover:text-rose-500">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Rich Lesson Builder / Live Preview */}
          <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6">
            {previewMode ? (
              <div className="space-y-5">
                <h2 className="text-2xl font-bold">{title || 'Untitled Lesson'}</h2>
                <p className="text-sm text-slate-600 dark:text-[#8B949E]">{description}</p>
                <div className="space-y-4">
                  {blocks.map((b) => (
                    <div key={b.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-mono text-blue-500 uppercase">{b.type}</p>
                        {b.fileName && <span className="text-[11px] font-mono text-slate-500">{b.fileName}</span>}
                      </div>
                      {b.title && <h4 className="font-semibold text-sm">{b.title}</h4>}
                      {b.type === 'code' || b.type === 'exercise' ? (
                        (b.content || b.starterCode) && (
                          <pre className="text-xs whitespace-pre-wrap font-mono text-slate-700 dark:text-[#C9D1D9] bg-slate-50 dark:bg-[#0D1117] p-3 rounded-lg">
                            {b.starterCode || b.content}
                          </pre>
                        )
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
                              <p className="font-semibold">Q{qi + 1}. {q.question || 'Untitled question'}</p>
                              <ul className="list-disc pl-5 text-slate-600 dark:text-[#8B949E]">
                                {q.options.map((opt, oi) => (
                                  <li key={oi} className={oi === q.correctIndex ? 'text-emerald-600 dark:text-emerald-400 font-medium' : ''}>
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
              <form onSubmit={handleSaveLesson} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">Lesson Title</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Async Generators & Streams"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-medium">
                      <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
                      {t('admin.publishedStudents')}
                    </label>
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

                {/* Add Block Palette */}
                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#8B949E]">
                    {t('admin.addBlock')}
                  </p>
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

                {/* Block List */}
                <div className="space-y-3">
                  {blocks.map((block, i) => (
                    <div
                      key={block.id}
                      className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2128] space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-semibold text-blue-500">
                          {i + 1}. {block.type}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeBlock(block.id)}
                          className="text-xs text-rose-500 hover:underline"
                        >
                          Remove
                        </button>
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
                          placeholder="Language (e.g. python, javascript, html)"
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
                          placeholder="File name (e.g. starter.py)"
                          className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                        />
                      )}

                      {block.type === 'quiz' ? (
                        <div className="space-y-2">
                          {(block.questions || []).map((q, qi) => (
                            <div key={qi} className="space-y-2 p-2.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117]">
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
                        </div>
                      ) : (
                        <textarea
                          rows={block.type === 'code' || block.type === 'exercise' ? 5 : 3}
                          value={block.type === 'exercise' ? block.starterCode || '' : block.content || ''}
                          onChange={(e) =>
                            updateBlock(
                              block.id,
                              block.type === 'exercise'
                                ? { starterCode: e.target.value }
                                : { content: e.target.value }
                            )
                          }
                          placeholder="Enter content or code..."
                          className="w-full px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">{t('lesson.expectedOutput')}</label>
                    <input
                      type="text"
                      value={expectedOutput}
                      onChange={(e) => setExpectedOutput(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium">{t('lesson.summary')}</label>
                    <input
                      type="text"
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {t('admin.saveLesson')}
                </button>
              </form>
            )}
          </section>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
