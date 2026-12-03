import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CreditCard, GraduationCap, Home, MapPin, Phone, User } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Icon3D } from '../../components/ui/Icon3D';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { COURSE_IMAGES } from '../../data/curriculumSeed';
import type { StudentGender } from '../../types/academy';

export function ProfilePage() {
  const {
    firebaseUser,
    profile,
    privateInfo,
    isVerified,
    isAdmin,
    updateUserProfile,
    submitStudentRegistration,
    changeUserPassword,
  } = useAuth();
  const { pushToast } = useAcademy();
  const { t } = useLanguage();
  const [displayName, setDisplayName] = useState(profile?.displayName || firebaseUser?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl || COURSE_IMAGES.avatar);
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);

  // Student Registration Details state
  const [studentName, setStudentName] = useState('');
  const [gender, setGender] = useState<StudentGender>('male');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [birthplace, setBirthplace] = useState('');
  const [currentAddress, setCurrentAddress] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [savingStudentInfo, setSavingStudentInfo] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || firebaseUser?.displayName || '');
      setBio(profile.bio || '');
      setAvatarUrl(profile.avatarUrl || COURSE_IMAGES.avatar);
    }
  }, [profile, firebaseUser?.displayName]);

  useEffect(() => {
    if (privateInfo) {
      setStudentName(privateInfo.studentName || profile?.displayName || firebaseUser?.displayName || '');
      setGender(privateInfo.gender || 'male');
      setDateOfBirth(privateInfo.dateOfBirth || '');
      setBirthplace(privateInfo.birthplace || '');
      setCurrentAddress(privateInfo.currentAddress || '');
      setNationalId(privateInfo.nationalId || '');
      setPhoneNumber(privateInfo.phoneNumber || '');
    }
  }, [privateInfo, profile?.displayName, firebaseUser?.displayName]);

  if (!firebaseUser) {
    return (
      <AppShell title={t('profile.title')}>
        <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-[#8B949E]">{t('profile.signInPrompt')}</p>
        </div>
      </AppShell>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUserProfile({ displayName: displayName.trim(), bio: bio.trim(), avatarUrl: avatarUrl.trim() });
      pushToast({ title: t('common.save'), variant: 'success' });
    } catch (err) {
      pushToast({ title: 'Update failed', description: err instanceof Error ? err.message : 'Error', variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveStudentInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !studentName.trim() ||
      !dateOfBirth.trim() ||
      !birthplace.trim() ||
      !currentAddress.trim() ||
      nationalId.trim().length < 3 ||
      phoneNumber.trim().length < 6
    ) {
      pushToast({ title: t('auth.enrollValidationError'), variant: 'error' });
      return;
    }

    setSavingStudentInfo(true);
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
      pushToast({ title: t('profile.saveStudentInfoBtn'), variant: 'success' });
    } catch (err) {
      pushToast({ title: 'Update failed', description: err instanceof Error ? err.message : 'Error', variant: 'error' });
    } finally {
      setSavingStudentInfo(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      pushToast({ title: 'Password too short', description: 'Minimum 6 characters required.', variant: 'error' });
      return;
    }
    try {
      await changeUserPassword(newPassword);
      setNewPassword('');
      pushToast({ title: t('profile.updatePasswordBtn'), variant: 'success' });
    } catch (err) {
      pushToast({
        title: 'Password update failed',
        description: err instanceof Error ? err.message : 'Re-authentication may be required.',
        variant: 'error',
      });
    }
  };

  return (
    <AppShell title={t('profile.title')} breadcrumbs={[{ label: t('nav.profile') }]}>
      <div className="max-w-3xl space-y-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-6">
          <div className="flex items-center gap-4">
            <img
              src={avatarUrl || COURSE_IMAGES.avatar}
              alt="Profile avatar"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
                {profile?.displayName || firebaseUser.displayName}
              </h2>
              <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                {privateInfo?.email || firebaseUser.email} · {isVerified ? t('profile.verifiedAccount') : t('profile.unverified')} ·{' '}
                {isAdmin ? t('common.masterAdmin') : t('common.student')}
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('profile.displayName')}
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('profile.avatarUrl')}
                </label>
                <input
                  type="text"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                {t('profile.bio')}
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              disabled={saving}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap"
            >
              {saving ? t('common.saving') : t('profile.saveBtn')}
            </motion.button>
          </form>
        </section>

        {/* Student Registration Record */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-5">
          <div className="flex items-start gap-3">
            <Icon3D icon={GraduationCap} variant="blue" size="sm" />
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                {t('profile.studentInfoTitle')}
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                {t('profile.studentInfoSubtitle')}
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveStudentInfo} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('auth.studentNameLabel')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder={t('auth.studentNamePlaceholder')}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('auth.genderLabel')}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['male', 'female', 'other'] as StudentGender[]).map((g) => (
                    <motion.button
                      key={g}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setGender(g)}
                      className={`py-2 px-2 text-xs font-semibold rounded-lg border whitespace-nowrap ${
                        gender === g
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-white dark:bg-[#0D1117] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {g === 'male'
                        ? t('auth.genderMale')
                        : g === 'female'
                          ? t('auth.genderFemale')
                          : t('auth.genderOther')}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('auth.dobLabel')}
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('auth.phoneLabel')}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    minLength={6}
                    maxLength={30}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder={t('auth.phonePlaceholder')}
                    className="w-full pl-9 pr-3 py-2 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('auth.birthplaceLabel')}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    maxLength={250}
                    value={birthplace}
                    onChange={(e) => setBirthplace(e.target.value)}
                    placeholder={t('auth.birthplacePlaceholder')}
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {t('auth.nationalIdLabel')}
                </label>
                <div className="relative">
                  <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    minLength={3}
                    maxLength={60}
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    placeholder={t('auth.nationalIdPlaceholder')}
                    className="w-full pl-9 pr-3 py-2 text-sm font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                {t('auth.currentAddressLabel')}
              </label>
              <div className="relative">
                <Home className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  maxLength={250}
                  value={currentAddress}
                  onChange={(e) => setCurrentAddress(e.target.value)}
                  placeholder={t('auth.currentAddressPlaceholder')}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              disabled={savingStudentInfo}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap"
            >
              {savingStudentInfo ? t('common.saving') : t('profile.saveStudentInfoBtn')}
            </motion.button>
          </form>
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4">
          <h3 className="text-base font-semibold">{t('profile.securityTitle')}</h3>
          <form onSubmit={handlePasswordChange} className="flex flex-col sm:flex-row gap-3">
            <input
              type="password"
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder={t('profile.newPasswordPlaceholder')}
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:opacity-90 whitespace-nowrap"
            >
              {t('profile.updatePasswordBtn')}
            </motion.button>
          </form>
        </section>
      </div>
    </AppShell>
  );
}
