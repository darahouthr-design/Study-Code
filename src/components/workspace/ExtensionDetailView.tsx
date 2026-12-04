import React, { useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Download,
  Palette,
  Power,
  Star,
  Terminal,
  Trash2,
} from 'lucide-react';
import type { VscodeExtension } from '../../data/vscodeExtensions';
import { useLanguage } from '../../contexts/LanguageContext';

interface ExtensionDetailViewProps {
  extension: VscodeExtension;
  isInstalled: boolean;
  isDisabled: boolean;
  activeColorThemeId?: string;
  activeIconThemeId?: string;
  onInstall: (extId: string) => void;
  onUninstall: (extId: string) => void;
  onToggleDisable: (extId: string) => void;
  onApplyColorTheme: (themeId: string) => void;
  onApplyIconTheme: (extId: string) => void;
}

type DetailTab = 'details' | 'features' | 'changelog';

export function ExtensionDetailView({
  extension,
  isInstalled,
  isDisabled,
  activeColorThemeId,
  activeIconThemeId,
  onInstall,
  onUninstall,
  onToggleDisable,
  onApplyColorTheme,
  onApplyIconTheme,
}: ExtensionDetailViewProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<DetailTab>('details');

  const isThemeActive =
    Boolean(extension.themeSpec && activeColorThemeId === extension.themeSpec.id && !isDisabled);
  const isIconActive =
    Boolean(extension.isIconTheme && activeIconThemeId === extension.id && !isDisabled);

  return (
    <div className="h-full overflow-y-auto bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC]">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div
            className="w-20 h-20 rounded-xl flex items-center justify-center text-2xl font-bold font-mono shrink-0 border border-white/10 shadow-sm"
            style={{ backgroundColor: extension.iconBg, color: extension.iconText }}
          >
            {extension.shortTag}
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold tracking-tight">{extension.displayName}</h2>
              <span className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 tabular-nums">
                v{extension.version}
              </span>
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-blue-600/10 text-blue-500">
                {extension.category}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-[#8B949E] tabular-nums">
              <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                {extension.publisher}
                {extension.verifiedPublisher && (
                  <BadgeCheck className="w-3.5 h-3.5 text-blue-500" />
                )}
              </span>
              <span className="font-mono text-[11px]">{extension.id}</span>
              <span className="inline-flex items-center gap-1">
                <Download className="w-3.5 h-3.5" />
                {extension.downloads}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {extension.rating} ({extension.ratingCount})
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 pt-1">
              {lang === 'kh' ? extension.descriptionKh : extension.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {!isInstalled ? (
                <button
                  type="button"
                  onClick={() => onInstall(extension.id)}
                  className="px-4 py-1.5 text-xs font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
                >
                  {t('ws.install')}
                </button>
              ) : (
                <>
                  {extension.themeSpec && !isDisabled && (
                    <button
                      type="button"
                      onClick={() => onApplyColorTheme(extension.themeSpec!.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                        isThemeActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <Palette className="w-3.5 h-3.5" />
                      {isThemeActive ? t('ws.themeActive') : t('ws.setColorTheme')}
                    </button>
                  )}

                  {extension.isIconTheme && !isDisabled && (
                    <button
                      type="button"
                      onClick={() => onApplyIconTheme(extension.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
                        isIconActive
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isIconActive ? t('ws.iconThemeActive') : t('ws.setIconTheme')}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleDisable(extension.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border whitespace-nowrap shrink-0 ${
                      isDisabled
                        ? 'border-emerald-500 text-emerald-500 hover:bg-emerald-500/10'
                        : 'border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    {isDisabled ? t('ws.enable') : t('ws.disable')}
                  </button>

                  <button
                    type="button"
                    onClick={() => onUninstall(extension.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-rose-500/40 text-rose-500 hover:bg-rose-500/10 whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t('ws.uninstall')}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
          {(
            [
              { id: 'details', label: t('ws.extDetails') },
              { id: 'features', label: t('ws.extFeatures') },
              { id: 'changelog', label: t('ws.extChangelog') },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-500'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        {activeTab === 'details' && (
          <div className="space-y-5">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161B22] space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                {t('ws.extOverview')}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-200">{extension.description}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{extension.descriptionKh}</p>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                {t('ws.extCapabilities')}
              </h3>
              <ul className="space-y-2">
                {extension.readmeHighlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {extension.themeSpec && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                  Syntax Color Palette
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {Object.entries(extension.themeSpec.tokenColors).map(([token, hex]) => (
                    <div
                      key={token}
                      className="flex items-center gap-2 p-2 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161B22] text-xs"
                    >
                      <span
                        className="w-4 h-4 rounded shrink-0 border border-white/20"
                        style={{ backgroundColor: `#${hex}` }}
                      />
                      <span className="capitalize truncate">{token}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161B22] space-y-2">
              <h4 className="font-bold text-slate-600 dark:text-[#8B949E] uppercase">
                Commands & Integrations
              </h4>
              {extension.contributions.commands && extension.contributions.commands.length > 0 ? (
                <ul className="space-y-1.5 font-mono">
                  {extension.contributions.commands.map((c) => (
                    <li key={c} className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <Terminal className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-500">Runs automatically inside the Monaco editor.</p>
              )}
            </div>

            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161B22] space-y-2">
              <h4 className="font-bold text-slate-600 dark:text-[#8B949E] uppercase">
                Languages & Snippets
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {(extension.contributions.languages || ['all']).map((lang) => (
                  <span
                    key={lang}
                    className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono"
                  >
                    {lang}
                  </span>
                ))}
              </div>
              {extension.contributions.snippetsCount && (
                <p className="text-slate-500 pt-1 tabular-nums">
                  Provides {extension.contributions.snippetsCount}+ interactive snippets.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'changelog' && (
          <div className="space-y-3">
            {extension.changelog.map((entry) => (
              <div
                key={entry.version}
                className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#161B22] space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-blue-500">v{entry.version}</span>
                  <span className="text-slate-500 font-mono tabular-nums">{entry.date}</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">{entry.notes}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
