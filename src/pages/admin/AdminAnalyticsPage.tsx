import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BookOpen, CheckCircle2, Code2, Flame, Trophy, Users } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db } from '../../lib/firebase';
import { LEARNING_LEVELS } from '../../data/curriculumSeed';
import type { UserProfile } from '../../types/academy';

const CHART_COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EC4899'];

export function AdminAnalyticsPage() {
  const { courses, exercises } = useAcademy();
  const { t, localizeLevel, lang } = useLanguage();
  const [students, setStudents] = useState<UserProfile[]>([]);

  useEffect(() => {
    getDocs(collection(db, 'users'))
      .then((snap) => setStudents(snap.docs.map((d) => d.data() as UserProfile)))
      .catch(() => {});
  }, []);

  const activeStudents = students.filter((s) => s.status === 'active').length;
  const totalXP = students.reduce((sum, s) => sum + (s.totalPoints || 0), 0);
  const totalLessonsCompleted = students.reduce(
    (sum, s) => sum + (s.completedLessonsCount || 0),
    0
  );
  const publishedCourses = courses.filter((c) => c.published).length;

  const coursesByLevel = LEARNING_LEVELS.map((lvl) => ({
    name: `L${lvl.level} ${localizeLevel(lvl.label)}`,
    published: courses.filter((c) => c.level === lvl.level && c.published).length,
    draft: courses.filter((c) => c.level === lvl.level && !c.published).length,
  }));

  const exercisesByDifficulty = LEARNING_LEVELS.map((lvl) => ({
    name: localizeLevel(lvl.label),
    value: exercises.filter((e) => e.difficulty === lvl.label).length,
  })).filter((d) => d.value > 0);

  const topLearners = [...students]
    .sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0))
    .slice(0, 8);

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.analyticsTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('nav.analytics') }]}
      >
        <div className="space-y-8">
          {/* Summary KPI Grid */}
          <section className="grid grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { label: t('admin.totalLearners'), value: students.length, icon: Users },
              { label: t('admin.activeAccounts'), value: activeStudents, icon: CheckCircle2 },
              { label: t('admin.publishedCourses'), value: publishedCourses, icon: BookOpen },
              { label: t('admin.challenges'), value: exercises.length, icon: Code2 },
              { label: t('admin.lessonsFinished'), value: totalLessonsCompleted, icon: Flame },
              { label: t('admin.totalXpEarned'), value: totalXP, icon: Trophy },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] space-y-2"
                >
                  <div className="flex items-center justify-between text-slate-500 dark:text-[#8B949E]">
                    <span className="text-[11px] font-medium">{kpi.label}</span>
                    <Icon className="w-3.5 h-3.5 text-blue-500" />
                  </div>
                  <p className="text-xl font-bold tabular-nums">{kpi.value.toLocaleString()}</p>
                </div>
              );
            })}
          </section>

          {/* Charts Row */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold">{t('admin.coverageByLevel')}</h2>
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('admin.coverageSub')}
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={coursesByLevel}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
                    <XAxis dataKey="name" stroke="#8B949E" fontSize={11} />
                    <YAxis stroke="#8B949E" fontSize={11} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#161B22',
                        borderColor: '#30363D',
                        borderRadius: '8px',
                        color: '#F0F6FC',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="published" name={t('admin.published')} fill="#3B82F6" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="draft" name={t('admin.draft')} fill="#64748B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold">{t('admin.challengesByDiff')}</h2>
                <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                  {t('admin.challengesSub')}
                </p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={exercisesByDifficulty}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={82}
                      paddingAngle={3}
                    >
                      {exercisesByDifficulty.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={CHART_COLORS[index % CHART_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#161B22',
                        borderColor: '#30363D',
                        borderRadius: '8px',
                        color: '#F0F6FC',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-3 justify-center text-xs text-slate-600 dark:text-[#8B949E]">
                {exercisesByDifficulty.map((entry, idx) => (
                  <span key={entry.name} className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-xs"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                    />
                    {entry.name} ({entry.value})
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Top Learners Leaderboard */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
            <h2 className="text-base font-semibold">{t('admin.topLearners')}</h2>
            {topLearners.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                {t('admin.noLearners')}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-[#8B949E]">
                    <tr>
                      <th className="py-2.5 pr-4">{lang === 'kh' ? 'ចំណាត់ថ្នាក់' : 'Rank'}</th>
                      <th className="py-2.5 px-4">{t('common.student')}</th>
                      <th className="py-2.5 px-4">{t('common.lessons')}</th>
                      <th className="py-2.5 px-4">{lang === 'kh' ? 'ភាពជាប់លាប់' : 'Streak'}</th>
                      <th className="py-2.5 px-4 text-right">{lang === 'kh' ? 'ពិន្ទុ' : 'Points'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {topLearners.map((u, idx) => (
                      <tr key={u.uid}>
                        <td className="py-2.5 pr-4 font-mono tabular-nums text-slate-500">
                          #{idx + 1}
                        </td>
                        <td className="py-2.5 px-4 font-medium">{u.displayName}</td>
                        <td className="py-2.5 px-4 tabular-nums">{u.completedLessonsCount || 0}</td>
                        <td className="py-2.5 px-4 tabular-nums">{u.streakDays || 0}d</td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-blue-600 dark:text-blue-400">
                          {u.totalPoints || 0} XP
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
