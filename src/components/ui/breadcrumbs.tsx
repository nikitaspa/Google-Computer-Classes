import * as React from 'react';
import type { BreadcrumbProps } from './types';

export function Breadcrumbs({ items, className = '' }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          padding: 0,
          margin: 0,
          listStyle: 'none',
        }}
      >
        {items.map((item, index) => (
          <React.Fragment key={`${item.label}-${index}`}>
            <li style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              {item.href && !item.current ? (
                <a href={item.href} style={{ color: '#52637d', fontSize: '0.875rem' }}>
                  {item.label}
                </a>
              ) : (
                <span style={{ color: '#12234a', fontSize: '0.875rem', fontWeight: 600 }}>
                  {item.label}
                </span>
              )}
            </li>
            {index < items.length - 1 ? (
              <li aria-hidden="true" style={{ color: '#52637d' }}>
                /
              </li>
            ) : null}
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}
