import * as React from 'react';
import type { CardProps } from './types';

export function Card({ children, className = '', as: Component = 'div' }: CardProps) {
  const ComponentType = Component as keyof JSX.IntrinsicElements;

  return (
    <ComponentType
      style={{
        background: 'linear-gradient(180deg, #ffffff, #f6f9ff)',
        border: '1px solid rgba(143, 177, 215, 0.18)',
        borderRadius: '1rem',
        boxShadow: '0 8px 24px rgba(11, 18, 30, 0.24)',
      }}
      className={className}
    >
      {children}
    </ComponentType>
  );
}
