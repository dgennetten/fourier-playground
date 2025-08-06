import {
  Activity,
  RotateCcw,
  Pencil,
  PenTool,
  Eraser
} from 'lucide-react';
import { AppMode, DrawingMode, ToolMode } from '../types';

interface InputToolbarProps {
  mode: AppMode;
  drawingMode: DrawingMode;
  toolMode: ToolMode;
  onModeChange: (mode: AppMode) => void;
  onDrawingModeChange: (mode: DrawingMode) => void;
  onToolChange: (tool: ToolMode) => void;
}

export function InputToolbar({
  mode,
  drawingMode,
  toolMode,
  onModeChange,
  onDrawingModeChange,
  onToolChange
}: InputToolbarProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-fourier-dark/50 rounded-lg border border-fourier-cyan/30">
      {/* Mode toggles */}
      <div className="flex gap-2">
        <button
          onClick={() => onModeChange('wave')}
          className={`p-2 rounded-lg transition-colors ${
            mode === 'wave'
              ? 'bg-fourier-cyan text-fourier-dark'
              : 'bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20'
          }`}
          aria-label="Wave Decomposer Mode"
        >
          <Activity size={20} />
        </button>
        <button
          onClick={() => onModeChange('cycloid')}
          className={`p-2 rounded-lg transition-colors ${
            mode === 'cycloid'
              ? 'bg-fourier-cyan text-fourier-dark'
              : 'bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20'
          }`}
          aria-label="Cycloid Plotter Mode"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      {/* Drawing mode toggles */}
      <div className="flex gap-2">
        <button
          onClick={() => onDrawingModeChange('freehand')}
          className={`p-2 rounded-lg transition-colors ${
            drawingMode === 'freehand'
              ? 'bg-fourier-magenta text-fourier-dark'
              : 'bg-fourier-dark text-fourier-magenta hover:bg-fourier-magenta/20'
          }`}
          aria-label="Freehand Mode"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={() => onDrawingModeChange('vector')}
          className={`p-2 rounded-lg transition-colors ${
            drawingMode === 'vector'
              ? 'bg-fourier-magenta text-fourier-dark'
              : 'bg-fourier-dark text-fourier-magenta hover:bg-fourier-magenta/20'
          }`}
          aria-label="Vector Mode"
        >
          <PenTool size={16} />
        </button>
      </div>

      {/* Tool toggles */}
      <div className="flex gap-2">
        <button
          onClick={() => onToolChange('pencil')}
          className={`p-2 rounded-lg transition-colors ${
            toolMode === 'pencil'
              ? 'bg-fourier-cyan text-fourier-dark'
              : 'bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20'
          }`}
          aria-label="Pencil Tool"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={() => onToolChange('eraser')}
          className={`p-2 rounded-lg transition-colors ${
            toolMode === 'eraser'
              ? 'bg-fourier-cyan text-fourier-dark'
              : 'bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20'
          }`}
          aria-label="Eraser Tool"
        >
          <Eraser size={16} />
        </button>
      </div>
    </div>
  );
} 