import { FourierComponent } from '../types';

export function exportCycloidAsHTML(
  components: FourierComponent[],
  isFast: boolean
): string {
  const timeIncrement = isFast ? 0.05 : 0.02;
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Fourier Epicycle Plotter</title>
  <style>
    body { background: #111; margin: 0; overflow: hidden; }
    svg { width: 100vw; height: 100vh; }
    circle, line { stroke: #0ff; stroke-width: 1; fill: none; }
    path { stroke: #f1f; stroke-width: 2; fill: none; }
  </style>
</head>
<body>
  <svg id="canvas"></svg>
  <script>
    const svg = document.getElementById("canvas");
    const width = window.innerWidth;
    const height = window.innerHeight;
    const center = { x: width / 2, y: height / 2 };

    let time = 0;
    const path = [];
    const fourier = ${JSON.stringify(components)};

    function draw() {
      svg.innerHTML = "";
      let x = center.x;
      let y = center.y;

      for (let i = 0; i < fourier.length; i++) {
        const { freq, amp, phase } = fourier[i];
        const angle = freq * time + phase;
        const dx = amp * Math.cos(angle);
        const dy = amp * Math.sin(angle);

        // Draw vector
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", x);
        line.setAttribute("y1", y);
        line.setAttribute("x2", x + dx);
        line.setAttribute("y2", y + dy);
        svg.appendChild(line);

        // Draw circle
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", amp);
        svg.appendChild(circle);

        x += dx;
        y += dy;
      }

      path.push({ x, y });
      if (path.length > 1000) path.shift();

      const trace = document.createElementNS("http://www.w3.org/2000/svg", "path");
      const d = path.map((p, i) => (i === 0 ? \`M\${p.x},\${p.y}\` : \`L\${p.x},\${p.y}\`)).join(" ");
      trace.setAttribute("d", d);
      svg.appendChild(trace);

      time += ${timeIncrement};
      requestAnimationFrame(draw);
    }

    draw();
  </script>
</body>
</html>`;
} 