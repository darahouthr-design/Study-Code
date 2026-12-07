import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  Bell,
  BookOpen,
  Code2,
  FolderGit2,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PenTool,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { COURSE_IMAGES } from '../../data/curriculumSeed';
import { BrandLogo } from '../ui/BrandLogo';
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

  const unreadCount = notifications.filter((n) => !n.read).length;

  const studentNav = [
    { label: t('nav.dashboard'), to: '/dashboard', icon: LayoutDashboard },
    { label: t('nav.courseLibrary'), to: '/courses', icon: BookOpen },
    { label: t('nav.vsCodeWorkspace'), to: '/workspace', icon: Code2 },
    { label: t('nav.figmaStudio'), to: '/design-studio', icon: PenTool },
    { label: t('nav.livePlayground'), to: '/playground', icon: Terminal },
    { label: t('nav.myProjects'), to: '/projects', icon: FolderGit2 },
    { label: t('nav.githubSync'), to: '/github', icon: GitBranch },
    { label: t('nav.achievements'), to: '/achievements', icon: Award },
    { label: t('nav.notifications'), to: '/notifications', icon: Bell, badge: unreadCount },
    { label: t('nav.profile'), to: '/profile', icon: User },
  ];

  const adminNav = [
    { label: t('nav.adminOverview'), to: '/admin', icon: ShieldCheck },
    { label: t('nav.manageCourses'), to: '/admin/courses', icon: BookOpen },
    { label: t('nav.manageLessons'), to: '/admin/lessons', icon: Code2 },
    { label: t('nav.manageExercises'), to: '/admin/exercises', icon: Terminal },
    { label: t('nav.students'), to: '/admin/students', icon: User },
    { label: t('nav.analytics'), to: '/admin/analytics', icon: LayoutDashboard },
    { label: t('nav.platformSettings'), to: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNavContent = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full">
      <div className="h-14 px-4 flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <Link
          to="/"
          onClick={onNavigate}
          className="min-w-0 flex items-center hover:opacity-90 transition-opacity"
        >
          <BrandLogo size="sm" textClassName="text-[15px]" />
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          <p className="px-3 text-xs font-medium text-slate-500 dark:text-[#8B949E] mb-2">
            {t('nav.learningIde')}
          </p>
          {studentNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to + '/'));
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all active:scale-[0.98] whitespace-nowrap ${
                  active
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {isAdmin && (
          <div className="space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
            <p className="px-3 text-xs font-medium text-violet-600 dark:text-violet-400 mb-2">
              {t('common.masterAdmin')}
            </p>
            {adminNav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all active:scale-[0.98] whitespace-nowrap ${
                    active
                      ? 'bg-violet-600/15 text-violet-600 dark:text-violet-400'
                      : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2 shrink-0">
        <Link
          to="/privacy"
          onClick={onNavigate}
          className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-[0.98] ${
            pathname === '/privacy'
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
              : 'text-slate-500 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:bg-slate-100 dark:hover:bg-[#1C2128]'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{t('nav.privacyPolicy')}</span>
        </Link>

        <div className="flex items-center justify-between gap-2 px-1">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span>{theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}</span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setCartDrawerOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <motion.span
              key={cart.length}
              initial={{ scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 20 }}
              className="tabular-nums font-mono"
            >
              {cart.length}
            </motion.span>
          </motion.button>
        </div>

        {firebaseUser ? (
          <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-100 dark:bg-[#1C2128]">
            <Link to="/profile" onClick={onNavigate} className="flex items-center gap-2.5 min-w-0">
              <img
                src={profile?.avatarUrl || COURSE_IMAGES.avatar}
                alt={profile?.displayName || 'User avatar'}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover shrink-0"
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
            <button
              type="button"
              onClick={handleLogout}
              title={t('common.signOut')}
              aria-label={t('common.signOut')}
              className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-200 dark:hover:bg-slate-800 shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            onClick={onNavigate}
            className="block w-full text-center px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95"
          >
            {t('common.signIn')}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] overflow-x-clip">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] sticky top-0 h-screen">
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
              className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-white dark:bg-[#161B22] border-r border-slate-200 dark:border-slate-800 lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="absolute top-3.5 right-3 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
              {renderNavContent(() => setMobileMenuOpen(false))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col pb-16 lg:pb-0">
        <header className="sticky top-0 z-20 h-14 px-3 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC]/90 dark:bg-[#0D1117]/90 backdrop-blur-md flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-1.5 rounded-lg text-slate-600 dark:text-[#8B949E] hover:bg-slate-200/60 dark:hover:bg-[#1C2128] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="lg:hidden shrink-0">
              <BrandLogo size="sm" showText={false} />
            </Link>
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
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
              >
                {t('common.signOut')}
              </button>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] grid grid-cols-5"
      >
        {[
          { label: t('nav.home'), to: '/dashboard', icon: LayoutDashboard },
          { label: t('nav.courses'), to: '/courses', icon: BookOpen },
          { label: t('nav.editor'), to: '/workspace', icon: Code2 },
          { label: t('common.run'), to: '/playground', icon: Terminal },
          { label: t('nav.github'), to: '/github', icon: GitBranch },
        ].map((item) => {
          const Icon = item.icon;
          const active = pathname === item.to || pathname.startsWith(item.to + '/');
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
                active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-[#8B949E]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="truncate max-w-full px-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
