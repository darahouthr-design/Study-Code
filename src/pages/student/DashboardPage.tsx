import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Flame,
  FolderGit2,
  Play,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AppShell } from '../../components/layout/AppShell';
import { Icon3D, type Icon3DVariant } from '../../components/ui/Icon3D';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { COURSE_IMAGES } from '../../data/curriculumSeed';

export function DashboardPage() {
  const { firebaseUser, profile } = useAuth();
  const { courses, projects, progress, achievements } = useAcademy();
  const { t, localizeCourse, localizeLevel } = useLanguage();

  const completedLessonIds = new Set(
    progress.filter((p) => p.completed).map((p) => p.lessonId)
  );

  const totalPublishedLessons = courses.reduce((acc, c) => acc + (c.lessonCount || 1), 0);
  const completedCount = completedLessonIds.size || profile?.completedLessonsCount || 0;
  const completionPercent = totalPublishedLessons
    ? Math.min(100, Math.round((completedCount / totalPublishedLessons) * 100))
    : 0;

  const recentProjects = projects.slice(0, 4);
  const recommendedCourses = courses.filter((c) => c.published).slice(0, 3);

  const levelBreakdown = [1, 2, 3, 4, 5].map((lvl) => {
    const levelCourses = courses.filter((c) => c.level === lvl);
    const done = levelCourses.filter((c) =>
      progress.some((p) => p.courseId === c.id && p.completed)
    ).length;
    return {
      name: `L${lvl}`,
      total: levelCourses.length,
      completed: done,
    };
  });

  const continueCourse =
    courses.find((c) => progress.some((p) => p.courseId === c.id)) || courses[0];

  return (
    <AppShell
      title={t('dash.title')}
      actions={
        continueCourse ? (
          <Link
            to={`/courses/${continueCourse.id}`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap"
          >
            {t('dash.continueLearning')}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ) : null
      }
    >
      <div className="space-y-8">
        {/* Welcome Banner */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={profile?.avatarUrl || COURSE_IMAGES.avatar}
              alt={profile?.displayName || 'Student profile'}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                {t('dash.welcome', { name: profile?.displayName || firebaseUser?.displayName || 'Developer' })}
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                {firebaseUser ? t('dash.liveState') : t('dash.guestState')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/workspace"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] transition-all active:scale-95 whitespace-nowrap"
            >
              <Code2 className="w-4 h-4" />
              {t('dash.openIde')}
            </Link>
            <Link
              to="/playground"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              {t('nav.livePlayground')}
            </Link>
          </div>
        </section>

        {/* Key Statistics Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: t('dash.overallProgress'),
              value: `${completionPercent}%`,
              sub: t('dash.ofLessons', { done: completedCount, total: totalPublishedLessons }),
              icon: TrendingUp,
              variant: 'blue' as Icon3DVariant,
            },
            {
              label: t('dash.completedLessons'),
              value: String(completedCount),
              sub: t('dash.xpEarned', { xp: profile?.totalPoints || 0 }),
              icon: BookOpen,
              variant: 'emerald' as Icon3DVariant,
            },
            {
              label: t('dash.codingProjects'),
              value: String(projects.length),
              sub: t('dash.savedCloud'),
              icon: FolderGit2,
              variant: 'indigo' as Icon3DVariant,
            },
            {
              label: t('dash.learningStreak'),
              value: t('dash.daysUnit', { days: profile?.streakDays || (firebaseUser ? 1 : 0) }),
              sub: t('dash.badgesUnlocked', { count: achievements.length }),
              icon: Flame,
              variant: 'amber' as Icon3DVariant,
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.18, delay: idx * 0.04 }}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] hover:border-blue-500/40 transition-colors space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500 dark:text-[#8B949E]">
                  {stat.label}
                </span>
                <Icon3D icon={stat.icon} variant={stat.variant} size="sm" />
              </div>
              <div>
                <p className="text-2xl font-bold tabular-nums text-slate-900 dark:text-[#F0F6FC]">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-[#8B949E] mt-1">{stat.sub}</p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Progress Bar & Statistics Chart + Recent Projects */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {t('dash.masteryTitle')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('dash.masterySub')}
                </p>
              </div>
              <span className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                {t('dash.pctComplete', { pct: completionPercent })}
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>

            <div className="h-56 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={levelBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                  <XAxis dataKey="name" stroke="#8B949E" fontSize={12} />
                  <YAxis stroke="#8B949E" fontSize={12} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#161B22',
                      borderColor: '#30363D',
                      borderRadius: '8px',
                      color: '#F0F6FC',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="total" name={t('nav.courses')} fill="#334155" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" name={t('dash.completedLessons')} fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {t('dash.recentProjects')}
                </h3>
                <Link
                  to="/projects"
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {t('dash.allProjects')}
                </Link>
              </div>

              {recentProjects.length === 0 ? (
                <div className="py-10 text-center space-y-3">
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                    {t('dash.noProjects')}
                  </p>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
                  >
                    {t('dash.createFirstProject')}
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {recentProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to={`/workspace/${proj.id}`}
                      className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-[#1C2128] -mx-2 px-2 rounded-lg transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 dark:text-[#F0F6FC] truncate">
                          {proj.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                          {proj.language} · {proj.githubRepo || 'Local Workspace'}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-[#8B949E]">
                {t('dash.achievementsUnlocked', { count: achievements.length })}
              </span>
              <Link
                to="/achievements"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Award className="w-3.5 h-3.5" />
                {t('dash.viewBadges')}
              </Link>
            </div>
          </div>
        </section>

        {/* Recommended Courses */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
              {t('dash.recommendedCourses')}
            </h3>
            <Link
              to="/courses"
              className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              {t('dash.browseAllCourses', { count: courses.length })}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedCourses.map((rawCourse) => {
              const course = localizeCourse(rawCourse);
              return (
                <motion.div
                  key={course.id}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                      {course.category} · {localizeLevel(course.levelLabel)}
                    </p>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                      {course.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-[#8B949E] line-clamp-2">
                      {course.description}
                    </p>
                  </div>
                  <Link
                    to={`/courses/${course.id}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-700 transition-all active:scale-95"
                  >
                    {t('dash.openCourse')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
