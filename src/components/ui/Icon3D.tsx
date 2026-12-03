import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

export type Icon3DVariant =
  | 'blue'
  | 'emerald'
  | 'violet'
  | 'amber'
  | 'rose'
  | 'cyan'
  | 'indigo'
  | 'slate';

export type Icon3DSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface Icon3DProps {
  icon: LucideIcon;
  variant?: Icon3DVariant;
  size?: Icon3DSize;
  interactive?: boolean;
  className?: string;
}

const VARIANT_STYLES: Record<
  Icon3DVariant,
  {
    face: string;
    lip: string;
    glow: string;
    rim: string;
  }
> = {
  blue: {
    face: 'from-sky-400 via-blue-500 to-blue-700',
    lip: 'bg-blue-900',
    glow: 'shadow-blue-500/30',
    rim: 'border-sky-300/60',
  },
  emerald: {
    face: 'from-emerald-400 via-emerald-500 to-teal-700',
    lip: 'bg-teal-950',
    glow: 'shadow-emerald-500/30',
    rim: 'border-emerald-200/60',
  },
  violet: {
    face: 'from-fuchsia-400 via-violet-500 to-purple-700',
    lip: 'bg-purple-950',
    glow: 'shadow-violet-500/30',
    rim: 'border-violet-200/60',
  },
  amber: {
    face: 'from-amber-300 via-amber-500 to-orange-700',
    lip: 'bg-orange-950',
    glow: 'shadow-amber-500/30',
    rim: 'border-amber-200/70',
  },
  rose: {
    face: 'from-rose-400 via-rose-500 to-pink-700',
    lip: 'bg-rose-950',
    glow: 'shadow-rose-500/30',
    rim: 'border-rose-200/60',
  },
  cyan: {
    face: 'from-cyan-300 via-cyan-500 to-sky-700',
    lip: 'bg-sky-950',
    glow: 'shadow-cyan-500/30',
    rim: 'border-cyan-200/60',
  },
  indigo: {
    face: 'from-indigo-400 via-indigo-500 to-blue-800',
    lip: 'bg-indigo-950',
    glow: 'shadow-indigo-500/30',
    rim: 'border-indigo-200/60',
  },
  slate: {
    face: 'from-slate-500 via-slate-600 to-slate-800',
    lip: 'bg-slate-950',
    glow: 'shadow-slate-500/25',
    rim: 'border-slate-300/40',
  },
};

const SIZE_STYLES: Record<
  Icon3DSize,
  { box: string; icon: string; radius: string; offset: string }
> = {
  xs: { box: 'w-7 h-7', icon: 'w-3.5 h-3.5', radius: 'rounded-lg', offset: 'translate-y-[2px]' },
  sm: { box: 'w-9 h-9', icon: 'w-4 h-4', radius: 'rounded-xl', offset: 'translate-y-[3px]' },
  md: { box: 'w-11 h-11', icon: 'w-5 h-5', radius: 'rounded-xl', offset: 'translate-y-[3.5px]' },
  lg: { box: 'w-13 h-13', icon: 'w-6 h-6', radius: 'rounded-2xl', offset: 'translate-y-[4px]' },
  xl: { box: 'w-16 h-16', icon: 'w-7 h-7', radius: 'rounded-2xl', offset: 'translate-y-[5px]' },
};

/**
 * Composed 3D Isometric/Extruded Icon component.
 * Combines an extruded 3D pedestal base, directional bevel gradient,
 * glass specular reflection, and floating foreground glyph.
 */
export function Icon3D({
  icon: Icon,
  variant = 'blue',
  size = 'md',
  interactive = true,
  className = '',
}: Icon3DProps) {
  const v = VARIANT_STYLES[variant];
  const s = SIZE_STYLES[size];

  return (
    <motion.div
      whileHover={interactive ? { y: -3, rotateX: 8, rotateY: -8, scale: 1.06 } : undefined}
      whileTap={interactive ? { y: 1, scale: 0.94 } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      style={{ transformStyle: 'preserve-3d', perspective: 500 }}
      className={`relative inline-flex shrink-0 select-none ${s.box} ${className}`}
      aria-hidden="true"
    >
      {/* Extruded 3D bottom lip / pedestal */}
      <span
        className={`absolute inset-0 ${s.radius} ${v.lip} ${s.offset} opacity-90 shadow-lg ${v.glow}`}
      />
      {/* Main 3D gradient cube face with beveled inner rim */}
      <span
        className={`relative w-full h-full ${s.radius} bg-gradient-to-br ${v.face} border-t border-l ${v.rim} flex items-center justify-center overflow-hidden shadow-inner`}
      >
        {/* Top-left glass specular reflection */}
        <span className="pointer-events-none absolute -top-2 -left-2 w-3/4 h-1/2 rounded-full bg-white/30 blur-[2px] -rotate-12" />
        {/* Bottom-right subtle ambient occlusion */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
        {/* Foreground glyph with 3D drop shadow */}
        <Icon className={`${s.icon} text-white relative z-10 drop-shadow-[0_2px_3px_rgba(0,0,0,0.45)]`} />
      </span>
    </motion.div>
  );
}
