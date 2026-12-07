import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  AlignCenter,
  AlignHorizontalJustifyCenter,
  AlignHorizontalJustifyEnd,
  AlignHorizontalJustifyStart,
  AlignLeft,
  AlignRight,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyEnd,
  AlignVerticalJustifyStart,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  Circle,
  CloudUpload,
  Code2,
  Copy,
  Download,
  Eye,
  EyeOff,
  FilePlus2,
  FolderOpen,
  Frame,
  Grid3x3,
  Hand,
  Layers,
  LayoutTemplate,
  Lock,
  Minus,
  MousePointer2,
  Package,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Square,
  Trash2,
  Type,
  Undo2,
  Unlock,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { LanguageToggle } from '../../components/ui/LanguageToggle';
import { BrandLogo } from '../../components/ui/BrandLogo';
import {
  COLOR_SWATCHES,
  DESIGN_TEMPLATES,
  FONT_FAMILIES,
  FRAME_PRESETS,
  UI_ASSET_PRESETS,
  exportFrameToHtml,
  exportFrameToSvg,
  exportNodeToCss,
  exportNodeToFlutter,
} from '../../data/designTemplates';
import {
  DesignCanvasNode,
  type ResizeHandle,
} from '../../components/design-studio/DesignCanvasNode';
import { DesignPrototypeModal } from '../../components/design-studio/DesignPrototypeModal';
import { DesignExportModal } from '../../components/design-studio/DesignExportModal';
import type {
  DesignDocument,
  DesignNode,
  DesignTool,
  PrototypeTransition,
} from '../../types/designStudio';

const STORAGE_KEY = 'cma_figma_design_docs_v1';
const ACTIVE_DOC_KEY = 'cma_figma_active_doc_id_v1';

type LeftTab = 'layers' | 'assets';
type RightTab = 'design' | 'prototype' | 'inspect';
type InspectCodeFormat = 'css' | 'html' | 'flutter' | 'svg';
type MobilePane = 'layers' | 'canvas' | 'inspect';

interface AlignGuide {
  orientation: 'v' | 'h';
  pos: number;
}

interface DrawPreview {
  startX: number;
  startY: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

function makeUid(prefix = 'node'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function loadSavedDocs(): DesignDocument[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [DESIGN_TEMPLATES[0].build()];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Fallback to default kit
  }
  return [DESIGN_TEMPLATES[0].build()];
}

export function DesignStudioPage() {
  const { projectId } = useParams<{ projectId?: string }>();
  const navigate = useNavigate();
  const { firebaseUser, isVerified } = useAuth();
  const { pushToast } = useAcademy();
  const { t, lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  // Document & History State
  const [savedDocs, setSavedDocs] = useState<DesignDocument[]>(() => loadSavedDocs());
  const [designDoc, setDesignDoc] = useState<DesignDocument>(() => {
    const list = loadSavedDocs();
    const activeId = localStorage.getItem(ACTIVE_DOC_KEY);
    return list.find((d) => d.id === activeId) || list[0];
  });
  const [undoStack, setUndoStack] = useState<DesignDocument[]>([]);
  const [redoStack, setRedoStack] = useState<DesignDocument[]>([]);

  // Studio UI State
  const [activeTool, setActiveTool] = useState<DesignTool>('select');
  const [spacePressed, setSpacePressed] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState<LeftTab>('layers');
  const [rightTab, setRightTab] = useState<RightTab>('design');
  const [mobilePane, setMobilePane] = useState<MobilePane>('canvas');
  const [inspectFormat, setInspectFormat] = useState<InspectCodeFormat>('css');
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [collapsedFrames, setCollapsedFrames] = useState<Record<string, boolean>>({});
  const [renamingLayerId, setRenamingLayerId] = useState<string | null>(null);
  const [frameMenuOpen, setFrameMenuOpen] = useState(false);
  const [templateMenuOpen, setTemplateMenuOpen] = useState(false);
  const [presentOpen, setPresentOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [cloudProjectId, setCloudProjectId] = useState<string | null>(projectId || null);
  const [cloudSaving, setCloudSaving] = useState(false);
  const [cloudSavedAt, setCloudSavedAt] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  // Canvas Viewport & Interaction State
  const [zoom, setZoom] = useState(0.85);
  const [pan, setPan] = useState({ x: 80, y: 40 });
  const [drawPreview, setDrawPreview] = useState<DrawPreview | null>(null);
  const [alignGuides, setAlignGuides] = useState<AlignGuide[]>([]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const docRef = useRef(designDoc);
  docRef.current = designDoc;

  const interactionRef = useRef<{
    mode: 'none' | 'pan' | 'drag-node' | 'resize-node' | 'draw-shape';
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
    startWorldX: number;
    startWorldY: number;
    targetNodeId?: string;
    resizeHandle?: ResizeHandle;
    initialNode?: DesignNode;
    historySnapshot?: DesignDocument;
  }>({
    mode: 'none',
    startClientX: 0,
    startClientY: 0,
    startPanX: 0,
    startPanY: 0,
    startWorldX: 0,
    startWorldY: 0,
  });

  // Sync localStorage cleanly
  useEffect(() => {
    try {
      setSavedDocs((prev) => {
        const idx = prev.findIndex((d) => d.id === designDoc.id);
        const next =
          idx >= 0
            ? prev.map((d, i) => (i === idx ? designDoc : d))
            : [designDoc, ...prev].slice(0, 12);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        localStorage.setItem(ACTIVE_DOC_KEY, designDoc.id);
        return next;
      });
    } catch {
      // Ignore quota issues
    }
  }, [designDoc]);

  // Load from Firestore when visiting /design-studio/:projectId
  useEffect(() => {
    if (!projectId || !firebaseUser) return;
    setCloudProjectId(projectId);
    let cancelled = false;
    (async () => {
      try {
        const fileRef = doc(db, 'projects', projectId, 'files', 'design-fig-json');
        const snap = await getDoc(fileRef);
        if (!cancelled && snap.exists()) {
          const data = snap.data();
          if (typeof data.content === 'string') {
            const parsed = JSON.parse(data.content) as DesignDocument;
            if (parsed && Array.isArray(parsed.pages) && Array.isArray(parsed.nodes)) {
              setDesignDoc(parsed);
              setUndoStack([]);
              setRedoStack([]);
              setSelectedId(parsed.nodes[0]?.id || null);
            }
          }
        }
      } catch {
        // Keep local doc if remote read fails
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [projectId, firebaseUser]);

  // Helper to commit a mutable change with undo tracking
  const commitDocChange = useCallback(
    (updater: (prev: DesignDocument) => DesignDocument, recordUndo = true) => {
      setDesignDoc((prev) => {
        const next = updater(prev);
        if (recordUndo) {
          setUndoStack((u) => [...u.slice(-39), prev]);
          setRedoStack([]);
        }
        return { ...next, updatedAt: Date.now() };
      });
    },
    []
  );

  const handleUndo = useCallback(() => {
    setUndoStack((prevUndo) => {
      if (prevUndo.length === 0) return prevUndo;
      const previous = prevUndo[prevUndo.length - 1];
      setRedoStack((r) => [...r, docRef.current]);
      setDesignDoc(previous);
      setSelectedId(null);
      return prevUndo.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setRedoStack((prevRedo) => {
      if (prevRedo.length === 0) return prevRedo;
      const next = prevRedo[prevRedo.length - 1];
      setUndoStack((u) => [...u, docRef.current]);
      setDesignDoc(next);
      setSelectedId(null);
      return prevRedo.slice(0, -1);
    });
  }, []);

  const pageNodes = useMemo(
    () => designDoc.nodes.filter((n) => n.pageId === designDoc.activePageId),
    [designDoc.nodes, designDoc.activePageId]
  );

  const pageFrames = useMemo(
    () => pageNodes.filter((n) => n.type === 'frame'),
    [pageNodes]
  );

  const rootNodes = useMemo(
    () => pageNodes.filter((n) => !n.parentId),
    [pageNodes]
  );

  const selectedNode = useMemo(
    () => designDoc.nodes.find((n) => n.id === selectedId) || null,
    [designDoc.nodes, selectedId]
  );

  const selectedParentFrame = useMemo(() => {
    if (!selectedNode) return pageFrames[0] || null;
    if (selectedNode.type === 'frame') return selectedNode;
    if (selectedNode.parentId) {
      return designDoc.nodes.find((n) => n.id === selectedNode.parentId) || null;
    }
    return pageFrames[0] || null;
  }, [selectedNode, pageFrames, designDoc.nodes]);

  const effectiveTool: DesignTool = spacePressed ? 'hand' : activeTool;

  const clientToWorld = useCallback(
    (clientX: number, clientY: number) => {
      const rect = viewportRef.current?.getBoundingClientRect();
      if (!rect) return { x: 0, y: 0 };
      return {
        x: (clientX - rect.left - pan.x) / zoom,
        y: (clientY - rect.top - pan.y) / zoom,
      };
    },
    [pan.x, pan.y, zoom]
  );

  const snapVal = useCallback(
    (val: number) => (snapToGrid ? Math.round(val / 8) * 8 : Math.round(val)),
    [snapToGrid]
  );

  const updateNodeProps = useCallback(
    (nodeId: string, patch: Partial<DesignNode>, recordUndo = true) => {
      commitDocChange(
        (prev) => ({
          ...prev,
          nodes: prev.nodes.map((n) => (n.id === nodeId ? { ...n, ...patch } : n)),
        }),
        recordUndo
      );
    },
    [commitDocChange]
  );

  const deleteNode = useCallback(
    (nodeId: string) => {
      commitDocChange((prev) => ({
        ...prev,
        nodes: prev.nodes.filter((n) => n.id !== nodeId && n.parentId !== nodeId),
      }));
      if (selectedId === nodeId) setSelectedId(null);
    },
    [commitDocChange, selectedId]
  );

  const duplicateNode = useCallback(
    (nodeId: string) => {
      const target = docRef.current.nodes.find((n) => n.id === nodeId);
      if (!target) return;
      const newId = makeUid(target.type);
      const clone: DesignNode = {
        ...target,
        id: newId,
        name: `${target.name} Copy`,
        x: target.x + (target.type === 'frame' ? 40 : 16),
        y: target.y + (target.type === 'frame' ? 0 : 16),
      };
      const childClones: DesignNode[] =
        target.type === 'frame'
          ? docRef.current.nodes
              .filter((c) => c.parentId === target.id)
              .map((c) => ({
                ...c,
                id: makeUid(c.type),
                parentId: newId,
              }))
          : [];
      commitDocChange((prev) => ({
        ...prev,
        nodes: [...prev.nodes, clone, ...childClones],
      }));
      setSelectedId(newId);
    },
    [commitDocChange]
  );

  const reorderNode = useCallback(
    (nodeId: string, direction: 'forward' | 'backward') => {
      commitDocChange((prev) => {
        const idx = prev.nodes.findIndex((n) => n.id === nodeId);
        if (idx < 0) return prev;
        const target = prev.nodes[idx];
        const nextNodes = [...prev.nodes];
        if (direction === 'forward') {
          for (let i = idx + 1; i < nextNodes.length; i++) {
            if (
              nextNodes[i].pageId === target.pageId &&
              nextNodes[i].parentId === target.parentId
            ) {
              const temp = nextNodes[i];
              nextNodes[i] = target;
              nextNodes[idx] = temp;
              break;
            }
          }
        } else {
          for (let i = idx - 1; i >= 0; i--) {
            if (
              nextNodes[i].pageId === target.pageId &&
              nextNodes[i].parentId === target.parentId
            ) {
              const temp = nextNodes[i];
              nextNodes[i] = target;
              nextNodes[idx] = temp;
              break;
            }
          }
        }
        return { ...prev, nodes: nextNodes };
      });
    },
    [commitDocChange]
  );

  const fitCanvasToView = useCallback(() => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect || pageNodes.length === 0) {
      setZoom(0.9);
      setPan({ x: 80, y: 50 });
      return;
    }
    const roots = pageNodes.filter((n) => !n.parentId);
    if (roots.length === 0) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    roots.forEach((n) => {
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + n.width);
      maxY = Math.max(maxY, n.y + n.height);
    });
    const contentW = Math.max(200, maxX - minX);
    const contentH = Math.max(200, maxY - minY);
    const nextZoom = Math.max(
      0.25,
      Math.min(1.2, Math.min((rect.width - 96) / contentW, (rect.height - 96) / contentH))
    );
    setZoom(Number(nextZoom.toFixed(2)));
    setPan({
      x: Math.round((rect.width - contentW * nextZoom) / 2 - minX * nextZoom),
      y: Math.round((rect.height - contentH * nextZoom) / 2 - minY * nextZoom),
    });
  }, [pageNodes]);

  // Fit on initial load once
  const fittedInitialRef = useRef(false);
  useEffect(() => {
    if (!fittedInitialRef.current && viewportRef.current) {
      fittedInitialRef.current = true;
      fitCanvasToView();
    }
  }, [fitCanvasToView]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.code === 'Space' && !isTyping) {
        e.preventDefault();
        setSpacePressed(true);
        return;
      }

      if (isTyping || editingTextId || renamingLayerId) return;

      const meta = e.ctrlKey || e.metaKey;
      if (meta && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
        return;
      }
      if ((meta && e.key.toLowerCase() === 'z' && e.shiftKey) || (meta && e.key.toLowerCase() === 'y')) {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (meta && e.key.toLowerCase() === 'd' && selectedId) {
        e.preventDefault();
        duplicateNode(selectedId);
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        e.preventDefault();
        deleteNode(selectedId);
        return;
      }
      if (e.shiftKey && e.key === '!') {
        e.preventDefault();
        fitCanvasToView();
        return;
      }

      if (!meta && !e.altKey) {
        const k = e.key.toLowerCase();
        if (k === 'v') setActiveTool('select');
        else if (k === 'h') setActiveTool('hand');
        else if (k === 'f') setActiveTool('frame');
        else if (k === 'r') setActiveTool('rect');
        else if (k === 'o') setActiveTool('ellipse');
        else if (k === 'l') setActiveTool('line');
        else if (k === 't') setActiveTool('text');
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setSpacePressed(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [
    editingTextId,
    renamingLayerId,
    selectedId,
    handleUndo,
    handleRedo,
    duplicateNode,
    deleteNode,
    fitCanvasToView,
  ]);

  // Spawn Frame preset on canvas
  const handleAddFramePreset = (presetWidth: number, presetHeight: number, label: string) => {
    const rightmostX = pageFrames.reduce((max, f) => Math.max(max, f.x + f.width), 60);
    const id = makeUid('frame');
    const newFrame: DesignNode = {
      id,
      pageId: designDoc.activePageId,
      parentId: null,
      type: 'frame',
      name: `${label} ${pageFrames.length + 1}`,
      x: pageFrames.length > 0 ? rightmostX + 48 : 100,
      y: 80,
      width: presetWidth,
      height: presetHeight,
      fill: '#FFFFFF',
      opacity: 1,
      stroke: '#CBD5E1',
      strokeWidth: 1,
      cornerRadius: presetWidth <= 450 ? 32 : 16,
      visible: true,
      locked: false,
      shadow: true,
      clipContent: true,
    };
    commitDocChange((prev) => ({ ...prev, nodes: [...prev.nodes, newFrame] }));
    setSelectedId(id);
    setFrameMenuOpen(false);
    setActiveTool('select');
  };

  // Spawn UI Kit asset inside target frame or center
  const handleSpawnAsset = (assetIndex: number) => {
    const asset = UI_ASSET_PRESETS[assetIndex];
    if (!asset) return;
    const hostFrame = selectedParentFrame;
    const x = hostFrame ? Math.max(16, Math.round((hostFrame.width - 280) / 2)) : 180;
    const y = hostFrame ? 140 : 140;
    const created = asset.buildNodes(designDoc.activePageId, hostFrame ? hostFrame.id : null, x, y);
    commitDocChange((prev) => ({
      ...prev,
      nodes: [...prev.nodes, ...created],
    }));
    if (created[0]) setSelectedId(created[0].id);
    setActiveTool('select');
  };

  // Canvas Mouse Handlers
  const handleViewportMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setFrameMenuOpen(false);
    setTemplateMenuOpen(false);
    if (editingTextId) setEditingTextId(null);

    if (effectiveTool === 'hand' || e.button === 1) {
      interactionRef.current = {
        mode: 'pan',
        startClientX: e.clientX,
        startClientY: e.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
        startWorldX: 0,
        startWorldY: 0,
      };
      return;
    }

    if (effectiveTool === 'select') {
      setSelectedId(null);
      return;
    }

    // Drawing a shape or frame
    const world = clientToWorld(e.clientX, e.clientY);
    const sx = snapVal(world.x);
    const sy = snapVal(world.y);
    interactionRef.current = {
      mode: 'draw-shape',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      startWorldX: sx,
      startWorldY: sy,
    };
    setDrawPreview({ startX: sx, startY: sy, x: sx, y: sy, width: 0, height: 0 });
  };

  const handleStartDragNode = (e: React.MouseEvent, node: DesignNode) => {
    if (effectiveTool === 'hand') {
      interactionRef.current = {
        mode: 'pan',
        startClientX: e.clientX,
        startClientY: e.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
        startWorldX: 0,
        startWorldY: 0,
      };
      return;
    }
    if (effectiveTool !== 'select' || node.locked) return;
    interactionRef.current = {
      mode: 'drag-node',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      startWorldX: 0,
      startWorldY: 0,
      targetNodeId: node.id,
      initialNode: { ...node },
      historySnapshot: docRef.current,
    };
  };

  const handleStartResizeNode = (
    e: React.MouseEvent,
    node: DesignNode,
    handle: ResizeHandle
  ) => {
    if (node.locked) return;
    interactionRef.current = {
      mode: 'resize-node',
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
      startWorldX: 0,
      startWorldY: 0,
      targetNodeId: node.id,
      resizeHandle: handle,
      initialNode: { ...node },
      historySnapshot: docRef.current,
    };
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const inter = interactionRef.current;
    if (inter.mode === 'none') return;

    if (inter.mode === 'pan') {
      setPan({
        x: inter.startPanX + (e.clientX - inter.startClientX),
        y: inter.startPanY + (e.clientY - inter.startClientY),
      });
      return;
    }

    if (inter.mode === 'draw-shape') {
      const world = clientToWorld(e.clientX, e.clientY);
      const wx = snapVal(world.x);
      const wy = snapVal(world.y);
      setDrawPreview({
        startX: inter.startWorldX,
        startY: inter.startWorldY,
        x: Math.min(inter.startWorldX, wx),
        y: Math.min(inter.startWorldY, wy),
        width: Math.abs(wx - inter.startWorldX),
        height: Math.abs(wy - inter.startWorldY),
      });
      return;
    }

    const dx = (e.clientX - inter.startClientX) / zoom;
    const dy = (e.clientY - inter.startClientY) / zoom;

    if (inter.mode === 'drag-node' && inter.initialNode && inter.targetNodeId) {
      const init = inter.initialNode;
      let nextX = snapVal(init.x + dx);
      let nextY = snapVal(init.y + dy);

      // Compute smart alignment guides against sibling nodes
      const siblings = docRef.current.nodes.filter(
        (n) =>
          n.pageId === init.pageId &&
          n.parentId === init.parentId &&
          n.id !== init.id &&
          n.visible
      );
      const parentFrame = init.parentId
        ? docRef.current.nodes.find((n) => n.id === init.parentId) || null
        : null;
      const offsetX = parentFrame ? parentFrame.x : 0;
      const offsetY = parentFrame ? parentFrame.y : 0;

      const guides: AlignGuide[] = [];
      const threshold = 5;

      for (const sib of siblings) {
        const sibCenterX = sib.x + sib.width / 2;
        const myCenterX = nextX + init.width / 2;
        if (Math.abs(nextX - sib.x) <= threshold) {
          nextX = sib.x;
          guides.push({ orientation: 'v', pos: offsetX + sib.x });
        } else if (Math.abs(myCenterX - sibCenterX) <= threshold) {
          nextX = Math.round(sibCenterX - init.width / 2);
          guides.push({ orientation: 'v', pos: offsetX + sibCenterX });
        } else if (Math.abs(nextX + init.width - (sib.x + sib.width)) <= threshold) {
          nextX = sib.x + sib.width - init.width;
          guides.push({ orientation: 'v', pos: offsetX + sib.x + sib.width });
        }

        const sibCenterY = sib.y + sib.height / 2;
        const myCenterY = nextY + init.height / 2;
        if (Math.abs(nextY - sib.y) <= threshold) {
          nextY = sib.y;
          guides.push({ orientation: 'h', pos: offsetY + sib.y });
        } else if (Math.abs(myCenterY - sibCenterY) <= threshold) {
          nextY = Math.round(sibCenterY - init.height / 2);
          guides.push({ orientation: 'h', pos: offsetY + sibCenterY });
        } else if (Math.abs(nextY + init.height - (sib.y + sib.height)) <= threshold) {
          nextY = sib.y + sib.height - init.height;
          guides.push({ orientation: 'h', pos: offsetY + sib.y + sib.height });
        }
      }

      setAlignGuides(guides.slice(0, 4));
      setDesignDoc((prev) => ({
        ...prev,
        nodes: prev.nodes.map((n) =>
          n.id === inter.targetNodeId ? { ...n, x: nextX, y: nextY } : n
        ),
        updatedAt: Date.now(),
      }));
      return;
    }

    if (
      inter.mode === 'resize-node' &&
      inter.initialNode &&
      inter.targetNodeId &&
      inter.resizeHandle
    ) {
      const init = inter.initialNode;
      const h = inter.resizeHandle;
      let x = init.x;
      let y = init.y;
      let w = init.width;
      let height = init.height;

      if (h.includes('e')) w = Math.max(8, snapVal(init.width + dx));
      if (h.includes('s')) height = Math.max(8, snapVal(init.height + dy));
      if (h.includes('w')) {
        const nextW = Math.max(8, snapVal(init.width - dx));
        x = init.x + (init.width - nextW);
        w = nextW;
      }
      if (h.includes('n')) {
        const nextH = Math.max(8, snapVal(init.height - dy));
        y = init.y + (init.height - nextH);
        height = nextH;
      }

      setDesignDoc((prev) => ({
        ...prev,
        nodes: prev.nodes.map((n) =>
          n.id === inter.targetNodeId ? { ...n, x, y, width: w, height } : n
        ),
        updatedAt: Date.now(),
      }));
    }
  };

  const handleCanvasMouseUp = () => {
    const inter = interactionRef.current;

    if (
      (inter.mode === 'drag-node' || inter.mode === 'resize-node') &&
      inter.historySnapshot &&
      inter.initialNode &&
      inter.targetNodeId
    ) {
      const curr = docRef.current.nodes.find((n) => n.id === inter.targetNodeId);
      if (
        curr &&
        (curr.x !== inter.initialNode.x ||
          curr.y !== inter.initialNode.y ||
          curr.width !== inter.initialNode.width ||
          curr.height !== inter.initialNode.height)
      ) {
        setUndoStack((u) => [...u.slice(-39), inter.historySnapshot!]);
        setRedoStack([]);
      }
    }

    if (inter.mode === 'draw-shape' && drawPreview) {
      const isClickOnly = drawPreview.width < 8 && drawPreview.height < 8;
      const tool = activeTool;
      const defaultDims: Record<string, { w: number; h: number }> = {
        frame: { w: 393, h: 852 },
        rect: { w: 180, h: 96 },
        ellipse: { w: 96, h: 96 },
        line: { w: 180, h: 6 },
        text: { w: 200, h: 36 },
      };
      const dims = defaultDims[tool] || { w: 160, h: 80 };
      const worldX = isClickOnly ? drawPreview.startX : drawPreview.x;
      const worldY = isClickOnly ? drawPreview.startY : drawPreview.y;
      const w = isClickOnly ? dims.w : Math.max(12, drawPreview.width);
      const h = isClickOnly ? dims.h : Math.max(tool === 'line' ? 6 : 12, drawPreview.height);

      // Attach inside enclosing frame if drawing non-frame shape inside one
      let parentFrame: DesignNode | null = null;
      if (tool !== 'frame') {
        const cx = worldX + w / 2;
        const cy = worldY + h / 2;
        const candidates = pageFrames.filter(
          (f) =>
            f.visible &&
            cx >= f.x &&
            cx <= f.x + f.width &&
            cy >= f.y &&
            cy <= f.y + f.height
        );
        parentFrame = candidates[candidates.length - 1] || null;
      }

      const relX = parentFrame ? Math.round(worldX - parentFrame.x) : worldX;
      const relY = parentFrame ? Math.round(worldY - parentFrame.y) : worldY;
      const newId = makeUid(tool);

      const newNode: DesignNode = {
        id: newId,
        pageId: designDoc.activePageId,
        parentId: parentFrame ? parentFrame.id : null,
        type: tool === 'hand' || tool === 'select' ? 'rect' : tool,
        name:
          tool === 'frame'
            ? `Frame ${pageFrames.length + 1}`
            : tool === 'text'
            ? 'Text Layer'
            : tool === 'ellipse'
            ? 'Ellipse'
            : tool === 'line'
            ? 'Divider Line'
            : 'Rectangle',
        x: relX,
        y: relY,
        width: w,
        height: h,
        fill:
          tool === 'frame'
            ? '#FFFFFF'
            : tool === 'text' || tool === 'line'
            ? 'transparent'
            : '#2563EB',
        opacity: 1,
        stroke: tool === 'line' ? '#0F172A' : tool === 'frame' ? '#CBD5E1' : 'transparent',
        strokeWidth: tool === 'line' ? 2 : tool === 'frame' ? 1 : 0,
        cornerRadius: tool === 'ellipse' ? 999 : tool === 'frame' ? 24 : tool === 'rect' ? 10 : 0,
        visible: true,
        locked: false,
        shadow: tool === 'frame',
        clipContent: tool === 'frame',
        text: tool === 'text' ? 'Heading Text' : undefined,
        fontSize: tool === 'text' ? 18 : 14,
        fontWeight: tool === 'text' ? 600 : 500,
        fontFamily: 'Plus Jakarta Sans',
        textAlign: 'left',
        textColor: '#0F172A',
      };

      commitDocChange((prev) => ({
        ...prev,
        nodes: [...prev.nodes, newNode],
      }));
      setSelectedId(newId);
      if (tool === 'text') setEditingTextId(newId);
      setActiveTool('select');
    }

    interactionRef.current = {
      mode: 'none',
      startClientX: 0,
      startClientY: 0,
      startPanX: pan.x,
      startPanY: pan.y,
      startWorldX: 0,
      startWorldY: 0,
    };
    setDrawPreview(null);
    setAlignGuides([]);
  };

  // Zoom with Ctrl/Cmd + Wheel, Pan with plain Wheel
  const handleCanvasWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const rect = viewportRef.current?.getBoundingClientRect();
      if (!rect) return;
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      const nextZoom = Math.max(0.2, Math.min(2.5, Number((zoom * factor).toFixed(2))));
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const worldX = (mouseX - pan.x) / zoom;
      const worldY = (mouseY - pan.y) / zoom;
      setZoom(nextZoom);
      setPan({
        x: Math.round(mouseX - worldX * nextZoom),
        y: Math.round(mouseY - worldY * nextZoom),
      });
    } else {
      setPan((prev) => ({
        x: prev.x - e.deltaX,
        y: prev.y - e.deltaY,
      }));
    }
  };

  // Alignment relative to parent frame or first frame
  const handleAlignNode = (align: 'left' | 'center-h' | 'right' | 'top' | 'center-v' | 'bottom') => {
    if (!selectedNode) return;
    const parent = selectedNode.parentId
      ? designDoc.nodes.find((n) => n.id === selectedNode.parentId) || null
      : null;
    if (!parent) return;
    let patch: Partial<DesignNode> = {};
    if (align === 'left') patch = { x: 0 };
    else if (align === 'center-h')
      patch = { x: Math.round((parent.width - selectedNode.width) / 2) };
    else if (align === 'right') patch = { x: Math.round(parent.width - selectedNode.width) };
    else if (align === 'top') patch = { y: 0 };
    else if (align === 'center-v')
      patch = { y: Math.round((parent.height - selectedNode.height) / 2) };
    else if (align === 'bottom') patch = { y: Math.round(parent.height - selectedNode.height) };
    updateNodeProps(selectedNode.id, patch);
  };

  // Add / Switch Pages
  const handleAddPage = () => {
    const newPageId = makeUid('page');
    const frameId = makeUid('frame');
    commitDocChange((prev) => ({
      ...prev,
      activePageId: newPageId,
      pages: [...prev.pages, { id: newPageId, name: `Page ${prev.pages.length + 1}` }],
      nodes: [
        ...prev.nodes,
        {
          id: frameId,
          pageId: newPageId,
          parentId: null,
          type: 'frame',
          name: 'Mobile Screen',
          x: 120,
          y: 80,
          width: 393,
          height: 852,
          fill: '#FFFFFF',
          opacity: 1,
          stroke: '#CBD5E1',
          strokeWidth: 1,
          cornerRadius: 28,
          visible: true,
          locked: false,
          shadow: true,
          clipContent: true,
        },
      ],
    }));
    setSelectedId(frameId);
  };

  // Load template into studio
  const handleLoadTemplate = (templateId: string) => {
    const tpl = DESIGN_TEMPLATES.find((item) => item.id === templateId);
    if (!tpl) return;
    const built = tpl.build();
    built.id = `doc-${Date.now().toString(36)}`;
    setUndoStack((u) => [...u.slice(-20), designDoc]);
    setRedoStack([]);
    setDesignDoc(built);
    setSelectedId(built.nodes[0]?.id || null);
    setTemplateMenuOpen(false);
    window.setTimeout(() => fitCanvasToView(), 40);
    pushToast({
      title: lang === 'kh' ? 'បានបើកគំរូរចនាថ្មី' : 'Design template loaded',
      description: built.title,
      variant: 'success',
    });
  };

  // Save to Cloud (Firestore projects + projects/{id}/files/design-fig-json)
  const handleSaveCloud = async () => {
    if (!firebaseUser || !isVerified) {
      pushToast({
        title: lang === 'kh' ? 'បានរក្សាទុកក្នុងឧបករណ៍' : 'Saved locally',
        description:
          lang === 'kh'
            ? 'សូមចូលគណនីដែលបានផ្ទៀងផ្ទាត់ ដើម្បីរក្សាទុកលើ Cloud។'
            : 'Sign in with a verified account to sync your design file to Cloud.',
        variant: 'info',
      });
      return;
    }

    const serialized = JSON.stringify(designDoc);
    if (serialized.length > 240000) {
      pushToast({
        title: lang === 'kh' ? 'ឯកសារធំពេកសម្រាប់ Cloud' : 'Design too large for Cloud limit',
        description: 'Please trim layers or export as JSON.',
        variant: 'error',
      });
      return;
    }

    setCloudSaving(true);
    try {
      const targetProjId = cloudProjectId || `fig-${designDoc.id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
      const projRef = doc(db, 'projects', targetProjId);
      const projSnap = await getDoc(projRef);

      if (!projSnap.exists()) {
        await setDoc(projRef, {
          id: targetProjId,
          ownerId: firebaseUser.uid,
          name: designDoc.title.slice(0, 80) || 'UX/UI Design',
          description: 'Figma UX/UI Design Studio project',
          template: 'figma-design',
          language: 'json',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(projRef, {
          name: designDoc.title.slice(0, 80) || 'UX/UI Design',
          updatedAt: serverTimestamp(),
        });
      }

      const fileRef = doc(db, 'projects', targetProjId, 'files', 'design-fig-json');
      const fileSnap = await getDoc(fileRef);
      if (!fileSnap.exists()) {
        await setDoc(fileRef, {
          id: 'design-fig-json',
          projectId: targetProjId,
          ownerId: firebaseUser.uid,
          path: 'design.fig.json',
          name: 'design.fig.json',
          type: 'file',
          language: 'json',
          content: serialized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(fileRef, {
          content: serialized,
          updatedAt: serverTimestamp(),
        });
      }

      setCloudProjectId(targetProjId);
      setCloudSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      pushToast({
        title: lang === 'kh' ? 'រក្សាទុកលើ Cloud ជោគជ័យ' : 'Design synced to Cloud',
        description: designDoc.title,
        variant: 'success',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'projects');
    } finally {
      setCloudSaving(false);
    }
  };

  // Code Inspect output
  const inspectFrame = selectedParentFrame || pageFrames[0] || selectedNode;
  const generatedCode = useMemo(() => {
    const target = selectedNode || inspectFrame;
    if (!target) return '// Select a frame or layer to inspect CSS, HTML, Flutter, or SVG code.';
    if (inspectFormat === 'css') return exportNodeToCss(target);
    if (inspectFormat === 'flutter') return exportNodeToFlutter(target);
    const frameTarget =
      target.type === 'frame'
        ? target
        : designDoc.nodes.find((n) => n.id === target.parentId) || inspectFrame || target;
    if (inspectFormat === 'html') return exportFrameToHtml(frameTarget, designDoc.nodes);
    return exportFrameToSvg(frameTarget, designDoc.nodes);
  }, [selectedNode, inspectFrame, inspectFormat, designDoc.nodes]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportFigJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as DesignDocument;
      if (parsed && Array.isArray(parsed.pages) && Array.isArray(parsed.nodes)) {
        const imported: DesignDocument = {
          ...parsed,
          id: `doc-${Date.now().toString(36)}`,
          updatedAt: Date.now(),
        };
        setUndoStack((u) => [...u.slice(-20), designDoc]);
        setRedoStack([]);
        setDesignDoc(imported);
        setSelectedId(imported.nodes[0]?.id || null);
        setTemplateMenuOpen(false);
        window.setTimeout(() => fitCanvasToView(), 40);
        pushToast({
          title: lang === 'kh' ? 'បាននាំចូលឯកសារ UX/UI ជោគជ័យ' : 'Design file imported',
          description: imported.title,
          variant: 'success',
        });
      }
    } catch {
      pushToast({
        title: lang === 'kh' ? 'ឯកសារមិនត្រឹមត្រូវ' : 'Invalid design JSON file',
        variant: 'error',
      });
    }
  };

  const handleOpenHtmlInPlayground = () => {
    const frameTarget = selectedParentFrame || pageFrames[0];
    if (!frameTarget) return;
    const html = exportFrameToHtml(frameTarget, designDoc.nodes);
    navigate(`/playground?lang=html&code=${encodeURIComponent(html)}`);
  };

  const toolsList: Array<{ id: DesignTool; label: string; keyHint: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'select', label: 'Move', keyHint: 'V', icon: MousePointer2 },
    { id: 'frame', label: 'Frame', keyHint: 'F', icon: Frame },
    { id: 'rect', label: 'Rectangle', keyHint: 'R', icon: Square },
    { id: 'ellipse', label: 'Ellipse', keyHint: 'O', icon: Circle },
    { id: 'line', label: 'Line', keyHint: 'L', icon: Minus },
    { id: 'text', label: 'Text', keyHint: 'T', icon: Type },
    { id: 'hand', label: 'Hand Pan', keyHint: 'H', icon: Hand },
  ];

  // Auto-open cloud design list if user has saved figma-design projects
  const [cloudDesigns, setCloudDesigns] = useState<Array<{ id: string; name: string }>>([]);
  useEffect(() => {
    if (!firebaseUser) {
      setCloudDesigns([]);
      return;
    }
    const q = query(
      collection(db, 'projects'),
      where('ownerId', '==', firebaseUser.uid),
      where('template', '==', 'figma-design')
    );
    return onSnapshot(
      q,
      (snap) => {
        setCloudDesigns(
          snap.docs.map((d) => ({
            id: d.id,
            name: String((d.data() as { name?: string }).name || 'Untitled Design'),
          }))
        );
      },
      () => {}
    );
  }, [firebaseUser]);

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 dark:bg-[#0D1117] text-slate-900 dark:text-[#F0F6FC]">
      {/* Top Figma Studio Header */}
      <header className="h-12 px-3 bg-white dark:bg-[#161B22] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0 z-30">
        {/* Left: Back + Brand + Document Title + Templates */}
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/dashboard"
            className="p-1.5 rounded-lg text-slate-500 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1C2128] transition-colors"
            title={t('common.back')}
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="hidden sm:flex items-center">
            <BrandLogo size="sm" showText={false} />
          </div>

          <input
            type="text"
            value={designDoc.title}
            onChange={(e) =>
              commitDocChange((prev) => ({ ...prev, title: e.target.value }), false)
            }
            aria-label="Design file title"
            className="w-36 sm:w-48 md:w-56 px-2 py-1 rounded-md text-xs sm:text-sm font-semibold bg-transparent hover:bg-slate-100 dark:hover:bg-[#1C2128] focus:bg-slate-100 dark:focus:bg-[#1C2128] focus:outline-none focus:ring-1 focus:ring-blue-500 truncate"
          />

          {/* Templates / Open File Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setTemplateMenuOpen((v) => !v);
                setFrameMenuOpen(false);
              }}
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1117] text-xs font-medium hover:bg-slate-100 dark:hover:bg-[#1C2128] transition-colors"
            >
              <LayoutTemplate className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden lg:inline">{t('design.templates')}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {templateMenuOpen && (
              <div className="absolute left-0 top-10 w-72 rounded-xl bg-white dark:bg-[#161B22] border border-slate-200 dark:border-slate-700 shadow-xl p-2 z-50">
                <p className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-[#8B949E]">
                  UI Kit Templates
                </p>
                {DESIGN_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleLoadTemplate(tpl.id)}
                    className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C2128] transition-colors"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {tpl.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-[#8B949E] line-clamp-1">
                      {tpl.subtitle}
                    </p>
                  </button>
                ))}

                {savedDocs.length > 0 && (
                  <>
                    <div className="my-1.5 border-t border-slate-200 dark:border-slate-800" />
                    <p className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-[#8B949E]">
                      Recent Local Files
                    </p>
                    <div className="max-h-32 overflow-y-auto space-y-0.5">
                      {savedDocs.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setDesignDoc(d);
                            setSelectedId(d.nodes[0]?.id || null);
                            setTemplateMenuOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                            d.id === designDoc.id
                              ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold'
                              : 'hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                          }`}
                        >
                          <span className="truncate">{d.title}</span>
                          <FolderOpen className="w-3 h-3 shrink-0 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {cloudDesigns.length > 0 && (
                  <>
                    <div className="my-1.5 border-t border-slate-200 dark:border-slate-800" />
                    <p className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-[#8B949E]">
                      Cloud Designs
                    </p>
                    <div className="max-h-28 overflow-y-auto space-y-0.5">
                      {cloudDesigns.map((cd) => (
                        <button
                          key={cd.id}
                          type="button"
                          onClick={() => {
                            setTemplateMenuOpen(false);
                            navigate(`/design-studio/${cd.id}`);
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-[#1C2128] truncate"
                        >
                          {cd.name}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <div className="my-1.5 border-t border-slate-200 dark:border-slate-800" />
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="w-full px-2.5 py-1.5 rounded-lg text-xs font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import .fig.json File</span>
                </button>
              </div>
            )}
          </div>
          <input
            ref={importInputRef}
            type="file"
            accept=".json,.fig.json,application/json"
            onChange={handleImportFigJson}
            className="hidden"
          />
        </div>

        {/* Center: Primary Tool Strip */}
        <div className="hidden md:flex items-center gap-1 px-1.5 py-1 rounded-xl bg-slate-100 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
          {toolsList.map((tool) => {
            const Icon = tool.icon;
            const active = effectiveTool === tool.id;
            return (
              <div key={tool.id} className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => setActiveTool(tool.id)}
                  title={`${tool.label} (${tool.keyHint})`}
                  className={`h-7 px-2 rounded-lg flex items-center gap-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-[#8B949E] hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-[#1C2128]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
                {tool.id === 'frame' && (
                  <button
                    type="button"
                    onClick={() => {
                      setFrameMenuOpen((v) => !v);
                      setTemplateMenuOpen(false);
                    }}
                    title="Frame device presets"
                    className="h-7 px-1 -ml-0.5 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          {frameMenuOpen && (
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-60 rounded-xl bg-white dark:bg-[#161B22] border border-slate-200 dark:border-slate-700 shadow-xl p-1.5 z-50">
              <p className="px-2 py-1 text-[11px] font-semibold text-slate-500 dark:text-[#8B949E]">
                Add Device Frame
              </p>
              {FRAME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    handleAddFramePreset(preset.width, preset.height, preset.label)
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-[#1C2128]"
                >
                  <span className="font-medium text-slate-800 dark:text-slate-100">
                    {preset.label}
                  </span>
                  <span className="font-mono tabular-nums text-[11px] text-slate-500">
                    {preset.width}×{preset.height}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Undo/Redo, Zoom, Save, Present, Theme/Lang */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
            title="Undo (Ctrl+Z)"
            className="hidden sm:inline-flex p-1.5 rounded-lg text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-[#1C2128] disabled:opacity-30"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            title="Redo (Ctrl+Shift+Z)"
            className="hidden sm:inline-flex p-1.5 rounded-lg text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-[#1C2128] disabled:opacity-30"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setSnapToGrid((v) => !v)}
            title="Toggle 8px Grid Snap"
            className={`hidden lg:inline-flex p-1.5 rounded-lg transition-colors ${
              snapToGrid
                ? 'text-blue-600 dark:text-blue-400 bg-blue-600/10'
                : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
            }`}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>

          {/* Zoom Controls */}
          <div className="hidden xl:flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1117] h-8 px-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.2, Number((z - 0.1).toFixed(2))))}
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={fitCanvasToView}
              className="px-1.5 text-xs font-mono tabular-nums text-slate-700 dark:text-slate-200 hover:text-blue-600"
              title="Fit to Screen"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.1).toFixed(2))))}
              className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExportOpen(true)}
            title={t('design.downloads')}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] hover:bg-slate-100 dark:hover:bg-[#1C2128] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">{t('design.downloads')}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveCloud}
            disabled={cloudSaving}
            title={cloudSavedAt ? `Synced ${cloudSavedAt}` : 'Save design to Cloud'}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1117] hover:bg-slate-100 dark:hover:bg-[#1C2128] text-xs font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <CloudUpload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="hidden md:inline">
              {cloudSaving ? t('common.saving') : t('design.save')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPresentOpen(true)}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t('design.present')}</span>
          </button>

          <div className="hidden sm:flex items-center gap-1">
            <LanguageToggle />
            <button
              type="button"
              onClick={toggleTheme}
              className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              title="Toggle Theme"
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Tool + Pane Switcher */}
      <div className="md:hidden px-3 py-1.5 bg-white dark:bg-[#161B22] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 overflow-x-auto">
          {toolsList.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => {
                  setActiveTool(tool.id);
                  setMobilePane('canvas');
                }}
                className={`p-1.5 rounded-md ${
                  effectiveTool === tool.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-[#8B949E]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>
        <div className="flex items-center rounded-lg bg-slate-100 dark:bg-[#0D1117] p-0.5 text-xs">
          {(['layers', 'canvas', 'inspect'] as MobilePane[]).map((pane) => (
            <button
              key={pane}
              type="button"
              onClick={() => setMobilePane(pane)}
              className={`px-2 py-1 rounded-md font-medium capitalize ${
                mobilePane === pane
                  ? 'bg-white dark:bg-[#1C2128] text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              {pane}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3-Pane Studio */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* LEFT PANEL: Pages, Layers Tree, Assets */}
        <aside
          className={`${
            mobilePane === 'layers' ? 'flex w-full' : 'hidden'
          } md:flex md:w-64 shrink-0 flex-col bg-white dark:bg-[#161B22] border-r border-slate-200 dark:border-slate-800`}
        >
          <div className="h-10 px-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setLeftTab('layers')}
              className={`flex-1 h-7 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                leftTab === 'layers'
                  ? 'bg-slate-100 dark:bg-[#1C2128] text-slate-900 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t('design.layers')}</span>
            </button>
            <button
              type="button"
              onClick={() => setLeftTab('assets')}
              className={`flex-1 h-7 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                leftTab === 'assets'
                  ? 'bg-slate-100 dark:bg-[#1C2128] text-slate-900 dark:text-white'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>{t('design.assets')}</span>
            </button>
          </div>

          {leftTab === 'layers' ? (
            <div className="flex-1 overflow-y-auto">
              {/* Pages List */}
              <div className="p-2.5 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                    {t('design.pages')}
                  </span>
                  <button
                    type="button"
                    onClick={handleAddPage}
                    title="Add Page"
                    className="p-1 rounded hover:bg-slate-100 dark:hover:bg-[#1C2128] text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-0.5">
                  {designDoc.pages.map((p) => {
                    const active = p.id === designDoc.activePageId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setDesignDoc((prev) => ({ ...prev, activePageId: p.id }));
                          setSelectedId(null);
                        }}
                        className={`w-full px-2 py-1.5 rounded-lg text-xs text-left flex items-center justify-between transition-colors ${
                          active
                            ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-semibold'
                            : 'text-slate-600 dark:text-[#8B949E] hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                        }`}
                      >
                        <span className="truncate">{p.name}</span>
                        {active && <Check className="w-3 h-3 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Layers Tree */}
              <div className="p-2">
                <p className="px-1.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8B949E]">
                  {t('design.layers')} ({pageNodes.length})
                </p>

                {rootNodes.length === 0 ? (
                  <p className="px-2 py-4 text-xs text-slate-400 text-center">
                    Use Frame (F) or Rectangle (R) to draw on the canvas.
                  </p>
                ) : (
                  <div className="space-y-0.5">
                    {[...rootNodes].reverse().map((node) => {
                      const children = pageNodes
                        .filter((c) => c.parentId === node.id)
                        .reverse();
                      const isCollapsed = !!collapsedFrames[node.id];
                      const NodeIcon =
                        node.type === 'frame'
                          ? Frame
                          : node.type === 'ellipse'
                          ? Circle
                          : node.type === 'line'
                          ? Minus
                          : node.type === 'text'
                          ? Type
                          : Square;

                      return (
                        <div key={node.id}>
                          <div
                            onClick={() => setSelectedId(node.id)}
                            onDoubleClick={() => setRenamingLayerId(node.id)}
                            className={`group flex items-center justify-between gap-1 px-1.5 py-1.5 rounded-lg text-xs cursor-pointer transition-colors ${
                              selectedId === node.id
                                ? 'bg-blue-600/12 text-blue-600 dark:text-blue-400 font-semibold'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 min-w-0">
                              {node.type === 'frame' ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCollapsedFrames((prev) => ({
                                      ...prev,
                                      [node.id]: !prev[node.id],
                                    }));
                                  }}
                                  className="p-0.5 text-slate-400 hover:text-slate-700"
                                >
                                  {isCollapsed ? (
                                    <ChevronRight className="w-3 h-3" />
                                  ) : (
                                    <ChevronDown className="w-3 h-3" />
                                  )}
                                </button>
                              ) : (
                                <span className="w-4 shrink-0" />
                              )}
                              <NodeIcon className="w-3.5 h-3.5 shrink-0 opacity-75" />
                              {renamingLayerId === node.id ? (
                                <input
                                  autoFocus
                                  defaultValue={node.name}
                                  onBlur={(e) => {
                                    updateNodeProps(node.id, {
                                      name: e.target.value.trim() || node.name,
                                    });
                                    setRenamingLayerId(null);
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      updateNodeProps(node.id, {
                                        name: e.currentTarget.value.trim() || node.name,
                                      });
                                      setRenamingLayerId(null);
                                    } else if (e.key === 'Escape') {
                                      setRenamingLayerId(null);
                                    }
                                  }}
                                  className="w-28 bg-white dark:bg-[#0D1117] px-1 rounded border border-blue-500 text-xs focus:outline-none"
                                />
                              ) : (
                                <span className="truncate">{node.name}</span>
                              )}
                            </div>

                            <div className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateNodeProps(node.id, { locked: !node.locked });
                                }}
                                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                                title={node.locked ? 'Unlock' : 'Lock'}
                              >
                                {node.locked ? (
                                  <Lock className="w-3 h-3" />
                                ) : (
                                  <Unlock className="w-3 h-3" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateNodeProps(node.id, { visible: !node.visible });
                                }}
                                className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                                title={node.visible ? 'Hide' : 'Show'}
                              >
                                {node.visible ? (
                                  <Eye className="w-3 h-3" />
                                ) : (
                                  <EyeOff className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Nested Frame Children */}
                          {node.type === 'frame' && !isCollapsed && children.length > 0 && (
                            <div className="ml-4 pl-2 border-l border-slate-200 dark:border-slate-800 space-y-0.5 mt-0.5">
                              {children.map((child) => {
                                const ChildIcon =
                                  child.type === 'ellipse'
                                    ? Circle
                                    : child.type === 'line'
                                    ? Minus
                                    : child.type === 'text'
                                    ? Type
                                    : Square;
                                return (
                                  <div
                                    key={child.id}
                                    onClick={() => setSelectedId(child.id)}
                                    onDoubleClick={() => setRenamingLayerId(child.id)}
                                    className={`group flex items-center justify-between gap-1 px-1.5 py-1 rounded-md text-xs cursor-pointer ${
                                      selectedId === child.id
                                        ? 'bg-blue-600/12 text-blue-600 dark:text-blue-400 font-semibold'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1C2128]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <ChildIcon className="w-3 h-3 shrink-0 opacity-75" />
                                      {renamingLayerId === child.id ? (
                                        <input
                                          autoFocus
                                          defaultValue={child.name}
                                          onBlur={(e) => {
                                            updateNodeProps(child.id, {
                                              name: e.target.value.trim() || child.name,
                                            });
                                            setRenamingLayerId(null);
                                          }}
                                          onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                              updateNodeProps(child.id, {
                                                name: e.currentTarget.value.trim() || child.name,
                                              });
                                              setRenamingLayerId(null);
                                            }
                                          }}
                                          className="w-24 bg-white dark:bg-[#0D1117] px-1 rounded border border-blue-500 text-xs focus:outline-none"
                                        />
                                      ) : (
                                        <span className="truncate">{child.name}</span>
                                      )}
                                    </div>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        updateNodeProps(child.id, { visible: !child.visible });
                                      }}
                                      className="p-0.5 opacity-0 group-hover:opacity-100 hover:text-slate-900 dark:hover:text-white"
                                    >
                                      {child.visible ? (
                                        <Eye className="w-3 h-3" />
                                      ) : (
                                        <EyeOff className="w-3 h-3" />
                                      )}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* ASSETS / UI KIT COMPONENTS TAB */
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8B949E] mb-2">
                  Device Frames
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {FRAME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        handleAddFramePreset(preset.width, preset.height, preset.label)
                      }
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 bg-slate-50 dark:bg-[#0D1117] text-left flex items-center justify-between transition-colors"
                    >
                      <span className="text-xs font-medium">{preset.label}</span>
                      <span className="text-[11px] font-mono tabular-nums text-slate-500">
                        {preset.width}×{preset.height}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#8B949E] mb-2">
                  UI Kit Components
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {UI_ASSET_PRESETS.map((asset, idx) => (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => handleSpawnAsset(idx)}
                      className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 bg-slate-50 dark:bg-[#0D1117] text-left flex items-center justify-between transition-colors"
                    >
                      <div>
                        <p className="text-xs font-medium">{asset.label}</p>
                        <p className="text-[10px] text-slate-500">{asset.category}</p>
                      </div>
                      <FilePlus2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* CENTER: Infinite Interactive Vector Canvas */}
        <main
          ref={viewportRef}
          onMouseDown={handleViewportMouseDown}
          onMouseMove={handleCanvasMouseMove}
          onMouseUp={handleCanvasMouseUp}
          onMouseLeave={handleCanvasMouseUp}
          onWheel={handleCanvasWheel}
          className={`${
            mobilePane === 'canvas' ? 'flex' : 'hidden'
          } md:flex flex-1 relative overflow-hidden select-none bg-[#EEF2F6] dark:bg-[#0B0F17] ${
            effectiveTool === 'hand'
              ? 'cursor-grab active:cursor-grabbing'
              : effectiveTool === 'select'
              ? 'cursor-default'
              : 'cursor-crosshair'
          }`}
          style={{
            backgroundImage:
              theme === 'dark'
                ? 'radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)'
                : 'radial-gradient(rgba(15, 23, 42, 0.14) 1px, transparent 1px)',
            backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          {/* World Transform Container */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: '0 0',
            }}
            className="absolute top-0 left-0"
          >
            {rootNodes.map((node) => (
              <DesignCanvasNode
                key={node.id}
                node={node}
                allNodes={pageNodes}
                selectedId={selectedId}
                editingTextId={editingTextId}
                zoom={zoom}
                showPrototypeLinks={rightTab === 'prototype'}
                onSelectNode={(_e, n) => setSelectedId(n.id)}
                onStartDragNode={handleStartDragNode}
                onStartResizeNode={handleStartResizeNode}
                onDoubleClickNode={(_e, n) => {
                  if (n.locked) return;
                  if (n.type === 'text' || n.type === 'rect' || n.type === 'ellipse') {
                    setEditingTextId(n.id);
                  }
                }}
                onCommitText={(nodeId, newText) => {
                  updateNodeProps(nodeId, { text: newText });
                  setEditingTextId(null);
                }}
                onCancelTextEdit={() => setEditingTextId(null)}
              />
            ))}

            {/* Smart Alignment Guides */}
            {alignGuides.map((g, idx) =>
              g.orientation === 'v' ? (
                <div
                  key={`vg-${idx}`}
                  style={{ left: g.pos, top: -2000, width: 1, height: 6000 }}
                  className="absolute bg-rose-500 pointer-events-none z-40"
                />
              ) : (
                <div
                  key={`hg-${idx}`}
                  style={{ top: g.pos, left: -2000, height: 1, width: 6000 }}
                  className="absolute bg-rose-500 pointer-events-none z-40"
                />
              )
            )}

            {/* Drag-to-create Ghost Box */}
            {drawPreview && (
              <div
                style={{
                  left: drawPreview.x,
                  top: drawPreview.y,
                  width: Math.max(2, drawPreview.width),
                  height: Math.max(2, drawPreview.height),
                }}
                className="absolute border-2 border-dashed border-blue-500 bg-blue-500/10 pointer-events-none z-50"
              />
            )}
          </div>

          {/* Floating Quick Action Toolbar for Selected Node */}
          {selectedNode && (
            <div
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 px-2 py-1.5 rounded-xl bg-white/95 dark:bg-[#161B22]/95 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center gap-1 z-30"
            >
              <span className="px-2 text-xs font-medium text-slate-600 dark:text-slate-300 max-w-36 truncate">
                {selectedNode.name}
              </span>
              <div className="h-4 w-px bg-slate-200 dark:bg-slate-700" />
              <button
                type="button"
                onClick={() => reorderNode(selectedNode.id, 'forward')}
                title="Bring Forward"
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => reorderNode(selectedNode.id, 'backward')}
                title="Send Backward"
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => duplicateNode(selectedNode.id)}
                title="Duplicate (Ctrl+D)"
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C2128]"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => deleteNode(selectedNode.id)}
                title="Delete (Del)"
                className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Bottom-Left Canvas Hint */}
          <div className="hidden lg:flex items-center gap-2 absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/85 dark:bg-[#161B22]/85 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-[#8B949E] pointer-events-none">
            <span>Space + Drag: Pan</span>
            <span>·</span>
            <span>Ctrl + Wheel: Zoom</span>
            <span>·</span>
            <span>Double-Click: Edit Text</span>
          </div>
        </main>

        {/* RIGHT INSPECTOR: Design / Prototype / Inspect */}
        <aside
          className={`${
            mobilePane === 'inspect' ? 'flex w-full' : 'hidden'
          } md:flex md:w-72 shrink-0 flex-col bg-white dark:bg-[#161B22] border-l border-slate-200 dark:border-slate-800`}
        >
          <div className="h-10 px-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1 shrink-0">
            {(['design', 'prototype', 'inspect'] as RightTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRightTab(tab)}
                className={`flex-1 h-7 rounded-md text-xs font-semibold capitalize transition-colors ${
                  rightTab === tab
                    ? 'bg-slate-100 dark:bg-[#1C2128] text-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab === 'design'
                  ? t('design.tabDesign')
                  : tab === 'prototype'
                  ? t('design.tabPrototype')
                  : t('design.tabInspect')}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {rightTab === 'design' && !selectedNode && (
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white mb-1">
                    Canvas Properties
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#8B949E] leading-relaxed">
                    Select any Frame or Layer on the canvas to adjust coordinates, colors, typography, and interactions.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Keyboard Shortcuts
                  </p>
                  <div className="text-xs space-y-1 text-slate-600 dark:text-[#8B949E]">
                    {[
                      ['Move / Select', 'V'],
                      ['Frame', 'F'],
                      ['Rectangle', 'R'],
                      ['Ellipse', 'O'],
                      ['Line', 'L'],
                      ['Text', 'T'],
                      ['Hand Pan', 'H / Space'],
                      ['Duplicate', 'Ctrl+D'],
                      ['Undo / Redo', 'Ctrl+Z'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between py-0.5">
                        <span>{k}</span>
                        <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0D1117]">
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {rightTab === 'design' && selectedNode && (
              <div className="space-y-4">
                {/* Alignment Toolbar (for child layers inside a frame) */}
                {selectedNode.parentId && (
                  <div className="flex items-center justify-between p-1 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                    {(
                      [
                        ['left', AlignHorizontalJustifyStart, 'Align Left'],
                        ['center-h', AlignHorizontalJustifyCenter, 'Center Horizontal'],
                        ['right', AlignHorizontalJustifyEnd, 'Align Right'],
                        ['top', AlignVerticalJustifyStart, 'Align Top'],
                        ['center-v', AlignVerticalJustifyCenter, 'Center Vertical'],
                        ['bottom', AlignVerticalJustifyEnd, 'Align Bottom'],
                      ] as const
                    ).map(([id, Icon, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleAlignNode(id)}
                        title={label}
                        className="p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-[#1C2128]"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Frame / Layout Metrics */}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Layout & Transform
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['X', 'x', selectedNode.x],
                        ['Y', 'y', selectedNode.y],
                        ['W', 'width', selectedNode.width],
                        ['H', 'height', selectedNode.height],
                        ['Rot °', 'rotation', selectedNode.rotation || 0],
                        ['Radius', 'cornerRadius', selectedNode.cornerRadius],
                      ] as const
                    ).map(([label, key, val]) => (
                      <label
                        key={key}
                        className="flex items-center gap-1.5 h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800"
                      >
                        <span className="text-[11px] font-medium text-slate-400 w-9 shrink-0">
                          {label}
                        </span>
                        <input
                          type="number"
                          value={Math.round(val)}
                          onChange={(e) => {
                            const num = Number(e.target.value);
                            if (Number.isNaN(num)) return;
                            const clamped =
                              key === 'width' || key === 'height'
                                ? Math.max(8, num)
                                : key === 'cornerRadius'
                                ? Math.max(0, num)
                                : num;
                            updateNodeProps(selectedNode.id, { [key]: clamped });
                          }}
                          className="w-full bg-transparent text-xs font-mono tabular-nums focus:outline-none text-right"
                        />
                      </label>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!selectedNode.shadow}
                        onChange={(e) =>
                          updateNodeProps(selectedNode.id, { shadow: e.target.checked })
                        }
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Drop Shadow</span>
                    </label>
                    {selectedNode.type === 'frame' && (
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!selectedNode.clipContent}
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, { clipContent: e.target.checked })
                          }
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>Clip Content</span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Typography Section */}
                {(selectedNode.type === 'text' ||
                  selectedNode.type === 'rect' ||
                  selectedNode.type === 'ellipse') && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Typography
                    </p>
                    <input
                      type="text"
                      value={selectedNode.text || ''}
                      placeholder="Label or Khmer/English text..."
                      onChange={(e) =>
                        updateNodeProps(selectedNode.id, { text: e.target.value })
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-blue-500"
                    />

                    <select
                      value={selectedNode.fontFamily || 'Plus Jakarta Sans'}
                      onChange={(e) =>
                        updateNodeProps(selectedNode.id, { fontFamily: e.target.value })
                      }
                      className="w-full h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs focus:outline-none"
                    >
                      {FONT_FAMILIES.map((ff) => (
                        <option key={ff} value={ff}>
                          {ff}
                        </option>
                      ))}
                    </select>

                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex items-center justify-between h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                        <span className="text-[11px] text-slate-400">Size</span>
                        <input
                          type="number"
                          min={8}
                          max={96}
                          value={selectedNode.fontSize || 14}
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, {
                              fontSize: Math.max(8, Number(e.target.value) || 14),
                            })
                          }
                          className="w-14 bg-transparent text-xs font-mono tabular-nums text-right focus:outline-none"
                        />
                      </label>

                      <select
                        value={selectedNode.fontWeight || 500}
                        onChange={(e) =>
                          updateNodeProps(selectedNode.id, {
                            fontWeight: Number(e.target.value),
                          })
                        }
                        className="h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs focus:outline-none"
                      >
                        <option value={400}>Regular 400</option>
                        <option value={500}>Medium 500</option>
                        <option value={600}>Semibold 600</option>
                        <option value={700}>Bold 700</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 p-0.5">
                        {(
                          [
                            ['left', AlignLeft],
                            ['center', AlignCenter],
                            ['right', AlignRight],
                          ] as const
                        ).map(([al, Icon]) => (
                          <button
                            key={al}
                            type="button"
                            onClick={() => updateNodeProps(selectedNode.id, { textAlign: al })}
                            className={`p-1.5 rounded-md ${
                              (selectedNode.textAlign || 'left') === al
                                ? 'bg-white dark:bg-[#1C2128] text-blue-600 shadow-sm'
                                : 'text-slate-500'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </button>
                        ))}
                      </div>

                      <label className="flex items-center gap-1.5 h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                        <input
                          type="color"
                          value={selectedNode.textColor || '#0F172A'}
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, { textColor: e.target.value })
                          }
                          className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                        />
                        <span className="text-[11px] font-mono">
                          {selectedNode.textColor || '#0F172A'}
                        </span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Fill & Opacity Section */}
                {selectedNode.type !== 'text' && selectedNode.type !== 'line' && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Fill
                      </p>
                      <span className="text-[11px] font-mono tabular-nums text-slate-500">
                        {Math.round(selectedNode.opacity * 100)}%
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2 flex-1 h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                        <input
                          type="color"
                          value={
                            selectedNode.fill.startsWith('#') ? selectedNode.fill : '#FFFFFF'
                          }
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, { fill: e.target.value })
                          }
                          className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent p-0"
                        />
                        <input
                          type="text"
                          value={selectedNode.fill}
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, { fill: e.target.value })
                          }
                          className="w-full bg-transparent text-xs font-mono focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-6 gap-1.5">
                      {COLOR_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => updateNodeProps(selectedNode.id, { fill: hex })}
                          style={{ backgroundColor: hex }}
                          title={hex}
                          className={`h-6 rounded-md border transition-transform hover:scale-105 ${
                            selectedNode.fill.toUpperCase() === hex
                              ? 'ring-2 ring-blue-500 border-white'
                              : 'border-slate-300 dark:border-slate-700'
                          }`}
                        />
                      ))}
                    </div>

                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={Math.round(selectedNode.opacity * 100)}
                      onChange={(e) =>
                        updateNodeProps(selectedNode.id, {
                          opacity: Number(e.target.value) / 100,
                        })
                      }
                      className="w-full accent-blue-600"
                    />
                  </div>
                )}

                {/* Stroke Section */}
                {selectedNode.type !== 'text' && (
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Stroke
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <label className="flex items-center gap-1.5 h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                        <input
                          type="color"
                          value={
                            selectedNode.stroke.startsWith('#')
                              ? selectedNode.stroke
                              : '#CBD5E1'
                          }
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, { stroke: e.target.value })
                          }
                          className="w-4 h-4 rounded cursor-pointer border-0 bg-transparent p-0"
                        />
                        <span className="text-[11px] font-mono truncate">
                          {selectedNode.stroke === 'transparent' ? '#CBD5E1' : selectedNode.stroke}
                        </span>
                      </label>

                      <label className="flex items-center justify-between h-8 px-2 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800">
                        <span className="text-[11px] text-slate-400">Width</span>
                        <input
                          type="number"
                          min={0}
                          max={24}
                          value={selectedNode.strokeWidth}
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, {
                              strokeWidth: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-12 bg-transparent text-xs font-mono tabular-nums text-right focus:outline-none"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PROTOTYPE TAB */}
            {rightTab === 'prototype' && (
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 space-y-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Interaction Flow
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#8B949E]">
                    Connect any button, card, or layer to navigate to another Frame during Prototype Presentation.
                  </p>
                </div>

                {selectedNode && selectedNode.type !== 'frame' ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        On Click Navigate To
                      </label>
                      <select
                        value={selectedNode.prototypeTargetFrameId || ''}
                        onChange={(e) =>
                          updateNodeProps(selectedNode.id, {
                            prototypeTargetFrameId: e.target.value || null,
                            prototypeTransition:
                              selectedNode.prototypeTransition || 'dissolve',
                          })
                        }
                        className="w-full h-9 px-2.5 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs focus:outline-none focus:border-blue-500"
                      >
                        <option value="">None (No interaction)</option>
                        {pageFrames.map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {selectedNode.prototypeTargetFrameId && (
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                          Animation Transition
                        </label>
                        <select
                          value={selectedNode.prototypeTransition || 'dissolve'}
                          onChange={(e) =>
                            updateNodeProps(selectedNode.id, {
                              prototypeTransition: e.target.value as PrototypeTransition,
                            })
                          }
                          className="w-full h-9 px-2.5 rounded-lg bg-slate-50 dark:bg-[#0D1117] border border-slate-200 dark:border-slate-800 text-xs focus:outline-none"
                        >
                          <option value="instant">Instant</option>
                          <option value="dissolve">Dissolve (Fade)</option>
                          <option value="slide-left">Slide Left</option>
                        </select>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">
                    Select a button or element inside a Frame to link it to another screen.
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setPresentOpen(true)}
                  className="w-full h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Test Flow in Present Mode</span>
                </button>
              </div>
            )}

            {/* INSPECT / DEV MODE TAB */}
            {rightTab === 'inspect' && (
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0D1117]">
                  {(['css', 'html', 'flutter', 'svg'] as InspectCodeFormat[]).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setInspectFormat(fmt)}
                      className={`h-7 rounded-md text-[11px] font-semibold uppercase ${
                        inspectFormat === fmt
                          ? 'bg-white dark:bg-[#1C2128] text-blue-600 dark:text-blue-400 shadow-sm'
                          : 'text-slate-500'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <div className="relative rounded-xl bg-slate-950 text-slate-100 border border-slate-800 p-3">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] font-medium"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>{t('common.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto max-h-64 pr-12 whitespace-pre-wrap">
                    {generatedCode}
                  </pre>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setExportOpen(true)}
                    className="w-full h-9 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('design.exportTitle')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenHtmlInPlayground}
                    className="w-full h-9 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Open HTML in Playground</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const frame = selectedParentFrame || pageFrames[0];
                        if (!frame) return;
                        handleDownloadFile(
                          exportFrameToSvg(frame, designDoc.nodes),
                          `${frame.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`,
                          'image/svg+xml'
                        );
                      }}
                      className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] text-xs font-medium flex items-center justify-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Quick SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownloadFile(
                          JSON.stringify(designDoc, null, 2),
                          `${designDoc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.fig.json`,
                          'application/json'
                        )
                      }
                      className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1C2128] text-xs font-medium flex items-center justify-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Quick JSON</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Prototype Presentation Modal */}
      <DesignPrototypeModal
        open={presentOpen}
        onClose={() => setPresentOpen(false)}
        title={designDoc.title}
        frames={pageFrames}
        allNodes={pageNodes}
        initialFrameId={selectedParentFrame?.id || pageFrames[0]?.id}
      />

      {/* Standard UX/UI Downloads & Export Modal */}
      <DesignExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        designDoc={designDoc}
        pageNodes={pageNodes}
        pageFrames={pageFrames}
        selectedNode={selectedNode}
        defaultFrameId={selectedParentFrame?.id || pageFrames[0]?.id}
        onExportSuccess={(filename) =>
          pushToast({
            title: lang === 'kh' ? 'បានទាញយក UX/UI ជោគជ័យ' : 'UX/UI Downloaded',
            description: filename,
            variant: 'success',
          })
        }
      />
    </div>
  );
}
