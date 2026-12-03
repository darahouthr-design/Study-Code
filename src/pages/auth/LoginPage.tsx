import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  GraduationCap,
  Home,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  User,
  UserCheck,
} from 'lucide-react';
import { PublicHeader } from '../../components/layout/PublicHeader';
import { BrandLogo } from '../../components/ui/BrandLogo';
import { Icon3D } from '../../components/ui/Icon3D';
import { useAcademy } from '../../contexts/AcademyContext';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import type { StudentGender } from '../../types/academy';
import firebaseConfig from '../../../firebase-applet-config.json';

type LoginMode = 'student' | 'admin';
type StudentStep = 'auth' | 'ready_next' | 'registration_form';

export function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    signInWithGoogle,
    loginWithEmail,
    firebaseUser,
    profile,
    privateInfo,
    isVerified,
    resendVerificationEmail,
    refreshUserVerification,
    adminUnlockToken,
    verifyAdminKey,
    clearAdminKey,
    enterStudentSession,
    enterAdminSession,
    getStudentRegistrationStatus,
    submitStudentRegistration,
    logout,
  } = useAuth();
  const { pushToast } = useAcademy();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [mode, setMode] = useState<LoginMode>(() =>
    searchParams.get('mode') === 'admin' ? 'admin' : 'student'
  );
  const [studentStep, setStudentStep] = useState<StudentStep>('auth');
  const [checkingRegistration, setCheckingRegistration] = useState(false);

  const [adminKeyInput, setAdminKeyInput] = useState('');
  const [verifyingKey, setVerifyingKey] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [unauthorizedDomain, setUnauthorizedDomain] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Step 2: Student Registration Form state (7 inputs + submit button)
  const [studentName, setStudentName] = useState('');
  const [gender, setGender] = useState<StudentGender>('male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [birthplace, setBirthplace] = useState('');
  const [currentAddress, setCurrentAddress] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [enrolling, setEnrolling] = useState(false);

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

  // Sync student onboarding step if an already signed-in verified student visits /login or returns from /register
  useEffect(() => {
    if (mode !== 'student') return;
    if (!firebaseUser || !isVerified) {
      setStudentStep('auth');
      return;
    }

    let cancelled = false;
    setCheckingRegistration(true);
    getStudentRegistrationStatus(firebaseUser.uid)
      .then((completed) => {
        if (cancelled) return;
        if (completed) {
          if (searchParams.get('onboarding') === '1') {
            enterStudentSession().then(() => navigate('/dashboard'));
          }
        } else {
          setStudentStep((prev) => (prev === 'registration_form' ? 'registration_form' : 'ready_next'));
        }
      })
      .finally(() => {
        if (!cancelled) setCheckingRegistration(false);
      });

    return () => {
      cancelled = true;
    };
  }, [mode, firebaseUser, isVerified, privateInfo?.registrationCompleted, getStudentRegistrationStatus, enterStudentSession, navigate, searchParams]);

  // Pre-fill student name from profile/auth when moving into Step 2
  useEffect(() => {
    if (studentStep === 'registration_form' && !studentName.trim()) {
      const candidate = privateInfo?.studentName || profile?.displayName || firebaseUser?.displayName || '';
      if (candidate) setStudentName(candidate);
    }
  }, [studentStep, studentName, privateInfo?.studentName, profile?.displayName, firebaseUser?.displayName]);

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

  const finalizeSignIn = async (verifiedNow: boolean, uidOverride?: string) => {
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
      return;
    }

    // Student Mode: check if student registration has been completed previously
    const targetUid = uidOverride || firebaseUser?.uid;
    const alreadyRegistered = await getStudentRegistrationStatus(targetUid);
    if (alreadyRegistered) {
      await enterStudentSession();
      navigate('/dashboard');
    } else {
      setError('');
      setInfo('');
      setStudentStep('ready_next');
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
      await finalizeSignIn(Boolean(user.emailVerified), user.uid);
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
      const user = await loginWithEmail(email, password);
      const verified = user.emailVerified ? true : await refreshUserVerification();
      await finalizeSignIn(verified, user.uid);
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
      await finalizeSignIn(true, firebaseUser.uid);
    } finally {
      setSubmitting(false);
    }
  };

  const handleContinueAlreadyRegisteredStudent = async () => {
    setSubmitting(true);
    try {
      await enterStudentSession();
      navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitStudentRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (
      !studentName.trim() ||
      !dateOfBirth.trim() ||
      !birthplace.trim() ||
      !currentAddress.trim() ||
      nationalId.trim().length < 3 ||
      phoneNumber.trim().length < 6
    ) {
      setError(t('auth.enrollValidationError'));
      return;
    }

    setEnrolling(true);
    try {
      await submitStudentRegistration({
        studentName: studentName.trim(),
        gender,
        dateOfBirth: dateOfBirth.trim(),
        birthplace: birthplace.trim(),
        currentAddress: currentAddress.trim(),
        nationalId: nationalId.trim(),
        phoneNumber: phoneNumber.trim(),
      });
      await enterStudentSession();
      pushToast({ title: t('auth.enrollSuccess'), variant: 'success' });
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save student registration.');
    } finally {
      setEnrolling(false);
    }
  };

  const handleSwitchAccount = async () => {
    setError('');
    setInfo('');
    await logout();
    setStudentStep('auth');
  };

  const showWorkspaceSignInForm = mode === 'student' || Boolean(adminUnlockToken);
  const isWideFormCard = mode === 'student' && studentStep === 'registration_form';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117]">
      <PublicHeader />
      <main className="relative flex-1 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        {/* Animated Ambient Background Layers (Light & Dark Adaptive, GPU Composited) */}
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
            animate={{ x: [0, 32, -18, 0], y: [0, -24, 18, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-blue-500/15 dark:bg-blue-500/12 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -34, 22, 0], y: [0, 26, -18, 0], scale: [1, 0.94, 1.07, 1] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-32 -right-24 w-[26rem] h-[26rem] rounded-full bg-violet-500/15 dark:bg-violet-500/12 blur-3xl"
          />
        </div>

        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className={`relative z-10 w-full space-y-4 ${isWideFormCard ? 'max-w-xl' : 'max-w-md'}`}
        >
          {/* 2-Mode Selector: Normal Student Sign-In vs Master Admin */}
          <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#161B22]/90 backdrop-blur-md shadow-xs">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => switchMode('student')}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                mode === 'student'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span className="truncate">{t('auth.studentModeTab')}</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => switchMode('admin')}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                mode === 'admin'
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="truncate">{t('auth.adminModeTab')}</span>
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'admin' && !adminUnlockToken ? (
              /* STEP 1 FOR MASTER ADMIN: ENTER KEY FIRST */
              <motion.div
                key="admin-key-card"
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.24 }}
                className="w-full rounded-2xl border border-violet-300/70 dark:border-violet-800/70 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-sm"
              >
                <div className="flex flex-col items-center text-center space-y-2.5">
                  <Icon3D icon={KeyRound} variant="violet" size="md" />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {t('auth.adminKeyTitle')}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                    {t('auth.adminKeySubtitle')}
                  </p>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300"
                  >
                    {error}
                  </motion.div>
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

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={verifyingKey || !adminKeyInput.trim()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-60 whitespace-nowrap"
                  >
                    {verifyingKey ? t('auth.verifyingKey') : t('auth.verifyKeyBtn')}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </form>
              </motion.div>
            ) : mode === 'student' && studentStep === 'registration_form' ? (
              /* STEP 2 FOR NEW STUDENT: 8-ITEM REGISTRATION FORM CARD */
              <motion.div
                key="student-registration-card"
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.26 }}
                className="w-full rounded-2xl border border-blue-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-sm"
              >
                {/* Step Indicator */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t('auth.step1Label')}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-300 dark:border-blue-700 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                    <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t('auth.step2Label')}</span>
                  </div>
                </div>

                {/* Centered Logo + Title */}
                <div className="flex flex-col items-center text-center space-y-2.5">
                  <BrandLogo size="md" showText={false} />
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {t('auth.studentFormTitle')}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8B949E] max-w-md">
                    {t('auth.studentFormSubtitle')}
                  </p>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300"
                  >
                    {error}
                  </motion.div>
                )}

                <form onSubmit={handleSubmitStudentRegistration} className="space-y-4">
                  {/* 1. Student Full Name */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 }}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-1.5"
                  >
                    <label htmlFor="reg-student-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      1. {t('auth.studentNameLabel')}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-student-name"
                        type="text"
                        required
                        maxLength={120}
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder={t('auth.studentNamePlaceholder')}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </motion.div>

                  {/* 2. Gender + 3. Date of Birth */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 }}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-2"
                    >
                      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        2. {t('auth.genderLabel')}
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['male', 'female', 'other'] as StudentGender[]).map((g) => {
                          const selected = gender === g;
                          const label =
                            g === 'male'
                              ? t('auth.genderMale')
                              : g === 'female'
                                ? t('auth.genderFemale')
                                : t('auth.genderOther');
                          return (
                            <motion.button
                              key={g}
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setGender(g)}
                              className={`py-2 px-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                                selected
                                  ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                  : 'bg-white dark:bg-[#161B22] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400'
                              }`}
                            >
                              {label}
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.09 }}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-1.5"
                    >
                      <label htmlFor="reg-dob" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        3. {t('auth.dobLabel')}
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="reg-dob"
                          type="date"
                          required
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* 4. Place of Birth */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 }}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-1.5"
                  >
                    <label htmlFor="reg-birthplace" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      4. {t('auth.birthplaceLabel')}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-birthplace"
                        type="text"
                        required
                        maxLength={250}
                        value={birthplace}
                        onChange={(e) => setBirthplace(e.target.value)}
                        placeholder={t('auth.birthplacePlaceholder')}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </motion.div>

                  {/* 5. Current Address */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-1.5"
                  >
                    <label htmlFor="reg-current-address" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      5. {t('auth.currentAddressLabel')}
                    </label>
                    <div className="relative">
                      <Home className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="reg-current-address"
                        type="text"
                        required
                        maxLength={250}
                        value={currentAddress}
                        onChange={(e) => setCurrentAddress(e.target.value)}
                        placeholder={t('auth.currentAddressPlaceholder')}
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </motion.div>

                  {/* 6. National ID + 7. Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.18 }}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-1.5"
                    >
                      <label htmlFor="reg-national-id" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        6. {t('auth.nationalIdLabel')}
                      </label>
                      <div className="relative">
                        <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="reg-national-id"
                          type="text"
                          required
                          minLength={3}
                          maxLength={60}
                          value={nationalId}
                          onChange={(e) => setNationalId(e.target.value)}
                          placeholder={t('auth.nationalIdPlaceholder')}
                          className="w-full pl-9 pr-3 py-2 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.21 }}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1117]/70 space-y-1.5"
                    >
                      <label htmlFor="reg-phone" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        7. {t('auth.phoneLabel')}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="reg-phone"
                          type="tel"
                          required
                          minLength={6}
                          maxLength={30}
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder={t('auth.phonePlaceholder')}
                          className="w-full pl-9 pr-3 py-2 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* 8. Enroll / Register to Study Button */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setStudentStep('ready_next')}
                      className="px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      {t('common.back')}
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.015, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      disabled={enrolling}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-sm disabled:opacity-60 whitespace-nowrap"
                    >
                      <GraduationCap className="w-4 h-4 shrink-0" />
                      <span>{enrolling ? t('auth.enrollingStudy') : t('auth.enrollStudyBtn')}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            ) : mode === 'student' && studentStep === 'ready_next' && firebaseUser && isVerified ? (
              /* STEP 1B FOR NEW STUDENT: VERIFIED ACCOUNT CONFIRMATION + "បន្ទាប់" (NEXT) BUTTON */
              <motion.div
                key="student-ready-next-card"
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.24 }}
                className="w-full rounded-2xl border border-blue-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-sm"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{t('auth.step1Label')}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-[#8B949E]">
                    <span className="truncate">{t('auth.step2Label')}</span>
                  </div>
                </div>

                {/* Centered Logo + Title */}
                <div className="flex flex-col items-center text-center space-y-3">
                  <BrandLogo size="lg" showText={false} />
                  <Icon3D icon={UserCheck} variant="emerald" size="md" />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {t('auth.step1DoneTitle')}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                    {t('auth.step1DoneDesc', { email: firebaseUser.email || '' })}
                  </p>
                </div>

                <div className="space-y-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setError('');
                      setStudentStep('registration_form');
                    }}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-sm whitespace-nowrap"
                  >
                    <span>{t('auth.nextBtn')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSwitchAccount}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#1C2128] whitespace-nowrap"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t('auth.useAnotherAccount')}</span>
                  </motion.button>
                </div>
              </motion.div>
            ) : showWorkspaceSignInForm ? (
              /* STEP 1 (NORMAL STUDENT SIGN IN) OR STEP 2 (MASTER ADMIN AFTER KEY) */
              <motion.div
                key={`workspace-card-${mode}`}
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.24 }}
                className={`w-full rounded-2xl border bg-white/95 dark:bg-[#161B22]/95 backdrop-blur-md p-6 sm:p-8 space-y-6 shadow-sm ${
                  mode === 'admin'
                    ? 'border-violet-400/70 dark:border-violet-700/70'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                {mode === 'student' && (
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                      <span className="truncate">{t('auth.step1Label')}</span>
                    </div>
                    <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-[#8B949E]">
                      <span className="truncate">{t('auth.step2Label')}</span>
                    </div>
                  </div>
                )}

                {mode === 'admin' && (
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/70 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-violet-700 dark:text-violet-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t('auth.keyVerifiedBadge')}
                    </span>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={clearAdminKey}
                      className="text-[11px] font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
                    >
                      {t('auth.changeKey')}
                    </motion.button>
                  </div>
                )}

                {/* Requirement B: Centered Logo & Text above Form Card */}
                <div className="flex flex-col items-center text-center space-y-2.5">
                  <BrandLogo size="lg" showText={false} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-[#F0F6FC]">
                    {mode === 'admin' ? t('auth.adminWorkspaceTitle') : t('auth.studentTitle')}
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                    {mode === 'admin' ? t('auth.adminWorkspaceSubtitle') : t('auth.studentSubtitle')}
                  </p>
                </div>

                {mode === 'admin' && firebaseUser && isVerified && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.015, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={submitting}
                    onClick={handleContinueVerifiedAsAdmin}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-60 whitespace-nowrap"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    {t('auth.continueAsVerified', { email: firebaseUser.email || 'Admin' })}
                  </motion.button>
                )}

                {mode === 'student' &&
                  !checkingRegistration &&
                  firebaseUser &&
                  isVerified &&
                  privateInfo?.registrationCompleted && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/25 space-y-2.5"
                    >
                      <p className="text-xs font-medium text-emerald-900 dark:text-emerald-200 text-center">
                        {firebaseUser.email}
                      </p>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.015, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        disabled={submitting}
                        onClick={handleContinueAlreadyRegisteredStudent}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-60 whitespace-nowrap"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>{t('auth.alreadySignedInContinue')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </motion.div>
                  )}

                {firebaseUser && !isVerified && (
                  <div className="p-4 rounded-lg border border-amber-300 dark:border-amber-700/60 bg-amber-50 dark:bg-amber-950/30 space-y-2.5">
                    <p className="text-xs font-medium text-amber-900 dark:text-amber-200">
                      {t('auth.verifyRequired', { email: firebaseUser.email || '' })}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={async () => {
                          const ok = await refreshUserVerification();
                          await finalizeSignIn(ok, firebaseUser.uid);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold rounded-md bg-amber-600 text-white hover:bg-amber-700 whitespace-nowrap"
                      >
                        {t('auth.iVerified')}
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={async () => {
                          await resendVerificationEmail();
                          setInfo(t('auth.resendEmail'));
                        }}
                        className="px-3 py-1.5 text-xs font-medium rounded-md border border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200 whitespace-nowrap"
                      >
                        {t('auth.resendEmail')}
                      </motion.button>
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
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300"
                  >
                    {error}
                  </motion.div>
                )}
                {info && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg border border-blue-300 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 text-xs text-blue-700 dark:text-blue-300"
                  >
                    {info}
                  </motion.div>
                )}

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

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    disabled={submitting}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg text-white disabled:opacity-60 whitespace-nowrap ${
                      mode === 'admin'
                        ? 'bg-violet-600 hover:bg-violet-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {t('common.signIn')}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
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
        </motion.div>
      </main>
    </div>
  );
}
