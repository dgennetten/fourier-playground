import {
  Plus,
  Minus,
  Download,
  Play,
  Square,
  Zap,
  ZapOff
} from 'lucide-react';
import { AppMode } from '../types';

interface OutputToolbarProps {
  mode: AppMode;
  componentCount: number;
  isPlaying?: boolean;
  isFast?: boolean;
  onComponentCountChange: (count: number) => void;
  onPlayToggle?: () => void;
  onSpeedToggle?: () => void;
  onExport: () => void;
}

export function OutputToolbar({
  mode,
  componentCount,
  isPlaying = false,
  isFast = false,
  onComponentCountChange,
  onPlayToggle,
  onSpeedToggle,
  onExport
}: OutputToolbarProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-fourier-dark/50 rounded-lg border border-fourier-cyan/30">
      {/* Component count display and controls */}
      <div className="flex items-center gap-3">
        <span className="text-fourier-cyan font-mono text-sm">
          {componentCount} Components
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => onComponentCountChange(Math.max(1, componentCount - 1))}
            className="p-1 rounded bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
            aria-label="Decrease Components"
          >
            <Minus size={14} />
          </button>
          <button
            onClick={() => onComponentCountChange(componentCount + 1)}
            className="p-1 rounded bg-fourier-dark text-fourier-cyan hover:bg-fourier-cyan/20 transition-colors"
            aria-label="Increase Components"
          >
            <Plus size={14} />
          </button>
        </div>
        
        {/* Slider for faster component count adjustment */}
        <div className="flex items-center gap-2">
          <input
            type="range"
            min="1"
            max="100"
            value={componentCount}
            onChange={(e) => onComponentCountChange(parseInt(e.target.value))}
            className="w-24 h-2 bg-fourier-dark rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #0ff 0%, #0ff ${(componentCount - 1) / 99 * 100}%, #333 ${(componentCount - 1) / 99 * 100}%, #333 100%)`
            }}
          />
        </div>
      </div>

      {/* Animation controls (only for cycloid mode) */}
      {mode === 'cycloid' && (
        <div className="flex gap-2">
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
            aria-label="Toggle Play"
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
        <Download size={16} />
      </button>
    </div>
  );
} 