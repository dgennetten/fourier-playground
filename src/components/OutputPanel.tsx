
import React from 'react';
import { WaveDecomposer } from './WaveDecomposer';
import { CycloidPlotter } from './CycloidPlotter';
import { OutputToolbar } from './OutputToolbar';
import { OutputPanelProps } from '../types';

export function OutputPanel({
  mode,
  data,
  onDataChange,
  components,
  dcOffset,
  componentCount,
  isPlaying = false,
  isFast = false,
  onComponentCountChange,
  onPlayToggle,
  onSpeedToggle,
  onExport,
  width,
  height
}: OutputPanelProps) {
  const panelSize = Math.min(width, height);

  return (
    <div className="space-y-4">
      {mode === 'wave' ? (
        <WaveDecomposer
          width={panelSize}
          height={panelSize}
          components={components}
          componentCount={componentCount}
          dcOffset={dcOffset}
        />
      ) : (
        <CycloidPlotter
          width={panelSize}
          height={panelSize}
          components={components}
          componentCount={componentCount}
          isPlaying={isPlaying}
          isFast={isFast}
        />
      )}
      
      <OutputToolbar
        mode={mode}
        componentCount={componentCount}
        isPlaying={isPlaying}
        isFast={isFast}
        onComponentCountChange={onComponentCountChange}
        onPlayToggle={onPlayToggle}
        onSpeedToggle={onSpeedToggle}
        onExport={onExport}
      />
    </div>
  );
} 