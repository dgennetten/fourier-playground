import { useRef, useCallback, useEffect } from 'react';
import { Point, BezierNode, DrawingMode, ToolMode, AppMode } from '../types';
import { createBezierNode, findClosestNode, generateBezierPoints } from '../utils/bezier';

export function useCanvas(
  width: number,
  height: number,
  mode: AppMode,
  drawingMode: DrawingMode,
  toolMode: ToolMode
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const pointsRef = useRef<Point[]>([]);
  const bezierNodesRef = useRef<BezierNode[]>([]);
  const selectedNodeRef = useRef<number>(-1);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);
    pointsRef.current = [];
    bezierNodesRef.current = [];
    selectedNodeRef.current = -1;

    // Initialize with circle for cycloid mode
    if (mode === 'cycloid' && drawingMode === 'freehand') {
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.3;
      
      for (let i = 0; i <= 64; i++) {
        const angle = (i / 64) * 2 * Math.PI;
        pointsRef.current.push({
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle)
        });
      }
    }
  }, [width, height, mode, drawingMode]);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = '#0ff';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (drawingMode === 'freehand' && pointsRef.current.length > 1) {
      ctx.beginPath();
      ctx.moveTo(pointsRef.current[0].x, pointsRef.current[0].y);
      
      for (let i = 1; i < pointsRef.current.length; i++) {
        ctx.lineTo(pointsRef.current[i].x, pointsRef.current[i].y);
      }
      
      ctx.stroke();
    } else if (drawingMode === 'vector' && bezierNodesRef.current.length > 1) {
      const bezierPoints = generateBezierPoints(bezierNodesRef.current);
      
      if (bezierPoints.length > 1) {
        ctx.beginPath();
        ctx.moveTo(bezierPoints[0].x, bezierPoints[0].y);
        
        for (let i = 1; i < bezierPoints.length; i++) {
          ctx.lineTo(bezierPoints[i].x, bezierPoints[i].y);
        }
        
        ctx.stroke();
      }

      // Draw control points and handles
      bezierNodesRef.current.forEach((node, index) => {
        ctx.fillStyle = index === selectedNodeRef.current ? '#f1f' : '#0ff';
        ctx.beginPath();
        ctx.arc(node.point.x, node.point.y, 4, 0, 2 * Math.PI);
        ctx.fill();

        // Draw control handles
        ctx.strokeStyle = '#0ff';
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(node.point.x, node.point.y);
        ctx.lineTo(node.control1.x, node.control1.y);
        ctx.moveTo(node.point.x, node.point.y);
        ctx.lineTo(node.control2.x, node.control2.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#0ff';
        ctx.beginPath();
        ctx.arc(node.control1.x, node.control1.y, 2, 0, 2 * Math.PI);
        ctx.arc(node.control2.x, node.control2.y, 2, 0, 2 * Math.PI);
        ctx.fill();
      });
    }
  }, [width, height, drawingMode]);

  const getMousePos = useCallback((e: React.MouseEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const pos = getMousePos(e);
    isDrawingRef.current = true;

    if (toolMode === 'eraser') {
      clearCanvas();
      return;
    }

    if (drawingMode === 'freehand') {
      pointsRef.current = [pos];
    } else if (drawingMode === 'vector') {
      const closestIndex = findClosestNode(bezierNodesRef.current, pos);
      
      if (closestIndex >= 0) {
        // Delete existing node
        bezierNodesRef.current.splice(closestIndex, 1);
        selectedNodeRef.current = -1;
      } else {
        // Add new node
        const newNode = createBezierNode(pos, width);
        bezierNodesRef.current.push(newNode);
        selectedNodeRef.current = bezierNodesRef.current.length - 1;
      }
    }
  }, [getMousePos, toolMode, drawingMode, clearCanvas, width]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;

    const pos = getMousePos(e);

    if (drawingMode === 'freehand' && toolMode === 'pencil') {
      pointsRef.current.push(pos);
    } else if (drawingMode === 'vector' && selectedNodeRef.current >= 0) {
      const node = bezierNodesRef.current[selectedNodeRef.current];
      const deltaX = pos.x - node.point.x;
      const deltaY = pos.y - node.point.y;
      
      node.point = pos;
      node.control1.x += deltaX;
      node.control1.y += deltaY;
      node.control2.x += deltaX;
      node.control2.y += deltaY;
    }
  }, [getMousePos, drawingMode, toolMode]);

  const handleMouseUp = useCallback(() => {
    isDrawingRef.current = false;
    selectedNodeRef.current = -1;
  }, []);

  useEffect(() => {
    drawCanvas();
  }, [drawCanvas]);

  useEffect(() => {
    clearCanvas();
  }, [clearCanvas]);

  return {
    canvasRef,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    getPoints: () => pointsRef.current,
    getBezierNodes: () => bezierNodesRef.current,
    clearCanvas
  };
} 