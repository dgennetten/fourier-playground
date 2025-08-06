import { useEffect, useRef, useState } from 'react';
import { CanvasProps, BezierNode } from '../types';

export function Canvas({
  width,
  height,
  mode,
  drawingMode,
  toolMode,
  onDataChange
}: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const pointsRef = useRef<{ x: number; y: number }[]>([]);
  const currentWaveRef = useRef<{ x: number; y: number }[]>([]);
  
  // Vector mode state
  const [bezierNodes, setBezierNodes] = useState<BezierNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [draggingHandle, setDraggingHandle] = useState<'control1' | 'control2' | null>(null);

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, width, height);

    // Draw grid or guide lines
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    
    // Vertical center line
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();
    
    // Horizontal center line
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    
    ctx.setLineDash([]);

    if (mode === 'wave') {
      // Draw start and end points for wave mode
      const startX = 20;
      const endX = width - 20;
      const centerY = height / 2;
      
      // Draw start point
      ctx.fillStyle = '#0ff';
      ctx.beginPath();
      ctx.arc(startX, centerY, 4, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw end point
      ctx.beginPath();
      ctx.arc(endX, centerY, 4, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw initial dashed line connecting start and end
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(startX, centerY);
      ctx.lineTo(endX, centerY);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Initialize current wave as straight line
      currentWaveRef.current = [
        { x: startX, y: centerY },
        { x: endX, y: centerY }
      ];

      // Initialize vector mode with start and end nodes
      if (drawingMode === 'vector') {
        const startNode: BezierNode = {
          point: { x: startX, y: centerY },
          control1: { x: startX + 20, y: centerY },
          control2: { x: startX - 20, y: centerY }
        };
        
        const endNode: BezierNode = {
          point: { x: endX, y: centerY },
          control1: { x: endX + 20, y: centerY },
          control2: { x: endX - 20, y: centerY }
        };
        
        setBezierNodes([startNode, endNode]);
      }
    } else {
      // Initialize with circle for cycloid mode
      if (drawingMode === 'freehand') {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) * 0.3;
        
        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.stroke();
      }
    }
  }, [width, height, mode, drawingMode]);

  const drawCurrentWave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear and redraw background
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, width, height);

    // Redraw grid
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (mode === 'wave') {
      const startX = 20;
      const endX = width - 20;
      const centerY = height / 2;
      
      // Draw start and end points
      ctx.fillStyle = '#0ff';
      ctx.beginPath();
      ctx.arc(startX, centerY, 4, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(endX, centerY, 4, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw current wave
      if (currentWaveRef.current.length > 1) {
        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(currentWaveRef.current[0].x, currentWaveRef.current[0].y);
        
        for (let i = 1; i < currentWaveRef.current.length; i++) {
          ctx.lineTo(currentWaveRef.current[i].x, currentWaveRef.current[i].y);
        }
        ctx.stroke();
      }
    }
  };

  const drawBezierNodes = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw Bezier curve
    if (bezierNodes.length > 1) {
      ctx.strokeStyle = '#0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      // Start at first node
      ctx.moveTo(bezierNodes[0].point.x, bezierNodes[0].point.y);
      
      // Draw Bezier curve through all nodes
      for (let i = 0; i < bezierNodes.length - 1; i++) {
        const current = bezierNodes[i];
        const next = bezierNodes[i + 1];
        
        // Use control points for smooth curve
        ctx.bezierCurveTo(
          current.control1.x, current.control1.y,
          next.control2.x, next.control2.y,
          next.point.x, next.point.y
        );
      }
      
      ctx.stroke();
    }

    // Draw nodes and control handles
    bezierNodes.forEach((node, index) => {
      // Draw node
      ctx.fillStyle = selectedNode === index ? '#f1f' : '#0ff';
      ctx.beginPath();
      ctx.arc(node.point.x, node.point.y, 6, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw control handles
      ctx.strokeStyle = '#f1f';
      ctx.lineWidth = 1;
      
      // Control point 1
      ctx.beginPath();
      ctx.moveTo(node.point.x, node.point.y);
      ctx.lineTo(node.control1.x, node.control1.y);
      ctx.stroke();
      
      ctx.fillStyle = '#f1f';
      ctx.beginPath();
      ctx.arc(node.control1.x, node.control1.y, 3, 0, 2 * Math.PI);
      ctx.fill();
      
      // Control point 2
      ctx.beginPath();
      ctx.moveTo(node.point.x, node.point.y);
      ctx.lineTo(node.control2.x, node.control2.y);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(node.control2.x, node.control2.y, 3, 0, 2 * Math.PI);
      ctx.fill();
    });
  };

  const bezierToPoints = (nodes: BezierNode[]): { x: number; y: number }[] => {
    if (nodes.length < 2) return [];
    
    const points: { x: number; y: number }[] = [];
    const steps = 50; // Number of points to sample per segment
    
    for (let i = 0; i < nodes.length - 1; i++) {
      const current = nodes[i];
      const next = nodes[i + 1];
      
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        
        // Cubic Bezier curve formula
        const x = Math.pow(1 - t, 3) * current.point.x +
                 3 * Math.pow(1 - t, 2) * t * current.control1.x +
                 3 * (1 - t) * Math.pow(t, 2) * next.control2.x +
                 Math.pow(t, 3) * next.point.x;
        
        const y = Math.pow(1 - t, 3) * current.point.y +
                 3 * Math.pow(1 - t, 2) * t * current.control1.y +
                 3 * (1 - t) * Math.pow(t, 2) * next.control2.y +
                 Math.pow(t, 3) * next.point.y;
        
        points.push({ x, y });
      }
    }
    
    return points;
  };

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const findNodeAtPosition = (pos: { x: number; y: number }, threshold: number = 10) => {
    for (let i = 0; i < bezierNodes.length; i++) {
      const node = bezierNodes[i];
      const distance = Math.sqrt((pos.x - node.point.x) ** 2 + (pos.y - node.point.y) ** 2);
      if (distance <= threshold) {
        return i;
      }
    }
    return -1;
  };

  const findHandleAtPosition = (pos: { x: number; y: number }, threshold: number = 8) => {
    for (let i = 0; i < bezierNodes.length; i++) {
      const node = bezierNodes[i];
      
      // Check control point 1
      const distance1 = Math.sqrt((pos.x - node.control1.x) ** 2 + (pos.y - node.control1.y) ** 2);
      if (distance1 <= threshold) {
        return { nodeIndex: i, handle: 'control1' as const };
      }
      
      // Check control point 2
      const distance2 = Math.sqrt((pos.x - node.control2.x) ** 2 + (pos.y - node.control2.y) ** 2);
      if (distance2 <= threshold) {
        return { nodeIndex: i, handle: 'control2' as const };
      }
    }
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);
    
    if (drawingMode === 'vector') {
      // Vector mode - handle Bezier nodes
      const nodeIndex = findNodeAtPosition(mousePos);
      const handleInfo = findHandleAtPosition(mousePos);
      
      if (handleInfo) {
        // Start dragging control handle
        setDraggingHandle(handleInfo.handle);
        setSelectedNode(handleInfo.nodeIndex);
      } else if (nodeIndex !== -1) {
        // Clicked on existing node - delete it (but don't delete start/end nodes)
        if (nodeIndex !== 0 && nodeIndex !== bezierNodes.length - 1) {
          const newNodes = bezierNodes.filter((_, index) => index !== nodeIndex);
          setBezierNodes(newNodes);
          setSelectedNode(null);
          
          // Update data
          onDataChange({
            points: currentWaveRef.current,
            bezierNodes: newNodes
          });
        }
      } else {
        // Add new node between existing nodes
        const newNode: BezierNode = {
          point: { x: mousePos.x, y: mousePos.y },
          control1: { x: mousePos.x + 20, y: mousePos.y }, // Default control points
          control2: { x: mousePos.x - 20, y: mousePos.y }
        };
        
        // Find the best position to insert the new node
        let insertIndex = bezierNodes.length - 1; // Default to end (before last node)
        
        // If we have more than 2 nodes, find the best segment to insert into
        if (bezierNodes.length > 2) {
          let minDistance = Infinity;
          for (let i = 0; i < bezierNodes.length - 1; i++) {
            const start = bezierNodes[i].point;
            const end = bezierNodes[i + 1].point;
            
            // Calculate distance from point to line segment
            const A = mousePos.x - start.x;
            const B = mousePos.y - start.y;
            const C = end.x - start.x;
            const D = end.y - start.y;
            
            const dot = A * C + B * D;
            const lenSq = C * C + D * D;
            let param = -1;
            
            if (lenSq !== 0) param = dot / lenSq;
            
            let xx, yy;
            if (param < 0) {
              xx = start.x;
              yy = start.y;
            } else if (param > 1) {
              xx = end.x;
              yy = end.y;
            } else {
              xx = start.x + param * C;
              yy = start.y + param * D;
            }
            
            const distance = Math.sqrt((mousePos.x - xx) ** 2 + (mousePos.y - yy) ** 2);
            if (distance < minDistance) {
              minDistance = distance;
              insertIndex = i + 1;
            }
          }
        }
        
        const newNodes = [...bezierNodes];
        newNodes.splice(insertIndex, 0, newNode);
        setBezierNodes(newNodes);
        setSelectedNode(insertIndex);
        
        // Update data
        onDataChange({
          points: currentWaveRef.current,
          bezierNodes: newNodes
        });
      }
    } else {
      // Freehand mode
      isDrawingRef.current = true;
      pointsRef.current = [mousePos];

      // Start drawing
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(mousePos.x, mousePos.y);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const mousePos = getMousePos(e);
    
    if (drawingMode === 'vector') {
      // Vector mode - handle dragging
      if (draggingHandle && selectedNode !== null) {
        const node = bezierNodes[selectedNode];
        const newNodes = [...bezierNodes];
        
        if (draggingHandle === 'control1') {
          newNodes[selectedNode] = {
            ...node,
            control1: { x: mousePos.x, y: mousePos.y }
          };
        } else {
          newNodes[selectedNode] = {
            ...node,
            control2: { x: mousePos.x, y: mousePos.y }
          };
        }
        
        setBezierNodes(newNodes);
        
        // Update data
        onDataChange({
          points: currentWaveRef.current,
          bezierNodes: newNodes
        });
      }
    } else if (isDrawingRef.current) {
      // Freehand mode
      pointsRef.current.push(mousePos);

      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        ctx.lineTo(mousePos.x, mousePos.y);
        ctx.stroke();
      }
    }
  };

  const handleMouseUp = () => {
    if (drawingMode === 'vector') {
      // Vector mode - stop dragging
      setDraggingHandle(null);
    } else if (isDrawingRef.current) {
      // Freehand mode
      isDrawingRef.current = false;

      if (mode === 'wave') {
        // For wave mode, create a complete wave by connecting to start/end points
        const startX = 20;
        const endX = width - 20;
        const centerY = height / 2;
        
        // Create the complete wave path
        const completeWave = [
          { x: startX, y: centerY }, // Start point
          ...pointsRef.current,       // Freehand points
          { x: endX, y: centerY }    // End point
        ];
        
        // Update the current wave
        currentWaveRef.current = completeWave;
        
        // Redraw the canvas with the new wave
        drawCurrentWave();
        
        // Update data
        onDataChange({
          points: completeWave,
          bezierNodes: []
        });
      } else {
        // For cycloid mode, just use the drawn points
        onDataChange({
          points: pointsRef.current,
          bezierNodes: [],
          isClosed: true
        });
      }
    }
  };

  // Redraw canvas when bezier nodes change
  useEffect(() => {
    if (drawingMode === 'vector') {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear and redraw background
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#111';
      ctx.fillRect(0, 0, width, height);

      // Redraw grid
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Bezier nodes and curve
      drawBezierNodes();
      
      // Convert bezier nodes to points and update data
      const points = bezierToPoints(bezierNodes);
      if (points.length > 0) {
        onDataChange({
          points: points,
          bezierNodes: bezierNodes
        });
      }
    }
  }, [bezierNodes, selectedNode, width, height, drawingMode]);

  return (
    <div className="relative bg-fourier-dark rounded-lg border border-fourier-cyan overflow-hidden" style={{ aspectRatio: '1/1' }}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="block cursor-crosshair w-full h-full"
        style={{ touchAction: 'none' }}
      />
      
      {/* Mode indicator */}
      <div className="absolute top-2 left-2 bg-fourier-dark/80 text-fourier-cyan px-2 py-1 rounded text-xs">
        {mode === 'wave' ? 'Wave Decomposer' : 'Cycloid Plotter'}
      </div>
      
      {/* Drawing mode indicator */}
      <div className="absolute top-2 right-2 bg-fourier-dark/80 text-fourier-magenta px-2 py-1 rounded text-xs">
        {drawingMode === 'freehand' ? 'Freehand' : 'Vector'}
      </div>
    </div>
  );
} 