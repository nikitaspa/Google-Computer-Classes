import * as React from 'react';
import type { SelectProps } from './types';

export function Select({
  label,
  id,
  name,
  value,
  defaultValue,
  onChange,
  placeholder,
  options,
  disabled = false,
  error,
  helperText,
  required = false,
  className = '',
}: SelectProps) {
  const selectId = id || name || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div style={{ display: 'grid', gap: '0.5rem', width: '100%' }} className={className}>
      {label ? (
        <label htmlFor={selectId} style={{ fontSize: '0.875rem', color: '#12234a', fontWeight: 600 }}>
          {label}
          {required ? ' *' : ''}
        </label>
      ) : null}

      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        defaultValue={defaultValue}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined}
        style={{
          width: '100%',
          borderRadius: '0.75rem',
          padding: '0.75rem 0.875rem',
          background: '#ffffff',
          color: '#12234a',
          border: error ? '1px solid #bb223e' : '1px solid rgba(143, 177, 215, 0.25)',

          minHeight: '2.875rem',
        }}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>

      {error ? (
        <span id={`${selectId}-error`} style={{ color: '#af1536', fontSize: '0.75rem' }}>
          {error}
        </span>
      ) : helperText ? (
        <span id={`${selectId}-helper`} style={{ color: '#52637d', fontSize: '0.75rem' }}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
