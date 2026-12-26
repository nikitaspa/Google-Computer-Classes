import * as React from 'react';
import type { SkeletonProps } from './types';

export function Skeleton({
  height = '1rem',
  width = '100%',
  rounded = true,
  className = '',
}: SkeletonProps) {
  return (
    <div
      aria-label="Loading"
      className={className}
      style={{
        height: typeof height === 'number' ? `${height}px` : height,
        width: typeof width === 'number' ? `${width}px` : width,
        borderRadius: rounded ? '0.75rem' : '0.25rem',
        background:
          'linear-gradient(90deg, rgba(143, 177, 215, 0.08), rgba(143, 177, 215, 0.18), rgba(143, 177, 215, 0.08))',
        backgroundSize: '200% 100%',
        animation: 'pulse 1.4s ease-in-out infinite',
      }}
    />
  );
}
