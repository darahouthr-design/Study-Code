import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

export type Button3DVariant = 'primary' | 'secondary';
export type Button3DSize = 'md' | 'sm' | 'hero';

interface Button3DProps {
  to?: string;
  onClick?: () => void;
  variant?: Button3DVariant;
  size?: Button3DSize;
  fullWidth?: boolean;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const VARIANT_STYLES: Record<
  Button3DVariant,
  {
    pedestal: string;
    face: string;
    sheen: string;
    ring: string;
  }
> = {
  primary: {
    pedestal:
      'bg-gradient-to-r from-blue-900 via-indigo-950 to-cyan-950 shadow-[0_12px_26px_-8px_rgba(37,99,235,0.6)] dark:shadow-[0_12px_28px_-8px_rgba(56,189,248,0.45)]',
    face: 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-600 text-white border-t border-l border-sky-300/75 border-r border-b border-blue-800/50',
    sheen: 'from-transparent via-white/30 to-transparent',
    ring: 'focus-visible:ring-sky-400',
  },
  secondary: {
    pedestal:
      'bg-slate-300 dark:bg-[#05080D] border border-slate-300/80 dark:border-slate-800 shadow-[0_10px_22px_-8px_rgba(15,23,42,0.2)] dark:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.75)]',
    face: 'bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900 border border-slate-200/90 border-t-white dark:from-[#252B35] dark:via-[#1B212A] dark:to-[#131820] dark:text-[#F0F6FC] dark:border-slate-700/80 dark:border-t-slate-500/45',
    sheen: 'from-transparent via-cyan-400/20 dark:via-cyan-400/15 to-transparent',
    ring: 'focus-visible:ring-blue-500',
  },
};

const SIZE_STYLES: Record<
  Button3DSize,
  { outerPad: string; pedestalTop: string; face: string }
> = {
  md: {
    outerPad: 'pb-[4px]',
    pedestalTop: 'top-[4px]',
    face: 'min-h-[44px] px-5 py-2.5 text-sm gap-2.5',
  },
  hero: {
    outerPad: 'pb-[4px]',
    pedestalTop: 'top-[4px]',
    face: 'min-h-[44px] px-2.5 sm:px-5 py-2.5 text-[11.5px] min-[390px]:text-xs sm:text-sm gap-1.5 sm:gap-2.5',
  },
  sm: {
    outerPad: 'pb-[3px]',
    pedestalTop: 'top-[3px]',
    face: 'min-h-[38px] px-4 py-1.5 text-xs gap-2',
  },
};

/**
 * Composed 3D Extruded Tactile Button component.
 * Mirrors Icon3D's physical pedestal + beveled face + specular sheen,
 * animated with spring hover tilt and physical push-down press depth.
 */
export function Button3D({
  to,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  trailingIcon,
  children,
  className = '',
  type = 'button',
}: Button3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const styles = VARIANT_STYLES[variant];
  const s = SIZE_STYLES[size];
  const widthClass = fullWidth ? 'w-full min-w-0' : size === 'hero' ? 'w-full sm:w-auto min-w-0' : '';

  const innerContent = (
    <motion.span
      initial={false}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -2, rotateX: 6, rotateY: variant === 'primary' ? -2 : 2 }
      }
      whileTap={prefersReducedMotion ? { y: 2 } : { y: 3, scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 460, damping: 24 }}
      style={{ transformStyle: 'preserve-3d', perspective: 600 }}
      className={`group relative inline-flex select-none ${s.outerPad} ${widthClass}`}
    >
      {/* Extruded 3D pedestal base */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 ${s.pedestalTop} bottom-0 rounded-xl transition-opacity duration-200 ${styles.pedestal}`}
      />

      {/* Elevated 3D beveled button face */}
      <span
        className={`relative inline-flex items-center justify-center rounded-xl font-semibold whitespace-nowrap overflow-hidden transition-colors duration-200 ${s.face} ${styles.face} ${widthClass}`}
      >
        {/* Top specular edge highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />

        {/* Animated diagonal light sweep */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ x: '-140%' }}
            animate={{ x: ['-140%', '220%'] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              repeatDelay: variant === 'primary' ? (size === 'sm' ? 3.8 : 2.8) : 4.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r ${styles.sheen}`}
          />
        )}

        {/* Bottom ambient inner shade */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 dark:from-black/25 to-transparent"
        />

        {icon && (
          <span className="relative z-10 inline-flex shrink-0 items-center transition-transform duration-200 group-hover:scale-110">
            {icon}
          </span>
        )}
        <span className="relative z-10 truncate">{children}</span>
        {trailingIcon && (
          <span className="relative z-10 inline-flex shrink-0 items-center transition-transform duration-200 group-hover:translate-x-1">
            {trailingIcon}
          </span>
        )}
      </span>
    </motion.span>
  );

  const wrapperClasses = `inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1117] ${styles.ring} ${widthClass} ${className}`;

  if (to) {
    return (
      <Link to={to} className={wrapperClasses}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={wrapperClasses}>
      {innerContent}
    </button>
  );
}
