import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button3D } from '../ui/Button3D';
import { ComposedModuleIcon3D } from '../ui/ComposedModuleIcon3D';

export function CartDrawer() {
  const { cart, cartDrawerOpen, setCartDrawerOpen, removeFromCart, courses } = useAcademy();
  const { t, localizeCourse, localizeLevel } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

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
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-md bg-white dark:bg-[#161B22] border-l border-slate-200 dark:border-slate-800 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <ComposedModuleIcon3D module="courses" size="sm" active />
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                    {t('cart.title')}
                  </h2>
                  <motion.span
                    key={cart.length}
                    initial={{ scale: 1.4 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                    className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-blue-600 dark:text-blue-400 font-semibold"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    {cart.length}
                  </motion.span>
                </div>
              </div>
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => setCartDrawerOpen(false)}
                aria-label={t('common.close')}
                className="module-btn-shimmer p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {cart.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4"
                >
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -6, 0], rotate: [0, 2, -2, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ComposedModuleIcon3D module="courses" size="lg" />
                  </motion.div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-[#F0F6FC]">
                      {t('cart.emptyTitle')}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-[#8B949E] max-w-xs">
                      {t('cart.emptyDesc')}
                    </p>
                  </div>
                  <div onClick={() => setCartDrawerOpen(false)}>
                    <Button3D
                      to="/courses"
                      variant="primary"
                      size="sm"
                      trailingIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      {t('cart.browseCurriculum')}
                    </Button3D>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false} mode="popLayout">
                    {cart.map((item, idx) => {
                      const matchedCourse = courses.find((c) => c.id === item.courseId);
                      const displayTitle = matchedCourse ? localizeCourse(matchedCourse).title : item.title;
                      return (
                        <motion.div
                          key={item.courseId}
                          layout
                          initial={prefersReducedMotion ? false : { opacity: 0, x: 36, scale: 0.94 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: 56, scale: 0.88, transition: { duration: 0.2 } }
                          }
                          whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
                          whileTap={{ scale: 0.985 }}
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 26,
                            delay: Math.min(idx * 0.045, 0.24),
                          }}
                          className="cart-item-card group flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1C2128] hover:border-blue-500/50"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ComposedModuleIcon3D module="courses" size="sm" active={idx === 0} />
                            <div className="min-w-0">
                              <Link
                                to={`/courses/${item.courseId}`}
                                onClick={() => setCartDrawerOpen(false)}
                                className="text-sm font-semibold text-slate-900 dark:text-[#F0F6FC] hover:text-blue-600 dark:hover:text-blue-400 truncate block transition-colors"
                              >
                                {displayTitle}
                              </Link>
                              <p className="text-xs text-slate-500 dark:text-[#8B949E] mt-0.5 truncate">
                                {item.language} · {localizeLevel(item.levelLabel)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                            <motion.div
                              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -1 }}
                              whileTap={{ scale: 0.92 }}
                            >
                              <Link
                                to={`/courses/${item.courseId}`}
                                onClick={() => setCartDrawerOpen(false)}
                                className="module-btn-shimmer inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap shadow-xs"
                              >
                                <span>{t('common.open')}</span>
                                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            </motion.div>
                            <motion.button
                              type="button"
                              whileHover={prefersReducedMotion ? undefined : { scale: 1.14, rotate: -10 }}
                              whileTap={{ scale: 0.85 }}
                              transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                              onClick={() => removeFromCart(item.courseId)}
                              aria-label={`${t('common.delete')} ${displayTitle}`}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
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
