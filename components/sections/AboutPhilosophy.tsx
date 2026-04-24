'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import TerminalAnimation from '../ui/TerminalAnimation';
import { PERSONAL_INFO } from '@/data/content';

export default function AboutPhilosophy({ index }: { index: number }) {
  return (
    <BaseSection id="about" index={index} className="card-elevated">
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', height: '100%', padding: '10vh 5vw' }}>
        
        <div style={{ borderRight: '1px solid var(--color-pumice)', paddingRight: '5vw' }}>
          <p className="font-secondary ui-label" style={{ marginBottom: '4vh' }}>
            03 / Philosophy
          </p>
          <ParallaxLayer speed={0.2}>
            <p className="font-primary" style={{ 
              fontSize: 'var(--text-md)', lineHeight: 1.4, fontWeight: 300, color: 'var(--color-charcoal)'
            }}>
              {PERSONAL_INFO.philosophy}
            </p>
          </ParallaxLayer>
          <ParallaxLayer speed={0.3}>
            <div className="cluster" style={{ marginTop: '8vh', gap: '3rem' }}>
              <div className="stack">
                <span className="font-secondary ui-label">Lines of Code</span>
                <span className="font-primary" style={{ fontSize: 'var(--text-lg)' }}>{PERSONAL_INFO.stats.linesOfCode}</span>
              </div>
              <div className="stack">
                <span className="font-secondary ui-label" style={{ textTransform: 'uppercase' }}>R&D Projects</span>
                <span className="font-primary" style={{ fontSize: 'var(--text-lg)' }}>{PERSONAL_INFO.stats.rdProjects}</span>
              </div>
            </div>
          </ParallaxLayer>
        </div>

        <div style={{ paddingLeft: '5vw', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <ParallaxLayer speed={0.5} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
             <TerminalAnimation />
           </ParallaxLayer>
        </div>

      </div>
    </BaseSection>
  );
}
