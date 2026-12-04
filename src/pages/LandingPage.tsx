import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Code2, GitBranch, Layers, Play, ShieldCheck } from 'lucide-react';
import { PublicHeader } from '../components/layout/PublicHeader';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Icon3D, type Icon3DVariant } from '../components/ui/Icon3D';
import { useAcademy } from '../contexts/AcademyContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { COURSE_IMAGES } from '../data/curriculumSeed';

export function LandingPage() {
  const { courses, platformSettings } = useAcademy();
  const { theme, toggleTheme } = useTheme();
  const { t, localizeCourse, localizeLevel } = useLanguage();
  const featured = courses.filter((c) => c.published).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] overflow-x-clip">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wide text-blue-600 dark:text-blue-400">
                {t('landing.eyebrow')}
              </p>
              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.12] font-bold tracking-tight text-slate-900 dark:text-[#F0F6FC]">
                {t('landing.heroTitle')}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-[#8B949E] leading-relaxed max-w-xl">
                {t('landing.heroSubtitle')}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all active:scale-95 whitespace-nowrap shrink-0"
                >
                  {t('landing.exploreCurriculum')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/playground"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-[#F0F6FC] hover:bg-slate-100 dark:hover:bg-[#1C2128] transition-all active:scale-95 whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4" />
                  {t('landing.launchPlayground')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
                <img
                  src={COURSE_IMAGES.hero}
                  alt="Code Master Academy developer workstation showing dark-mode code editor"
                  referrerPolicy="no-referrer"
                  className="w-full h-72 sm:h-96 lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Metric Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-slate-200 dark:border-slate-800 pt-8">
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-[#F0F6FC]">
                {t('landing.m1Title')}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8B949E]">
                {t('landing.m1Sub')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-[#F0F6FC]">
                {t('landing.m2Title')}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8B949E]">
                {t('landing.m2Sub')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-[#F0F6FC]">
                {t('landing.m3Title')}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8B949E]">
                {t('landing.m3Sub')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-slate-900 dark:text-[#F0F6FC]">
                {t('landing.m4Title')}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#8B949E]">
                {t('landing.m4Sub')}
              </p>
            </div>
          </div>
        </section>

        {/* Core Engineering Capabilities */}
        <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22]">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="max-w-2xl space-y-3 mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {t('landing.capTitle')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#8B949E]">
                {t('landing.capSub')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  num: '01.',
                  icon: Layers,
                  variant: 'blue' as Icon3DVariant,
                  title: t('landing.cap1Title'),
                  copy: t('landing.cap1Copy'),
                },
                {
                  num: '02.',
                  icon: Code2,
                  variant: 'violet' as Icon3DVariant,
                  title: t('landing.cap2Title'),
                  copy: t('landing.cap2Copy'),
                },
                {
                  num: '03.',
                  icon: ShieldCheck,
                  variant: 'emerald' as Icon3DVariant,
                  title: t('landing.cap3Title'),
                  copy: t('landing.cap3Copy'),
                },
                {
                  num: '04.',
                  icon: GitBranch,
                  variant: 'amber' as Icon3DVariant,
                  title: t('landing.cap4Title'),
                  copy: t('landing.cap4Copy'),
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, delay: idx * 0.05 }}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#1C2128] space-y-4 hover:border-blue-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon3D icon={item.icon} variant={item.variant} size="md" />
                    <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                      {item.num}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-[#F0F6FC]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-[#8B949E] leading-relaxed">
                      {item.copy}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                {t('landing.featuredTitle')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#8B949E]">
                {t('landing.featuredSub')}
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              {t('landing.viewAllCourses', { count: courses.length })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((rawCourse) => {
              const course = localizeCourse(rawCourse);
              return (
                <motion.div
                  key={course.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.16 }}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1C2128] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                    <img
                      src={course.thumbnailUrl || COURSE_IMAGES.web}
                      alt={course.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                        {course.category} · {localizeLevel(course.levelLabel)} · {course.lessonCount || 1} {t('common.lessons')}
                      </p>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
                        {course.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-[#8B949E] line-clamp-2">
                        {course.description}
                      </p>
                    </div>
                    <Link
                      to={`/courses/${course.id}`}
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-700 transition-all active:scale-95"
                    >
                      {t('landing.startLearning')}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#8B949E]">
          <div className="flex items-center gap-3">
            <BrandLogo size="xs" showText={false} />
            <p>
              © {new Date().getFullYear()} {platformSettings.appName}. {t('landing.footerRights')}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
            <Link to="/courses" className="hover:text-slate-900 dark:hover:text-[#F0F6FC]">
              {t('nav.courses')}
            </Link>
            <Link to="/playground" className="hover:text-slate-900 dark:hover:text-[#F0F6FC]">
              {t('nav.playground')}
            </Link>
            <Link to="/workspace" className="hover:text-slate-900 dark:hover:text-[#F0F6FC]">
              {t('nav.workspace')}
            </Link>
            <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-[#F0F6FC]">
              {t('nav.privacyPolicy')}
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="hover:text-slate-900 dark:hover:text-[#F0F6FC]"
            >
              {theme === 'dark' ? t('common.lightMode') : t('common.darkMode')}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
