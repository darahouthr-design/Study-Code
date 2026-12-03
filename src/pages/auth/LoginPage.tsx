import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, CheckCircle2, Copy, ExternalLink, GraduationCap, KeyRound, Lock, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';
import { PublicHeader } from '../../components/layout/PublicHeader';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { Icon3D } from '../../components/ui/Icon3D';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import firebaseConfig from '../../../firebase-applet-config.json';

type LoginMode = 'student' | 'admin';

export function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    signInWithGoogle,
    loginWithEmail,
    firebaseUser,
    isVerified,
    resendVerificationEmail,
    refreshUserVerification,
    adminUnlockToken,
    verifyAdminKey,
    clearAdminKey,
    enterStudentSession,
    enterAdminSession,
  } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [mode, setMode] = useState<LoginMode>(() =>
    searchParams.get('mode') === 'admin' ? 'admin' : 'student'
  );
  const [adminKeyInput, setAdminKeyInput] = useState('');
  const [verifyingKey, setVerifyingKey] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [unauthorizedDomain, setUnauthorizedDomain] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';
  const firebaseAuthSettingsUrl = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`;

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'admin') {
      setMode('admin');
    } else if (paramMode === 'student') {
      setMode('student');
    }
  }, [searchParams]);

  const switchMode = (nextMode: LoginMode) => {
    setMode(nextMode);
    setError('');
    setUnauthorizedDomain(false);
    setInfo('');
    setSearchParams(nextMode === 'admin' ? { mode: 'admin' } : {});
  };

  const handleVerifyAdminKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setVerifyingKey(true);
    try {
      await verifyAdminKey(adminKeyInput);
      setAdminKeyInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid Master Admin access key.');
    } finally {
      setVerifyingKey(false);
    }
  };

  const finalizeSignIn = async (verifiedNow: boolean) => {
    if (!verifiedNow) {
      setInfo(t('auth.verifyRequired', { email: email || firebaseUser?.email || '' }));
      return;
    }
    if (mode === 'admin') {
      const result = await enterAdminSession();
      if (result.ok) {
        navigate('/admin');
      } else {
        setError(
          result.error ||
            'Unable to activate Master Admin workspace session. Please verify your access key.'
        );
      }
    } else {
      await enterStudentSession();
      navigate('/dashboard');
    }
  };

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
    setInfo('');
    setSubmitting(true);
    try {
      const user = await signInWithGoogle();
      await finalizeSignIn(Boolean(user.emailVerified));
    } catch (err) {
      if (isUnauthorizedDomainError(err)) {
        setUnauthorizedDomain(true);
      } else {
        setError(err instanceof Error ? err.message : 'Google sign-in failed.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setUnauthorizedDomain(false);
    setInfo('');
    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
      const verified = await refreshUserVerification();
      await finalizeSignIn(verified);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleContinueVerifiedAsAdmin = async () => {
    if (!firebaseUser || !isVerified) return;
    setError('');
    setSubmitting(true);
    try {
      await finalizeSignIn(true);
    } finally {
      setSubmitting(false);
    }
  };

  const showWorkspaceSignInForm = mode === 'student' || Boolean(adminUnlockToken);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117]">
      <PublicHeader />
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md space-y-4">
          {/* 2-Mode Selector: Normal Student Sign-In vs Master Admin */}
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22]">
            <button
              type="button"
              onClick={() => switchMode('student')}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors ${
                mode === 'student'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span className="truncate">{t('auth.studentModeTab')}</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode('admin')}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors ${
                mode === 'admin'
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">{t('auth.adminModeTab')}</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'admin' && !adminUnlockToken ? (
              /* STEP 1 FOR MASTER ADMIN: ENTER KEY FIRST */
              <motion.div
                key="admin-key-card"
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full rounded-xl border border-violet-300/60 dark:border-violet-800/70 bg-white dark:bg-[#161B22] p-6 sm:p-8 space-y-6"
              >
                <div className="space-y-2.5">
                  <Icon3D icon={KeyRound} variant="violet" size="md" />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {t('auth.adminKeyTitle')}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                    {t('auth.adminKeySubtitle')}
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300">
                    {error}
                  </div>
                )}

                <form onSubmit={handleVerifyAdminKey} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="admin-access-key" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t('auth.adminKeyLabel')}
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="admin-access-key"
                        type="password"
                        required
                        autoFocus
                        value={adminKeyInput}
                        onChange={(e) => setAdminKeyInput(e.target.value)}
                        placeholder={t('auth.adminKeyPlaceholder')}
                        className="w-full pl-9 pr-3 py-2.5 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-violet-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={verifyingKey || !adminKeyInput.trim()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-60"
                  >
                    {verifyingKey ? t('auth.verifyingKey') : t('auth.verifyKeyBtn')}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            ) : showWorkspaceSignInForm ? (
              /* STEP 2 (MASTER ADMIN AFTER KEY) OR NORMAL STUDENT SIGN IN */
              <motion.div
                key={`workspace-card-${mode}`}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`w-full rounded-xl border bg-white dark:bg-[#161B22] p-6 sm:p-8 space-y-6 ${
                  mode === 'admin'
                    ? 'border-violet-400/70 dark:border-violet-700/70'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {mode === 'admin' && (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/70 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-violet-700 dark:text-violet-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t('auth.keyVerifiedBadge')}
                    </span>
                    <button
                      type="button"
                      onClick={clearAdminKey}
                      className="text-[11px] font-medium text-violet-600 dark:text-violet-400 hover:underline"
                    >
                      {t('auth.changeKey')}
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  <BrandLogo size="lg" showText={false} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {mode === 'admin' ? t('auth.adminWorkspaceTitle') : t('auth.studentTitle')}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                    {mode === 'admin' ? t('auth.adminWorkspaceSubtitle') : t('auth.studentSubtitle')}
                  </p>
                </div>

                {mode === 'admin' && firebaseUser && isVerified && (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleContinueVerifiedAsAdmin}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-60"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    {t('auth.continueAsVerified', { email: firebaseUser.email || 'Admin' })}
                  </button>
                )}

                {firebaseUser && !isVerified && (
                  <div className="p-4 rounded-lg border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 space-y-2.5">
                    <p className="text-xs font-medium text-amber-900 dark:text-amber-200">
                      {t('auth.verifyRequired', { email: firebaseUser.email || '' })}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          const ok = await refreshUserVerification();
                          await finalizeSignIn(ok);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold rounded-md bg-amber-600 text-white hover:bg-amber-700"
                      >
                        {t('auth.iVerified')}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await resendVerificationEmail();
                          setInfo(t('auth.resendEmail'));
                        }}
                        className="px-3 py-1.5 text-xs font-medium rounded-md border border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200"
                      >
                        {t('auth.resendEmail')}
                      </button>
                    </div>
                  </div>
                )}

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
                        <button
                          type="button"
                          onClick={handleCopyDomain}
                          className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md bg-amber-600 text-white hover:bg-amber-700 shrink-0"
                        >
                          {copiedDomain ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedDomain ? t('common.copied') : t('auth.copyDomain')}
                        </button>
                      </div>
                    )}

                    <p className="text-[11px] text-amber-800 dark:text-amber-300/90 leading-relaxed">
                      {t('auth.unauthorizedDomainStep')}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <a
                        href={firebaseAuthSettingsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-900 dark:bg-amber-500/20 text-white dark:text-amber-200 text-[11px] font-semibold hover:opacity-90"
                      >
                        {t('auth.openFirebaseConsole')}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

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
                {info && (
                  <div className="p-3 rounded-lg border border-blue-300 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 text-xs text-blue-700 dark:text-blue-300">
                    {info}
                  </div>
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleGoogleSignIn}
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#1C2128] text-sm font-semibold text-slate-900 dark:text-[#F0F6FC] hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  {t('auth.continueGoogle')}
                </motion.button>

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                  <span className="shrink mx-3 text-xs text-slate-400">{t('auth.orEmail')}</span>
                  <div className="flex-grow border-t border-slate-200 dark:border-slate-800" />
                </div>

                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="login-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      {t('auth.emailLabel')}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="login-email"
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
                    <div className="flex items-center justify-between">
                      <label htmlFor="login-password" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                        {t('auth.passwordLabel')}
                      </label>
                      <Link to="/forgot-password" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">
                        {t('auth.forgotPassword')}
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="login-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg text-white disabled:opacity-60 ${
                      mode === 'admin'
                        ? 'bg-violet-600 hover:bg-violet-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {t('common.signIn')}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <div className="space-y-2 text-center text-xs text-slate-600 dark:text-[#8B949E]">
                  {mode === 'student' && (
                    <p>
                      {t('auth.newStudent')}{' '}
                      <Link to="/register" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                        {t('auth.createAccountLink')}
                      </Link>
                    </p>
                  )}
                  <p>
                    <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-[#F0F6FC] hover:underline">
                      {t('nav.privacyPolicy')}
                    </Link>
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
