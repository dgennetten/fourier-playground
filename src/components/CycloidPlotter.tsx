import { useRef, useEffect } from 'react';
import { FourierComponent } from '../types';

interface CycloidPlotterProps {
  width: number;
  height: number;
  components: FourierComponent[];
  componentCount: number;
  isPlaying: boolean;
  isFast: boolean;
}

export function CycloidPlotter({ 
  width, 
  height, 
  components, 
  componentCount, 
  isPlaying, 
  isFast 
}: CycloidPlotterProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw background
      ctx.fillStyle = '#111';
      ctx.fillRect(0, 0, width, height);
      
      if (components.length === 0) {
        // Draw placeholder text
        ctx.fillStyle = '#666';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Draw a closed loop in the input panel', width / 2, height / 2);
        return;
      }

      const centerX = width / 2;
      const centerY = height / 2;
      
      let x = centerX;
      let y = centerY;
      
      // Draw epicycles
      const visibleComponents = components.slice(0, componentCount);
      
      for (let i = 0; i < visibleComponents.length; i++) {
        const { freq, amp, phase } = visibleComponents[i];
        const angle = freq * timeRef.current + phase;
        const dx = amp * Math.cos(angle);
        const dy = amp * Math.sin(angle);
        
        // Draw vector
        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dx, y + dy);
        ctx.stroke();
        
        // Draw circle
        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x, y, amp, 0, 2 * Math.PI);
        ctx.stroke();
        
        x += dx;
        y += dy;
      }
      
      // Draw trace point
      if (isPlaying) {
        ctx.fillStyle = '#f1f';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fill();
      }
      
      if (isPlaying) {
        timeRef.current += isFast ? 0.05 : 0.02;
        animationRef.current = requestAnimationFrame(draw);
      }
    };
    
    if (isPlaying) {
      draw();
    } else {
      // Draw static state
      draw();
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [width, height, components, componentCount, isPlaying, isFast]);

  return (
    <div className="relative bg-fourier-dark rounded-lg border border-fourier-cyan overflow-hidden" style={{ aspectRatio: '1/1' }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="block w-full h-full"
      />
      
      {/* Animation status */}
      <div className="absolute top-2 left-2 bg-fourier-dark/80 text-fourier-cyan px-2 py-1 rounded text-xs">
        {isPlaying ? 'Playing' : 'Paused'} - {componentCount} Components
      </div>
      
      {/* Speed indicator */}
      <div className="absolute top-2 right-2 bg-fourier-dark/80 text-fourier-cyan px-2 py-1 rounded text-xs">
        {isFast ? 'Fast' : 'Slow'}
      </div>
    </div>
  );
} 