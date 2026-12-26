'use client';
import * as React from 'react';
import type { ModalProps } from './types';

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  className = '',
}: ModalProps) {
  if (!isOpen) return null;

  const widthMap = {
    sm: '24rem',
    md: '32rem',
    lg: '40rem',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'dialog-title' : undefined}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        background: 'rgba(7, 17, 31, 0.72)',
        padding: '1rem',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: widthMap[size],
          background: '#ffffff',
          borderRadius: '1rem',
          border: '1px solid rgba(143, 177, 215, 0.18)',
          boxShadow: '0 20px 50px rgba(7, 17, 31, 0.45)',
          overflow: 'hidden',
        }}
        className={className}
      >
        {(title || description) && (
          <div style={{ padding: '1.25rem 1.25rem 0.75rem' }}>
            {title ? (
              <h3 id="dialog-title" style={{ fontSize: '1.25rem', margin: 0, color: '#12234a' }}>
                {title}
              </h3>
            ) : null}
            {description ? (
              <p style={{ marginTop: '0.5rem', color: '#52637d', fontSize: '0.95rem' }}>{description}</p>
            ) : null}
          </div>
        )}

        <div style={{ padding: '1rem 1.25rem' }}>{children}</div>

        {footer ? <div style={{ padding: '0 1.25rem 1.25rem' }}>{footer}</div> : null}
      </div>
    </div>
  );
}
