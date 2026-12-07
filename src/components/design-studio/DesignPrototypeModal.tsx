import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  MousePointerClick,
  RotateCcw,
  X,
} from 'lucide-react';
import type { DesignNode, PrototypeTransition } from '../../types/designStudio';

interface DesignPrototypeModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  frames: DesignNode[];
  allNodes: DesignNode[];
  initialFrameId?: string | null;
}

export function DesignPrototypeModal({
  open,
  onClose,
  title,
  frames,
  allNodes,
  initialFrameId,
}: DesignPrototypeModalProps) {
  const [activeFrameId, setActiveFrameId] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);
  const [transition, setTransition] = useState<PrototypeTransition>('dissolve');
  const [showHotspots, setShowHotspots] = useState(true);
  const [flashHotspots, setFlashHotspots] = useState(false);

  useEffect(() => {
    if (!open) return;
    const fallbackId =
      (initialFrameId && frames.some((f) => f.id === initialFrameId) && initialFrameId) ||
      frames[0]?.id ||
      '';
    setActiveFrameId(fallbackId);
    setHistory(fallbackId ? [fallbackId] : []);
  }, [open, initialFrameId, frames]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeFrame = useMemo(
    () => frames.find((f) => f.id === activeFrameId) || frames[0] || null,
    [frames, activeFrameId]
  );

  const frameChildren = useMemo(() => {
    if (!activeFrame) return [];
    return allNodes.filter((n) => n.parentId === activeFrame.id && n.visible);
  }, [activeFrame, allNodes]);

  if (!open) return null;

  const navigateToFrame = (targetId: string, trans: PrototypeTransition = 'dissolve') => {
    if (!frames.some((f) => f.id === targetId)) return;
    setTransition(trans);
    setActiveFrameId(targetId);
    setHistory((prev) => [...prev, targetId]);
  };

  const handleBack = () => {
    if (history.length <= 1) return;
    const nextHistory = history.slice(0, -1);
    setTransition('dissolve');
    setHistory(nextHistory);
    setActiveFrameId(nextHistory[nextHistory.length - 1]);
  };

  const handleRestart = () => {
    const startId =
      (initialFrameId && frames.some((f) => f.id === initialFrameId) && initialFrameId) ||
      frames[0]?.id ||
      '';
    setTransition('instant');
    setActiveFrameId(startId);
    setHistory(startId ? [startId] : []);
  };

  const activeIndex = activeFrame ? frames.findIndex((f) => f.id === activeFrame.id) : 0;

  const triggerHotspotHint = () => {
    setFlashHotspots(true);
    window.setTimeout(() => setFlashHotspots(false), 600);
  };

  const getScaleFactor = (frame: DesignNode) => {
    const maxW = Math.min(window.innerWidth - 64, 980);
    const maxH = Math.max(360, window.innerHeight - 170);
    const ratio = Math.min(maxW / Math.max(1, frame.width), maxH / Math.max(1, frame.height), 1);
    return Number(ratio.toFixed(3));
  };

  const scale = activeFrame ? getScaleFactor(activeFrame) : 1;

  const motionProps =
    transition === 'instant'
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 }, transition: { duration: 0.01 } }
      : transition === 'slide-left'
      ? {
          initial: { opacity: 0.4, x: 36 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0.4, x: -36 },
          transition: { duration: 0.22 },
        }
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.2 },
        };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="h-14 px-4 sm:px-6 border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={handleBack}
            disabled={history.length <= 1}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-35 disabled:pointer-events-none transition-colors"
            title="Back to previous frame"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{title}</p>
            <p className="text-xs text-slate-400 truncate">
              {activeFrame ? activeFrame.name : 'No frames available'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {frames.length > 0 && (
            <select
              value={activeFrame?.id || ''}
              onChange={(e) => navigateToFrame(e.target.value, 'dissolve')}
              className="hidden sm:block h-8 px-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            >
              {frames.map((f, idx) => (
                <option key={f.id} value={f.id}>
                  {idx + 1}. {f.name}
                </option>
              ))}
            </select>
          )}

          <button
            type="button"
            onClick={() => setShowHotspots((v) => !v)}
            className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-xs font-medium transition-colors ${
              showHotspots
                ? 'bg-blue-600/20 border-blue-500/50 text-blue-300'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
            title="Highlight interactive hotspots"
          >
            <MousePointerClick className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Hotspots</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
            title="Restart flow (R)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Restart</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>
      </header>

      {/* Main Device Viewport */}
      <div
        onClick={triggerHotspotHint}
        className="flex-1 overflow-auto flex items-center justify-center p-6 select-none"
      >
        {!activeFrame ? (
          <div className="max-w-md text-center p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <p className="text-base font-semibold text-white mb-2">No Frame to Present</p>
            <p className="text-sm text-slate-400">
              Create at least one Frame (F) on the canvas to preview your interactive prototype.
            </p>
          </div>
        ) : (
          <div
            style={{
              width: activeFrame.width * scale,
              height: activeFrame.height * scale,
            }}
            className="relative flex items-center justify-center shrink-0"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFrame.id}
                {...motionProps}
                onClick={(e) => {
                  e.stopPropagation();
                  triggerHotspotHint();
                }}
                style={{
                  width: activeFrame.width,
                  height: activeFrame.height,
                  transform: `scale(${scale})`,
                  transformOrigin: 'center center',
                  backgroundColor: activeFrame.fill,
                  borderRadius: activeFrame.cornerRadius,
                  border:
                    activeFrame.strokeWidth > 0 && activeFrame.stroke !== 'transparent'
                      ? `${activeFrame.strokeWidth}px solid ${activeFrame.stroke}`
                      : 'none',
                  overflow: activeFrame.clipContent ? 'hidden' : 'visible',
                  boxShadow: '0 24px 70px rgba(0, 0, 0, 0.55)',
                }}
                className="relative shrink-0"
              >
                {frameChildren.map((child) => {
                  const hasTarget = Boolean(
                    child.prototypeTargetFrameId &&
                      frames.some((f) => f.id === child.prototypeTargetFrameId)
                  );
                  const borderRadius =
                    child.type === 'ellipse' ? '9999px' : `${Math.max(0, child.cornerRadius)}px`;
                  const justify =
                    child.textAlign === 'center'
                      ? 'justify-center'
                      : child.textAlign === 'right'
                      ? 'justify-end'
                      : 'justify-start';

                  return (
                    <div
                      key={child.id}
                      onClick={(e) => {
                        if (hasTarget && child.prototypeTargetFrameId) {
                          e.stopPropagation();
                          navigateToFrame(
                            child.prototypeTargetFrameId,
                            child.prototypeTransition || 'dissolve'
                          );
                        }
                      }}
                      style={{
                        position: 'absolute',
                        left: child.x,
                        top: child.y,
                        width: child.width,
                        height: child.height,
                        transform: child.rotation ? `rotate(${child.rotation}deg)` : undefined,
                        opacity: child.opacity,
                        backgroundColor:
                          child.type !== 'text' &&
                          child.type !== 'line' &&
                          child.fill !== 'transparent'
                            ? child.fill
                            : 'transparent',
                        borderRadius,
                        border:
                          child.type !== 'line' &&
                          child.strokeWidth > 0 &&
                          child.stroke !== 'transparent'
                            ? `${child.strokeWidth}px solid ${child.stroke}`
                            : 'none',
                        boxShadow: child.shadow ? '0 14px 34px rgba(15, 23, 42, 0.14)' : 'none',
                        cursor: hasTarget ? 'pointer' : 'default',
                      }}
                      className={`transition-transform ${
                        hasTarget ? 'hover:brightness-105 active:scale-[0.985]' : ''
                      }`}
                    >
                      {child.type === 'line' ? (
                        <div className="w-full h-full flex items-center">
                          <div
                            className="w-full"
                            style={{
                              height: Math.max(1, child.strokeWidth || 2),
                              backgroundColor:
                                child.stroke && child.stroke !== 'transparent'
                                  ? child.stroke
                                  : '#0F172A',
                            }}
                          />
                        </div>
                      ) : child.text ? (
                        <div
                          className={`w-full h-full flex items-center ${justify} whitespace-pre-wrap break-words`}
                          style={{
                            color: child.textColor || '#0F172A',
                            fontFamily: `'${child.fontFamily || 'Plus Jakarta Sans'}', sans-serif`,
                            fontSize: child.fontSize || 14,
                            fontWeight: child.fontWeight || 500,
                            textAlign: child.textAlign || 'left',
                            lineHeight: child.lineHeight || 1.35,
                            padding:
                              child.type === 'rect' || child.type === 'ellipse' ? '0 14px' : '0',
                          }}
                        >
                          {child.text}
                        </div>
                      ) : null}

                      {/* Hotspot Hint Overlay */}
                      {hasTarget && (showHotspots || flashHotspots) && (
                        <div
                          style={{ borderRadius }}
                          className={`absolute inset-0 pointer-events-none transition-opacity ${
                            flashHotspots
                              ? 'ring-2 ring-blue-400 bg-blue-500/20 opacity-100'
                              : 'ring-1 ring-blue-400/50 bg-blue-500/5 opacity-80'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Bottom Screen Stepper */}
      {frames.length > 0 && (
        <footer className="h-12 px-4 border-t border-slate-800 flex items-center justify-center gap-4 text-xs text-slate-400 shrink-0">
          <button
            type="button"
            disabled={activeIndex <= 0}
            onClick={() => navigateToFrame(frames[activeIndex - 1].id, 'dissolve')}
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono tabular-nums text-slate-200">
            {activeIndex + 1} / {frames.length}
          </span>
          <button
            type="button"
            disabled={activeIndex >= frames.length - 1}
            onClick={() => navigateToFrame(frames[activeIndex + 1].id, 'slide-left')}
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-300 disabled:opacity-30 disabled:pointer-events-none"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </footer>
      )}
    </div>
  );
}
