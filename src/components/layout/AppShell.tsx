import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { COURSE_IMAGES } from '../../data/curriculumSeed';
import { BrandLogo } from '../ui/BrandLogo';
import { ComposedModuleIcon3D, type ModuleIconId } from '../ui/ComposedModuleIcon3D';
import { Icon3D, type Icon3DVariant } from '../ui/Icon3D';
import { LanguageToggle } from '../ui/LanguageToggle';

interface AppShellProps {
  title: string;
  breadcrumbs?: Array<{ label: string; to?: string }>;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({ title, breadcrumbs, actions, children }: AppShellProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { firebaseUser, profile, isAdmin, logout } = useAuth();
  const { notifications, cart, setCartDrawerOpen } = useAcademy();
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const studentNav: Array<{
    label: string;
    to: string;
    module: ModuleIconId;
    badge?: number;
  }> = [
    { label: t('nav.dashboard'), to: '/dashboard', module: 'dashboard' },
    { label: t('nav.courseLibrary'), to: '/courses', module: 'courses' },
    { label: t('nav.vsCodeWorkspace'), to: '/workspace', module: 'workspace' },
    { label: t('nav.figmaStudio'), to: '/design-studio', module: 'design-studio' },
    { label: t('nav.livePlayground'), to: '/playground', module: 'playground' },
    { label: t('nav.myProjects'), to: '/projects', module: 'projects' },
    { label: t('nav.githubSync'), to: '/github', module: 'github' },
    { label: t('nav.achievements'), to: '/achievements', module: 'achievements' },
    { label: t('nav.notifications'), to: '/notifications', module: 'notifications', badge: unreadCount },
    { label: t('nav.profile'), to: '/profile', module: 'profile' },
  ];

  const activeStudentItem = studentNav.find(
    (item) => pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to + '/'))
  );

  const adminNav: Array<{
    label: string;
    to: string;
    icon: typeof ShieldCheck;
    variant: Icon3DVariant;
  }> = [
    { label: t('nav.adminOverview'), to: '/admin', icon: ShieldCheck, variant: 'violet' },
    { label: t('nav.manageCourses'), to: '/admin/courses', icon: BookOpen, variant: 'blue' },
    { label: t('nav.manageLessons'), to: '/admin/lessons', icon: Code2, variant: 'indigo' },
    { label: t('nav.manageExercises'), to: '/admin/exercises', icon: Terminal, variant: 'emerald' },
    { label: t('nav.students'), to: '/admin/students', icon: User, variant: 'cyan' },
    { label: t('nav.analytics'), to: '/admin/analytics', icon: LayoutDashboard, variant: 'amber' },
    { label: t('nav.platformSettings'), to: '/admin/settings', icon: Settings, variant: 'slate' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNavContent = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full">
      <div className="h-14 px-4 flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="min-w-0"
        >
          <Link
            to="/"
            onClick={onNavigate}
            className="min-w-0 flex items-center hover:opacity-90 transition-opacity"
          >
            <BrandLogo size="sm" textClassName="text-[15px]" />
          </Link>
        </motion.div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1.5">
          <p className="px-3 text-xs font-medium text-slate-500 dark:text-[#8B949E] mb-2">
            {t('nav.learningIde')}
          </p>
          {studentNav.map((item, idx) => {
            const active =
              pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to + '/'));
            return (
              <motion.div
                key={item.to}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 30,
                  delay: Math.min(idx * 0.025, 0.22),
                }}
                whileHover={prefersReducedMotion ? undefined : { x: 3 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  className={`module-btn-shimmer group relative flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-blue-600/12 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 shadow-[inset_0_0_0_1px_rgba(59,130,246,0.28)]'
                      : 'text-slate-700 dark:text-[#9CA3AF] hover:text-slate-950 dark:hover:text-[#F0F6FC] hover:bg-slate-100/90 dark:hover:bg-[#1C2128]'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <ComposedModuleIcon3D
                      module={item.module}
                      size="sm"
                      active={active}
                      interactive={false}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <motion.span
                      key={item.badge}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                      className="text-xs font-mono font-semibold tabular-nums text-rose-600 dark:text-rose-400 shrink-0"
                    >
                      {item.badge}
                    </motion.span>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>

        {isAdmin && (
          <div className="space-y-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
            <p className="px-3 text-xs font-medium text-violet-600 dark:text-violet-400 mb-2">
              {t('common.masterAdmin')}
            </p>
            {adminNav.map((item, idx) => {
              const active = pathname === item.to;
              return (
                <motion.div
                  key={item.to}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, delay: Math.min(idx * 0.02, 0.14) }}
                  whileHover={prefersReducedMotion ? undefined : { x: 3 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Link
                    to={item.to}
                    onClick={onNavigate}
                    className={`module-btn-shimmer flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-violet-600/15 text-violet-700 dark:text-violet-300 shadow-[inset_0_0_0_1px_rgba(139,92,246,0.3)]'
                        : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                    }`}
                  >
                    <Icon3D
                      icon={item.icon}
                      variant={item.variant}
                      size="xs"
                      interactive={false}
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2 shrink-0">
        <motion.div whileHover={prefersReducedMotion ? undefined : { x: 2 }} whileTap={{ scale: 0.97 }}>
          <Link
            to="/privacy"
            onClick={onNavigate}
            className={`module-btn-shimmer flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              pathname === '/privacy'
                ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                : 'text-slate-500 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:bg-slate-100 dark:hover:bg-[#1C2128]'
            }`}
          >
            <Icon3D icon={ShieldCheck} variant="emerald" size="xs" interactive={false} />
            <span className="truncate">{t('nav.privacyPolicy')}</span>
          </Link>
        </motion.div>

        <div className="flex items-center justify-between gap-2 px-1">
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            onClick={toggleTheme}
            className="module-btn-shimmer flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
            )}
            <span>{theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}</span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -1 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            onClick={() => setCartDrawerOpen(true)}
            className="module-btn-shimmer flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-[#E5E7EB] bg-slate-100/80 dark:bg-[#1C2128] hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200/80 dark:border-slate-700/70 whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <motion.span
              key={cart.length}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 18 }}
              className="tabular-nums font-mono font-semibold text-blue-600 dark:text-blue-400"
            >
              {cart.length}
            </motion.span>
          </motion.button>
        </div>

        {firebaseUser ? (
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-[#1C2128] border border-slate-200/70 dark:border-slate-800"
          >
            <Link to="/profile" onClick={onNavigate} className="flex items-center gap-2.5 min-w-0">
              <img
                src={profile?.avatarUrl || COURSE_IMAGES.avatar}
                alt={profile?.displayName || 'User avatar'}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover shrink-0 ring-2 ring-blue-500/30"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 dark:text-[#F0F6FC] truncate">
                  {profile?.displayName || firebaseUser.displayName || t('common.student')}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-[#8B949E] truncate">
                  {isAdmin ? t('common.masterAdmin') : t('common.student')}
                </p>
              </div>
            </Link>
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.1, rotate: -6 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleLogout}
              title={t('common.signOut')}
              aria-label={t('common.signOut')}
              className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-200 dark:hover:bg-slate-800 shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div whileHover={prefersReducedMotion ? undefined : { y: -1.5 }} whileTap={{ scale: 0.96 }}>
            <Link
              to="/login"
              onClick={onNavigate}
              className="module-btn-shimmer block w-full text-center px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
            >
              {t('common.signIn')}
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] overflow-x-clip">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] sticky top-0 h-screen">
        {renderNavContent()}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-76 bg-white dark:bg-[#161B22] border-r border-slate-200 dark:border-slate-800 lg:hidden"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="absolute top-3.5 right-3 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </motion.button>
              {renderNavContent(() => setMobileMenuOpen(false))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col pb-16 lg:pb-0">
        <header className="sticky top-0 z-20 h-14 px-3 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC]/90 dark:bg-[#0D1117]/90 backdrop-blur-md flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 overflow-hidden">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1.5 rounded-lg text-slate-600 dark:text-[#8B949E] hover:bg-slate-200/60 dark:hover:bg-[#1C2128] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
            <Link to="/" className="lg:hidden shrink-0">
              <BrandLogo size="sm" showText={false} />
            </Link>
            {activeStudentItem && (
              <span className="hidden sm:inline-flex shrink-0">
                <ComposedModuleIcon3D module={activeStudentItem.module} size="xs" active />
              </span>
            )}
            <div className="min-w-0 flex-1 overflow-hidden">
              {breadcrumbs && breadcrumbs.length > 0 ? (
                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm min-w-0 overflow-hidden">
                  {breadcrumbs.map((bc, idx) => (
                    <React.Fragment key={`${bc.label}-${idx}`}>
                      {idx > 0 && <span className="text-slate-400 shrink-0">/</span>}
                      {bc.to ? (
                        <Link
                          to={bc.to}
                          className="text-slate-500 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white truncate min-w-0"
                        >
                          {bc.label}
                        </Link>
                      ) : (
                        <span className="font-semibold text-slate-900 dark:text-[#F0F6FC] truncate min-w-0">
                          {bc.label}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <h1 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-[#F0F6FC] truncate">
                  {title}
                </h1>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 max-w-[66%] sm:max-w-none">
            {actions && (
              <div className="min-w-0 flex items-center gap-1.5 overflow-x-auto">
                {actions}
              </div>
            )}
            <LanguageToggle compact />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {profile?.status === 'suspended' && !isAdmin ? (
            <div className="max-w-lg mx-auto mt-10 p-8 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#161B22] text-center space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-[#F0F6FC]">
                {t('suspended.title')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                {t('suspended.desc')}
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
              >
                {t('common.signOut')}
              </motion.button>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-15 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-md grid grid-cols-5"
      >
        {(
          [
            { label: t('nav.home'), to: '/dashboard', module: 'dashboard' },
            { label: t('nav.courses'), to: '/courses', module: 'courses' },
            { label: t('nav.editor'), to: '/workspace', module: 'workspace' },
            { label: t('common.run'), to: '/playground', module: 'playground' },
            { label: t('nav.github'), to: '/github', module: 'github' },
          ] as Array<{ label: string; to: string; module: ModuleIconId }>
        ).map((item) => {
          const active = pathname === item.to || pathname.startsWith(item.to + '/');
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-transform active:scale-95 ${
                active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-[#8B949E]'
              }`}
            >
              <ComposedModuleIcon3D
                module={item.module}
                size="xs"
                active={active}
                interactive={false}
              />
              <span className="truncate max-w-full px-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
