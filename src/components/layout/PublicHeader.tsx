import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { BrandLogo } from '../ui/BrandLogo';
import { LanguageToggle } from '../ui/LanguageToggle';

export function PublicHeader() {
  const { firebaseUser, isAdmin, isVerified } = useAuth();
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/80 bg-[#F8FAFC]/90 dark:bg-[#0D1117]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Title */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
        >
          <BrandLogo size="md" textClassName="text-base sm:text-lg" />
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-[#8B949E]">
          <Link
            to="/courses"
            className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.courses')}
          </Link>
          <Link
            to="/playground"
            className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.playground')}
          </Link>
          <Link
            to="/workspace"
            className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.workspace')}
          </Link>
          <Link
            to="/dashboard"
            className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t('nav.dashboard')}
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t('nav.admin')}
            </Link>
          )}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle compact />
          {firebaseUser && isVerified ? (
            <Link
              to="/dashboard"
              className="px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap shrink-0"
            >
              {t('common.openDashboard')}
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap shrink-0"
            >
              {t('common.signIn')}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0D1117] px-4 py-3 flex flex-col gap-1 text-sm font-medium text-slate-700 dark:text-[#C9D1D9]">
          <Link
            to="/courses"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {t('nav.courses')}
          </Link>
          <Link
            to="/playground"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {t('nav.playground')}
          </Link>
          <Link
            to="/workspace"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {t('nav.workspace')}
          </Link>
          <Link
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {t('nav.dashboard')}
          </Link>
          <Link
            to="/privacy"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {t('nav.privacyPolicy')}
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#161B22]"
            >
              {t('nav.admin')}
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
