import React, { useMemo, useRef, useState } from 'react';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileCode2,
  FileText,
  Upload,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { SEED_COURSES } from '../../data/curriculumSeed';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import {
  buildSampleLessonJson,
  buildSampleLessonMarkdown,
  parseUploadedLessonContent,
  sanitizeLessonForFirestore,
} from '../../lib/lessonParser';
import type { Course, Lesson, LessonBlock } from '../../types/academy';

export type UploadMode = 'new_lessons' | 'replace_lesson' | 'append_blocks' | 'replace_blocks';

interface LessonUploadModalProps {
  open: boolean;
  onClose: () => void;
  courses: Course[];
  initialCourseId: string;
  lessonsInCourse: Lesson[];
  activeLesson?: Lesson | null;
  initialMode?: UploadMode;
  onAppliedBlocksToEditor?: (blocks: LessonBlock[], mode: 'append' | 'replace') => void;
  onUploadComplete: (targetCourseId: string, uploadedLessonId?: string) => Promise<void>;
  pushToast: (toast: { title: string; description?: string; variant: 'success' | 'error' | 'info' }) => void;
}

export function LessonUploadModal({
  open,
  onClose,
  courses,
  initialCourseId,
  lessonsInCourse,
  activeLesson,
  initialMode = 'new_lessons',
  onAppliedBlocksToEditor,
  onUploadComplete,
  pushToast,
}: LessonUploadModalProps) {
  const { t, localizeCourse } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [targetCourseId, setTargetCourseId] = useState(initialCourseId || courses[0]?.id || '');
  const [mode, setMode] = useState<UploadMode>(initialMode);
  const [replaceLessonId, setReplaceLessonId] = useState(activeLesson?.id || lessonsInCourse[0]?.id || '');
  const [fileName, setFileName] = useState('');
  const [rawText, setRawText] = useState('');
  const [publishOnUpload, setPublishOnUpload] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const targetCourse = courses.find((c) => c.id === targetCourseId) || courses[0];

  React.useEffect(() => {
    if (open) {
      setTargetCourseId(initialCourseId || courses[0]?.id || '');
      setMode(initialMode);
      setReplaceLessonId(activeLesson?.id || lessonsInCourse[0]?.id || '');
    }
  }, [open, initialCourseId, initialMode, activeLesson?.id, courses, lessonsInCourse]);

  const parsed = useMemo(() => {
    if (!rawText.trim()) return { data: null, error: null };
    try {
      const data = parseUploadedLessonContent(
        rawText,
        fileName || 'lesson.md',
        targetCourse?.language || 'javascript',
        activeLesson?.title || `${targetCourse?.category || 'Lesson'} Guide`
      );
      return { data, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Unable to parse uploaded content',
      };
    }
  }, [rawText, fileName, targetCourse?.language, targetCourse?.category, activeLesson?.title]);

  const handleFilePick = async (file: File) => {
    setFileName(file.name);
    const content = await file.text();
    setRawText(content);
  };

  const downloadTemplate = (kind: 'json' | 'md') => {
    const content =
      kind === 'json' ? buildSampleLessonJson(targetCourse) : buildSampleLessonMarkdown(targetCourse);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${targetCourse?.slug || 'lesson'}-template.${kind}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const ensureParentCourseExists = async (cid: string) => {
    const courseRef = doc(db, 'courses', cid);
    const snap = await getDoc(courseRef);
    if (!snap.exists()) {
      const seedCourse = courses.find((c) => c.id === cid) || SEED_COURSES.find((c) => c.id === cid);
      if (seedCourse) {
        await setDoc(courseRef, {
          ...seedCourse,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
  };

  const handleConfirm = async () => {
    if (!parsed.data || parsed.error) return;

    // Mode 1: Update detailed blocks right inside active editor
    if ((mode === 'append_blocks' || mode === 'replace_blocks') && onAppliedBlocksToEditor) {
      const blocks =
        parsed.data.blocksOnly ||
        parsed.data.lessons.flatMap((l) => l.blocks);
      if (blocks.length === 0) {
        pushToast({ title: 'No content blocks found in file', variant: 'error' });
        return;
      }
      onAppliedBlocksToEditor(blocks, mode === 'append_blocks' ? 'append' : 'replace');
      pushToast({
        title: `${blocks.length} detailed block(s) ${mode === 'append_blocks' ? 'appended' : 'loaded'}`,
        description: 'Click Save Lesson to persist changes to Firestore.',
        variant: 'success',
      });
      onClose();
      return;
    }

    if (!targetCourseId || parsed.data.lessons.length === 0) return;

    setSubmitting(true);
    try {
      await ensureParentCourseExists(targetCourseId);

      if (mode === 'replace_lesson') {
        const chosenId = replaceLessonId || activeLesson?.id || lessonsInCourse[0]?.id;
        if (!chosenId) {
          throw new Error('Select a target syllabus lesson to replace.');
        }
        const firstDraft = parsed.data.lessons[0];
        const existingSnap = await getDoc(doc(db, 'courses', targetCourseId, 'lessons', chosenId));
        const existingCreatedAt = existingSnap.exists() ? existingSnap.data()?.createdAt : null;
        const existingOrder =
          existingSnap.exists() && typeof existingSnap.data()?.orderIndex === 'number'
            ? existingSnap.data().orderIndex
            : lessonsInCourse.find((l) => l.id === chosenId)?.orderIndex ?? 1;

        const cleanPayload = sanitizeLessonForFirestore(
          {
            ...firstDraft,
            id: chosenId,
            orderIndex: existingOrder,
            published: publishOnUpload,
          },
          targetCourseId,
          existingOrder,
          targetCourse?.language || 'javascript'
        );

        await setDoc(doc(db, 'courses', targetCourseId, 'lessons', chosenId), {
          ...cleanPayload,
          createdAt: existingCreatedAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        pushToast({
          title: 'Syllabus lesson updated',
          description: cleanPayload.title,
          variant: 'success',
        });
        await onUploadComplete(targetCourseId, chosenId);
        onClose();
        return;
      }

      // Create New Lesson(s)
      let lastId: string | undefined;
      const baseOrder = lessonsInCourse.length + 1;
      for (let i = 0; i < parsed.data.lessons.length; i++) {
        const draft = parsed.data.lessons[i];
        const newId = draft.id && !lessonsInCourse.some((l) => l.id === draft.id)
          ? draft.id
          : `lesson-${Date.now()}-${i + 1}`;
        const orderIndex = typeof draft.orderIndex === 'number' ? draft.orderIndex : baseOrder + i;

        const cleanPayload = sanitizeLessonForFirestore(
          {
            ...draft,
            id: newId,
            orderIndex,
            published: publishOnUpload,
          },
          targetCourseId,
          orderIndex,
          targetCourse?.language || 'javascript'
        );

        const existingSnap = await getDoc(doc(db, 'courses', targetCourseId, 'lessons', cleanPayload.id));
        const existingCreatedAt = existingSnap.exists() ? existingSnap.data()?.createdAt : null;

        await setDoc(doc(db, 'courses', targetCourseId, 'lessons', cleanPayload.id), {
          ...cleanPayload,
          createdAt: existingCreatedAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        lastId = cleanPayload.id;
      }

      await updateDoc(doc(db, 'courses', targetCourseId), {
        lessonCount: lessonsInCourse.length + parsed.data.lessons.length,
        updatedAt: serverTimestamp(),
      }).catch(() => {});

      pushToast({
        title: `Uploaded ${parsed.data.lessons.length} lesson(s)`,
        description: localizeCourse(targetCourse || courses[0]).title,
        variant: 'success',
      });
      await onUploadComplete(targetCourseId, lastId);
      onClose();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `courses/${targetCourseId}/lessons`);
    } finally {
      setSubmitting(false);
    }
  };

  const totalPreviewBlocks =
    parsed.data?.blocksOnly?.length ||
    parsed.data?.lessons.reduce((sum, l) => sum + l.blocks.length, 0) ||
    0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-slate-900 dark:text-[#F0F6FC] p-5 sm:p-6 space-y-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-bold">{t('admin.uploadTitle')}</h2>
                <p className="text-xs text-slate-500 dark:text-[#8B949E] mt-1">
                  {t('admin.uploadSub')}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Target Course & Upload Mode */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('admin.targetCourse')}</label>
                <select
                  value={targetCourseId}
                  onChange={(e) => setTargetCourseId(e.target.value)}
                  disabled={mode === 'append_blocks' || mode === 'replace_blocks'}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] disabled:opacity-60"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {localizeCourse(c).title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('admin.uploadMode')}</label>
                <select
                  value={mode}
                  onChange={(e) => setMode(e.target.value as UploadMode)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  <option value="new_lessons">{t('admin.modeNewLessons')}</option>
                  {lessonsInCourse.length > 0 && targetCourseId === initialCourseId && (
                    <option value="replace_lesson">{t('admin.modeReplaceLesson')}</option>
                  )}
                  {onAppliedBlocksToEditor && (
                    <>
                      <option value="append_blocks">{t('admin.modeAppendBlocks')}</option>
                      <option value="replace_blocks">{t('admin.modeReplaceBlocks')}</option>
                    </>
                  )}
                </select>
              </div>
            </div>

            {mode === 'replace_lesson' && lessonsInCourse.length > 0 && (
              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('admin.chooseLessonReplace')}</label>
                <select
                  value={replaceLessonId}
                  onChange={(e) => setReplaceLessonId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  {lessonsInCourse.map((l, idx) => (
                    <option key={l.id} value={l.id}>
                      {idx + 1}. {l.title} ({l.blocks?.length || 0} blocks)
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* File Dropzone + Sample Templates */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-[#8B949E]">
                  {fileName ? `File: ${fileName}` : 'JSON / Markdown / TXT'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => downloadTemplate('json')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
                  >
                    <Download className="w-3 h-3" />
                    {t('admin.downloadSampleJson')}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadTemplate('md')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
                  >
                    <Download className="w-3 h-3" />
                    {t('admin.downloadSampleMd')}
                  </button>
                </div>
              </div>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleFilePick(file);
                }}
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0D1117]/60 hover:border-blue-500 transition-colors p-5 text-center space-y-1.5"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,.md,.markdown,.txt"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFilePick(file);
                  }}
                />
                <Upload className="w-6 h-6 mx-auto text-blue-500" />
                <p className="text-xs font-medium">{t('admin.dropFileHint')}</p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('admin.pasteContent')}</label>
                <textarea
                  rows={7}
                  spellCheck={false}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder='{"title": "Lesson Title", "blocks": [...]} OR # Lesson Title\n## Chapter 1...'
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
            </div>

            {/* Live Parsed Validation Preview */}
            {rawText.trim() && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117] p-4 space-y-2">
                {parsed.error ? (
                  <div className="flex items-start gap-2 text-xs text-rose-600 dark:text-rose-400">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{parsed.error}</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        {t('admin.parsePreview')}
                      </span>
                      <span className="text-xs font-mono tabular-nums text-slate-500">
                        {parsed.data?.lessons.length || 0} lesson(s) · {totalPreviewBlocks} block(s)
                      </span>
                    </div>

                    {parsed.data?.lessons.map((l, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 text-xs py-1 border-t border-slate-200 dark:border-slate-800"
                      >
                        <span className="font-medium truncate flex items-center gap-1.5">
                          {fileName.endsWith('.json') ? (
                            <FileCode2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          ) : (
                            <FileText className="w-3.5 h-3.5 text-violet-500 shrink-0" />
                          )}
                          {l.title}
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 shrink-0">
                          {l.blocks.length} blocks
                        </span>
                      </div>
                    ))}

                    {parsed.data?.warnings.map((w, wi) => (
                      <p key={wi} className="text-[11px] text-amber-600 dark:text-amber-400">
                        {w}
                      </p>
                    ))}
                  </>
                )}
              </div>
            )}

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              {mode === 'new_lessons' || mode === 'replace_lesson' ? (
                <label className="inline-flex items-center gap-2 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={publishOnUpload}
                    onChange={(e) => setPublishOnUpload(e.target.checked)}
                  />
                  {t('admin.publishedStudents')}
                </label>
              ) : (
                <span className="text-xs text-slate-500">
                  {activeLesson?.title || titleFallback(rawText)}
                </span>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="button"
                  disabled={submitting || !parsed.data || Boolean(parsed.error)}
                  onClick={handleConfirm}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submitting ? t('admin.uploading') : t('admin.confirmUpload')}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function titleFallback(raw: string): string {
  return raw ? 'Ready to apply' : '';
}
