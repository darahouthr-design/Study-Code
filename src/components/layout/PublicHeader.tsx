import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, Code2, LayoutDashboard, Menu, Shield, Terminal, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { BrandLogo } from '../ui/BrandLogo';
import { LanguageToggle } from '../ui/LanguageToggle';

export function PublicHeader() {
  const { firebaseUser, isAdmin, isVerified } = useAuth();
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const signInLabel = t('common.signIn');
  const signInMobileLabel = signInLabel.replace(/\s*\([^)]*\)$/, '');

  const navButtons = [
    { to: '/courses', label: t('nav.courses'), icon: BookOpen },
    { to: '/playground', label: t('nav.playground'), icon: Terminal },
    { to: '/workspace', label: t('nav.workspace'), icon: Code2 },
    { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
  ];

  const isRouteActive = (target: string) =>
    pathname === target || pathname.startsWith(`${target}/`);

  return (
    <header className="sticky top-0 z-30 galaxy-top-bar backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Title */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="min-w-0 flex-1 md:flex-none flex items-center hover:opacity-90 transition-opacity"
        >
          <BrandLogo
            size="sm"
            className="min-w-0 max-w-full sm:[&>img]:w-9 sm:[&>img]:h-9"
            textClassName="text-sm sm:text-lg galaxy-nav-text"
          />
        </Link>

        {/* Zone 2: Animated Galaxy Navigation Buttons */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-2.5 text-sm">
          {navButtons.map((item, idx) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);
            return (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={item.to}
                  className={`galaxy-nav-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs lg:text-sm whitespace-nowrap shrink-0 ${
                    active ? 'galaxy-nav-btn-active' : ''
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-300 shrink-0" />
                  <span className="galaxy-nav-text">{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="galaxy-nav-underline"
                      className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}

          {isAdmin && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.22 }}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/admin"
                className={`galaxy-nav-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs lg:text-sm whitespace-nowrap shrink-0 ${
                  isRouteActive('/admin') ? 'galaxy-nav-btn-active' : ''
                }`}
              >
                <Shield className="w-3.5 h-3.5 text-violet-600 dark:text-violet-300 shrink-0" />
                <span className="galaxy-nav-text">{t('nav.admin')}</span>
              </Link>
            </motion.div>
          )}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageToggle compact />
          {firebaseUser && isVerified ? (
            <motion.div whileHover={{ y: -1.5, scale: 1.02 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/dashboard"
                className="inline-flex items-center px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25 hover:brightness-110 transition-all whitespace-nowrap shrink-0 max-w-[124px] sm:max-w-none truncate"
              >
                {t('common.openDashboard')}
              </Link>
            </motion.div>
          ) : (
            <motion.div whileHover={{ y: -1.5, scale: 1.02 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/login"
                className="inline-flex items-center px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25 hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                <span className="sm:hidden">{signInMobileLabel}</span>
                <span className="hidden sm:inline">{signInLabel}</span>
              </Link>
            </motion.div>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-1.5 sm:p-2 rounded-lg border border-indigo-200 dark:border-indigo-800/60 text-indigo-700 dark:text-cyan-300 hover:bg-indigo-50 dark:hover:bg-[#161B22] shrink-0"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="galaxy-bottom-beam" aria-hidden="true" />

      {mobileOpen && (
        <nav className="md:hidden border-t border-indigo-200/70 dark:border-indigo-900/50 bg-[#F8FAFC]/95 dark:bg-[#0D1117]/95 backdrop-blur-md px-4 py-3 grid grid-cols-2 gap-2 text-xs font-semibold">
          {navButtons.map((item, idx) => {
            const Icon = item.icon;
            const active = isRouteActive(item.to);
            return (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`galaxy-nav-btn flex items-center gap-2 px-3 py-2.5 rounded-lg whitespace-nowrap ${
                    active ? 'galaxy-nav-btn-active' : ''
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-300 shrink-0" />
                  <span className="galaxy-nav-text truncate">{item.label}</span>
                </Link>
              </motion.div>
            );
          })}
          <Link
            to="/privacy"
            onClick={() => setMobileOpen(false)}
            className="col-span-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-[#161B22]"
          >
            {t('nav.privacyPolicy')}
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 galaxy-nav-btn flex items-center gap-2 px-3 py-2 rounded-lg"
            >
              <Shield className="w-3.5 h-3.5 text-violet-600 dark:text-violet-300 shrink-0" />
              <span className="galaxy-nav-text">{t('nav.admin')}</span>
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
