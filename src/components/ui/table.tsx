import * as React from 'react';
import type { TableProps } from './types';

export function Table({ columns, rows, caption, className = '' }: TableProps) {
  return (
    <div style={{ overflowX: 'auto', width: '100%' }} className={className}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          borderRadius: '1rem',
          overflow: 'hidden',
          border: '1px solid rgba(143, 177, 215, 0.18)',
          background: '#ffffff',
        }}
      >
        {caption ? (
          <caption style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#12234a' }}>
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr style={{ background: 'rgba(143, 177, 215, 0.05)' }}>
            {columns.map((column) => (
              <th
                key={column.key}
                style={{
                  textAlign: column.align || 'left',
                  padding: '0.875rem 1rem',
                  borderBottom: '1px solid rgba(143, 177, 215, 0.18)',
                  color: '#12234a',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} style={{ borderBottom: '1px solid rgba(143, 177, 215, 0.12)' }}>
              {columns.map((column) => (
                <td
                  key={`${rowIndex}-${column.key}`}
                  style={{
                    padding: '0.875rem 1rem',
                    color: '#12234a',
                    fontSize: '0.95rem',
                    verticalAlign: 'top',
                  }}
                >
                  {row[column.key] ?? '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
