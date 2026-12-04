import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  Download,
  Palette,
  Power,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  VSCODE_EXTENSIONS_CATALOG,
  type ExtensionCategory,
  type VscodeExtension,
} from '../../data/vscodeExtensions';
import { useLanguage } from '../../contexts/LanguageContext';

interface ExtensionsSidebarProps {
  installedIds: string[];
  disabledIds: string[];
  activeColorThemeId?: string;
  activeIconThemeId?: string;
  onInstall: (extId: string) => void;
  onUninstall: (extId: string) => void;
  onToggleDisable: (extId: string) => void;
  onApplyColorTheme: (themeId: string) => void;
  onApplyIconTheme: (extId: string) => void;
  onOpenExtension: (extId: string) => void;
}

type FilterTab = 'All' | 'Installed' | ExtensionCategory;

const FILTER_TABS: FilterTab[] = [
  'All',
  'Installed',
  'Themes',
  'Web',
  'Languages',
  'Formatters',
  'Linters',
  'Snippets',
  'Productivity',
];

export function ExtensionsSidebar({
  installedIds,
  disabledIds,
  activeColorThemeId,
  activeIconThemeId,
  onInstall,
  onUninstall,
  onToggleDisable,
  onApplyColorTheme,
  onApplyIconTheme,
  onOpenExtension,
}: ExtensionsSidebarProps) {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [filterTab, setFilterTab] = useState<FilterTab>('All');
  const [showInstalledSection, setShowInstalledSection] = useState(true);
  const [showMarketplaceSection, setShowMarketplaceSection] = useState(true);

  const installedSet = useMemo(() => new Set(installedIds), [installedIds]);
  const disabledSet = useMemo(() => new Set(disabledIds), [disabledIds]);

  const filteredExtensions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VSCODE_EXTENSIONS_CATALOG.filter((ext) => {
      if (filterTab === 'Installed' && !installedSet.has(ext.id)) return false;
      if (filterTab !== 'All' && filterTab !== 'Installed' && ext.category !== filterTab) {
        return false;
      }
      if (!q) return true;
      return (
        ext.displayName.toLowerCase().includes(q) ||
        ext.id.toLowerCase().includes(q) ||
        ext.publisher.toLowerCase().includes(q) ||
        ext.description.toLowerCase().includes(q) ||
        ext.descriptionKh.toLowerCase().includes(q) ||
        ext.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [query, filterTab, installedSet]);

  const installedList = useMemo(
    () => filteredExtensions.filter((ext) => installedSet.has(ext.id)),
    [filteredExtensions, installedSet]
  );

  const marketplaceList = useMemo(
    () => filteredExtensions.filter((ext) => !installedSet.has(ext.id)),
    [filteredExtensions, installedSet]
  );

  const renderExtensionRow = (ext: VscodeExtension) => {
    const isInstalled = installedSet.has(ext.id);
    const isDisabled = disabledSet.has(ext.id);
    const isThemeActive =
      Boolean(ext.themeSpec && activeColorThemeId === ext.themeSpec.id && !isDisabled);
    const isIconActive =
      Boolean(ext.isIconTheme && activeIconThemeId === ext.id && !isDisabled);

    return (
      <div
        key={ext.id}
        onClick={() => onOpenExtension(ext.id)}
        className="group px-2.5 py-2 border-b border-slate-200/70 dark:border-slate-800/70 hover:bg-slate-100/80 dark:hover:bg-[#1C2128] cursor-pointer transition-colors"
      >
        <div className="flex items-start gap-2.5">
          <div
            className="w-9 h-9 rounded-md flex items-center justify-center text-[11px] font-bold font-mono shrink-0 border border-white/10"
            style={{ backgroundColor: ext.iconBg, color: ext.iconText }}
          >
            {ext.shortTag}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-xs font-semibold truncate text-slate-900 dark:text-[#F0F6FC]">
                  {ext.displayName}
                </span>
                {ext.verifiedPublisher && (
                  <BadgeCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                )}
              </div>
              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 shrink-0 tabular-nums">
                v{ext.version}
              </span>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-[#8B949E] line-clamp-1 mt-0.5">
              {lang === 'kh' ? ext.descriptionKh : ext.description}
            </p>

            <div className="mt-1.5 flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-[#8B949E] min-w-0 truncate tabular-nums">
                <span className="truncate">{ext.publisher}</span>
                <span className="inline-flex items-center gap-0.5 shrink-0">
                  <Download className="w-2.5 h-2.5" />
                  {ext.downloads}
                </span>
                <span className="inline-flex items-center gap-0.5 shrink-0">
                  <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                  {ext.rating}
                </span>
              </div>

              <div
                className="flex items-center gap-1 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                {!isInstalled ? (
                  <button
                    type="button"
                    onClick={() => onInstall(ext.id)}
                    className="px-2 py-0.5 text-[11px] font-semibold rounded bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
                  >
                    {t('ws.install')}
                  </button>
                ) : (
                  <>
                    {ext.themeSpec && !isDisabled && (
                      <button
                        type="button"
                        onClick={() => onApplyColorTheme(ext.themeSpec!.id)}
                        title={t('ws.setColorTheme')}
                        className={`px-1.5 py-0.5 text-[10px] font-semibold rounded whitespace-nowrap shrink-0 inline-flex items-center gap-1 ${
                          isThemeActive
                            ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white'
                        }`}
                      >
                        <Palette className="w-2.5 h-2.5" />
                        {isThemeActive ? t('ws.active') : t('ws.use')}
                      </button>
                    )}
                    {ext.isIconTheme && !isDisabled && (
                      <button
                        type="button"
                        onClick={() => onApplyIconTheme(ext.id)}
                        className={`px-1.5 py-0.5 text-[10px] font-semibold rounded whitespace-nowrap shrink-0 ${
                          isIconActive
                            ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/40'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-blue-600 hover:text-white'
                        }`}
                      >
                        {isIconActive ? t('ws.active') : t('ws.use')}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleDisable(ext.id)}
                      title={isDisabled ? t('ws.enable') : t('ws.disable')}
                      className={`p-1 rounded border text-[10px] shrink-0 ${
                        isDisabled
                          ? 'border-amber-500/40 text-amber-400 bg-amber-500/10'
                          : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:text-white hover:bg-slate-700'
                      }`}
                    >
                      <Power className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onUninstall(ext.id)}
                      title={t('ws.uninstall')}
                      className="p-1 rounded border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-rose-400 hover:border-rose-500/40 shrink-0"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]">
          {t('ws.extensionsMarketplace')}
        </span>
        <span className="text-[11px] font-mono text-blue-500 tabular-nums">
          {installedIds.length}/{VSCODE_EXTENSIONS_CATALOG.length}
        </span>
      </div>

      {/* Search Box */}
      <div className="p-2 border-b border-slate-200 dark:border-slate-800 space-y-2">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('ws.searchExtensions')}
            className="w-full pl-8 pr-7 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC] focus:outline-none focus:border-blue-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2 text-slate-400 hover:text-slate-200"
              aria-label="Clear extension search"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterTab(tab)}
              className={`px-2 py-1 text-[10px] font-semibold rounded whitespace-nowrap shrink-0 transition-colors ${
                filterTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-[#0D1117] text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Extensions Lists */}
      <div className="flex-1 overflow-y-auto">
        {installedList.length > 0 && (
          <div>
            <button
              type="button"
              onClick={() => setShowInstalledSection((v) => !v)}
              className="w-full px-2.5 py-1.5 bg-slate-100/80 dark:bg-[#0D1117]/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]"
            >
              <span className="inline-flex items-center gap-1">
                {showInstalledSection ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
                {t('ws.installed')}
              </span>
              <span className="font-mono tabular-nums">{installedList.length}</span>
            </button>
            {showInstalledSection && installedList.map(renderExtensionRow)}
          </div>
        )}

        {marketplaceList.length > 0 && (
          <div>
            <button
              type="button"
              onClick={() => setShowMarketplaceSection((v) => !v)}
              className="w-full px-2.5 py-1.5 bg-slate-100/80 dark:bg-[#0D1117]/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-[#8B949E]"
            >
              <span className="inline-flex items-center gap-1">
                {showMarketplaceSection ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
                {t('ws.marketplace')}
              </span>
              <span className="font-mono tabular-nums">{marketplaceList.length}</span>
            </button>
            {showMarketplaceSection && marketplaceList.map(renderExtensionRow)}
          </div>
        )}

        {filteredExtensions.length === 0 && (
          <div className="p-6 text-center text-xs text-slate-500 dark:text-[#8B949E]">
            {t('ws.noExtensionsMatch')}
          </div>
        )}
      </div>
    </div>
  );
}
