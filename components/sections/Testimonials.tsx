'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import { TESTIMONIALS } from '@/data/content';

export default function Testimonials({ index }: { index: number }) {
  const testimonials = TESTIMONIALS;

  return (
    <BaseSection id="testimonials" index={index} className="card-elevated">
      <div className="stack" style={{ padding: '10vh 5vw' }}>
        <p className="font-secondary ui-label" style={{ marginBottom: '6vh' }}>07 / Testimonials</p>
        
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
           {testimonials.map((t, i) => (
             <ParallaxLayer key={i} speed={0.2 + (i * 0.1)}>
                <div style={{ padding: '3rem', borderLeft: '4px solid var(--color-clay)', backgroundColor: 'var(--color-bone)' }}>
                  <h4 className="font-primary" style={{ fontSize: '1.5rem', fontWeight: 400, fontStyle: 'italic', lineHeight: 1.4, marginBottom: '2rem' }}>
                    "{t.quote}"
                  </h4>
                  <span className="font-secondary meta-text" style={{ textTransform: 'uppercase' }}>— {t.author}</span>
                </div>
             </ParallaxLayer>
           ))}
        </div>
      </div>
    </BaseSection>
  );
}
