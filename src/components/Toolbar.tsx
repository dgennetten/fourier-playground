
import { 
  Activity, 
  RotateCcw, 
  Pencil, 
  PenTool, 
  Eraser, 
  Plus, 
  Minus, 
  Download,
  Play,
  Square,
  Zap,
  ZapOff
} from 'lucide-react';
import { ToolbarProps } from '../types';

export function Toolbar({
  mode,
  drawingMode,
  toolMode,
  componentCount,
  isPlaying = false,
  isFast = false,
  onModeChange,
  onDrawingModeChange,
  onToolChange,
  onComponentCountChange,
  onPlayToggle,
  onSpeedToggle,
  onExport
}: ToolbarProps) {
  return (
    <div className="flex items-center justify-between bg-fourier-dark p-3 rounded-lg border border-fourier-cyan">
      {/* Mode toggles - only show in input panel */}
      <div className="flex items-center space-x-2">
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
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onDrawingModeChange('freehand')}
          className={`p-2 rounded-lg transition-colors ${
            drawingMode === 'freehand' 
              ? 'bg-fourier-magenta text-fourier-dark' 
              : 'bg-fourier-dark text-fourier-magenta hover:bg-fourier-magenta/20'
          }`}
          aria-label="Freehand Mode"
        >
          <Pencil size={20} />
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
          <PenTool size={20} />
        </button>
      </div>

      {/* Tool toggles */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onToolChange('pencil')}
          className={`p-2 rounded-lg transition-colors ${
            toolMode === 'pencil' 
              ? 'bg-fourier-cyan text-fourier-dark' 
              : 'bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20'
          }`}
          aria-label="Pencil Tool"
        >
          <Pencil size={20} />
        </button>
        <button
          onClick={() => onToolChange('pen-tool')}
          className={`p-2 rounded-lg transition-colors ${
            toolMode === 'pen-tool' 
              ? 'bg-fourier-cyan text-fourier-dark' 
              : 'bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20'
          }`}
          aria-label="Pen Tool"
        >
          <PenTool size={20} />
        </button>
        <button
          onClick={() => onToolChange('eraser')}
          className={`p-2 rounded-lg transition-colors ${
            toolMode === 'eraser' 
              ? 'bg-red-500 text-white' 
              : 'bg-fourier-dark text-red-500 hover:bg-red-500/20'
          }`}
          aria-label="Eraser Tool"
        >
          <Eraser size={20} />
        </button>
      </div>

      {/* Component count controls */}
      <div className="flex items-center space-x-2">
        <span className="text-fourier-cyan font-mono text-sm min-w-[3rem] text-center">
          {componentCount}
        </span>
        <button
          onClick={() => onComponentCountChange(Math.max(1, componentCount - 1))}
          className="p-2 rounded-lg bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
          aria-label="Decrease Components"
        >
          <Minus size={16} />
        </button>
        <button
          onClick={() => onComponentCountChange(componentCount + 1)}
          className="p-2 rounded-lg bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
          aria-label="Increase Components"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Animation controls - only for cycloid mode */}
      {mode === 'cycloid' && (
        <div className="flex items-center space-x-2">
          <button
            onClick={onSpeedToggle}
            className="p-2 rounded-lg bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
            aria-label="Toggle Speed"
          >
            {isFast ? <Zap size={16} /> : <ZapOff size={16} />}
          </button>
          <button
            onClick={onPlayToggle}
            className="p-2 rounded-lg bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
            aria-label="Play/Pause Animation"
          >
            {isPlaying ? <Square size={16} /> : <Play size={16} />}
          </button>
        </div>
      )}

      {/* Export button */}
      <button
        onClick={onExport}
        className="p-2 rounded-lg bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
        aria-label="Export"
      >
        <Download size={20} />
      </button>
    </div>
  );
} 