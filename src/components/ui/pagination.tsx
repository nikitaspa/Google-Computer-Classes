'use client';
import * as React from 'react';
import type { PaginationProps } from './types';

export function Pagination({ currentPage, totalPages, onPageChange, className = '' }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className={className}
      style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}
    >
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="Previous page"
        style={{
          minWidth: '2.5rem',
          minHeight: '2.5rem',
          borderRadius: '0.75rem',
          border: '1px solid rgba(143, 177, 215, 0.18)',
          background: currentPage === 1 ? '#ffffff' : '#e6efff',
          color: '#12234a',
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
          opacity: currentPage === 1 ? 0.6 : 1,
        }}
      >
        ←
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          style={{
            minWidth: '2.5rem',
            minHeight: '2.5rem',
            borderRadius: '0.75rem',
            border: page === currentPage ? '1px solid #245bea' : '1px solid rgba(143, 177, 215, 0.18)',
            background: page === currentPage ? '#245bea' : '#e6efff',
            color: page === currentPage ? '#fff' : '#12234a',
            fontWeight: page === currentPage ? 700 : 500,
            cursor: 'pointer',
          }}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        style={{
          minWidth: '2.5rem',
          minHeight: '2.5rem',
          borderRadius: '0.75rem',
          border: '1px solid rgba(143, 177, 215, 0.18)',
          background: currentPage === totalPages ? '#ffffff' : '#e6efff',
          color: '#12234a',
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
          opacity: currentPage === totalPages ? 0.6 : 1,
        }}
      >
        →
      </button>
    </nav>
  );
}
