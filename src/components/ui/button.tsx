import * as React from 'react';
import type { ButtonProps } from './types';

const variantStyles = {
  primary: {
    background: '#245bea',
    color: '#fff',
    border: '1px solid #245bea',
    hover: '#5fbef8',
  },
  secondary: {
    background: '#5fe1c9',
    color: '#12234a',
    border: '1px solid #5fe1c9',
    hover: '#7ce9d7',
  },
  ghost: {
    background: 'rgba(58, 174, 245, 0.08)',
    color: '#12234a',
    border: '1px solid rgba(58, 174, 245, 0.18)',
    hover: 'rgba(58, 174, 245, 0.12)',
  },
  outline: {
    background: 'transparent',
    color: '#12234a',
    border: '1px solid rgba(143, 177, 215, 0.35)',
    hover: 'rgba(143, 177, 215, 0.06)',
  },
  danger: {
    background: '#bb223e',
    color: '#fff',
    border: '1px solid #bb223e',
    hover: '#f98b8b',
  },
  success: {
    background: '#34d399',
    color: '#12234a',
    border: '1px solid #34d399',
    hover: '#5ee0ae',
  },
};

const sizeStyles = {
  sm: { padding: '0.5rem 0.875rem', fontSize: '0.875rem', minHeight: '2.25rem' },
  md: { padding: '0.75rem 1.125rem', fontSize: '1rem', minHeight: '2.75rem' },
  lg: { padding: '0.9rem 1.4rem', fontSize: '1.05rem', minHeight: '3.1rem' },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  ariaLabel,
  className = '',
  onClick,
}: ButtonProps) {
  const style = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{
        display: fullWidth ? 'flex' : 'inline-flex',
        width: fullWidth ? '100%' : undefined,
        justifyContent: 'center',
        alignItems: 'center',
        gap: '0.5rem',
        borderRadius: '0.75rem',
        fontWeight: 700,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'all 0.2s ease',
        ...sizeStyle,
        background: style.background,
        color: style.color,
        border: style.border,
        boxShadow: '0 10px 24px rgba(58, 174, 245, 0.18)',
      }}
      className={className}
    >
      {children}
    </button>
  );
}
