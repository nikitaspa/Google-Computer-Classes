import * as React from 'react';
import type { AlertProps } from './types';

const styles = {
  info: {
    background: 'rgba(58, 174, 245, 0.08)',
    border: '1px solid rgba(58, 174, 245, 0.26)',
    color: '#12234a',
  },
  success: {
    background: 'rgba(52, 211, 153, 0.08)',
    border: '1px solid rgba(52, 211, 153, 0.28)',
    color: '#047149',
  },
  warning: {
    background: 'rgba(251, 191, 36, 0.08)',
    border: '1px solid rgba(251, 191, 36, 0.28)',
    color: '#815600',
  },
  danger: {
    background: 'rgba(248, 113, 113, 0.08)',
    border: '1px solid rgba(248, 113, 113, 0.28)',
    color: '#af1536',
  },
};

export function Alert({ title, children, variant = 'info', className = '' }: AlertProps) {
  return (
    <div
      role="alert"
      className={className}
      style={{
        padding: '0.875rem 1rem',
        borderRadius: '0.75rem',
        ...styles[variant],
      }}
    >
      {title ? <strong style={{ display: 'block', marginBottom: '0.35rem' }}>{title}</strong> : null}
      <div>{children}</div>
    </div>
  );
}
