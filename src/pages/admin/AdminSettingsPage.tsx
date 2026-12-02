import React, { useEffect, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Save } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';

export function AdminSettingsPage() {
  const { platformSettings, pushToast } = useAcademy();
  const { t, lang } = useLanguage();
  const { setTheme } = useTheme();

  const [appName, setAppName] = useState(platformSettings.appName);
  const [description, setDescription] = useState(platformSettings.description);
  const [defaultTheme, setDefaultTheme] = useState<'dark' | 'light'>(platformSettings.defaultTheme);
  const [allowRegistration, setAllowRegistration] = useState(platformSettings.allowRegistration);
  const [enableGithubSync, setEnableGithubSync] = useState(platformSettings.enableGithubSync);
  const [enableNotifications, setEnableNotifications] = useState(
    platformSettings.enableNotifications
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setAppName(platformSettings.appName);
    setDescription(platformSettings.description);
    setDefaultTheme(platformSettings.defaultTheme);
    setAllowRegistration(platformSettings.allowRegistration);
    setEnableGithubSync(platformSettings.enableGithubSync);
    setEnableNotifications(platformSettings.enableNotifications);
  }, [platformSettings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'platformSettings', 'global'), {
        appName: appName.trim() || 'Code Master Academy',
        description:
          description.trim() ||
          'Online coding education and VS Code-inspired development platform.',
        defaultTheme,
        allowRegistration,
        enableGithubSync,
        enableNotifications,
        updatedAt: serverTimestamp(),
      });
      setTheme(defaultTheme);
      pushToast({
        title: lang === 'kh' ? 'បានរក្សាទុកការកំណត់ប្រព័ន្ធ' : 'Platform settings saved',
        variant: 'success',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'platformSettings/global');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.settingsTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('admin.cardSettings') }]}
      >
        <form
          onSubmit={handleSave}
          className="max-w-2xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-5"
        >
          <div className="space-y-1">
            <h2 className="text-base font-semibold">{t('admin.globalConfig')}</h2>
            <p className="text-xs text-slate-500 dark:text-[#8B949E]">
              {t('admin.globalConfigDesc')}
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium">{t('admin.platformName')}</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium">{t('admin.platformDesc')}</label>
            <textarea
              rows={3}
              required
              minLength={2}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium">{t('admin.defaultTheme')}</label>
            <select
              value={defaultTheme}
              onChange={(e) => setDefaultTheme(e.target.value as 'dark' | 'light')}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
            >
              <option value="dark">{t('common.darkMode')} (VS Code Night)</option>
              <option value="light">{t('common.lightMode')} (Studio Daylight)</option>
            </select>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <label className="flex items-center justify-between gap-4 text-xs font-medium">
              <span>{t('admin.allowRegistration')}</span>
              <input
                type="checkbox"
                checked={allowRegistration}
                onChange={(e) => setAllowRegistration(e.target.checked)}
              />
            </label>

            <label className="flex items-center justify-between gap-4 text-xs font-medium">
              <span>{t('admin.enableGithubSync')}</span>
              <input
                type="checkbox"
                checked={enableGithubSync}
                onChange={(e) => setEnableGithubSync(e.target.checked)}
              />
            </label>

            <label className="flex items-center justify-between gap-4 text-xs font-medium">
              <span>{t('admin.enableNotifications')}</span>
              <input
                type="checkbox"
                checked={enableNotifications}
                onChange={(e) => setEnableNotifications(e.target.checked)}
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? t('common.saving') : t('admin.saveSettings')}
          </button>
        </form>
      </AppShell>
    </AdminGuard>
  );
}
