import * as React from 'react';
import type { EmptyStateProps } from './types';

export function EmptyState({ title, description, action, icon, className = '' }: EmptyStateProps) {
  return (
    <div
      className={className}
      style={{
        display: 'grid',
        placeItems: 'center',
        textAlign: 'center',
        padding: '2rem 1rem',
        border: '1px dashed rgba(143, 177, 215, 0.2)',
        borderRadius: '1rem',
        background: 'rgba(8, 21, 34, 0.4)',
      }}
    >
      {icon ? <div style={{ marginBottom: '0.75rem' }}>{icon}</div> : null}
      <h3 style={{ fontSize: '1.1rem', margin: 0, color: '#12234a' }}>{title}</h3>
      {description ? (
        <p style={{ marginTop: '0.5rem', maxWidth: '32rem', color: '#52637d' }}>{description}</p>
      ) : null}
      {action ? <div style={{ marginTop: '1rem' }}>{action}</div> : null}
    </div>
  );
}
