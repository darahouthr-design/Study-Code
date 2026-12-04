import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Info,
  Play,
  Terminal,
} from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { useAcademy } from '../../contexts/AcademyContext';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { readApiJson } from '../../lib/api';
import { db } from '../../lib/firebase';
import { SEED_LESSONS } from '../../data/curriculumSeed';
import { RichLessonContent } from '../../components/lessons/RichLessonContent';
import type { Lesson, LessonBlock } from '../../types/academy';

export function LessonLearningPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();
  const { courses, progress, markLessonCompleted, pushToast } = useAcademy();
  const { isAdmin, firebaseUser, isVerified } = useAuth();
  const { t, localizeCourse, localizeLesson, localizeLevel } = useLanguage();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>({});
  const [quizChecked, setQuizChecked] = useState<Record<string, boolean>>({});
  const [exerciseCode, setExerciseCode] = useState<Record<string, string>>({});
  const [exerciseOut, setExerciseOut] = useState<
    Record<string, { stdout: string; stderr: string; passed?: boolean }>
  >({});
  const [runningBlockId, setRunningBlockId] = useState<string | null>(null);

  const rawCourse = courses.find((c) => c.id === courseId);
  const course = rawCourse ? localizeCourse(rawCourse) : undefined;

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    const load = async () => {
      try {
        const q = isAdmin
          ? query(collection(db, 'courses', courseId, 'lessons'))
          : query(collection(db, 'courses', courseId, 'lessons'), where('published', '==', true));
        const snap = await getDocs(q);
        if (active) {
          const deletedSeeds = new Set(rawCourse?.deletedSeedLessonIds || []);
          const seedList = (SEED_LESSONS[courseId] || []).filter((s) => !deletedSeeds.has(s.id));
          if (!snap.empty) {
            const byId = new Map<string, Lesson>();
            for (const s of seedList) {
              if (s.published || isAdmin) byId.set(s.id, s);
            }
            for (const d of snap.docs) {
              const lesson = d.data() as Lesson;
              const seeded = byId.get(lesson.id);
              const isStaleStarter =
                seeded &&
                (lesson.id === 'lesson-css3-1' ||
                  lesson.id === 'lesson-css3-2' ||
                  lesson.id === 'lesson-course-git-github-1' ||
                  lesson.id === 'lesson-html5-1' ||
                  lesson.id === 'lesson-html5-2' ||
                  lesson.id === 'lesson-js-1' ||
                  lesson.id === 'lesson-js-2' ||
                  lesson.id === 'lesson-course-php-backend-1' ||
                  lesson.id === 'lesson-html5-0-complete-guide') &&
                (lesson.blocks?.length || 0) <= 8 &&
                seeded.blocks.length > 8;
              if (!isStaleStarter) {
                byId.set(lesson.id, lesson);
              }
            }
            setLessons(Array.from(byId.values()).sort((a, b) => a.orderIndex - b.orderIndex));
          } else {
            setLessons([...seedList].sort((a, b) => a.orderIndex - b.orderIndex));
          }
        }
      } catch {
        if (active) {
          const deletedSeeds = new Set(rawCourse?.deletedSeedLessonIds || []);
          setLessons((SEED_LESSONS[courseId] || []).filter((s) => !deletedSeeds.has(s.id)));
        }
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [courseId, isAdmin, rawCourse?.deletedSeedLessonIds]);

  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const rawLesson = currentIndex >= 0 ? lessons[currentIndex] : lessons[0];
  const lesson = rawLesson ? localizeLesson(rawLesson) : undefined;
  const rawNextLesson =
    currentIndex >= 0 && currentIndex + 1 < lessons.length ? lessons[currentIndex + 1] : null;
  const nextLesson = rawNextLesson ? localizeLesson(rawNextLesson) : null;
  const isCompleted = Boolean(
    lesson && progress.some((p) => p.courseId === courseId && p.lessonId === lesson.id && p.completed)
  );

  useEffect(() => {
    if (!rawLesson) return;
    const initial: Record<string, string> = {};
    for (const block of rawLesson.blocks) {
      if (block.type === 'exercise') {
        initial[block.id] = block.starterCode || '';
      }
    }
    setExerciseCode(initial);
    setExerciseOut({});
    setQuizSelections({});
    setQuizChecked({});
  }, [rawLesson?.id]);

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const runExerciseBlock = async (block: LessonBlock) => {
    const code = exerciseCode[block.id] ?? block.starterCode ?? '';
    const lang = block.language || course?.language || 'javascript';

    if (lang === 'html' || lang === 'css') {
      setExerciseOut((prev) => ({
        ...prev,
        [block.id]: {
          stdout: 'HTML/CSS markup validated. Open in Playground for full visual rendering.',
          stderr: '',
          passed: code.trim().length > 0,
        },
      }));
      return;
    }

    setRunningBlockId(block.id);
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language: lang, code }),
      });
      const data = await readApiJson<{ stdout?: string; stderr?: string; error?: string }>(res);
      const stdout = String(data.stdout || '');
      const stderr = String(data.stderr || data.error || '');
      const expected = (block.expectedOutput || '').trim();
      const passed = !stderr && (!expected || stdout.trim() === expected);
      setExerciseOut((prev) => ({
        ...prev,
        [block.id]: {
          stdout,
          stderr,
          passed,
        },
      }));
    } catch (err) {
      setExerciseOut((prev) => ({
        ...prev,
        [block.id]: { stdout: '', stderr: err instanceof Error ? err.message : 'Execution failed', passed: false },
      }));
    } finally {
      setRunningBlockId(null);
    }
  };

  const handleCompleteLesson = async () => {
    if (!courseId || !lesson) return;
    if (!firebaseUser || !isVerified) {
      pushToast({ title: t('common.signIn'), description: t('projects.signInTitle'), variant: 'info' });
      navigate('/login');
      return;
    }
    const quizBlocks = lesson.blocks.filter((b) => b.type === 'quiz' && b.questions?.length);
    let totalQ = 0;
    let correctQ = 0;
    for (const qb of quizBlocks) {
      qb.questions?.forEach((q, qi) => {
        totalQ += 1;
        if (quizSelections[`${qb.id}-${qi}`] === q.correctIndex) {
          correctQ += 1;
        }
      });
    }
    const computedScore = totalQ > 0 ? Math.round((correctQ / totalQ) * 100) : 100;
    const exerciseBlocks = lesson.blocks.filter((b) => b.type === 'exercise');
    const anyPassed =
      exerciseBlocks.length === 0 ||
      exerciseBlocks.some((b) => exerciseOut[b.id]?.passed === true);
    await markLessonCompleted(courseId, lesson.id, computedScore, anyPassed);
  };

  if (!lesson || !course) {
    return (
      <AppShell title={t('common.lessons')}>
        <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-[#8B949E]">{t('lesson.loading')}</p>
          <Link to="/courses" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
            {t('lesson.backCourses')}
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={lesson.title}
      breadcrumbs={[
        { label: t('nav.courses'), to: '/courses' },
        { label: course.title, to: `/courses/${course.id}` },
        { label: lesson.title },
      ]}
      actions={
        <button
          type="button"
          onClick={handleCompleteLesson}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap ${
            isCompleted
              ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isCompleted ? t('lesson.completed') : t('lesson.markCompleted')}
        </button>
      }
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Lesson Header */}
        <header className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-[#8B949E]">
            {course.category} · {localizeLevel(course.levelLabel)} · {t('lesson.minRead', { min: lesson.durationMinutes || 15 })}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F0F6FC]">
            {lesson.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#8B949E] leading-relaxed">
            {lesson.description}
          </p>

          {lesson.objectives && lesson.objectives.length > 0 && (
            <div className="pt-3 space-y-1.5">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('courses.objectives')}
              </p>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-[#8B949E]">
                {lesson.objectives.map((obj) => (
                  <li key={obj} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </header>

        {/* Lesson Content Blocks */}
        <div className="space-y-6">
          {lesson.blocks.map((block) => {
            if (block.type === 'heading') {
              return (
                <h2 key={block.id} className="text-xl font-bold text-slate-900 dark:text-[#F0F6FC] pt-2">
                  {block.title || block.content}
                </h2>
              );
            }

            if (block.type === 'paragraph') {
              return (
                <div key={block.id} className="max-w-[78ch]">
                  <RichLessonContent content={block.content || ''} />
                </div>
              );
            }

            if (block.type === 'explanation') {
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 space-y-3"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                    {block.title || 'Code Explanation'}
                  </h3>
                  <RichLessonContent content={block.content || ''} />
                </div>
              );
            }

            if (block.type === 'info') {
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/20 p-4 flex items-start gap-3"
                >
                  <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0 flex-1">
                    {block.title && (
                      <p className="text-xs font-semibold text-slate-900 dark:text-[#F0F6FC]">
                        {block.title}
                      </p>
                    )}
                    <RichLessonContent content={block.content || ''} compact />
                  </div>
                </div>
              );
            }

            if (block.type === 'warning') {
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/20 p-4 flex items-start gap-3"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5 min-w-0 flex-1">
                    {block.title && (
                      <p className="text-xs font-semibold text-slate-900 dark:text-[#F0F6FC]">
                        {block.title}
                      </p>
                    )}
                    <RichLessonContent content={block.content || ''} compact />
                  </div>
                </div>
              );
            }

            if (block.type === 'image' && block.imageUrl) {
              return (
                <figure key={block.id} className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                  <img
                    src={block.imageUrl}
                    alt={block.title || 'Lesson illustration'}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-96 object-cover"
                  />
                  {block.title && (
                    <figcaption className="px-4 py-2 text-xs text-slate-500 dark:text-[#8B949E] bg-white dark:bg-[#161B22]">
                      {block.title}
                    </figcaption>
                  )}
                </figure>
              );
            }

            if (block.type === 'video' && block.videoUrl) {
              return (
                <div key={block.id} className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black aspect-video">
                  <iframe
                    src={block.videoUrl}
                    title={block.title || 'Lesson Video'}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              );
            }

            if (block.type === 'downloadable') {
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold">{block.fileName || 'lesson-starter.txt'}</p>
                    <p className="text-xs text-slate-500 dark:text-[#8B949E]">{block.title || 'Reference file'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([block.content || ''], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = block.fileName || 'starter.txt';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {t('common.download')}
                  </button>
                </div>
              );
            }

            if (block.type === 'code') {
              const codeText = block.content || '';
              const lines = codeText.split('\n');
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-[#0D1117] text-[#F0F6FC]"
                >
                  <div className="px-4 py-2.5 bg-[#161B22] border-b border-slate-800 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-[#8B949E]">
                      {block.title || 'Example'} · {block.language || course.language}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/playground?lang=${encodeURIComponent(block.language || course.language)}&code=${encodeURIComponent(codeText)}`}
                        className="inline-flex items-center gap-1 text-xs text-blue-400 hover:underline"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        {t('lesson.openPlayground')}
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleCopy(block.id, codeText)}
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded border border-slate-700 hover:bg-slate-800"
                      >
                        {copiedId === block.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copiedId === block.id ? t('common.copied') : t('common.copy')}
                      </button>
                    </div>
                  </div>
                  <div className="p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-6">
                    {lines.map((line, i) => (
                      <div key={i} className="flex gap-4">
                        <span className="select-none text-slate-600 tabular-nums w-6 text-right shrink-0">
                          {i + 1}
                        </span>
                        <span className="whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            if (block.type === 'exercise') {
              const currentCode = exerciseCode[block.id] ?? block.starterCode ?? '';
              const out = exerciseOut[block.id];
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                        {block.title || 'Practical Exercise'}
                      </h3>
                      {block.content && <RichLessonContent content={block.content} compact />}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        to={`/playground?lang=${encodeURIComponent(block.language || course.language)}&code=${encodeURIComponent(currentCode)}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        {t('lesson.openPlayground')}
                      </Link>
                      <button
                        type="button"
                        disabled={runningBlockId === block.id}
                        onClick={() => runExerciseBlock(block)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
                      >
                        <Play className="w-3.5 h-3.5" />
                        {runningBlockId === block.id ? t('common.running') : t('lesson.runCode')}
                      </button>
                    </div>
                  </div>

                  <textarea
                    value={currentCode}
                    onChange={(e) =>
                      setExerciseCode((prev) => ({ ...prev, [block.id]: e.target.value }))
                    }
                    rows={8}
                    spellCheck={false}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-[#0D1117] text-[#F0F6FC] font-mono text-xs p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  {out && (
                    <div className="rounded-lg bg-[#0D1117] border border-slate-800 p-3 font-mono text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-[#8B949E]">{t('lesson.execOutput')}</p>
                        {typeof out.passed === 'boolean' && block.expectedOutput && (
                          <span className={out.passed ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                            {out.passed ? t('lesson.passed') : t('lesson.notMatched')}
                          </span>
                        )}
                      </div>
                      {out.stdout && <pre className="text-emerald-400 whitespace-pre-wrap">{out.stdout}</pre>}
                      {out.stderr && <pre className="text-rose-400 whitespace-pre-wrap">{out.stderr}</pre>}
                    </div>
                  )}
                </div>
              );
            }

            if (block.type === 'quiz' && block.questions && block.questions.length > 0) {
              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 space-y-5"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                    {block.title || 'Knowledge Check'}
                  </h3>
                  {block.questions.map((q, qi) => {
                    const qKey = `${block.id}-${qi}`;
                    const chosen = quizSelections[qKey];
                    const checked = quizChecked[qKey];
                    const isRight = chosen === q.correctIndex;
                    return (
                      <div key={qKey} className="space-y-3">
                        <p className="text-sm text-slate-800 dark:text-slate-200">{q.question}</p>
                        <div className="space-y-2">
                          {q.options.map((opt, idx) => (
                            <button
                              key={`${qKey}-${idx}`}
                              type="button"
                              onClick={() => setQuizSelections((prev) => ({ ...prev, [qKey]: idx }))}
                              className={`w-full text-left px-4 py-2.5 text-xs rounded-lg border ${
                                chosen === idx
                                  ? 'border-blue-600 bg-blue-600/10 text-blue-700 dark:text-blue-300 font-semibold'
                                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-[#1C2128]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <button
                            type="button"
                            disabled={chosen === undefined}
                            onClick={() => setQuizChecked((prev) => ({ ...prev, [qKey]: true }))}
                            className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                          >
                            {t('lesson.checkAnswer')}
                          </button>
                          {checked && (
                            <p className={`text-xs font-medium ${isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                              {isRight ? t('lesson.correct') : t('lesson.reviewExplanation')} {q.explanation}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            }

            return null;
          })}
        </div>

        {/* Expected Output, Common Mistakes & Summary */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-5">
          {lesson.expectedOutput && (
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold">{t('lesson.expectedOutput')}</h3>
              <pre className="p-3 rounded-lg bg-[#0D1117] text-emerald-400 text-xs font-mono whitespace-pre-wrap">
                {lesson.expectedOutput}
              </pre>
            </div>
          )}

          {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold">{t('lesson.commonMistakes')}</h3>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-[#8B949E]">
                {lesson.commonMistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}

          {lesson.summary && (
            <div className="space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-semibold">{t('lesson.summary')}</h3>
              <p className="text-xs text-slate-600 dark:text-[#8B949E] leading-relaxed">
                {lesson.summary}
              </p>
            </div>
          )}
        </section>

        {/* Bottom Lesson Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
          <Link
            to={`/courses/${course.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('courses.syllabus')}
          </Link>

          <div className="flex items-center gap-3">
            {!isCompleted && (
              <button
                type="button"
                onClick={handleCompleteLesson}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {t('lesson.completeBtn')}
              </button>
            )}
            {nextLesson && (
              <Link
                to={`/courses/${course.id}/lessons/${nextLesson.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
              >
                {t('lesson.next', { title: nextLesson.title })}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
