import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { AppShell } from '../layout/AppShell';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { firebaseUser, isAdmin, loading, getAdminHeaders } = useAuth();
  const { t } = useLanguage();
  const [serverVerified, setServerVerified] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    const verifyServer = async () => {
      if (!firebaseUser || !isAdmin) {
        setServerVerified(false);
        return;
      }
      try {
        const headers = await getAdminHeaders();
        const res = await fetch('/api/admin/verify', { headers });
        if (active) setServerVerified(res.ok);
      } catch {
        if (active) setServerVerified(false);
      }
    };
    if (!loading) verifyServer();
    return () => {
      active = false;
    };
  }, [firebaseUser, isAdmin, loading, getAdminHeaders]);

  if (loading || (isAdmin && serverVerified === null)) {
    return (
      <AppShell title={t('guard.verifying')}>
        <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] animate-pulse h-40" />
      </AppShell>
    );
  }

  if (!firebaseUser || !isAdmin || serverVerified === false) {
    return (
      <AppShell title={t('guard.restricted')}>
        <div className="max-w-lg mx-auto mt-10 p-8 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-[#161B22] text-center space-y-4">
          <ShieldAlert className="w-8 h-8 text-rose-500 mx-auto" />
          <h2 className="text-lg font-bold">{t('guard.adminRequiredTitle')}</h2>
          <p className="text-sm text-slate-600 dark:text-[#8B949E]">
            {t('guard.adminRequiredDesc')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/login?mode=admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-violet-600 text-white hover:bg-violet-700"
            >
              <KeyRound className="w-3.5 h-3.5" />
              {t('guard.goAdminLogin')}
            </Link>
            <Link
              to="/dashboard"
              className="inline-block px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              {t('guard.returnDashboard')}
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  return <>{children}</>;
}
