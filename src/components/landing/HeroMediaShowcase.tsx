import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { COURSE_IMAGES } from '../../data/curriculumSeed';

const HERO_HIGHLIGHT_VIDEO =
  '/assets/aistudio/____________________________________4e78dd56_da0fe4d6.mp4';

interface ShowcaseSlide {
  id: 'highlight' | 'workspace' | 'architecture';
  type: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  kickerKey: string;
  titleKey: string;
  tabKey: string;
  durationMs: number;
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'highlight',
    type: 'video',
    src: HERO_HIGHLIGHT_VIDEO,
    poster: COURSE_IMAGES.hero,
    alt: 'Developer coding on dual monitors with live terminal execution',
    kickerKey: 'landing.showcase1Kicker',
    titleKey: 'landing.showcase1Title',
    tabKey: 'landing.showcase1Tab',
    durationMs: 4600,
  },
  {
    id: 'workspace',
    type: 'image',
    src: COURSE_IMAGES.hero,
    alt: 'Code Master Academy developer workstation showing dark-mode code editor',
    kickerKey: 'landing.showcase2Kicker',
    titleKey: 'landing.showcase2Title',
    tabKey: 'landing.showcase2Tab',
    durationMs: 4200,
  },
  {
    id: 'architecture',
    type: 'image',
    src: COURSE_IMAGES.web,
    alt: 'Structured full-stack web architecture and collaborative development studio',
    kickerKey: 'landing.showcase3Kicker',
    titleKey: 'landing.showcase3Title',
    tabKey: 'landing.showcase3Tab',
    durationMs: 4200,
  },
];

export function HeroMediaShowcase() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlide = SLIDES[activeIndex];

  const enforceSilentVideo = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.volume = 0;
  }, []);

  useEffect(() => {
    if (activeSlide.type !== 'video' || !videoRef.current) return;
    const el = videoRef.current;
    enforceSilentVideo(el);
    if (!isPaused) {
      try {
        el.currentTime = 0;
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay blocked by browser power-saving policy; poster remains visible
          });
        }
      } catch {
        // Ignore playback state errors during fast slide switches
      }
    } else {
      el.pause();
    }
  }, [activeSlide.type, activeIndex, isPaused, enforceSilentVideo]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, activeSlide.durationMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, activeSlide.durationMs, isPaused, prefersReducedMotion]);

  const handleSelectSlide = (index: number) => {
    setActiveIndex(index);
  };

  const togglePlayback = () => {
    setIsPaused((prev) => !prev);
  };

  const transitionEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[400px] lg:h-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 select-none">
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.id}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.035 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1 }
          }
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.99 }
          }
          transition={{
            opacity: { duration: prefersReducedMotion ? 0.2 : 0.65, ease: transitionEase },
            scale: { duration: 1.1, ease: transitionEase },
          }}
          className="absolute inset-0"
        >
          {activeSlide.type === 'video' && !videoFailed ? (
            <video
              ref={(node) => {
                videoRef.current = node;
                enforceSilentVideo(node);
              }}
              src={activeSlide.src}
              poster={activeSlide.poster}
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              controlsList="nodownload noplaybackrate noremoteplayback"
              aria-label={activeSlide.alt}
              onLoadedMetadata={(e) => enforceSilentVideo(e.currentTarget)}
              onVolumeChange={(e) => enforceSilentVideo(e.currentTarget)}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <motion.img
              src={activeSlide.type === 'video' ? COURSE_IMAGES.hero : activeSlide.src}
              alt={activeSlide.alt}
              referrerPolicy="no-referrer"
              initial={prefersReducedMotion ? false : { scale: 1 }}
              animate={prefersReducedMotion ? undefined : { scale: 1.045 }}
              transition={{ duration: activeSlide.durationMs / 1000 + 0.6, ease: 'linear' }}
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent"
      />

      {/* Editorial caption + interactive switcher */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 flex flex-col gap-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.35, ease: transitionEase }}
            className="space-y-0.5"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
              {t(activeSlide.kickerKey)}
            </p>
            <p className="text-sm sm:text-base font-semibold text-white leading-snug line-clamp-1">
              {t(activeSlide.titleKey)}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/15">
          <div className="grid grid-cols-3 gap-2 flex-1 min-w-0" role="tablist" aria-label={t('landing.showcaseControls')}>
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectSlide(idx)}
                  className={`group relative pt-1.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm ${
                    isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  <span className="block h-0.5 w-full bg-white/20 overflow-hidden rounded-full mb-1.5">
                    {isActive && !isPaused && !prefersReducedMotion ? (
                      <motion.span
                        key={`${slide.id}-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: slide.durationMs / 1000, ease: 'linear' }}
                        style={{ transformOrigin: 'left' }}
                        className="block h-full w-full bg-blue-400"
                      />
                    ) : (
                      <span
                        className={`block h-full w-full transition-opacity ${
                          isActive ? 'bg-blue-400 opacity-100' : 'bg-white/40 opacity-0 group-hover:opacity-60'
                        }`}
                      />
                    )}
                  </span>
                  <span className="block text-[11px] sm:text-xs font-medium truncate whitespace-nowrap">
                    {t(slide.tabKey)}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPaused ? t('landing.showcasePlay') : t('landing.showcasePause')}
            title={isPaused ? t('landing.showcasePlay') : t('landing.showcasePause')}
            className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors whitespace-nowrap"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
