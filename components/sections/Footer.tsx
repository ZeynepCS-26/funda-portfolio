'use client';

import React from 'react';
import BaseSection from './BaseSection';
import { SOCIAL_LINKS } from '@/data/content';

export default function Footer({ index }: { index: number }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <BaseSection id="footer" index={index}>
      <div className="stack" style={{ padding: '5vh 5vw', backgroundColor: 'var(--color-alabaster)', borderTop: '1px solid var(--color-pumice)' }}>
        
        {/* 13 Social Strip */}
        <div className="cluster" style={{ justifyContent: 'space-between', paddingBottom: '4vh', borderBottom: '1px solid var(--color-pumice)' }}>
           <div className="cluster" style={{ gap: '2rem' }}>
              {SOCIAL_LINKS.map(link => (
                <a 
                  key={link.name} 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-secondary meta-text" 
                  style={{ color: 'var(--color-charcoal)', textDecoration: 'none' }}
                >
                  {link.name}
                </a>
              ))}
           </div>
           <div>
              <button 
                onClick={scrollToTop}
                className="font-secondary meta-text" 
                style={{ background: 'none', border: '1px solid var(--color-pumice)', color: 'var(--color-charcoal)', padding: '0.5rem 1rem', cursor: 'pointer' }}
              >
                Back to start ↑
              </button>
           </div>
        </div>

        {/* 14 Footer meta */}
        <div className="cluster" style={{ justifyContent: 'space-between', paddingTop: '4vh', alignItems: 'center' }}>
           <span className="font-primary" style={{ fontSize: '1rem', color: 'var(--color-slate)' }}>
             FUNDA © {new Date().getFullYear()} — Built with Next.js, Three.js, GSAP.
           </span>
           <span className="font-secondary ui-label" style={{ color: 'var(--color-slate)' }}>
             Istanbul, Turkey.
           </span>
        </div>

      </div>
    </BaseSection>
  );
}
