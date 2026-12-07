import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface CourseHighlightMediaProps {
  title: string;
  imageUrl: string;
  videoUrl?: string;
  className?: string;
  compact?: boolean;
}

export function CourseHighlightMedia({
  title,
  imageUrl,
  videoUrl,
  className = '',
  compact = false,
}: CourseHighlightMediaProps) {
  const [activeLayer, setActiveLayer] = useState<'video' | 'image'>(videoUrl ? 'video' : 'image');
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const hasVideo = Boolean(videoUrl && !videoFailed);

  useEffect(() => {
    setActiveLayer(hasVideo ? 'video' : 'image');
  }, [hasVideo, videoUrl]);

  useEffect(() => {
    if (!hasVideo) return;

    if (activeLayer === 'video') {
      const el = videoRef.current;
      if (el) {
        el.currentTime = 0;
        el.muted = true;
        void el.play().catch(() => {
          setActiveLayer('image');
        });
      }
      const fallbackTimer = window.setTimeout(() => {
        setActiveLayer('image');
      }, 9500);
      return () => window.clearTimeout(fallbackTimer);
    }

    const imageTimer = window.setTimeout(() => {
      setActiveLayer('video');
    }, 3600);
    return () => window.clearTimeout(imageTimer);
  }, [activeLayer, hasVideo]);

  if (!hasVideo) {
    return (
      <div className={`relative overflow-hidden bg-slate-950 ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden bg-slate-950 select-none ${className}`}
      onClick={() => setActiveLayer((prev) => (prev === 'video' ? 'image' : 'video'))}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActiveLayer((prev) => (prev === 'video' ? 'image' : 'video'));
        }
      }}
      aria-label={`${title} — highlight media`}
    >
      <AnimatePresence mode="sync" initial={false}>
        {activeLayer === 'video' ? (
          <motion.div
            key="highlight-video"
            initial={{ opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={videoUrl}
              poster={imageUrl}
              autoPlay
              muted
              playsInline
              preload="metadata"
              onEnded={() => setActiveLayer('image')}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ) : (
          <motion.div
            key="highlight-image"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <motion.img
              src={imageUrl}
              alt={title}
              referrerPolicy="no-referrer"
              initial={{ scale: 1 }}
              animate={{ scale: 1.05 }}
              transition={{ duration: 3.6, ease: 'linear' }}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle architectural vignette & alternating timeline bars */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
      <div
        className={`absolute inset-x-3 bottom-2.5 flex items-center gap-1.5 ${
          compact ? 'opacity-80' : 'opacity-90'
        }`}
      >
        <span
          className={`h-1 flex-1 rounded-sm transition-all duration-500 ${
            activeLayer === 'video' ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.7)]' : 'bg-white/30'
          }`}
        />
        <span
          className={`h-1 flex-1 rounded-sm transition-all duration-500 ${
            activeLayer === 'image' ? 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.7)]' : 'bg-white/30'
          }`}
        />
      </div>
    </div>
  );
}
