
import React from 'react';
import { Canvas } from './Canvas';
import { InputToolbar } from './InputToolbar';
import { InputPanelProps } from '../types';

export function InputPanel({
  mode,
  drawingMode,
  toolMode,
  data,
  onDataChange,
  onModeChange,
  onDrawingModeChange,
  onToolChange,
  width,
  height
}: InputPanelProps) {
  const panelSize = Math.min(width, height);

  return (
    <div className="space-y-4">
      <Canvas
        width={panelSize}
        height={panelSize}
        mode={mode}
        drawingMode={drawingMode}
        toolMode={toolMode}
        data={data}
        onDataChange={onDataChange}
      />
      
      <InputToolbar
        mode={mode}
        drawingMode={drawingMode}
        toolMode={toolMode}
        onModeChange={onModeChange}
        onDrawingModeChange={onDrawingModeChange}
        onToolChange={onToolChange}
      />
    </div>
  );
} 