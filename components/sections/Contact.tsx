'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';

export default function Contact({ index }: { index: number }) {
  return (
    <BaseSection id="contact" index={index} className="card-elevated">
      <div className="stack" style={{ padding: '15vh 5vw', backgroundColor: 'var(--color-bone)', color: 'var(--color-charcoal)' }}>
        <p className="font-secondary ui-label" style={{ color: 'var(--color-slate)', marginBottom: '8vh' }}>09 / Contact</p>
        
        <ParallaxLayer speed={0.2}>
          <h1 className="font-primary" style={{ fontSize: '8vw', fontWeight: 500, lineHeight: 0.9, letterSpacing: '-0.03em', color: 'var(--color-charcoal)' }}>
            Let's Build<br/>
            <span style={{ color: 'var(--color-rust)' }}>Something.</span>
          </h1>
        </ParallaxLayer>

        <ParallaxLayer speed={0.4}>
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '10vh', gap: '2rem' }}>
            <div>
              <p className="font-primary" style={{ fontSize: '1.2rem', color: 'var(--color-pumice)' }}>
                Available for high-end engineering roles and select freelance collaborations.
              </p>
            </div>
            
            <div className="stack" style={{ gap: '2rem' }}>
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="font-secondary"
                style={{ 
                  width: '100%', background: 'none', border: 'none', 
                  borderBottom: '1px solid var(--color-pumice)', padding: '1rem 0',
                  color: 'var(--color-charcoal)', outline: 'none'
                }} 
              />
              <button 
                className="font-secondary"
                style={{
                  padding: '1.5rem', background: 'var(--color-rust)', color: 'var(--color-alabaster)',
                  border: 'none', cursor: 'pointer', textAlign: 'center', textTransform: 'uppercase'
                }}
              >
                Initiate Connection
              </button>
            </div>
          </div>
        </ParallaxLayer>

      </div>
    </BaseSection>
  );
}
