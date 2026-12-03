import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, ExternalLink, Lock, Mail, ShieldAlert, User } from 'lucide-react';
import { PublicHeader } from '../../components/layout/PublicHeader';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import firebaseConfig from '../../../firebase-applet-config.json';

export function RegisterPage() {
  const {
    signInWithGoogle,
    registerWithEmail,
    refreshUserVerification,
    resendVerificationEmail,
    enterStudentSession,
    getStudentRegistrationStatus,
  } = useAuth();
  const { platformSettings } = useAcademy();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);
  const [error, setError] = useState('');
  const [unauthorizedDomain, setUnauthorizedDomain] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
  const firebaseAuthSettingsUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`;

  const isUnauthorizedDomainError = (err: unknown) => {
    const code = (err as { code?: string } | null)?.code || '';
    const msg = err instanceof Error ? err.message : '';
    return code === 'auth/unauthorized-domain' || msg.includes('auth/unauthorized-domain');
  };

  const handleCopyDomain = async () => {
    if (!currentHost) return;
    try {
      await navigator.clipboard.writeText(currentHost);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setUnauthorizedDomain(false);
    setSubmitting(true);
    try {
      const user = await signInWithGoogle();
      const completed = await getStudentRegistrationStatus(user.uid);
      if (completed) {
        await enterStudentSession();
        navigate('/dashboard');
      } else {
        navigate('/login?onboarding=1');
      }
    } catch (err) {
      if (isUnauthorizedDomainError(err)) {
        setUnauthorizedDomain(true);
      } else {
        setError(err instanceof Error ? err.message : 'Google sign-up failed.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!platformSettings.allowRegistration) {
      setError('New account registrations are currently paused by the administrator.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await registerWithEmail(name, email, password);
      setVerificationSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117]">
      <PublicHeader />
      <main className="relative flex-1 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.35] dark:opacity-[0.16]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(100,116,139,0.28) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <motion.div
            animate={{ x: [0, 30, -16, 0], y: [0, -22, 16, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-blue-500/15 dark:bg-blue-500/12 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -30, 20, 0], y: [0, 24, -18, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-32 -right-24 w-[26rem] h-[26rem] rounded-full bg-violet-500/15 dark:bg-violet-500/12 blur-3xl"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-sm"
        >
          <div className="flex flex-col items-center text-center space-y-2.5">
            <BrandLogo size="lg" showText={false} />
            <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
              {t('auth.registerTitle')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-[#8B949E]">
              {t('auth.registerSubtitle')}
            </p>
          </div>

          {unauthorizedDomain && (
            <div className="p-3.5 rounded-xl border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/30 space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0">
                  <p className="font-semibold text-amber-900 dark:text-amber-200">
                    {t('auth.unauthorizedDomainTitle')}
                  </p>
                  <p className="text-amber-800 dark:text-amber-300/90">
                    {t('auth.unauthorizedDomainDesc')}
                  </p>
                </div>
              </div>

              {currentHost && (
                <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-[#0D1117] border border-amber-200 dark:border-amber-800/60">
                  <code className="font-mono text-[11px] text-slate-900 dark:text-[#F0F6FC] truncate">
                    {currentHost}
                  </code>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopyDomain}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md bg-amber-600 text-white hover:bg-amber-700 shrink-0 whitespace-nowrap"
                  >
                    {copiedDomain ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedDomain ? t('common.copied') : t('auth.copyDomain')}
                  </motion.button>
                </div>
              )}

              <p className="text-[11px] text-amber-800 dark:text-amber-300/90 leading-relaxed">
                {t('auth.unauthorizedDomainStep')}
              </p>

              <a
                href={firebaseAuthSettingsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900 dark:bg-amber-500/20 text-white dark:text-amber-200 text-[11px] font-semibold hover:opacity-90"
              >
                {t('auth.openFirebaseConsole')}
                <ExternalLink className="w-3 h-3" />
              </a>

              <p className="text-[11px] font-medium text-amber-900 dark:text-amber-200 pt-1 border-t border-amber-200 dark:border-amber-800/50">
                {t('auth.emailFallbackHint')}
              </p>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          {verificationSent ? (
            <div className="p-5 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">
                {t('auth.verifyRequired', { email })}
              </h2>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={async () => {
                    const ok = await refreshUserVerification();
                    if (ok) {
                      const completed = await getStudentRegistrationStatus();
                      if (completed) {
                        await enterStudentSession();
                        navigate('/dashboard');
                      } else {
                        navigate('/login?onboarding=1');
                      }
                    } else {
                      setError('Email is not verified yet. Please check your inbox.');
                    }
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap"
                >
                  {t('auth.iVerified')}
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => resendVerificationEmail()}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 whitespace-nowrap"
                >
                  {t('auth.resendEmail')}
                </motion.button>
              </div>
            </div>
          ) : (
            <>
              <motion.button
                type="button"
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleGoogleSignIn}
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#1C2128] text-sm font-semibold text-slate-900 dark:text-[#F0F6FC] hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                {t('auth.continueGoogle')}
              </motion.button>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                <span className="shrink mx-3 text-xs text-slate-400">{t('auth.orRegisterEmail')}</span>
                <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="reg-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t('auth.fullName')}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Chen"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="reg-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t('auth.emailLabel')}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="developer@example.com"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="reg-password" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                    {t('auth.passwordLabel')}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-password"
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap"
                >
                  {t('auth.createAccountBtn')}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </form>
            </>
          )}

          <div className="space-y-2 text-center text-xs text-slate-600 dark:text-[#8B949E]">
            <p>
              {t('auth.alreadyHaveAccount')}{' '}
              <Link to="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                {t('common.signIn')}
              </Link>
            </p>
            <p>
              <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline">
                {t('nav.privacyPolicy')}
              </Link>
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
