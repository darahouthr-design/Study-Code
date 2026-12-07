import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Circle, Clock, Layers, Play, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { AppShell } from '../../components/layout/AppShell';
import { useAcademy } from '../../contexts/AcademyContext';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { readApiJson } from '../../lib/api';
import { fetchCourseLessonsResilient, getSeedLessonsForCourse } from '../../lib/courseLessons';
import { COURSE_IMAGES } from '../../data/curriculumSeed';
import { CourseHighlightMedia } from '../../components/courses/CourseHighlightMedia';
import type { Exercise, Lesson } from '../../types/academy';

export function CourseDetailsPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { courses, exercises, progress, cart, addToCart, removeFromCart, pushToast, loadingData } =
    useAcademy();
  const { isAdmin } = useAuth();
  const { t, localizeCourse, localizeLesson, localizeExercise, localizeLevel } = useLanguage();
  const rawCourse = courses.find((c) => c.id === courseId);
  const deletedSeedsKey = (rawCourse?.deletedSeedLessonIds || []).join(',');
  const [lessons, setLessons] = useState<Lesson[]>(() =>
    courseId ? getSeedLessonsForCourse(courseId, rawCourse?.deletedSeedLessonIds, isAdmin) : []
  );
  const [loading, setLoading] = useState<boolean>(() =>
    courseId ? getSeedLessonsForCourse(courseId, rawCourse?.deletedSeedLessonIds, isAdmin).length === 0 : true
  );
  const [challengeCode, setChallengeCode] = useState<Record<string, string>>({});
  const [challengeOutput, setChallengeOutput] = useState<
    Record<string, { stdout: string; stderr: string; passed?: boolean; previewHtml?: string }>
  >({});
  const [runningId, setRunningId] = useState<string | null>(null);

  const course = rawCourse ? localizeCourse(rawCourse) : undefined;
  const courseExercises = exercises
    .filter((ex) => ex.courseId === courseId && (ex.published || isAdmin))
    .map((ex) => localizeExercise(ex));

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    const deletedList = deletedSeedsKey ? deletedSeedsKey.split(',') : undefined;
    const immediateSeeds = getSeedLessonsForCourse(courseId, deletedList, isAdmin);
    if (immediateSeeds.length > 0) {
      setLessons((prev) => (prev.length > 0 ? prev : immediateSeeds));
      setLoading(false);
    } else {
      setLoading(true);
    }

    const loadLessons = async () => {
      try {
        const merged = await fetchCourseLessonsResilient(courseId, {
          isAdmin,
          deletedSeedLessonIds: deletedList,
          timeoutMs: 5000,
        });
        if (active) {
          setLessons(merged);
        }
      } catch {
        if (active) {
          setLessons((prev) => (prev.length > 0 ? prev : immediateSeeds));
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadLessons();
    return () => {
      active = false;
    };
  }, [courseId, isAdmin, deletedSeedsKey]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data && event.data.__cmaChallengeLog && event.data.exId) {
        const exId = String(event.data.exId);
        const line = String(event.data.text || '');
        const ex = exercises.find((item) => item.id === exId);
        setChallengeOutput((prev) => {
          const cur = prev[exId];
          if (!cur) return prev;
          const nextStdout = cur.stdout ? `${cur.stdout}\n${line}` : line;
          const expected = (ex?.expectedOutput || '').trim();
          const passed = expected
            ? nextStdout.split('\n').some((l) => l.trim() === expected) || nextStdout.trim() === expected
            : cur.passed;
          return {
            ...prev,
            [exId]: { ...cur, stdout: nextStdout, passed },
          };
        });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [exercises]);

  const runChallenge = async (ex: Exercise) => {
    const code = challengeCode[ex.id] ?? ex.starterCode;
    if (ex.language === 'html' || ex.language === 'css') {
      const hook = `<script>(function(){var send=function(args){try{window.parent.postMessage({__cmaChallengeLog:true,exId:${JSON.stringify(ex.id)},text:args.map(function(a){return typeof a==='object'?JSON.stringify(a):String(a)}).join(' ')},'*')}catch(e){}};var orig=console.log;console.log=function(){send(Array.prototype.slice.call(arguments));if(orig)orig.apply(console,arguments)};})();</script>`;
      const doc =
        ex.language === 'css'
          ? `<!DOCTYPE html><html><head><meta charset="UTF-8" /><style>${code}</style>${hook}</head><body style="padding:16px;font-family:system-ui,sans-serif;"><div class="preview-card">Preview Ready</div></body></html>`
          : /<head>/i.test(code)
          ? code.replace(/<head>/i, `<head>${hook}`)
          : `<!DOCTYPE html><html><head><meta charset="UTF-8" />${hook}</head><body>${code}</body></html>`;
      const passed = ex.expectedOutput ? code.includes(ex.expectedOutput.trim()) : code.trim().length > 0;
      setChallengeOutput((prev) => ({
        ...prev,
        [ex.id]: { stdout: '', stderr: '', passed, previewHtml: doc },
      }));
      return;
    }
    setRunningId(ex.id);
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: ex.language,
          code,
          timeoutMs: ex.timeLimitMs || 3000,
        }),
      });
      const data = await readApiJson<{ stdout?: string; stderr?: string; error?: string }>(res);
      const stdout = String(data.stdout || '');
      const stderr = String(data.stderr || data.error || '');
      const passed =
        !stderr && stdout.trim() === (ex.expectedOutput || '').trim() && Boolean(ex.expectedOutput);
      setChallengeOutput((prev) => ({
        ...prev,
        [ex.id]: { stdout, stderr, passed },
      }));
      if (passed) {
        pushToast({
          title: `${t('courses.testPassed')}`,
          description: `${ex.title} (+${ex.points} XP)`,
          variant: 'success',
        });
      }
    } catch (err) {
      setChallengeOutput((prev) => ({
        ...prev,
        [ex.id]: {
          stdout: '',
          stderr: err instanceof Error ? err.message : 'Execution failed',
          passed: false,
        },
      }));
    } finally {
      setRunningId(null);
    }
  };

  if (!course || !rawCourse) {
    if (loadingData) {
      return (
        <AppShell title={t('nav.courseLibrary')}>
          <div className="space-y-4">
            <div className="h-56 rounded-xl bg-slate-200/70 dark:bg-[#161B22] animate-pulse" />
            <div className="h-32 rounded-xl bg-slate-200/70 dark:bg-[#161B22] animate-pulse" />
          </div>
        </AppShell>
      );
    }
    return (
      <AppShell title={t('courses.notFound')}>
        <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-center space-y-3">
          <h2 className="text-lg font-semibold">{t('courses.notFound')}</h2>
          <Link to="/courses" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            {t('courses.returnLibrary')}
          </Link>
        </div>
      </AppShell>
    );
  }

  const localizedLessons = lessons.map((l) => localizeLesson(l));
  const inCart = cart.some((item) => item.courseId === course.id);
  const completedIds = new Set(
    progress.filter((p) => p.courseId === course.id && p.completed).map((p) => p.lessonId)
  );
  const firstLesson = localizedLessons[0];

  return (
    <AppShell
      title={course.title}
      breadcrumbs={[
        { label: t('nav.courses'), to: '/courses' },
        { label: course.title },
      ]}
      actions={
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => (inCart ? removeFromCart(course.id) : addToCart(rawCourse))}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border ${
            inCart
              ? 'border-blue-600 bg-blue-600/10 text-blue-600 dark:text-blue-400'
              : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          {inCart ? t('cart.savedInQueue') : t('cart.saveCourse')}
        </motion.button>
      }
    >
      <div className="space-y-8">
        {/* Course Header Split */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {course.category} · L{course.level} {localizeLevel(course.levelLabel)} · {localizedLessons.length} {t('common.lessons')}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                {course.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#8B949E] leading-relaxed">
                {course.introduction || course.description}
              </p>
            </div>

            {course.objectives && course.objectives.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('courses.objectives')}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-[#8B949E]">
                  {course.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {firstLesson && (
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/courses/${course.id}/lessons/${firstLesson.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap"
                >
                  {completedIds.size > 0 ? t('courses.continueCurriculum') : t('courses.startFirstLesson')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {course.category === 'UX/UI Design' && (
                  <Link
                    to="/design-studio"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/40 transition-colors whitespace-nowrap"
                  >
                    <Layers className="w-4 h-4" />
                    Figma UX/UI Studio
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-slate-900">
            <CourseHighlightMedia
              title={course.title}
              imageUrl={course.thumbnailUrl || COURSE_IMAGES.web}
              videoUrl={course.highlightVideoUrl}
              className="w-full h-60 sm:h-72 lg:h-full min-h-[240px]"
            />
          </div>
        </section>

        {/* Course Syllabus */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
              {t('courses.syllabus')}
            </h3>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-[#8B949E]">
              {t('courses.completedCount', { done: completedIds.size, total: localizedLessons.length })}
            </span>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div key={n} className="h-16 rounded-lg bg-slate-100 dark:bg-[#1C2128] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {localizedLessons.map((lesson, idx) => {
                const done = completedIds.has(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    to={`/courses/${course.id}/lessons/${lesson.id}`}
                    className="py-4 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-[#1C2128] -mx-3 px-3 rounded-lg transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">
                          {String(idx + 1).padStart(2, '0')}. {lesson.title}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-[#8B949E] mt-0.5 line-clamp-1">
                          {lesson.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 text-xs text-slate-500 dark:text-[#8B949E]">
                      <span className="hidden sm:inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {lesson.durationMinutes || 15} min
                      </span>
                      <span className="text-blue-600 dark:text-blue-400 font-medium">{t('common.open')}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Course Coding Challenges */}
        {courseExercises.length > 0 && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {t('courses.challenges')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('courses.challengesSub')}
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                {courseExercises.length}
              </span>
            </div>

            <div className="space-y-4">
              {courseExercises.map((ex) => {
                const code = challengeCode[ex.id] ?? ex.starterCode;
                const result = challengeOutput[ex.id];
                return (
                  <div
                    key={ex.id}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#1C2128] p-4 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">
                          {ex.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                          {ex.language} · {localizeLevel(ex.difficulty)} · {ex.points} XP · {t('courses.expected')}{' '}
                          <code className="font-mono text-emerald-600 dark:text-emerald-400">
                            {ex.expectedOutput}
                          </code>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/playground?lang=${encodeURIComponent(ex.language)}&code=${encodeURIComponent(code)}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <Terminal className="w-3.5 h-3.5" />
                          {t('nav.playground')}
                        </Link>
                        <button
                          type="button"
                          disabled={runningId === ex.id}
                          onClick={() => runChallenge(ex)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60"
                        >
                          <Play className="w-3.5 h-3.5" />
                          {runningId === ex.id ? t('courses.testing') : t('courses.runVerify')}
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-[#8B949E]">{ex.description}</p>

                    <textarea
                      rows={5}
                      spellCheck={false}
                      value={code}
                      onChange={(e) =>
                        setChallengeCode((prev) => ({ ...prev, [ex.id]: e.target.value }))
                      }
                      className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-[#0D1117] text-[#F0F6FC] font-mono text-xs p-3"
                    />

                    {result && (
                      <div className="space-y-3">
                        {result.previewHtml && (
                          <div className="rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden bg-white">
                            <iframe
                              title={ex.title}
                              sandbox="allow-scripts"
                              srcDoc={result.previewHtml}
                              className="w-full h-[320px] bg-white"
                            />
                          </div>
                        )}
                        <div className="rounded-lg bg-[#0D1117] border border-slate-800 p-3 font-mono text-xs space-y-1">
                          <p
                            className={`font-semibold ${
                              result.passed ? 'text-emerald-400' : 'text-amber-400'
                            }`}
                          >
                            {result.passed ? t('courses.testPassed') : t('courses.testFailed')}
                          </p>
                          {result.stdout && (
                            <pre className="text-emerald-300 whitespace-pre-wrap">{result.stdout}</pre>
                          )}
                          {result.stderr && (
                            <pre className="text-rose-400 whitespace-pre-wrap">{result.stderr}</pre>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Final Project */}
        {course.finalProjectTitle && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-violet-600 dark:text-violet-400">
                {t('courses.capstone')}
              </p>
              <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                {course.finalProjectTitle}
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#8B949E]">
                {course.finalProjectDescription}
              </p>
            </div>
            <Link
              to="/projects"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-violet-600 text-white hover:opacity-90 whitespace-nowrap shrink-0 transition-all active:scale-95"
            >
              {t('courses.buildWorkspace')}
            </Link>
          </section>
        )}
      </div>
    </AppShell>
  );
}
