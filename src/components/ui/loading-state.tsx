import * as React from 'react';
import { Skeleton } from './skeleton';
import type { LoadingStateProps } from './types';

export function LoadingState({ label = 'Loading...', className = '' }: LoadingStateProps) {
  return (
    <div className={className} style={{ display: 'grid', gap: '0.75rem', width: '100%' }}>
      <Skeleton height={20} width="65%" />
      <Skeleton height={12} width="100%" />
      <Skeleton height={12} width="85%" />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#52637d',
          fontSize: '0.875rem',
        }}
      >
        <span aria-live="polite">{label}</span>
      </div>
    </div>
  );
}
