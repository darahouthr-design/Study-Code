import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { ArrowRight, Bookmark, CheckCircle2, Circle, Clock, Play, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { AppShell } from '../../components/layout/AppShell';
import { useAcademy } from '../../contexts/AcademyContext';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { readApiJson } from '../../lib/api';
import { db } from '../../lib/firebase';
import { COURSE_IMAGES, SEED_LESSONS } from '../../data/curriculumSeed';
import type { Exercise, Lesson } from '../../types/academy';

export function CourseDetailsPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { courses, exercises, progress, cart, addToCart, removeFromCart, pushToast } = useAcademy();
  const { isAdmin } = useAuth();
  const { t, localizeCourse, localizeLesson, localizeExercise, localizeLevel } = useLanguage();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [challengeCode, setChallengeCode] = useState<Record<string, string>>({});
  const [challengeOutput, setChallengeOutput] = useState<
    Record<string, { stdout: string; stderr: string; passed?: boolean }>
  >({});
  const [runningId, setRunningId] = useState<string | null>(null);

  const rawCourse = courses.find((c) => c.id === courseId);
  const course = rawCourse ? localizeCourse(rawCourse) : undefined;
  const courseExercises = exercises
    .filter((ex) => ex.courseId === courseId && (ex.published || isAdmin))
    .map((ex) => localizeExercise(ex));

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    const loadLessons = async () => {
      setLoading(true);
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
      } finally {
        if (active) setLoading(false);
      }
    };
    loadLessons();
    return () => {
      active = false;
    };
  }, [courseId, isAdmin, rawCourse?.deletedSeedLessonIds]);

  const runChallenge = async (ex: Exercise) => {
    const code = challengeCode[ex.id] ?? ex.starterCode;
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
              <div>
                <Link
                  to={`/courses/${course.id}/lessons/${firstLesson.id}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
                >
                  {completedIds.size > 0 ? t('courses.continueCurriculum') : t('courses.startFirstLesson')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-slate-900">
            <img
              src={course.thumbnailUrl || COURSE_IMAGES.web}
              alt={course.title}
              referrerPolicy="no-referrer"
              className="w-full h-56 lg:h-full object-cover"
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
