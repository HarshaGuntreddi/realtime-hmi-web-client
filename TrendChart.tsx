import React from 'react';
import type { TrendPoint } from './types';

// minimal svg line chart, just to show trend capability

interface Props {
  points: TrendPoint[];
  width?: number;
  height?: number;
}

export const TrendChart: React.FC<Props> = ({ points, width = 400, height = 120 }) => {
  if (!points.length) {
    return <div style={{ fontSize: 12, opacity: 0.7 }}>no trend data</div>;
  }

  const xs = points.map(p => p.ts);
  const ys = points.map(p => p.value);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const norm = (p: TrendPoint) => {
    const x = (p.ts - minX) / (maxX - minX || 1);
    const y = (p.value - minY) / (maxY - minY || 1);
    return {
      x: x * (width - 10) + 5,
      y: height - 5 - y * (height - 10)
    };
  };

  const path = points
    .map((p, i) => {
      const { x, y } = norm(p);
      return (i === 0 ? 'M' : 'L') + x + ' ' + y;
    })
    .join(' ');

  return (
    <svg width={width} height={height} style={{ background: '#050708', borderRadius: 4 }}>
      <path d={path} fill="none" stroke="#42b983" strokeWidth="1.4" />
    </svg>
  );
};
