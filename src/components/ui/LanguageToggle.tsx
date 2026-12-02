import { motion } from 'motion/react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface LanguageToggleProps {
  compact?: boolean;
}

export function LanguageToggle({ compact = false }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-[#1C2128] p-0.5 shrink-0"
    >
      {!compact && <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-[#8B949E] ml-2 mr-1" />}
      {(['en', 'kh'] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`relative px-2 py-1 text-[11px] font-bold tracking-wide rounded-md transition-colors cursor-pointer ${
              active
                ? 'text-white'
                : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-[#F0F6FC]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill-bg"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="absolute inset-0 rounded-md bg-blue-600 shadow-xs"
              />
            )}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
