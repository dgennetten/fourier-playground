import { Point, BezierNode } from '../types';

export function createBezierNode(point: Point, width: number): BezierNode {
  const handleDistance = width * 0.1;
  return {
    point,
    control1: { x: point.x - handleDistance, y: point.y },
    control2: { x: point.x + handleDistance, y: point.y }
  };
}

export function bezierPoint(
  p0: Point, 
  p1: Point, 
  p2: Point, 
  p3: Point, 
  t: number
): Point {
  const mt = 1 - t;
  return {
    x: mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x,
    y: mt * mt * mt * p0.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * p3.y
  };
}

export function generateBezierPoints(nodes: BezierNode[]): Point[] {
  if (nodes.length < 2) return [];
  
  const points: Point[] = [];
  const steps = 50; // Number of points per segment
  
  for (let i = 0; i < nodes.length - 1; i++) {
    const current = nodes[i];
    const next = nodes[i + 1];
    
    for (let j = 0; j <= steps; j++) {
      const t = j / steps;
      const point = bezierPoint(
        current.point,
        current.control2,
        next.control1,
        next.point,
        t
      );
      points.push(point);
    }
  }
  
  return points;
}

export function findClosestNode(nodes: BezierNode[], point: Point, threshold: number = 10): number {
  let closestIndex = -1;
  let minDistance = Infinity;
  
  for (let i = 0; i < nodes.length; i++) {
    const distance = Math.sqrt(
      Math.pow(nodes[i].point.x - point.x, 2) + 
      Math.pow(nodes[i].point.y - point.y, 2)
    );
    
    if (distance < minDistance && distance < threshold) {
      minDistance = distance;
      closestIndex = i;
    }
  }
  
  return closestIndex;
}

export function updateBezierNode(
  nodes: BezierNode[], 
  index: number, 
  newPoint: Point,
  width: number
): BezierNode[] {
  const newNode = createBezierNode(newPoint, width);
  const updated = [...nodes];
  updated[index] = newNode;
  return updated;
} 