'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import { PERSONAL_INFO } from '@/data/content';

export default function Hero({ index }: { index: number }) {
  return (
    <BaseSection id="hero" index={index}>
      <div className="cover" style={{ padding: '0 5vw', position: 'relative' }}>
        
        {/* Large fluid typography as requested */}
        <div style={{ display: 'flex', flexDirection: 'column', zIndex: 2 }}>
          <ParallaxLayer speed={0.2}>
            <h1 className="font-primary" style={{ 
              fontSize: 'var(--text-hero)', fontWeight: 300, color: 'var(--color-fog)', 
              lineHeight: 1.1, letterSpacing: '-0.02em' 
            }}>
              Designing
            </h1>
          </ParallaxLayer>
          <ParallaxLayer speed={0.4}>
            <h1 className="font-primary" style={{ 
              fontSize: 'var(--text-hero)', fontWeight: 500, color: 'var(--color-charcoal)', 
              lineHeight: 1.1, marginLeft: '4vw'
            }}>
              Systems.
            </h1>
          </ParallaxLayer>
          <ParallaxLayer speed={0.6}>
            <h1 className="font-primary" style={{ 
              fontSize: 'var(--text-hero)', fontWeight: 300, color: 'var(--color-clay)', 
              lineHeight: 1.1, marginLeft: '8vw' 
            }}>
              Building Worlds.
            </h1>
          </ParallaxLayer>
        </div>

        {/* Metadata */}
        <ParallaxLayer speed={0.3} style={{ marginTop: '10vh', marginLeft: '1vw' }}>
          <p className="font-secondary ui-label" style={{ color: 'var(--color-fog)' }}>
            <span style={{ color: 'var(--color-charcoal)' }}>00</span> — {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
          </p>
        </ParallaxLayer>

        {/* CTAs */}
        <ParallaxLayer speed={0.4} style={{ marginTop: '4vh', display: 'flex', gap: '1.5rem', marginLeft: '1vw' }}>
          <button style={{ 
            background: 'var(--color-clay)', color: 'var(--color-alabaster)', 
            border: 'none', padding: '1rem 2rem', fontSize: 'var(--text-sm)',
            cursor: 'pointer'
          }} className="font-primary">
            View Work ↓
          </button>
          <button style={{ 
            background: 'transparent', color: 'var(--color-charcoal)', 
            border: '1px solid var(--color-pumice)', padding: '1rem 2rem', fontSize: 'var(--text-sm)',
            cursor: 'pointer'
          }} className="font-primary">
            Resume.pdf ↑
          </button>
        </ParallaxLayer>

      </div>
    </BaseSection>
  );
}
