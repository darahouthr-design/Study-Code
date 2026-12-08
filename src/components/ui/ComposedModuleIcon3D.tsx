import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type ModuleIconId =
  | 'dashboard'
  | 'courses'
  | 'workspace'
  | 'design-studio'
  | 'playground'
  | 'projects'
  | 'github'
  | 'achievements'
  | 'notifications'
  | 'profile';

export type ComposedIconSize = 'xs' | 'sm' | 'md' | 'lg';

interface ComposedModuleIcon3DProps {
  module: ModuleIconId;
  size?: ComposedIconSize;
  active?: boolean;
  interactive?: boolean;
  className?: string;
}

interface ModulePalette {
  face: string;
  lip: string;
  glow: string;
  rim: string;
}

const MODULE_PALETTES: Record<ModuleIconId, ModulePalette> = {
  dashboard: {
    face: 'from-sky-400 via-blue-600 to-indigo-700',
    lip: 'bg-indigo-950',
    glow: 'shadow-blue-500/35',
    rim: 'border-sky-200/75',
  },
  courses: {
    face: 'from-cyan-400 via-sky-500 to-blue-700',
    lip: 'bg-sky-950',
    glow: 'shadow-cyan-500/35',
    rim: 'border-cyan-200/75',
  },
  workspace: {
    face: 'from-blue-500 via-indigo-600 to-violet-800',
    lip: 'bg-indigo-950',
    glow: 'shadow-indigo-500/40',
    rim: 'border-blue-200/70',
  },
  'design-studio': {
    face: 'from-fuchsia-500 via-purple-600 to-rose-600',
    lip: 'bg-purple-950',
    glow: 'shadow-fuchsia-500/35',
    rim: 'border-pink-200/75',
  },
  playground: {
    face: 'from-emerald-400 via-teal-500 to-cyan-700',
    lip: 'bg-teal-950',
    glow: 'shadow-emerald-500/35',
    rim: 'border-emerald-200/75',
  },
  projects: {
    face: 'from-amber-300 via-orange-500 to-amber-700',
    lip: 'bg-orange-950',
    glow: 'shadow-amber-500/35',
    rim: 'border-amber-100/80',
  },
  github: {
    face: 'from-slate-600 via-violet-700 to-indigo-900',
    lip: 'bg-slate-950',
    glow: 'shadow-violet-500/35',
    rim: 'border-violet-200/65',
  },
  achievements: {
    face: 'from-yellow-300 via-amber-500 to-orange-600',
    lip: 'bg-amber-950',
    glow: 'shadow-yellow-500/40',
    rim: 'border-yellow-100/85',
  },
  notifications: {
    face: 'from-rose-400 via-pink-600 to-rose-800',
    lip: 'bg-rose-950',
    glow: 'shadow-rose-500/35',
    rim: 'border-rose-200/75',
  },
  profile: {
    face: 'from-indigo-400 via-violet-600 to-purple-800',
    lip: 'bg-purple-950',
    glow: 'shadow-violet-500/35',
    rim: 'border-indigo-200/75',
  },
};

const SIZE_MAP: Record<
  ComposedIconSize,
  { box: string; svg: string; radius: string; offset: string }
> = {
  xs: { box: 'w-6 h-6', svg: 'w-3.5 h-3.5', radius: 'rounded-md', offset: 'translate-y-[2px]' },
  sm: { box: 'w-7 h-7', svg: 'w-4 h-4', radius: 'rounded-lg', offset: 'translate-y-[2.5px]' },
  md: { box: 'w-9 h-9', svg: 'w-5 h-5', radius: 'rounded-xl', offset: 'translate-y-[3px]' },
  lg: { box: 'w-12 h-12', svg: 'w-6.5 h-6.5', radius: 'rounded-2xl', offset: 'translate-y-[4px]' },
};

function renderComposedArtwork(module: ModuleIconId): ReactNode {
  switch (module) {
    case 'dashboard':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="d-tile1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id="d-tile2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
          </defs>
          {/* Extruded tile shadows */}
          <rect x="3.5" y="4.5" width="7.5" height="9" rx="2" fill="rgba(15,23,42,0.28)" />
          <rect x="13" y="4.5" width="7.5" height="5.5" rx="2" fill="rgba(15,23,42,0.28)" />
          <rect x="13" y="12" width="7.5" height="8.5" rx="2" fill="rgba(15,23,42,0.28)" />
          <rect x="3.5" y="15.5" width="7.5" height="5" rx="2" fill="rgba(15,23,42,0.28)" />
          {/* 3D beveled bento cubes */}
          <rect x="3" y="3.2" width="7.5" height="9" rx="2" fill="url(#d-tile1)" />
          <rect x="12.5" y="3.2" width="7.5" height="5.5" rx="1.8" fill="#FDE68A" />
          <rect x="12.5" y="10.7" width="7.5" height="8.5" rx="2" fill="url(#d-tile2)" />
          <rect x="3" y="14.2" width="7.5" height="5" rx="1.8" fill="#A5F3FC" />
          {/* Specular top highlights */}
          <path d="M4.5 4.3h4.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
          <path d="M14 11.8h4.5" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case 'courses':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="c-cover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          {/* Back stacked book page depth */}
          <path d="M5 5.5C5 4.4 5.9 3.5 7 3.5h11.5v15H7c-1.1 0-2 .9-2 2V5.5z" fill="rgba(15,23,42,0.28)" />
          {/* Spine & hardcover */}
          <path d="M4.2 5C4.2 3.9 5.1 3 6.2 3h11.6v14.2H6.2c-1.1 0-2 .9-2 2V5z" fill="url(#c-cover)" />
          {/* Cream page edge bottom */}
          <path d="M5.4 17.2h12.2v2.4H6.2c-.9 0-1.4-.5-1.4-1.2 0-.7.3-1.2.6-1.2z" fill="#BAE6FD" />
          {/* Bookmark ribbon */}
          <path d="M13 3h3v7.2l-1.5-1.1-1.5 1.1V3z" fill="#FBBF24" />
          {/* Text lines */}
          <path d="M7.5 7.2h4" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.5 10.4h6.5" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M7.5 13.4h5" stroke="#7DD3FC" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'workspace':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Window shadow */}
          <rect x="3" y="4.5" width="18" height="16" rx="2.5" fill="rgba(15,23,42,0.32)" />
          {/* Window frame */}
          <rect x="2.5" y="3.5" width="18" height="15.5" rx="2.5" fill="#0F172A" fillOpacity="0.6" stroke="#E0E7FF" strokeWidth="1.2" />
          {/* Title bar dots */}
          <circle cx="5.5" cy="6.2" r="0.9" fill="#FB7185" />
          <circle cx="8.2" cy="6.2" r="0.9" fill="#FBBF24" />
          <circle cx="10.9" cy="6.2" r="0.9" fill="#34D399" />
          {/* 3D Folded code chevron ribbon */}
          <path d="M8.8 10.2L5.8 13l3 2.8" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.2 10.2l3 2.8-3 2.8" stroke="#A5F3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.3 9.5l-1.6 7" stroke="#FDE68A" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'design-studio':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* 3D Figma-inspired layered shapes + drop depth */}
          <rect x="5.5" y="3.5" width="6.2" height="5.8" rx="2.9" fill="#FB7185" stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" />
          <rect x="11.7" y="3.5" width="6.2" height="5.8" rx="2.9" fill="#F472B6" stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" />
          <rect x="5.5" y="9.3" width="6.2" height="5.8" rx="2.9" fill="#C084FC" stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" />
          <circle cx="14.8" cy="12.2" r="2.9" fill="#38BDF8" stroke="rgba(255,255,255,0.75)" strokeWidth="0.9" />
          <path d="M5.5 18a2.9 2.9 0 012.9-2.9h3.3v2.9a2.9 2.9 0 01-6.2 0z" fill="#34D399" stroke="rgba(255,255,255,0.7)" strokeWidth="0.9" />
          {/* Specular node highlight */}
          <circle cx="13.8" cy="11.2" r="0.9" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    case 'playground':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Terminal 3D cube */}
          <rect x="3" y="4.5" width="18" height="16" rx="3" fill="rgba(6,78,59,0.45)" />
          <rect x="2.5" y="3.5" width="18" height="15.5" rx="3" fill="#064E3B" fillOpacity="0.55" stroke="#A7F3D0" strokeWidth="1.2" />
          {/* Terminal prompt >_ */}
          <path d="M6.2 9.2l3 2.5-3 2.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10.5 14.5h3.5" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
          {/* Live glowing Play badge */}
          <circle cx="16.8" cy="9.2" r="2.7" fill="#FDE047" />
          <path d="M16 8l2 1.2-2 1.2V8z" fill="#0F172A" />
        </svg>
      );

    case 'projects':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Back folder tab */}
          <path d="M3 6.5C3 5.1 4.1 4 5.5 4h4.2l1.8 2H19c1.1 0 2 .9 2 2v9.5c0 1.4-1.1 2.5-2.5 2.5h-13C4.1 20 3 18.9 3 17.5v-11z" fill="#B45309" />
          {/* Peeking blueprint card inside */}
          <rect x="6" y="7.5" width="12" height="6" rx="1.2" fill="#FFFFFF" />
          <path d="M8 9.8h5.5" stroke="#3B82F6" strokeWidth="1.3" strokeLinecap="round" />
          {/* Front 3D tilted folder face */}
          <path d="M2.6 10.2c0-1 .8-1.8 1.8-1.8h15.2c1 0 1.8.8 1.8 1.8l-.8 7.5c-.1 1.2-1.1 2.1-2.3 2.1H5.7c-1.2 0-2.2-.9-2.3-2.1l-.8-7.5z" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1" />
          {/* Specular strip */}
          <path d="M5 10.2h14" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Glowing branch lines */}
          <path d="M8 7v10" stroke="#A5F3FC" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M8 15c0-3 8-2.5 8-6.5" stroke="#E9D5FF" strokeWidth="2.1" strokeLinecap="round" />
          {/* 3D Commit Spheres */}
          <circle cx="8" cy="6.5" r="2.7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="8" cy="17.5" r="2.7" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="16" cy="8.2" r="2.7" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.2" />
          {/* Specular sparkles */}
          <circle cx="7.2" cy="5.7" r="0.8" fill="#FFFFFF" />
          <circle cx="15.2" cy="7.4" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case 'achievements':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Trophy handles */}
          <path d="M6.5 6.5H4.8c-.7 0-1.3.6-1.3 1.3 0 2 1.2 3.3 3 3.7" stroke="#FEF08A" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M17.5 6.5h1.7c.7 0 1.3.6 1.3 1.3 0 2-1.2 3.3-3 3.7" stroke="#FEF08A" strokeWidth="1.7" strokeLinecap="round" />
          {/* Cup body */}
          <path d="M6.5 4.5h11v5.2c0 3.1-2.4 5.6-5.5 5.6s-5.5-2.5-5.5-5.6V4.5z" fill="#FFFFFF" stroke="#FEF08A" strokeWidth="1" />
          {/* Stem & Pedestal */}
          <rect x="10.6" y="15" width="2.8" height="3" fill="#FDE047" />
          <rect x="7.2" y="17.8" width="9.6" height="2.6" rx="1" fill="#FEF08A" />
          {/* Center Star */}
          <path d="M12 6.8l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3.9-1.8z" fill="#F59E0B" />
        </svg>
      );

    case 'notifications':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Soundwave chime arcs */}
          <path d="M5 7.5c-.8 1.2-.8 2.8 0 4" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M19 7.5c.8 1.2.8 2.8 0 4" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" />
          {/* Clapper */}
          <circle cx="12" cy="18.2" r="2" fill="#FDE047" />
          {/* Volumetric 3D bell body */}
          <path d="M12 4a5 5 0 00-5 5v3.4l-1.5 2.4c-.3.5 0 1.2.6 1.2h11.8c.6 0 .9-.7.6-1.2L17 12.4V9a5 5 0 00-5-5z" fill="#FFFFFF" />
          {/* Highlight reflection on left dome */}
          <path d="M9.5 7.2a2.8 2.8 0 00-.7 2v2.4" stroke="#FECDD3" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'profile':
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          {/* Soft glass backdrop halo */}
          <circle cx="12" cy="12" r="8.5" fill="rgba(255,255,255,0.16)" />
          {/* Sculpted 3D Head */}
          <circle cx="12" cy="8.5" r="3.4" fill="#FFFFFF" />
          {/* Sculpted 3D Shoulders */}
          <path d="M6 18.2c.6-2.9 3-4.6 6-4.6s5.4 1.7 6 4.6c.1.6-.3 1.1-.9 1.1H6.9c-.6 0-1-.5-.9-1.1z" fill="#E0E7FF" />
          {/* Verified Emerald Badge */}
          <circle cx="17.2" cy="16.8" r="2.7" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M16.1 16.8l.8.8 1.5-1.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function ComposedModuleIcon3D({
  module,
  size = 'sm',
  active = false,
  interactive = true,
  className = '',
}: ComposedModuleIcon3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const palette = MODULE_PALETTES[module];
  const dim = SIZE_MAP[size];

  return (
    <motion.div
      initial={false}
      animate={
        active && !prefersReducedMotion
          ? { y: [0, -1.5, 0], scale: 1.05 }
          : { y: 0, scale: 1 }
      }
      transition={
        active && !prefersReducedMotion
          ? { y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: 0.2 } }
          : { type: 'spring', stiffness: 420, damping: 24 }
      }
      whileHover={
        interactive && !prefersReducedMotion
          ? { y: -2.5, rotateX: 10, rotateY: -10, scale: 1.1 }
          : undefined
      }
      whileTap={interactive ? { y: 1.5, scale: 0.92 } : undefined}
      style={{ transformStyle: 'preserve-3d', perspective: 520 }}
      className={`relative inline-flex shrink-0 select-none ${dim.box} ${className}`}
      aria-hidden="true"
    >
      {/* Extruded 3D bottom pedestal */}
      <span
        className={`absolute inset-0 ${dim.radius} ${palette.lip} ${dim.offset} opacity-95 shadow-md ${palette.glow} transition-shadow duration-200`}
      />

      {/* Beveled 3D primary plate */}
      <span
        className={`relative w-full h-full ${dim.radius} bg-gradient-to-br ${palette.face} border-t border-l ${palette.rim} flex items-center justify-center overflow-hidden shadow-inner`}
      >
        {/* Top-left glass specular sheen */}
        <span className="pointer-events-none absolute -top-2 -left-2 w-4/5 h-1/2 rounded-full bg-white/35 blur-[1.5px] -rotate-12" />
        {/* Bottom-right ambient shading */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
        {/* Composed multi-layer 3D SVG artwork */}
        <span className={`relative z-10 ${dim.svg} drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]`}>
          {renderComposedArtwork(module)}
        </span>
      </span>
    </motion.div>
  );
}
