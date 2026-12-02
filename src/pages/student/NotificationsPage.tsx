import { Bell, CheckCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/layout/AppShell';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAcademy();
  const { t } = useLanguage();

  return (
    <AppShell
      title={t('nav.notifications')}
      breadcrumbs={[{ label: t('nav.notifications') }]}
      actions={
        notifications.some((n) => !n.read) ? (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            {t('notif.markAllRead')}
          </button>
        ) : null
      }
    >
      <div className="max-w-3xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] divide-y divide-slate-200 dark:divide-slate-800">
        {notifications.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Bell className="w-6 h-6 text-slate-400 mx-auto" />
            <p className="text-sm font-medium">{t('notif.emptyTitle')}</p>
            <p className="text-xs text-slate-500 dark:text-[#8B949E]">
              {t('notif.emptyDesc')}
            </p>
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 flex items-start justify-between gap-4 ${
                !n.read ? 'bg-blue-50/40 dark:bg-blue-950/15' : ''
              }`}
            >
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {n.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-[#8B949E]">{n.message}</p>
                {n.link && (
                  <Link to={n.link} className="inline-block text-xs text-blue-600 dark:text-blue-400 hover:underline pt-1">
                    {t('notif.openView')}
                  </Link>
                )}
              </div>
              {!n.read && (
                <button
                  type="button"
                  onClick={() => markNotificationRead(n.id)}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                >
                  {t('notif.markRead')}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </AppShell>
  );
}
