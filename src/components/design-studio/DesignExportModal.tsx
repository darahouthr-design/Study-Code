import React, { useEffect, useMemo, useState } from 'react';
import JSZip from 'jszip';
import {
  Check,
  Code2,
  Download,
  FileArchive,
  FileCode,
  FileJson,
  Image as ImageIcon,
  Layers,
  X,
} from 'lucide-react';
import {
  exportFrameToHtml,
  exportFrameToStandaloneHtml,
  exportFrameToSvg,
  exportNodeToCss,
  exportNodeToFlutter,
  exportNodeToSvg,
} from '../../data/designTemplates';
import { useLanguage } from '../../contexts/LanguageContext';
import type { DesignDocument, DesignNode } from '../../types/designStudio';

export type ExportScope = 'frame' | 'selected' | 'all-frames';
export type ExportFormat =
  | 'png'
  | 'jpg'
  | 'svg'
  | 'html'
  | 'css'
  | 'flutter'
  | 'zip'
  | 'fig-json';

interface DesignExportModalProps {
  open: boolean;
  onClose: () => void;
  designDoc: DesignDocument;
  pageNodes: DesignNode[];
  pageFrames: DesignNode[];
  selectedNode: DesignNode | null;
  defaultFrameId?: string | null;
  onExportSuccess?: (filename: string) => void;
}

function slugify(name: string): string {
  const clean = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean || 'ux-ui-design';
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function svgStringToRasterBlob(
  svgMarkup: string,
  width: number,
  height: number,
  scale: number,
  mimeType: 'image/png' | 'image/jpeg'
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new window.Image();

    img.onload = () => {
      try {
        const outW = Math.max(8, Math.round(width * scale));
        const outH = Math.max(8, Math.round(height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas context unavailable'));
          return;
        }
        if (mimeType === 'image/jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, outW, outH);
        }
        ctx.drawImage(img, 0, 0, outW, outH);
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url);
            if (blob) resolve(blob);
            else reject(new Error('Failed to encode raster image'));
          },
          mimeType,
          mimeType === 'image/jpeg' ? 0.94 : undefined
        );
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to render SVG for export'));
    };

    img.src = url;
  });
}

export function DesignExportModal({
  open,
  onClose,
  designDoc,
  pageNodes,
  pageFrames,
  selectedNode,
  defaultFrameId,
  onExportSuccess,
}: DesignExportModalProps) {
  const { t, lang } = useLanguage();
  const [scope, setScope] = useState<ExportScope>('frame');
  const [targetFrameId, setTargetFrameId] = useState<string>('');
  const [format, setFormat] = useState<ExportFormat>('png');
  const [scale, setScale] = useState<1 | 2 | 3>(2);
  const [exporting, setExporting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    const preferred =
      (defaultFrameId && pageFrames.some((f) => f.id === defaultFrameId) && defaultFrameId) ||
      pageFrames[0]?.id ||
      '';
    setTargetFrameId(preferred);
    if (!preferred && selectedNode) {
      setScope('selected');
    } else {
      setScope('frame');
    }
  }, [open, defaultFrameId, pageFrames, selectedNode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeFrame = useMemo(
    () => pageFrames.find((f) => f.id === targetFrameId) || pageFrames[0] || null,
    [pageFrames, targetFrameId]
  );

  const previewNode = useMemo(() => {
    if (scope === 'selected' && selectedNode) {
      return selectedNode;
    }
    return activeFrame || selectedNode || null;
  }, [scope, selectedNode, activeFrame]);

  const previewSvg = useMemo(() => {
    if (!previewNode) return '';
    if (previewNode.type === 'frame') {
      return exportFrameToSvg(previewNode, pageNodes);
    }
    return exportNodeToSvg(previewNode);
  }, [previewNode, pageNodes]);

  const previewDataUrl = useMemo(() => {
    if (!previewSvg) return '';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(previewSvg)}`;
  }, [previewSvg]);

  if (!open) return null;

  const isAllFramesScope = scope === 'all-frames';
  const effectiveFormat: ExportFormat = isAllFramesScope && format !== 'fig-json' ? 'zip' : format;

  const baseName =
    scope === 'all-frames'
      ? slugify(designDoc.title)
      : slugify(previewNode?.name || designDoc.title);

  const outputPixelW = previewNode ? Math.round(previewNode.width * scale) : 0;
  const outputPixelH = previewNode ? Math.round(previewNode.height * scale) : 0;

  const handleDownload = async () => {
    setErrorMsg(null);
    setExporting(true);

    try {
      if (effectiveFormat === 'fig-json') {
        const json = JSON.stringify(designDoc, null, 2);
        const filename = `${slugify(designDoc.title)}.fig.json`;
        triggerBlobDownload(new Blob([json], { type: 'application/json' }), filename);
        onExportSuccess?.(filename);
        onClose();
        return;
      }

      if (scope === 'all-frames' || effectiveFormat === 'zip') {
        const zip = new JSZip();
        const framesToPack =
          scope === 'all-frames'
            ? pageFrames
            : activeFrame
            ? [activeFrame]
            : [];

        if (framesToPack.length === 0 && previewNode) {
          const svg = exportNodeToSvg(previewNode);
          zip.file(`${baseName}.svg`, svg);
          const pngBlob = await svgStringToRasterBlob(
            svg,
            previewNode.width,
            previewNode.height,
            scale,
            'image/png'
          );
          zip.file(`${baseName}@${scale}x.png`, pngBlob);
          zip.file(`${baseName}.css`, exportNodeToCss(previewNode));
        } else {
          for (let i = 0; i < framesToPack.length; i++) {
            const frame = framesToPack[i];
            const folderPrefix =
              framesToPack.length > 1
                ? `${String(i + 1).padStart(2, '0')}-${slugify(frame.name)}/`
                : '';
            const frameBase = slugify(frame.name);
            const svg = exportFrameToSvg(frame, pageNodes);
            const html = exportFrameToStandaloneHtml(frame, pageNodes);
            const childrenCss = [
              exportNodeToCss(frame),
              ...pageNodes
                .filter((n) => n.parentId === frame.id && n.visible)
                .map((n) => exportNodeToCss(n)),
            ].join('\n\n');

            zip.file(`${folderPrefix}${frameBase}.svg`, svg);
            zip.file(`${folderPrefix}${frameBase}.html`, html);
            zip.file(`${folderPrefix}${frameBase}.css`, childrenCss);

            const pngBlob = await svgStringToRasterBlob(
              svg,
              frame.width,
              frame.height,
              scale,
              'image/png'
            );
            zip.file(`${folderPrefix}${frameBase}@${scale}x.png`, pngBlob);
          }
        }

        zip.file(`${slugify(designDoc.title)}.fig.json`, JSON.stringify(designDoc, null, 2));
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const filename = `${baseName}-ux-ui-bundle.zip`;
        triggerBlobDownload(zipBlob, filename);
        onExportSuccess?.(filename);
        onClose();
        return;
      }

      if (!previewNode) {
        setErrorMsg(
          lang === 'kh'
            ? 'សូមជ្រើសរើស Frame ឬ Layer ជាមុនសិន។'
            : 'Please create or select a Frame or Layer first.'
        );
        return;
      }

      if (effectiveFormat === 'png' || effectiveFormat === 'jpg') {
        const mime = effectiveFormat === 'png' ? 'image/png' : 'image/jpeg';
        const blob = await svgStringToRasterBlob(
          previewSvg,
          previewNode.width,
          previewNode.height,
          scale,
          mime
        );
        const scaleSuffix = scale > 1 ? `@${scale}x` : '';
        const filename = `${baseName}${scaleSuffix}.${effectiveFormat}`;
        triggerBlobDownload(blob, filename);
        onExportSuccess?.(filename);
        onClose();
        return;
      }

      if (effectiveFormat === 'svg') {
        const filename = `${baseName}.svg`;
        triggerBlobDownload(
          new Blob([previewSvg], { type: 'image/svg+xml;charset=utf-8' }),
          filename
        );
        onExportSuccess?.(filename);
        onClose();
        return;
      }

      if (effectiveFormat === 'html') {
        const frameTarget =
          previewNode.type === 'frame'
            ? previewNode
            : activeFrame || previewNode;
        const htmlDoc =
          frameTarget.type === 'frame'
            ? exportFrameToStandaloneHtml(frameTarget, pageNodes)
            : `<!DOCTYPE html><html><body style="padding:24px;">${exportFrameToHtml(
                frameTarget,
                pageNodes
              )}</body></html>`;
        const filename = `${baseName}.html`;
        triggerBlobDownload(new Blob([htmlDoc], { type: 'text/html;charset=utf-8' }), filename);
        onExportSuccess?.(filename);
        onClose();
        return;
      }

      if (effectiveFormat === 'css') {
        const cssContent =
          previewNode.type === 'frame'
            ? [
                exportNodeToCss(previewNode),
                ...pageNodes
                  .filter((n) => n.parentId === previewNode.id && n.visible)
                  .map((n) => exportNodeToCss(n)),
              ].join('\n\n')
            : exportNodeToCss(previewNode);
        const filename = `${baseName}.css`;
        triggerBlobDownload(new Blob([cssContent], { type: 'text/css;charset=utf-8' }), filename);
        onExportSuccess?.(filename);
        onClose();
        return;
      }

      if (effectiveFormat === 'flutter') {
        const dartCode =
          previewNode.type === 'frame'
            ? [
                `// Flutter UI Widget exported from ${previewNode.name}`,
                exportNodeToFlutter(previewNode),
                ...pageNodes
                  .filter((n) => n.parentId === previewNode.id && n.visible)
                  .map((n) => `// Layer: ${n.name}\n${exportNodeToFlutter(n)}`),
              ].join('\n\n')
            : exportNodeToFlutter(previewNode);
        const filename = `${baseName.replace(/-/g, '_')}.dart`;
        triggerBlobDownload(new Blob([dartCode], { type: 'text/plain;charset=utf-8' }), filename);
        onExportSuccess?.(filename);
        onClose();
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Export failed');
    } finally {
      setExporting(false);
    }
  };

  const formatOptions: Array<{
    id: ExportFormat;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'png',
      label: 'PNG Image',
      desc: 'Crisp raster UI screenshot',
      icon: ImageIcon,
    },
    {
      id: 'jpg',
      label: 'JPG Image',
      desc: 'Compact shareable preview',
      icon: ImageIcon,
    },
    {
      id: 'svg',
      label: 'SVG Vector',
      desc: 'Lossless Figma vector file',
      icon: Layers,
    },
    {
      id: 'html',
      label: 'HTML5 Page',
      desc: 'Standalone runnable web UI',
      icon: Code2,
    },
    {
      id: 'css',
      label: 'CSS Styles',
      desc: 'Production stylesheet tokens',
      icon: FileCode,
    },
    {
      id: 'flutter',
      label: 'Flutter Dart',
      desc: 'Widget code for mobile',
      icon: FileCode,
    },
    {
      id: 'zip',
      label: 'Full UI Kit (ZIP)',
      desc: 'PNG + SVG + HTML + CSS + JSON',
      icon: FileArchive,
    },
    {
      id: 'fig-json',
      label: 'Source (.fig.json)',
      desc: 'Editable studio file',
      icon: FileJson,
    },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-white dark:bg-[#161B22] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="h-14 px-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white truncate">
              {t('design.exportTitle')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#8B949E] truncate">
              {designDoc.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1C2128]"
            aria-label={t('common.close')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
          {/* Left: Live Export Preview Stage */}
          <div className="md:col-span-5 p-5 bg-slate-50 dark:bg-[#0D1117] flex flex-col items-center justify-center gap-3 min-h-[260px]">
            {previewDataUrl ? (
              <div className="w-full max-w-[260px] max-h-[320px] flex items-center justify-center p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22]">
                <img
                  src={previewDataUrl}
                  alt={previewNode?.name || 'UX/UI export preview'}
                  className="max-w-full max-h-[280px] object-contain rounded-md"
                />
              </div>
            ) : (
              <div className="text-center p-6 text-xs text-slate-500">
                No visual frame available on this page yet.
              </div>
            )}

            {previewNode && (
              <div className="text-center space-y-0.5">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {scope === 'all-frames'
                    ? `${pageFrames.length} Frame(s) in Page`
                    : previewNode.name}
                </p>
                <p className="text-xs font-mono tabular-nums text-slate-500 dark:text-[#8B949E]">
                  {effectiveFormat === 'png' || effectiveFormat === 'jpg'
                    ? `${outputPixelW} × ${outputPixelH} px (@${scale}x)`
                    : `${Math.round(previewNode.width)} × ${Math.round(previewNode.height)} px`}
                </p>
              </div>
            )}
          </div>

          {/* Right: Standard Export Settings */}
          <div className="md:col-span-7 p-5 space-y-5">
            {/* Scope Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('design.exportScope')}
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setScope('frame')}
                  disabled={pageFrames.length === 0}
                  className={`h-8 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors disabled:opacity-40 ${
                    scope === 'frame'
                      ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-[#8B949E]'
                  }`}
                >
                  {t('design.scopeFrame')}
                </button>
                <button
                  type="button"
                  onClick={() => setScope('selected')}
                  disabled={!selectedNode}
                  className={`h-8 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors disabled:opacity-40 ${
                    scope === 'selected'
                      ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-[#8B949E]'
                  }`}
                >
                  {t('design.scopeLayer')}
                </button>
                <button
                  type="button"
                  onClick={() => setScope('all-frames')}
                  disabled={pageFrames.length === 0}
                  className={`h-8 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors disabled:opacity-40 ${
                    scope === 'all-frames'
                      ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-[#8B949E]'
                  }`}
                >
                  {t('design.scopeAllFrames')}
                </button>
              </div>

              {scope === 'frame' && pageFrames.length > 0 && (
                <select
                  value={activeFrame?.id || ''}
                  onChange={(e) => setTargetFrameId(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-blue-500"
                >
                  {pageFrames.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({Math.round(f.width)} × {Math.round(f.height)})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Format Grid */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t('design.exportFormat')}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {formatOptions.map((opt) => {
                  const Icon = opt.icon;
                  const disabled = isAllFramesScope && opt.id !== 'zip' && opt.id !== 'fig-json';
                  const active = effectiveFormat === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => setFormat(opt.id)}
                      className={`p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition-colors disabled:opacity-35 ${
                        active
                          ? 'border-blue-600 bg-blue-600/8 dark:bg-blue-500/12'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {opt.label}
                          </span>
                          {active && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-[#8B949E] truncate">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Resolution Scale Selector for Raster & ZIP */}
            {(effectiveFormat === 'png' ||
              effectiveFormat === 'jpg' ||
              effectiveFormat === 'zip') && (
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('design.exportScale')}
                </span>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                  {([1, 2, 3] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setScale(s)}
                      className={`h-7 px-3 rounded-md text-xs font-mono font-semibold tabular-nums transition-colors ${
                        scale === s
                          ? 'bg-white dark:bg-[#1C2128] text-blue-600 dark:text-blue-400 shadow-xs'
                          : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{errorMsg}</p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="h-14 px-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0 bg-slate-50/70 dark:bg-[#0D1117]/60">
          <span className="text-xs text-slate-500 dark:text-[#8B949E] font-mono truncate">
            {baseName}
            {effectiveFormat === 'zip'
              ? '-ux-ui-bundle.zip'
              : effectiveFormat === 'fig-json'
              ? '.fig.json'
              : effectiveFormat === 'flutter'
              ? '.dart'
              : `${
                  (effectiveFormat === 'png' || effectiveFormat === 'jpg') && scale > 1
                    ? `@${scale}x`
                    : ''
                }.${effectiveFormat}`}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-[#1C2128] whitespace-nowrap"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={exporting}
              className="h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {exporting ? t('common.loading') : t('design.downloadNow')}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
