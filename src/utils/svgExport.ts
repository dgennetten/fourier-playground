import { FourierComponent } from '../types';

export function exportWaveAsSVG(
  components: FourierComponent[],
  width: number,
  height: number,
  componentCount: number
): string {
  const svgWidth = width;
  const svgHeight = height;
  const padding = 20;
  const plotWidth = svgWidth - 2 * padding;
  const plotHeight = svgHeight - 2 * padding;
  
  let svg = `<svg width="${svgWidth}" height="${svgHeight}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect width="${svgWidth}" height="${svgHeight}" fill="#111"/>`;
  
  // Draw reconstructed wave
  const wavePath = generateWavePath(components, plotWidth, plotHeight, padding);
  svg += `<path d="${wavePath}" stroke="#f1f" stroke-width="2" fill="none"/>`;
  
  // Draw component waves
  const visibleComponents = components.slice(0, componentCount);
  const componentHeight = plotHeight / (visibleComponents.length + 1);
  
  visibleComponents.forEach((component, index) => {
    const yOffset = padding + (index + 1) * componentHeight;
    const componentPath = generateComponentPath(component, plotWidth, componentHeight, padding, yOffset);
    svg += `<path d="${componentPath}" stroke="#0ff" stroke-width="1" fill="none"/>`;
  });
  
  svg += '</svg>';
  return svg;
}

function generateWavePath(
  components: FourierComponent[],
  width: number,
  height: number,
  padding: number
): string {
  const points: string[] = [];
  const steps = 200;
  
  for (let i = 0; i <= steps; i++) {
    const x = padding + (i / steps) * width;
    const normalizedX = (i / steps) * 2 * Math.PI;
    
    let y = height / 2;
    for (const component of components) {
      y += component.amp * Math.sin(component.freq * normalizedX + component.phase);
    }
    
    const yPos = padding + y;
    points.push(`${x},${yPos}`);
  }
  
  return `M${points.join(' L')}`;
}

function generateComponentPath(
  component: FourierComponent,
  width: number,
  height: number,
  padding: number,
  yOffset: number
): string {
  const points: string[] = [];
  const steps = 200;
  
  for (let i = 0; i <= steps; i++) {
    const x = padding + (i / steps) * width;
    const normalizedX = (i / steps) * 2 * Math.PI;
    const y = yOffset + height / 2 + component.amp * Math.sin(component.freq * normalizedX + component.phase);
    
    points.push(`${x},${y}`);
  }
  
  return `M${points.join(' L')}`;
} 