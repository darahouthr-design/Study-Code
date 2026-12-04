import { useAcademy } from '../../contexts/AcademyContext';

export const APP_LOGO_SRC = '/assets/aistudio/Study_Code_Learning_Badge_e87e3855.png';

interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textClassName?: string;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'w-6 h-6',
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

export function BrandLogo({
  size = 'md',
  showText = true,
  textClassName = '',
  className = '',
}: BrandLogoProps) {
  const { platformSettings } = useAcademy();
  const appName = platformSettings.appName || 'Code Master Academy';

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 min-w-0 ${className}`}>
      <img
        src={APP_LOGO_SRC}
        alt={`${appName} logo`}
        className={`${SIZE_CLASSES[size]} rounded-full object-contain shrink-0 drop-shadow-xs select-none`}
      />
      {showText && (
        <span
          className={`min-w-0 font-bold tracking-tight text-slate-900 dark:text-[#F0F6FC] font-display truncate ${textClassName}`}
        >
          {appName}
        </span>
      )}
    </span>
  );
}
