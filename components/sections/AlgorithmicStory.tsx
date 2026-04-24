'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';

export default function AlgorithmicStory({ index }: { index: number }) {
  return (
    <BaseSection id="story" index={index}>
      <div className="stack" style={{ padding: '15vh 10vw', alignItems: 'center', textAlign: 'center' }}>
        <p className="font-secondary ui-label" style={{ marginBottom: '8vh' }}>06 / Algorithmic Storytelling</p>
        
        <ParallaxLayer speed={0.15}>
          <h2 className="font-primary" style={{ fontSize: 'var(--text-lg)', fontWeight: 300, lineHeight: 1.2 }}>
            Logic is not rigid.<br/>
            It is a <span style={{ color: 'var(--color-clay)' }}>fluid</span> language.
          </h2>
        </ParallaxLayer>
        
        <ParallaxLayer speed={0.3}>
          <p className="font-primary" style={{ fontSize: '1.25rem', color: 'var(--color-slate)', maxWidth: '600px', marginTop: '3rem', lineHeight: 1.5 }}>
            By viewing every interactive state as a mathematical equation, we bridge the gap between static design and kinetic architecture. Every component has a dedicated mass, friction, and velocity.
          </p>
        </ParallaxLayer>

        <ParallaxLayer speed={0.5}>
          <div style={{ marginTop: '8vh', padding: '2rem', border: '1px solid var(--color-pumice)', borderRadius: '4px' }}>
             <pre className="font-secondary" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-charcoal)', textAlign: 'left' }}>
{`// Kinetics equation for component lifecycle
const integrate = (state, dt) => {
  state.velocity += state.force * dt;
  state.position += state.velocity * dt;
  state.force = 0; // reset
  return state;
};`}
             </pre>
          </div>
        </ParallaxLayer>

      </div>
    </BaseSection>
  );
}
