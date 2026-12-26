'use client';
import * as React from 'react';
import type { TabsProps } from './types';

export function Tabs({ tabs, defaultTab, className = '' }: TabsProps) {
  const firstTab = defaultTab || tabs[0]?.id;
  const [activeTab, setActiveTab] = React.useState(firstTab);

  const activeContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className={className} style={{ width: '100%' }}>
      <div
        role="tablist"
        aria-label="Tabs"
        style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            style={{
              borderRadius: '0.75rem',
              padding: '0.625rem 0.9rem',
              border: activeTab === tab.id ? '1px solid #245bea' : '1px solid rgba(143, 177, 215, 0.18)',
              background: activeTab === tab.id ? '#e6efff' : '#ffffff',
              color: '#12234a',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        style={{ minHeight: '5rem' }}
      >
        {activeContent}
      </div>
    </div>
  );
}
