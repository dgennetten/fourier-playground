import { useMemo } from 'react';
import { Point, FourierComponent } from '../types';

export function useFourier(points: Point[]): { components: FourierComponent[], dcOffset: number } {
  return useMemo(() => {
    if (points.length < 2) return { components: [], dcOffset: 0 };

    // Compute Fourier series from the input wave
    const components: FourierComponent[] = [];
    const n = points.length;
    
    // Calculate the DC offset (average value)
    let dcSum = 0;
    for (let i = 0; i < n; i++) {
      dcSum += points[i].y;
    }
    const dcOffset = dcSum / n;
    
    console.log('DC Offset:', dcOffset);
    console.log('Input points:', points.slice(0, 5));
    
    // Check if this is essentially a straight line (all Y values are very close)
    const yValues = points.map(p => p.y);
    const yMin = Math.min(...yValues);
    const yMax = Math.max(...yValues);
    const yRange = yMax - yMin;
    
    console.log('Y range:', yRange);
    
    // If the Y range is very small, treat as a straight line
    // Use a smaller threshold since typical wave amplitudes might be small
    if (yRange < 2) {
      console.log('Detected straight line - no Fourier components needed');
      return { components: [], dcOffset };
    }
    
    // For each frequency component (starting from 1, not 0)
    for (let k = 1; k < Math.min(n, 50); k++) {
      let aSum = 0; // Cosine coefficient
      let bSum = 0; // Sine coefficient
      
      // Compute the k-th Fourier coefficient
      for (let i = 0; i < n; i++) {
        const t = (i / (n - 1)) * 2 * Math.PI; // Normalize to [0, 2π]
        const y = points[i].y;
        
        // Remove DC offset for oscillating components
        const f = y - dcOffset;
        
        // Proper Fourier coefficients with correct normalization
        aSum += f * Math.cos(k * t);
        bSum += f * Math.sin(k * t);
      }
      
      // Normalize properly for discrete Fourier transform
      const a = (2 * aSum) / n;
      const b = (2 * bSum) / n;
      
      // Convert to amplitude and phase
      const amp = Math.sqrt(a * a + b * b);
      // Standard phase calculation
      const phase = Math.atan2(b, a);
      
      if (amp > 0.01) { // Lower threshold to include more components
        components.push({
          freq: k,
          amp: amp,
          phase: phase
        });
        
        if (k <= 3) {
          console.log(`Component ${k}: amp=${amp.toFixed(2)}, phase=${phase.toFixed(2)}, a=${a.toFixed(2)}, b=${b.toFixed(2)}`);
        }
      }
    }
    
    // Sort by amplitude (largest first)
    return { 
      components: components.sort((a, b) => b.amp - a.amp),
      dcOffset 
    };
  }, [points]);
} 