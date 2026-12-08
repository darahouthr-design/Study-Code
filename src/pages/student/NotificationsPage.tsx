import { CheckCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/layout/AppShell';
import { ComposedModuleIcon3D } from '../../components/ui/ComposedModuleIcon3D';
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
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.94 }}
            onClick={markAllNotificationsRead}
            className="module-btn-shimmer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            {t('notif.markAllRead')}
          </motion.button>
        ) : null
      }
    >
      <div className="max-w-3xl rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
        {notifications.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-12 text-center space-y-3"
          >
            <div className="flex justify-center">
              <ComposedModuleIcon3D module="notifications" size="lg" />
            </div>
            <p className="text-sm font-medium">{t('notif.emptyTitle')}</p>
            <p className="text-xs text-slate-500 dark:text-[#8B949E]">
              {t('notif.emptyDesc')}
            </p>
          </motion.div>
        ) : (
          notifications.map((n, idx) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ x: 3 }}
              transition={{ duration: 0.16, delay: Math.min(idx * 0.03, 0.2) }}
              className={`p-4 flex items-start justify-between gap-4 transition-colors ${
                !n.read ? 'bg-blue-50/40 dark:bg-blue-950/15' : ''
              }`}
            >
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {n.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-[#8B949E]">{n.message}</p>
                {n.link && (
                  <Link
                    to={n.link}
                    className="inline-block text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline pt-1"
                  >
                    {t('notif.openView')}
                  </Link>
                )}
              </div>
              {!n.read && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => markNotificationRead(n.id)}
                  className="module-btn-shimmer px-2.5 py-1 rounded-md text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 shrink-0"
                >
                  {t('notif.markRead')}
                </motion.button>
              )}
            </motion.div>
          ))
        )}
      </div>
    </AppShell>
  );
}
