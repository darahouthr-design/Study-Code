import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { collection, getDocs } from 'firebase/firestore';
import { BarChart3, BookOpen, Code2, Settings, Terminal, Users } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { Icon3D, type Icon3DVariant } from '../../components/ui/Icon3D';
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

  const cards: Array<{
    label: string;
    value: string | number;
    to: string;
    icon: typeof BookOpen;
    variant: Icon3DVariant;
    desc: string;
  }> = [
    { label: t('admin.cardCourses'), value: courses.length, to: '/admin/courses', icon: BookOpen, variant: 'blue', desc: t('admin.cardCoursesDesc') },
    { label: t('admin.cardLessons'), value: courses.reduce((a, c) => a + (c.lessonCount || 1), 0), to: '/admin/lessons', icon: Code2, variant: 'violet', desc: t('admin.cardLessonsDesc') },
    { label: t('admin.cardExercises'), value: exercises.length, to: '/admin/exercises', icon: Terminal, variant: 'emerald', desc: t('admin.cardExercisesDesc') },
    { label: t('admin.cardStudents'), value: studentCount, to: '/admin/students', icon: Users, variant: 'cyan', desc: t('admin.cardStudentsDesc') },
    { label: t('admin.cardAnalytics'), value: 'Live', to: '/admin/analytics', icon: BarChart3, variant: 'amber', desc: t('admin.cardAnalyticsDesc') },
    { label: t('admin.cardSettings'), value: 'Global', to: '/admin/settings', icon: Settings, variant: 'indigo', desc: t('admin.cardSettingsDesc') },
  ];

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.title')}
        breadcrumbs={[{ label: t('nav.admin') }]}
        actions={
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            onClick={seedInitialCurriculum}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            {t('admin.syncSeed')}
          </motion.button>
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
            {cards.map((c, idx) => (
              <motion.div
                key={c.to}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.18, delay: idx * 0.04 }}
              >
                <Link
                  to={c.to}
                  className="block p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] hover:border-blue-500/60 transition-colors space-y-3 h-full"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold">{c.label}</span>
                    <Icon3D icon={c.icon} variant={c.variant} size="sm" />
                  </div>
                  <p className="text-2xl font-bold tabular-nums">{c.value}</p>
                  <p className="text-xs text-slate-500 dark:text-[#8B949E]">{c.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
