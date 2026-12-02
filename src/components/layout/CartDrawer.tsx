import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';

export function CartDrawer() {
  const { cart, cartDrawerOpen, setCartDrawerOpen, removeFromCart, courses } = useAcademy();
  const { t, localizeCourse, localizeLevel } = useLanguage();

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            aria-label={t('cart.title')}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-[#161B22] border-l border-slate-200 dark:border-slate-800 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <motion.div
                  initial={{ rotate: -12, scale: 0.9 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <ShoppingBag className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </motion.div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                  {t('cart.title')}
                </h2>
                <motion.span
                  key={cart.length}
                  initial={{ scale: 1.35 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  className="text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400 font-semibold"
                >
                  ({cart.length})
                </motion.span>
              </div>
              <button
                type="button"
                onClick={() => setCartDrawerOpen(false)}
                aria-label={t('common.close')}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-[#1C2128] flex items-center justify-center text-slate-400"
                  >
                    <BookOpen className="w-6 h-6" />
                  </motion.div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-[#F0F6FC]">
                      {t('cart.emptyTitle')}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-[#8B949E] max-w-xs">
                      {t('cart.emptyDesc')}
                    </p>
                  </div>
                  <Link
                    to="/courses"
                    onClick={() => setCartDrawerOpen(false)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-transform active:scale-95"
                  >
                    {t('cart.browseCurriculum')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cart.map((item, idx) => {
                      const matchedCourse = courses.find((c) => c.id === item.courseId);
                      const displayTitle = matchedCourse ? localizeCourse(matchedCourse).title : item.title;
                      return (
                        <motion.div
                          key={item.courseId}
                          layout
                          initial={{ opacity: 0, x: 28, scale: 0.95 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 44, scale: 0.9 }}
                          whileHover={{ y: -2, scale: 1.015 }}
                          whileTap={{ scale: 0.985 }}
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 28,
                            delay: Math.min(idx * 0.04, 0.2),
                          }}
                          className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2128] hover:border-blue-500/40 shadow-xs"
                        >
                          <div className="min-w-0">
                            <Link
                              to={`/courses/${item.courseId}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC] hover:text-blue-600 dark:hover:text-blue-400 truncate block"
                            >
                              {displayTitle}
                            </Link>
                            <p className="text-xs text-slate-500 dark:text-[#8B949E] mt-1">
                              {item.language} · {localizeLevel(item.levelLabel)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Link
                              to={`/courses/${item.courseId}`}
                              onClick={() => setCartDrawerOpen(false)}
                              className="px-3 py-1.5 text-xs font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-transform active:scale-95 whitespace-nowrap"
                            >
                              {t('common.open')}
                            </Link>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1, rotate: -6 }}
                              whileTap={{ scale: 0.88 }}
                              onClick={() => removeFromCart(item.courseId)}
                              aria-label={`${t('common.delete')} ${displayTitle}`}
                              className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-200/60 dark:hover:bg-slate-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
