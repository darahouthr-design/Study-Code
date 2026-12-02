import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { COURSE_IMAGES } from '../../data/curriculumSeed';

export function ProfilePage() {
  const { firebaseUser, profile, privateInfo, isVerified, isAdmin, updateUserProfile, changeUserPassword } = useAuth();
  const { pushToast } = useAcademy();
  const { t } = useLanguage();
  const [displayName, setDisplayName] = useState(profile?.displayName || firebaseUser?.displayName || '');
  const [bio, setBio] = useState(profile?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatarUrl || COURSE_IMAGES.avatar);
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || firebaseUser?.displayName || '');
      setBio(profile.bio || '');
      setAvatarUrl(profile.avatarUrl || COURSE_IMAGES.avatar);
    }
  }, [profile, firebaseUser?.displayName]);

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

            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
            >
              {saving ? t('common.saving') : t('profile.saveBtn')}
            </button>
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
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:opacity-90 whitespace-nowrap"
            >
              {t('profile.updatePasswordBtn')}
            </button>
          </form>
        </section>
      </div>
    </AppShell>
  );
}
