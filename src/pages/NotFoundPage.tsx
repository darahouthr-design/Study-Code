import { Link } from 'react-router-dom';
import { PublicHeader } from '../components/layout/PublicHeader';
import { useLanguage } from '../contexts/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117]">
      <PublicHeader />
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
        <p className="text-sm font-mono text-blue-600 dark:text-blue-400">404</p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-[#F0F6FC]">
          {t('notFound.title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-[#8B949E] max-w-md">
          {t('notFound.desc')}
        </p>
        <div className="flex items-center gap-3 pt-2">
          <Link
            to="/"
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
          >
            {t('notFound.goHome')}
          </Link>
          <Link
            to="/courses"
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-[#F0F6FC] transition-all active:scale-95"
          >
            {t('notFound.browseCourses')}
          </Link>
        </div>
      </main>
    </div>
  );
}
