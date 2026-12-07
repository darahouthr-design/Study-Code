export type DesignTool =
  | 'select'
  | 'hand'
  | 'frame'
  | 'rect'
  | 'ellipse'
  | 'line'
  | 'text';

export type NodeType = 'frame' | 'rect' | 'ellipse' | 'line' | 'text';

export type PrototypeTransition = 'instant' | 'dissolve' | 'slide-left';

export interface DesignNode {
  id: string;
  pageId: string;
  parentId: string | null;
  type: NodeType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  fill: string;
  opacity: number;
  stroke: string;
  strokeWidth: number;
  cornerRadius: number;
  visible: boolean;
  locked: boolean;
  shadow?: boolean;
  clipContent?: boolean;
  // Text properties
  text?: string;
  fontSize?: number;
  fontWeight?: number;
  fontFamily?: string;
  textAlign?: 'left' | 'center' | 'right';
  textColor?: string;
  lineHeight?: number;
  // Prototype interaction
  prototypeTargetFrameId?: string | null;
  prototypeTransition?: PrototypeTransition;
}

export interface DesignPage {
  id: string;
  name: string;
}

export interface DesignDocument {
  id: string;
  title: string;
  activePageId: string;
  pages: DesignPage[];
  nodes: DesignNode[];
  updatedAt: number;
}

export interface FramePreset {
  id: string;
  label: string;
  category: 'Mobile' | 'Tablet' | 'Desktop' | 'Component';
  width: number;
  height: number;
}

export interface UiAssetPreset {
  id: string;
  label: string;
  category: string;
  buildNodes: (pageId: string, parentId: string | null, x: number, y: number) => DesignNode[];
}
