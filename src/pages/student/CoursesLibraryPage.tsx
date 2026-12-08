import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Bookmark, BookmarkCheck, Search, ShoppingBag } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Button3D } from '../../components/ui/Button3D';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { COURSE_IMAGES, LEARNING_LEVELS, PROGRAMMING_CATEGORIES } from '../../data/curriculumSeed';
import { CourseHighlightMedia } from '../../components/courses/CourseHighlightMedia';

export function CoursesLibraryPage() {
  const { courses, progress, cart, addToCart, removeFromCart, setCartDrawerOpen, loadingData } =
    useAcademy();
  const { t, localizeCourse, localizeLevel } = useLanguage();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<number | 'All'>('All');

  const localizedCourses = useMemo(
    () => courses.map((c) => localizeCourse(c)),
    [courses, localizeCourse]
  );

  const filtered = useMemo(() => {
    return localizedCourses.filter((c) => {
      if (!c.published) return false;
      const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
      const matchesLvl = selectedLevel === 'All' || c.level === selectedLevel;
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      return matchesCat && matchesLvl && matchesQ;
    });
  }, [localizedCourses, selectedCategory, selectedLevel, search]);

  return (
    <AppShell
      title={t('nav.courseLibrary')}
      breadcrumbs={[{ label: t('nav.dashboard'), to: '/dashboard' }, { label: t('nav.courseLibrary') }]}
      actions={
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setCartDrawerOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{t('cart.saved')}</span>
          <motion.span
            key={cart.length}
            initial={{ scale: 1.35 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            className="font-mono tabular-nums text-blue-600 dark:text-blue-400"
          >
            {cart.length}
          </motion.span>
        </motion.button>
      }
    >
      <div className="space-y-6">
        {/* Search & Level Segmented Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('courses.searchPlaceholder')}
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#161B22] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-[#161B22] overflow-x-auto">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSelectedLevel('All')}
              className={`module-btn-shimmer px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                selectedLevel === 'All'
                  ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-[#F0F6FC] shadow-xs'
                  : 'text-slate-600 dark:text-[#8B949E]'
              }`}
            >
              {t('courses.allLevels')}
            </motion.button>
            {LEARNING_LEVELS.map((lvl) => (
              <motion.button
                key={lvl.level}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelectedLevel(lvl.level)}
                className={`module-btn-shimmer px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                  selectedLevel === lvl.level
                    ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-[#F0F6FC] shadow-xs'
                    : 'text-slate-600 dark:text-[#8B949E]'
                }`}
              >
                L{lvl.level}: {localizeLevel(lvl.label)}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
          <motion.button
            type="button"
            whileHover={{ y: -1.5, scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setSelectedCategory('All')}
            className={`module-btn-shimmer px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 ${
              selectedCategory === 'All'
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-slate-600 dark:text-[#8B949E]'
            }`}
          >
            {t('courses.allCategories')}
          </motion.button>
          {PROGRAMMING_CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              type="button"
              whileHover={{ y: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSelectedCategory(cat)}
              className={`module-btn-shimmer px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] text-slate-600 dark:text-[#8B949E]'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Course Grid */}
        {loadingData ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] animate-pulse"
              />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-12 text-center space-y-3">
            <p className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
              {t('courses.noneFound')}
            </p>
            <p className="text-sm text-slate-600 dark:text-[#8B949E]">
              {t('courses.noneDesc')}
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setSearch('');
                setSelectedCategory('All');
                setSelectedLevel('All');
              }}
              className="module-btn-shimmer px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              {t('courses.resetFilters')}
            </motion.button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course, idx) => {
              const inCart = cart.some((item) => item.courseId === course.id);
              const doneInCourse = progress.filter(
                (p) => p.courseId === course.id && p.completed
              ).length;
              const pct = Math.min(
                100,
                Math.round((doneInCourse / (course.lessonCount || 1)) * 100)
              );

              return (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.18, delay: Math.min(idx * 0.03, 0.2) }}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1C2128] overflow-hidden flex flex-col hover:border-blue-500/40 transition-colors"
                >
                  <CourseHighlightMedia
                    title={course.title}
                    imageUrl={course.thumbnailUrl || COURSE_IMAGES.web}
                    videoUrl={course.highlightVideoUrl}
                    compact
                    className="aspect-[4/3] w-full"
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                        {course.category} · L{course.level} {localizeLevel(course.levelLabel)} ·{' '}
                        <span className="tabular-nums">{course.lessonCount || 1}</span> {t('common.lessons')}
                      </p>
                      <h2 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
                        {course.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-[#8B949E] line-clamp-2">
                        {course.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#8B949E]">
                          <span>{t('courses.progress')}</span>
                          <span className="font-mono tabular-nums">{pct}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-blue-600 transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button3D
                          to={`/courses/${course.id}`}
                          variant="primary"
                          size="sm"
                          fullWidth
                          className="flex-1"
                          trailingIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        >
                          {t('landing.startLearning')}
                        </Button3D>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.88 }}
                          onClick={() => (inCart ? removeFromCart(course.id) : addToCart(course))}
                          aria-label={inCart ? t('cart.savedInQueue') : t('cart.saveCourse')}
                          className={`p-2 rounded-lg border ${
                            inCart
                              ? 'border-blue-600 bg-blue-600/10 text-blue-600 dark:text-blue-400'
                              : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {inCart ? (
                            <BookmarkCheck className="w-4 h-4" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
}
