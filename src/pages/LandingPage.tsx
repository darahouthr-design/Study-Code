import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Code2, GitBranch, Layers, Play, ShieldCheck } from 'lucide-react';
import { PublicHeader } from '../components/layout/PublicHeader';
import { HeroMediaShowcase } from '../components/landing/HeroMediaShowcase';
import { CourseHighlightMedia } from '../components/courses/CourseHighlightMedia';
import { BrandLogo } from '../components/ui/BrandLogo';
import { Button3D } from '../components/ui/Button3D';
import { Icon3D, type Icon3DVariant } from '../components/ui/Icon3D';
import { useAcademy } from '../contexts/AcademyContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { COURSE_IMAGES } from '../data/curriculumSeed';

const HERO_HIGHLIGHT_TOKENS =
  /(Monaco Editor|GitHub|VS Code|កម្រិតវិជ្ជាជីវៈ|ប្រអប់ដំណើរការកូដ|គម្រោងឯកសារច្រើន|systems architecture|executable sandboxes|multi-file projects)/g;

const HIGHLIGHT_TOKEN_SET = new Set([
  'Monaco Editor',
  'GitHub',
  'VS Code',
  'កម្រិតវិជ្ជាជីវៈ',
  'ប្រអប់ដំណើរការកូដ',
  'គម្រោងឯកសារច្រើន',
  'systems architecture',
  'executable sandboxes',
  'multi-file projects',
]);

function renderHighlightedHeroCopy(text: string) {
  const parts = text.split(HERO_HIGHLIGHT_TOKENS);
  return parts.map((part, index) => {
    if (!part) return null;
    const isToken = HIGHLIGHT_TOKEN_SET.has(part);
    return (
      <span
        key={`${part}-${index}`}
        className={isToken ? 'futuristic-token-highlight' : 'futuristic-subtitle-text'}
      >
        {part}
      </span>
    );
  });
}

export function LandingPage() {
  const { courses, platformSettings } = useAcademy();
  const { theme, toggleTheme } = useTheme();
  const { lang, t, localizeCourse, localizeLevel } = useLanguage();
  const featured = courses.filter((c) => c.published).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] overflow-x-clip">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="galaxy-hero-surface relative overflow-hidden">
          {/* Subtle starlight specks + smooth cosmic ambient drift */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 galaxy-hero-stars opacity-75 dark:opacity-85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/4 w-[32rem] h-[24rem] rounded-full bg-gradient-to-tr from-sky-400/18 via-indigo-400/14 to-fuchsia-400/12 dark:from-cyan-500/16 dark:via-indigo-500/18 dark:to-purple-500/16 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-[#F8FAFC] dark:to-[#0D1117]"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12 lg:pt-20 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 relative flex flex-col justify-center space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative space-y-2"
                >
                  <p className="text-xs sm:text-sm font-semibold tracking-wide leading-relaxed py-0.5 futuristic-eyebrow-text">
                    {t('landing.eyebrow')}
                  </p>
                  <div className="h-[2px] w-40 sm:w-52 rounded-full futuristic-beam-track" aria-hidden="true">
                    <span className="futuristic-beam-pulse rounded-full" />
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative py-1.5 -my-1 tracking-tight futuristic-headline-text ${
                    lang === 'kh'
                      ? 'text-[clamp(1.6rem,2.6vw,2.35rem)] font-khmer-fasthand font-normal leading-[1.55]'
                      : 'text-[clamp(2.2rem,4vw,3.45rem)] font-bold leading-[1.28]'
                  }`}
                >
                  {t('landing.heroTitle')}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="relative text-base sm:text-lg leading-[1.75] py-0.5 max-w-xl"
                >
                  {renderHighlightedHeroCopy(t('landing.heroSubtitle'))}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4 pt-2"
                >
                  <Button3D
                    to="/courses"
                    variant="primary"
                    size="hero"
                    trailingIcon={<ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                  >
                    {t('landing.exploreCurriculum')}
                  </Button3D>
                  <Button3D
                    to="/playground"
                    variant="secondary"
                    size="hero"
                    icon={<Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 dark:text-cyan-400" />}
                  >
                    {t('landing.launchPlayground')}
                  </Button3D>
                </motion.div>
              </div>

              <div className="lg:col-span-6 flex">
                <HeroMediaShowcase />
              </div>
            </div>

            {/* 4-Column Metric Strip */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-indigo-200/70 dark:border-indigo-500/20 pt-8">
              {[
                {
                  title: t('landing.m1Title'),
                  sub: t('landing.m1Sub'),
                  metricClass: 'futuristic-metric-1',
                  beamGradient: 'from-blue-500 via-cyan-400 to-transparent',
                },
                {
                  title: t('landing.m2Title'),
                  sub: t('landing.m2Sub'),
                  metricClass: 'futuristic-metric-2',
                  beamGradient: 'from-cyan-500 via-indigo-400 to-transparent',
                },
                {
                  title: t('landing.m3Title'),
                  sub: t('landing.m3Sub'),
                  metricClass: 'futuristic-metric-3',
                  beamGradient: 'from-indigo-500 via-violet-400 to-transparent',
                },
                {
                  title: t('landing.m4Title'),
                  sub: t('landing.m4Sub'),
                  metricClass: 'futuristic-metric-4',
                  beamGradient: 'from-teal-500 via-cyan-400 to-transparent',
                },
              ].map((metric, idx) => (
                <motion.div
                  key={metric.metricClass}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group space-y-1.5"
                >
                  <div className={`h-[2px] w-12 rounded-full bg-gradient-to-r ${metric.beamGradient} opacity-85 group-hover:w-20 transition-all duration-300`} aria-hidden="true" />
                  <p className={`text-2xl sm:text-3xl font-bold tabular-nums leading-[1.3] py-0.5 -my-0.5 ${metric.metricClass}`}>
                    {metric.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {metric.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Engineering Capabilities */}
        <section className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22]">
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="relative max-w-3xl space-y-3 mb-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2.5"
              >
                <h2
                  className={`tracking-tight py-1.5 -my-1 futuristic-headline-text ${
                    lang === 'kh'
                      ? 'text-xl sm:text-2xl font-khmer-fasthand font-normal leading-[1.55]'
                      : 'text-2xl sm:text-3xl font-bold leading-[1.32]'
                  }`}
                >
                  {t('landing.capTitle')}
                </h2>
                <div className="h-[2px] w-36 sm:w-48 rounded-full futuristic-beam-track" aria-hidden="true">
                  <span className="futuristic-beam-pulse rounded-full" />
                </div>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm sm:text-base leading-[1.75] py-0.5"
              >
                {renderHighlightedHeroCopy(t('landing.capSub'))}
              </motion.p>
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
              <h2
                className={`tracking-tight ${
                  lang === 'kh'
                    ? 'text-xl sm:text-2xl font-khmer-fasthand font-normal leading-[1.55] py-1'
                    : 'text-2xl sm:text-3xl font-bold'
                }`}
              >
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
                        {course.category} · {localizeLevel(course.levelLabel)} · {course.lessonCount || 1} {t('common.lessons')}
                      </p>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F0F6FC]">
                        {course.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-[#8B949E] line-clamp-2">
                        {course.description}
                      </p>
                    </div>
                    <Button3D
                      to={`/courses/${course.id}`}
                      variant="primary"
                      size="sm"
                      fullWidth
                      trailingIcon={<ArrowRight className="w-3.5 h-3.5" />}
                    >
                      {t('landing.startLearning')}
                    </Button3D>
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
