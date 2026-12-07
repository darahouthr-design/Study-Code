import React, { useEffect, useRef } from 'react';
import { CornerDownRight, Lock } from 'lucide-react';
import type { DesignNode } from '../../types/designStudio';

export type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

interface DesignCanvasNodeProps {
  node: DesignNode;
  allNodes: DesignNode[];
  selectedId: string | null;
  editingTextId: string | null;
  zoom: number;
  showPrototypeLinks: boolean;
  onSelectNode: (e: React.MouseEvent, node: DesignNode) => void;
  onStartDragNode: (e: React.MouseEvent, node: DesignNode) => void;
  onStartResizeNode: (e: React.MouseEvent, node: DesignNode, handle: ResizeHandle) => void;
  onDoubleClickNode: (e: React.MouseEvent, node: DesignNode) => void;
  onCommitText: (nodeId: string, newText: string) => void;
  onCancelTextEdit: () => void;
}

const HANDLES: Array<{ id: ResizeHandle; cursor: string; style: React.CSSProperties }> = [
  { id: 'nw', cursor: 'nwse-resize', style: { top: -4, left: -4 } },
  { id: 'n', cursor: 'ns-resize', style: { top: -4, left: '50%', transform: 'translateX(-50%)' } },
  { id: 'ne', cursor: 'nesw-resize', style: { top: -4, right: -4 } },
  { id: 'e', cursor: 'ew-resize', style: { top: '50%', right: -4, transform: 'translateY(-50%)' } },
  { id: 'se', cursor: 'nwse-resize', style: { bottom: -4, right: -4 } },
  { id: 's', cursor: 'ns-resize', style: { bottom: -4, left: '50%', transform: 'translateX(-50%)' } },
  { id: 'sw', cursor: 'nesw-resize', style: { bottom: -4, left: -4 } },
  { id: 'w', cursor: 'ew-resize', style: { top: '50%', left: -4, transform: 'translateY(-50%)' } },
];

export function DesignCanvasNode({
  node,
  allNodes,
  selectedId,
  editingTextId,
  zoom,
  showPrototypeLinks,
  onSelectNode,
  onStartDragNode,
  onStartResizeNode,
  onDoubleClickNode,
  onCommitText,
  onCancelTextEdit,
}: DesignCanvasNodeProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isSelected = selectedId === node.id;
  const isEditing = editingTextId === node.id;

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  if (!node.visible) return null;

  const children = allNodes.filter((n) => n.parentId === node.id && n.visible);
  const invScale = Math.max(0.55, Math.min(1.8, 1 / zoom));

  const renderShapeContent = () => {
    if (node.type === 'line') {
      const strokeW = Math.max(1, node.strokeWidth || 2);
      return (
        <div className="w-full h-full flex items-center pointer-events-none">
          <div
            className="w-full"
            style={{
              height: strokeW,
              backgroundColor:
                node.stroke && node.stroke !== 'transparent' ? node.stroke : '#0F172A',
              borderRadius: node.cornerRadius,
            }}
          />
        </div>
      );
    }

    if (isEditing) {
      return (
        <textarea
          ref={inputRef}
          defaultValue={node.text || ''}
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          onBlur={(e) => onCommitText(node.id, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.stopPropagation();
              onCancelTextEdit();
            } else if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              e.stopPropagation();
              onCommitText(node.id, e.currentTarget.value);
            }
          }}
          className="w-full h-full resize-none bg-transparent outline-none border-none p-0 m-0 overflow-hidden"
          style={{
            color: node.textColor || '#0F172A',
            fontFamily: `'${node.fontFamily || 'Plus Jakarta Sans'}', sans-serif`,
            fontSize: node.fontSize || 14,
            fontWeight: node.fontWeight || 500,
            textAlign: node.textAlign || 'left',
            lineHeight: node.lineHeight || 1.35,
            padding: node.type === 'rect' || node.type === 'ellipse' ? '0 14px' : '0',
          }}
        />
      );
    }

    if (node.type === 'frame') {
      return children.map((child) => (
        <DesignCanvasNode
          key={child.id}
          node={child}
          allNodes={allNodes}
          selectedId={selectedId}
          editingTextId={editingTextId}
          zoom={zoom}
          showPrototypeLinks={showPrototypeLinks}
          onSelectNode={onSelectNode}
          onStartDragNode={onStartDragNode}
          onStartResizeNode={onStartResizeNode}
          onDoubleClickNode={onDoubleClickNode}
          onCommitText={onCommitText}
          onCancelTextEdit={onCancelTextEdit}
        />
      ));
    }

    if (!node.text) return null;

    const justify =
      node.textAlign === 'center'
        ? 'justify-center'
        : node.textAlign === 'right'
        ? 'justify-end'
        : 'justify-start';

    return (
      <div
        className={`w-full h-full flex items-center ${justify} select-none pointer-events-none whitespace-pre-wrap break-words`}
        style={{
          color: node.textColor || '#0F172A',
          fontFamily: `'${node.fontFamily || 'Plus Jakarta Sans'}', sans-serif`,
          fontSize: node.fontSize || 14,
          fontWeight: node.fontWeight || 500,
          textAlign: node.textAlign || 'left',
          lineHeight: node.lineHeight || 1.35,
          padding: node.type === 'rect' || node.type === 'ellipse' ? '0 14px' : '0',
        }}
      >
        {node.text}
      </div>
    );
  };

  const borderRadiusValue =
    node.type === 'ellipse' ? '9999px' : `${Math.max(0, node.cornerRadius)}px`;

  const hasValidBg =
    node.type !== 'text' && node.type !== 'line' && node.fill !== 'transparent';

  const hasBorder =
    node.type !== 'line' &&
    node.strokeWidth > 0 &&
    node.stroke &&
    node.stroke !== 'transparent';

  const prototypeTargetExists = Boolean(
    node.prototypeTargetFrameId &&
      allNodes.some((n) => n.id === node.prototypeTargetFrameId && n.type === 'frame')
  );

  return (
    <div
      data-node-id={node.id}
      onMouseDown={(e) => {
        e.stopPropagation();
        onSelectNode(e, node);
        if (!node.locked && !isEditing) {
          onStartDragNode(e, node);
        }
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onDoubleClickNode(e, node);
      }}
      style={{
        position: 'absolute',
        left: node.x,
        top: node.y,
        width: Math.max(4, node.width),
        height: Math.max(4, node.height),
        transform: node.rotation ? `rotate(${node.rotation}deg)` : undefined,
        opacity: node.opacity,
        cursor: node.locked ? 'not-allowed' : isEditing ? 'text' : 'move',
      }}
      className="group"
    >
      {/* Frame Header Label (Figma-style above frame) */}
      {node.type === 'frame' && (
        <div
          onMouseDown={(e) => {
            e.stopPropagation();
            onSelectNode(e, node);
            if (!node.locked) onStartDragNode(e, node);
          }}
          style={{
            transform: `scale(${invScale})`,
            transformOrigin: 'bottom left',
          }}
          className={`absolute -top-6 left-0 flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap select-none cursor-pointer px-1 py-0.5 rounded ${
            isSelected
              ? 'text-blue-600 dark:text-blue-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <span>{node.name}</span>
          {node.locked && <Lock className="w-3 h-3 opacity-70" />}
        </div>
      )}

      {/* Surface / Clip Box */}
      <div
        className="w-full h-full relative"
        style={{
          backgroundColor: hasValidBg ? node.fill : 'transparent',
          borderRadius: borderRadiusValue,
          border: hasBorder ? `${node.strokeWidth}px solid ${node.stroke}` : 'none',
          boxShadow: node.shadow ? '0 14px 34px rgba(15, 23, 42, 0.14)' : 'none',
          overflow:
            node.type === 'frame' ? (node.clipContent ? 'hidden' : 'visible') : 'visible',
        }}
      >
        {renderShapeContent()}
      </div>

      {/* Prototype connection pill */}
      {prototypeTargetExists && (showPrototypeLinks || isSelected) && (
        <div
          style={{ transform: `scale(${invScale})`, transformOrigin: 'right center' }}
          title="Prototype interaction wired"
          className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-blue-600 text-white shadow flex items-center justify-center pointer-events-none z-20 ring-2 ring-white dark:ring-slate-900"
        >
          <CornerDownRight className="w-3 h-3" />
        </div>
      )}

      {/* Hover Outline */}
      {!isSelected && (
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity border border-blue-500/70"
          style={{ borderRadius: borderRadiusValue }}
        />
      )}

      {/* Active Selection Frame + 8 Handles + Dimension Readout */}
      {isSelected && (
        <>
          <div
            className="absolute inset-0 pointer-events-none border-2 border-blue-600 dark:border-blue-500 z-10"
            style={{ borderRadius: node.type === 'frame' ? borderRadiusValue : 0 }}
          />

          {!node.locked &&
            HANDLES.map((h) => (
              <div
                key={h.id}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  onStartResizeNode(e, node, h.id);
                }}
                style={{
                  ...h.style,
                  cursor: h.cursor,
                  transform: `${h.style.transform || ''} scale(${invScale})`.trim(),
                }}
                className="absolute w-2.5 h-2.5 bg-white border-[1.5px] border-blue-600 rounded-[2px] shadow-sm z-30 hover:bg-blue-50"
              />
            ))}

          <div
            style={{
              transform: `translateX(-50%) scale(${invScale})`,
              transformOrigin: 'top center',
            }}
            className="absolute -bottom-6 left-1/2 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-mono tabular-nums whitespace-nowrap shadow-sm pointer-events-none z-20"
          >
            {Math.round(node.width)} × {Math.round(node.height)}
          </div>
        </>
      )}
    </div>
  );
}
