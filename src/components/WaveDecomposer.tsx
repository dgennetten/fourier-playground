import { useRef, useEffect } from 'react';
import { FourierComponent } from '../types';

interface WaveDecomposerProps {
  width: number;
  height: number;
  components: FourierComponent[];
  componentCount: number;
  dcOffset?: number;
}

export function WaveDecomposer({ width, height, components, componentCount, dcOffset = 0 }: WaveDecomposerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, width, height);

    if (components.length === 0) {
      // Draw placeholder text or straight line
      if (dcOffset !== 0) {
        // Draw a straight line at the DC offset level
        const padding = 20;
        const plotWidth = width - 2 * padding;
        // Map DC offset from input coordinate system to canvas coordinate system
        const y = height / 2 + (dcOffset - 200); // Adjust for typical input Y range around 200
        
        ctx.strokeStyle = '#f1f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(padding + plotWidth, y);
        ctx.stroke();
      } else {
        // Draw placeholder text
        ctx.fillStyle = '#666';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Draw a wave in the input panel', width / 2, height / 2);
      }
      return;
    }

    console.log('Reconstruction DC Offset:', dcOffset);
    console.log('Visible components:', components.slice(0, componentCount));

    const padding = 20;
    const plotWidth = width - 2 * padding;
    const plotHeight = height - 2 * padding;
    
    // Draw reconstructed wave
    ctx.strokeStyle = '#f1f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const x = padding + (i / steps) * plotWidth;
      const t = (i / steps) * 2 * Math.PI; // Normalize to [0, 2π]
      
      let y = height / 2; // Start at center
      const visibleComponents = components.slice(0, componentCount);
      
      // Sum up all the Fourier components using standard Fourier series
      for (const component of visibleComponents) {
        // Use standard Fourier series: a*cos(kt) + b*sin(kt)
        // where a = amp*cos(phase) and b = amp*sin(phase)
        const a = component.amp * Math.cos(component.phase);
        const b = component.amp * Math.sin(component.phase);
        y += a * Math.cos(component.freq * t) + b * Math.sin(component.freq * t);
      }
      
      // Add back the DC offset, adjusted for coordinate system
      y += (dcOffset - 200); // Adjust for typical input Y range around 200
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
    
    // Draw component count indicator
    ctx.fillStyle = '#0ff';
    ctx.font = '12px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`${componentCount} Components`, padding, height - padding);
    
  }, [width, height, components, componentCount, dcOffset]);

  return (
    <div className="relative bg-fourier-dark rounded-lg border border-fourier-cyan overflow-hidden" style={{ aspectRatio: '1/1' }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="block w-full h-full"
      />
      
      {/* Component count indicator */}
      <div className="absolute top-2 left-2 bg-fourier-dark/80 text-fourier-cyan px-2 py-1 rounded text-xs">
        {componentCount} Components
      </div>
    </div>
  );
} 