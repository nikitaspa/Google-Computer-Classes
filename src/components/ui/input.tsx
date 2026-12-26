import * as React from 'react';
import type { InputProps } from './types';

export function Input({
  label,
  id,
  name,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  onChange,
  disabled = false,
  required = false,
  error,
  helperText,
  className = '',
}: InputProps) {
  const inputId = id || name || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div style={{ display: 'grid', gap: '0.5rem', width: '100%' }} className={className}>
      {label ? (
        <label htmlFor={inputId} style={{ fontSize: '0.875rem', color: '#12234a', fontWeight: 600 }}>
          {label}
          {required ? ' *' : ''}
        </label>
      ) : null}

      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        defaultValue={defaultValue}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        style={{
          width: '100%',
          borderRadius: '0.75rem',
          padding: '0.75rem 0.875rem',
          background: '#ffffff',
          color: '#12234a',
          border: error ? '1px solid #bb223e' : '1px solid rgba(143, 177, 215, 0.25)',

          minHeight: '2.875rem',
        }}
      />

      {error ? (
        <span id={`${inputId}-error`} style={{ color: '#af1536', fontSize: '0.75rem' }}>
          {error}
        </span>
      ) : helperText ? (
        <span id={`${inputId}-helper`} style={{ color: '#52637d', fontSize: '0.75rem' }}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
