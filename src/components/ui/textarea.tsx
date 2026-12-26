import * as React from 'react';
import type { TextareaProps } from './types';

export function Textarea({
  label,
  id,
  name,
  placeholder,
  value,
  defaultValue,
  onChange,
  rows = 4,
  disabled = false,
  error,
  helperText,
  required = false,
  className = '',
}: TextareaProps) {
  const textareaId = id || name || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div style={{ display: 'grid', gap: '0.5rem', width: '100%' }} className={className}>
      {label ? (
        <label htmlFor={textareaId} style={{ fontSize: '0.875rem', color: '#12234a', fontWeight: 600 }}>
          {label}
          {required ? ' *' : ''}
        </label>
      ) : null}

      <textarea
        id={textareaId}
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        defaultValue={defaultValue}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
        }
        style={{
          width: '100%',
          borderRadius: '0.75rem',
          padding: '0.75rem 0.875rem',
          background: '#ffffff',
          color: '#12234a',
          border: error ? '1px solid #bb223e' : '1px solid rgba(143, 177, 215, 0.25)',

          resize: 'vertical',
          minHeight: '8rem',
        }}
      />

      {error ? (
        <span id={`${textareaId}-error`} style={{ color: '#af1536', fontSize: '0.75rem' }}>
          {error}
        </span>
      ) : helperText ? (
        <span id={`${textareaId}-helper`} style={{ color: '#52637d', fontSize: '0.75rem' }}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
