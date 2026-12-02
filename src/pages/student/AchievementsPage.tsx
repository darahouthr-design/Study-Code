import { Award, CheckCircle2, Lock } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function AchievementsPage() {
  const { achievements } = useAcademy();
  const { t, lang } = useLanguage();
  const unlockedKeys = new Set(achievements.map((a) => a.badgeKey));

  const badges = [
    {
      key: 'first-lesson',
      title: lang === 'kh' ? 'ជំហានដំបូង (First Commit)' : 'First Commit',
      description:
        lang === 'kh'
          ? 'បានបញ្ចប់មេរៀនសរសេរកូដដំបូងរបស់អ្នក។'
          : 'Completed your very first coding lesson.',
    },
    {
      key: 'five-lessons',
      title: lang === 'kh' ? 'អ្នកសាងសង់សន្ទុះ (Momentum Builder)' : 'Momentum Builder',
      description:
        lang === 'kh'
          ? 'បានបញ្ចប់មេរៀនចំនួន ៥ ក្នុង Academy។'
          : 'Completed 5 academy lessons.',
    },
    {
      key: 'first-project',
      title: lang === 'kh' ? 'ស្ថាបត្យករ Workspace' : 'Workspace Architect',
      description:
        lang === 'kh'
          ? 'បានបង្កើតគម្រោងសរសេរកូដដំបូងរបស់អ្នក។'
          : 'Created your first coding project.',
    },
    {
      key: 'github-sync',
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
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600 dark:text-[#8B949E]">
            {t('ach.subtitle')}
          </p>
          <span className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
            {t('ach.unlockedCount', { count: achievements.length, total: badges.length })}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((badge) => {
            const unlocked = unlockedKeys.has(badge.key);
            return (
              <div
                key={badge.key}
                className={`p-5 rounded-xl border flex items-start gap-4 ${
                  unlocked
                    ? 'border-blue-500/40 bg-white dark:bg-[#161B22]'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#161B22]/60 opacity-75'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-blue-600/15 text-blue-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">{badge.title}</h3>
                    {unlocked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {t('ach.unlocked')}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#8B949E]">{badge.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
