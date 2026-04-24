'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import { PROCESS_STEPS } from '@/data/content';

export default function DesignProcess({ index }: { index: number }) {
  const steps = PROCESS_STEPS;

  return (
    <BaseSection id="process" index={index}>
      <div className="stack" style={{ padding: '10vh 5vw', height: '100%', justifyContent: 'center' }}>
        <p className="font-secondary ui-label" style={{ marginBottom: '8vh' }}>04 / Design Process</p>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {steps.map((step, i) => (
            <ParallaxLayer key={step.num} speed={0.2 + (i * 0.15)}>
              <div style={{ 
                padding: '3rem', backgroundColor: 'var(--color-bone)', 
                border: '1px solid var(--color-pumice)', height: '100%',
                display: 'flex', flexDirection: 'column'
              }}>
                <span className="font-secondary ui-label" style={{ marginBottom: '2rem', color: 'var(--color-clay)' }}>
                  {step.num}
                </span>
                <h4 className="font-primary" style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 500 }}>
                  {step.title}
                </h4>
                <p className="font-primary" style={{ fontSize: '1rem', lineHeight: 1.5, color: 'var(--color-slate)', marginTop: 'auto' }}>
                  {step.desc}
                </p>
              </div>
            </ParallaxLayer>
          ))}
        </div>
      </div>
    </BaseSection>
  );
}
