export interface Point {
  x: number;
  y: number;
}

export interface BezierNode {
  point: Point;
  control1: Point;
  control2: Point;
}

export interface FourierComponent {
  freq: number;
  amp: number;
  phase: number;
}

export interface WaveData {
  points: Point[];
  bezierNodes?: BezierNode[];
}

export interface CycloidData {
  points: Point[];
  bezierNodes?: BezierNode[];
  isClosed?: boolean;
}

export type DrawingMode = 'freehand' | 'vector';
export type ToolMode = 'pencil' | 'pen-tool' | 'eraser';
export type AppMode = 'wave' | 'cycloid';

export interface ToolbarProps {
  mode: AppMode;
  drawingMode: DrawingMode;
  toolMode: ToolMode;
  componentCount: number;
  isPlaying?: boolean;
  isFast?: boolean;
  onModeChange: (mode: AppMode) => void;
  onDrawingModeChange: (mode: DrawingMode) => void;
  onToolChange: (tool: ToolMode) => void;
  onComponentCountChange: (count: number) => void;
  onPlayToggle?: () => void;
  onSpeedToggle?: () => void;
  onExport: () => void;
}

export interface CanvasProps {
  width: number;
  height: number;
  mode: AppMode;
  drawingMode: DrawingMode;
  toolMode: ToolMode;
  data: WaveData | CycloidData;
  onDataChange: (data: WaveData | CycloidData) => void;
}

export interface InputPanelProps {
  mode: AppMode;
  drawingMode: DrawingMode;
  toolMode: ToolMode;
  data: WaveData | CycloidData;
  onDataChange: (data: WaveData | CycloidData) => void;
  onModeChange: (mode: AppMode) => void;
  onDrawingModeChange: (mode: DrawingMode) => void;
  onToolChange: (tool: ToolMode) => void;
  width: number;
  height: number;
}

export interface OutputPanelProps {
  mode: AppMode;
  data: WaveData | CycloidData;
  onDataChange: (data: WaveData | CycloidData) => void;
  components: FourierComponent[];
  dcOffset: number;
  componentCount: number;
  isPlaying?: boolean;
  isFast?: boolean;
  onComponentCountChange: (count: number) => void;
  onPlayToggle?: () => void;
  onSpeedToggle?: () => void;
  onExport: () => void;
  width: number;
  height: number;
} 