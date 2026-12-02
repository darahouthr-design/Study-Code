import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { BarChart3, BookOpen, Code2, Settings, Terminal, Users } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db } from '../../lib/firebase';

export function AdminDashboardPage() {
  const { courses, exercises, seedInitialCurriculum } = useAcademy();
  const { t } = useLanguage();
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    getDocs(collection(db, 'users'))
      .then((snap) => setStudentCount(snap.size))
      .catch(() => {});
  }, []);

  const cards = [
    { label: t('admin.cardCourses'), value: courses.length, to: '/admin/courses', icon: BookOpen, desc: t('admin.cardCoursesDesc') },
    { label: t('admin.cardLessons'), value: courses.reduce((a, c) => a + (c.lessonCount || 1), 0), to: '/admin/lessons', icon: Code2, desc: t('admin.cardLessonsDesc') },
    { label: t('admin.cardExercises'), value: exercises.length, to: '/admin/exercises', icon: Terminal, desc: t('admin.cardExercisesDesc') },
    { label: t('admin.cardStudents'), value: studentCount, to: '/admin/students', icon: Users, desc: t('admin.cardStudentsDesc') },
    { label: t('admin.cardAnalytics'), value: 'Live', to: '/admin/analytics', icon: BarChart3, desc: t('admin.cardAnalyticsDesc') },
    { label: t('admin.cardSettings'), value: 'Global', to: '/admin/settings', icon: Settings, desc: t('admin.cardSettingsDesc') },
  ];

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.title')}
        breadcrumbs={[{ label: t('nav.admin') }]}
        actions={
          <button
            type="button"
            onClick={seedInitialCurriculum}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            {t('admin.syncSeed')}
          </button>
        }
      >
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6">
            <h2 className="text-lg font-bold">{t('admin.overviewTitle')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#8B949E] mt-1">
              {t('admin.overviewDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <Link
                  key={c.to}
                  to={c.to}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] hover:border-blue-500/60 transition-all active:scale-[0.99] space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{c.label}</span>
                    <Icon className="w-4 h-4 text-blue-500" />
                  </div>
                  <p className="text-2xl font-bold tabular-nums">{c.value}</p>
                  <p className="text-xs text-slate-500 dark:text-[#8B949E]">{c.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
