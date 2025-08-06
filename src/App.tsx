import React, { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { useFourier } from './hooks/useFourier';
import { useResponsiveLayout } from './hooks/useResponsiveLayout';
import { AppMode, WaveData, CycloidData, DrawingMode, ToolMode, Point } from './types';

export function App() {
  const [mode, setMode] = useState<AppMode>('wave');
  const [drawingMode, setDrawingMode] = useState<DrawingMode>('freehand');
  const [toolMode, setToolMode] = useState<ToolMode>('pencil');
  const [componentCount, setComponentCount] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFast, setIsFast] = useState(false);
  
  const { isMobile, panelSize } = useResponsiveLayout();
  
  // Initialize data based on mode with default wave data
  const [waveData, setWaveData] = useState<WaveData>({ 
    points: [
      { x: 20, y: 200 }, // Start point (will be adjusted by Canvas)
      { x: 380, y: 200 }  // End point (will be adjusted by Canvas)
    ] 
  });
  const [cycloidData, setCycloidData] = useState<CycloidData>({ points: [] });
  
  const currentData = mode === 'wave' ? waveData : cycloidData;
  
  const handleDataChange = useCallback((data: WaveData | CycloidData) => {
    if (mode === 'wave') {
      setWaveData(data as WaveData);
    } else {
      setCycloidData(data as CycloidData);
    }
  }, [mode]);
  
  // Compute Fourier components
  const fourierResult = useFourier(currentData.points);
  const { components, dcOffset } = fourierResult;
  
  const handleComponentCountChange = useCallback((count: number) => {
    setComponentCount(Math.max(1, Math.min(count, 100)));
  }, []);
  
  const handlePlayToggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);
  
  const handleSpeedToggle = useCallback(() => {
    setIsFast(prev => !prev);
  }, []);
  
  const handleExport = useCallback(() => {
    // TODO: Implement export functionality
    console.log('Export clicked');
  }, []);
  
  const handleModeChange = useCallback((newMode: AppMode) => {
    setMode(newMode);
    setComponentCount(1);
    setIsPlaying(false);
  }, []);
  
  const handleDrawingModeChange = useCallback((newDrawingMode: DrawingMode) => {
    setDrawingMode(newDrawingMode);
  }, []);
  
  const handleToolChange = useCallback((newToolMode: ToolMode) => {
    setToolMode(newToolMode);
  }, []);

  return (
    <div className="min-h-screen bg-fourier-dark text-fourier-light p-4">
      <div className={`max-w-7xl mx-auto ${isMobile ? 'space-y-4' : 'grid grid-cols-2 gap-4'}`}>
        <InputPanel
          mode={mode}
          drawingMode={drawingMode}
          toolMode={toolMode}
          data={currentData}
          onDataChange={handleDataChange}
          onModeChange={handleModeChange}
          onDrawingModeChange={handleDrawingModeChange}
          onToolChange={handleToolChange}
          width={panelSize.width}
          height={panelSize.height}
        />
        
        <OutputPanel
          mode={mode}
          data={currentData}
          onDataChange={handleDataChange}
          components={components}
          dcOffset={dcOffset}
          componentCount={componentCount}
          isPlaying={isPlaying}
          isFast={isFast}
          onComponentCountChange={handleComponentCountChange}
          onPlayToggle={handlePlayToggle}
          onSpeedToggle={handleSpeedToggle}
          onExport={handleExport}
          width={panelSize.width}
          height={panelSize.height}
        />
      </div>
    </div>
  );
} 