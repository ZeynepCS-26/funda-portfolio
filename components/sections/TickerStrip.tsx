'use client';

import React from 'react';
import BaseSection from './BaseSection';
import { MARQUEE_STACK } from '@/data/content';

export default function TickerStrip({ index }: { index: number }) {
  const stack = MARQUEE_STACK;
  
  return (
    // Height is auto, it serves as a banner 
    <BaseSection id="ticker" index={index} className="card-elevated" >
      <div style={{ 
        width: '100%', overflow: 'hidden', padding: '1.5rem 0',
        backgroundColor: 'var(--color-bone)'
      }}>
        <div style={{ 
          whiteSpace: 'nowrap', display: 'flex',
          color: 'var(--color-clay)', fontSize: 'var(--text-md)',
          textTransform: 'uppercase', letterSpacing: '0.05em'
        }} className="font-secondary marquee-content">
          <span>{stack}{stack}</span>
        </div>
      </div>
    </BaseSection>
  );
}
