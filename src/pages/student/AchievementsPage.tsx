import { motion } from 'motion/react';
import { Award, CheckCircle2, Lock } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Icon3D, type Icon3DVariant } from '../../components/ui/Icon3D';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function AchievementsPage() {
  const { achievements } = useAcademy();
  const { t, lang } = useLanguage();
  const unlockedKeys = new Set(achievements.map((a) => a.badgeKey));

  const badges: Array<{
    key: string;
    variant: Icon3DVariant;
    title: string;
    description: string;
  }> = [
    {
      key: 'first-lesson',
      variant: 'blue',
      title: lang === 'kh' ? 'ជំហានដំបូង (First Commit)' : 'First Commit',
      description:
        lang === 'kh'
          ? 'បានបញ្ចប់មេរៀនសរសេរកូដដំបូងរបស់អ្នក។'
          : 'Completed your very first coding lesson.',
    },
    {
      key: 'five-lessons',
      variant: 'emerald',
      title: lang === 'kh' ? 'អ្នកសាងសង់សន្ទុះ (Momentum Builder)' : 'Momentum Builder',
      description:
        lang === 'kh'
          ? 'បានបញ្ចប់មេរៀនចំនួន ៥ ក្នុង Academy។'
          : 'Completed 5 academy lessons.',
    },
    {
      key: 'first-project',
      variant: 'violet',
      title: lang === 'kh' ? 'ស្ថាបត្យករ Workspace' : 'Workspace Architect',
      description:
        lang === 'kh'
          ? 'បានបង្កើតគម្រោងសរសេរកូដដំបូងរបស់អ្នក។'
          : 'Created your first coding project.',
    },
    {
      key: 'github-sync',
      variant: 'amber',
      title: lang === 'kh' ? 'Open Source Sync' : 'Open Source Sync',
      description:
        lang === 'kh'
          ? 'បានធ្វើសមកាលកម្មគម្រោងទៅកាន់ GitHub Repository។'
          : 'Synchronized a project to a GitHub repository.',
    },
  ];

  return (
    <AppShell title={t('nav.achievements')} breadcrumbs={[{ label: t('nav.achievements') }]}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600 dark:text-[#8B949E]">
            {t('ach.subtitle')}
          </p>
          <span className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
            {t('ach.unlockedCount', { count: achievements.length, total: badges.length })}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((badge, idx) => {
            const unlocked = unlockedKeys.has(badge.key);
            return (
              <motion.div
                key={badge.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.18, delay: idx * 0.05 }}
                className={`p-5 rounded-xl border flex items-start gap-4 transition-colors ${
                  unlocked
                    ? 'border-blue-500/40 bg-white dark:bg-[#161B22]'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#161B22]/60 opacity-80'
                }`}
              >
                <Icon3D
                  icon={unlocked ? Award : Lock}
                  variant={unlocked ? badge.variant : 'slate'}
                  size="md"
                />
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold truncate">{badge.title}</h3>
                    {unlocked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t('ach.unlocked')}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#8B949E]">{badge.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
