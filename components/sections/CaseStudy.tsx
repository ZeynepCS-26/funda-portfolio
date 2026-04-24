'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import { FEATURED_CASE_STUDY } from '@/data/content';

export default function CaseStudy({ index }: { index: number }) {
  return (
    <BaseSection id="case-study" index={index} className="card-elevated">
      <div className="always-dark" style={{ width: '100%', height: '100%', padding: '10vh 5vw' }}>
        <div className="grid" style={{ gridTemplateColumns: '40% 60%', height: '100%' }}>
          
          <div className="stack" style={{ justifyContent: 'center' }}>
            <p className="font-secondary ui-label" style={{ color: 'var(--color-slate)', marginBottom: '4vh' }}>05 / Featured Case Study</p>
            <ParallaxLayer speed={0.2}>
              <h2 className="font-primary" style={{ fontSize: 'var(--text-lg)', fontWeight: 400, color: 'var(--color-charcoal)', lineHeight: 1.1, whiteSpace: 'pre-line' }}>
                {FEATURED_CASE_STUDY.title}
              </h2>
            </ParallaxLayer>
            <ParallaxLayer speed={0.4}>
              <p className="font-primary" style={{ fontSize: '1.1rem', color: 'var(--color-pumice)', marginTop: '2rem', maxWidth: '80%' }}>
                {FEATURED_CASE_STUDY.description}
              </p>
            </ParallaxLayer>
          </div>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ParallaxLayer speed={0.3}>
              {/* CSS Only Device Mockup per rules */}
              <div style={{
                width: '600px', height: '380px', backgroundColor: '#111', 
                border: '12px solid #333', borderRadius: '16px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                display: 'flex', flexDirection: 'column'
              }}>
                <div style={{ width: '100%', height: '30px', borderBottom: '1px solid #333', display: 'flex', alignItems: 'center', padding: '0 1rem', gap: '8px' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ff5f56' }}/>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ffbd2e' }}/>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#27c93f' }}/>
                </div>
                <div style={{ flex: 1, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                   {/* Abstract UI wires */}
                   <div style={{ width: '100%', height: '40px', backgroundColor: '#222', borderRadius: '4px' }} />
                   <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', flex: 1 }}>
                     <div style={{ backgroundColor: '#222', borderRadius: '4px' }} />
                     <div style={{ backgroundColor: '#222', borderRadius: '4px', border: '1px solid var(--color-rust)' }} />
                   </div>
                </div>
              </div>
            </ParallaxLayer>
          </div>

        </div>
      </div>
    </BaseSection>
  );
}
