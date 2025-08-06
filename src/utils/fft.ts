import { fft } from 'fft-js';
import { Point, FourierComponent } from '../types';

export function computeFourierSeries(points: Point[]): FourierComponent[] {
  if (points.length < 2) return [];

  // Ensure we have a power of 2 for FFT
  const n = Math.pow(2, Math.ceil(Math.log2(points.length)));
  const paddedPoints = [...points];
  
  // Pad with the last point if necessary
  while (paddedPoints.length < n) {
    paddedPoints.push(paddedPoints[paddedPoints.length - 1]);
  }

  // Convert points to complex numbers (x + iy)
  const real = paddedPoints.map(p => p.x);
  const imag = paddedPoints.map(p => p.y);
  
  // Compute FFT
  const fftResult = fft(real, imag);
  
  // Convert to Fourier components
  const components: FourierComponent[] = [];
  const maxComponents = Math.min(fftResult.real.length, 100); // Limit to 100 components
  
  for (let i = 0; i < maxComponents; i++) {
    const real = fftResult.real[i];
    const imag = fftResult.imag[i];
    const amp = Math.sqrt(real * real + imag * imag) / n;
    const phase = Math.atan2(imag, real);
    
    if (amp > 0.1) { // Filter out very small components
      components.push({
        freq: i,
        amp,
        phase
      });
    }
  }
  
  // Sort by amplitude (descending)
  return components.sort((a, b) => b.amp - a.amp);
}

export function reconstructWave(
  components: FourierComponent[], 
  x: number, 
  maxX: number
): number {
  let y = 0;
  const normalizedX = (x / maxX) * 2 * Math.PI;
  
  for (const component of components) {
    y += component.amp * Math.sin(component.freq * normalizedX + component.phase);
  }
  
  return y;
}

export function reconstructCycloid(
  components: FourierComponent[], 
  time: number
): Point {
  let x = 0;
  let y = 0;
  
  for (const component of components) {
    const angle = component.freq * time + component.phase;
    x += component.amp * Math.cos(angle);
    y += component.amp * Math.sin(angle);
  }
  
  return { x, y };
} 