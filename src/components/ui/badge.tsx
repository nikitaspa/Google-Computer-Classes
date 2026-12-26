import * as React from 'react';
import type { BadgeProps } from './types';

const styles = {
  neutral: {
    background: 'rgba(191, 215, 235, 0.09)',
    color: '#12234a',
    border: '1px solid rgba(191, 215, 235, 0.18)',
  },
  primary: {
    background: 'rgba(58, 174, 245, 0.12)',
    color: '#1743b5',
    border: '1px solid rgba(58, 174, 245, 0.28)',
  },
  success: {
    background: 'rgba(52, 211, 153, 0.12)',
    color: '#047149',
    border: '1px solid rgba(52, 211, 153, 0.32)',
  },
  warning: {
    background: 'rgba(251, 191, 36, 0.12)',
    color: '#815600',
    border: '1px solid rgba(251, 191, 36, 0.28)',
  },
  danger: {
    background: 'rgba(248, 113, 113, 0.12)',
    color: '#af1536',
    border: '1px solid rgba(248, 113, 113, 0.28)',
  },
};

export function Badge({ children, variant = 'neutral', rounded = false, className = '' }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: rounded ? '9999px' : '0.5rem',
        padding: '0.3rem 0.6rem',
        fontSize: '0.75rem',
        lineHeight: 1.4,
        fontWeight: 700,
        ...styles[variant],
      }}
      className={className}
    >
      {children}
    </span>
  );
}
