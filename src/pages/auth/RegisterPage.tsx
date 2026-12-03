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
  const { signInWithGoogle, registerWithEmail, refreshUserVerification, resendVerificationEmail, enterStudentSession } = useAuth();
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
      await signInWithGoogle();
      await enterStudentSession();
      navigate('/dashboard');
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
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-8 space-y-6">
          <div className="space-y-2">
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
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await refreshUserVerification();
                    if (ok) {
                      await enterStudentSession();
                      navigate('/dashboard');
                    } else {
                      setError('Email is not verified yet. Please check your inbox.');
                    }
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {t('auth.iVerified')}
                </button>
                <button
                  type="button"
                  onClick={() => resendVerificationEmail()}
                  className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700"
                >
                  {t('auth.resendEmail')}
                </button>
              </div>
            </div>
          ) : (
            <>
              <motion.button
                type="button"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleGoogleSignIn}
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#1C2128] text-sm font-semibold text-slate-900 dark:text-[#F0F6FC] hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60"
              >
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

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {t('auth.createAccountBtn')}
                  <ArrowRight className="w-4 h-4" />
                </button>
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
        </div>
      </main>
    </div>
  );
}
