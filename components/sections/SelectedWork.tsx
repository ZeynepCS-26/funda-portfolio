'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import { PROJECTS } from '@/data/content';

export default function SelectedWork({ index }: { index: number }) {
  // Use data from content.ts
  const projects = PROJECTS;

  return (
    <BaseSection id="work" index={index}>
      <div className="cover stack" style={{ padding: '10vh 5vw' }}>
        
        <ParallaxLayer speed={0.1}>
          <div className="cluster" style={{ justifyContent: 'space-between', borderBottom: '1px solid var(--color-pumice)', paddingBottom: '2rem' }}>
            <h2 className="font-primary" style={{ fontSize: 'var(--text-lg)', fontWeight: 300 }}>
              01 / Selected Work
            </h2>
            <span className="font-secondary ui-label">Hover to view</span>
          </div>
        </ParallaxLayer>

        <div className="stack" style={{ marginTop: '8vh', gap: '0' }}>
          {projects.map((proj, i) => (
            <ParallaxLayer key={proj.title} speed={0.1 + (i * 0.1)}>
              <a 
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="grid" 
                style={{ 
                  gridTemplateColumns: '1fr auto', gap: '2rem', padding: '5vh 0', 
                  borderBottom: '1px solid var(--color-pumice)',
                  textDecoration: 'none',
                  color: 'inherit',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h3 className="font-primary" style={{ fontSize: 'var(--text-md)', fontWeight: 400 }}>
                    {proj.title}
                  </h3>
                </div>
                <div className="cluster" style={{ justifyContent: 'flex-end', alignItems: 'center', gap: '2rem' }}>
                  <span className="font-secondary meta-text" style={{ textAlign: 'right' }}>{proj.meta}</span>
                  <span className="font-secondary meta-text" style={{ minWidth: '80px', textAlign: 'right' }}>{proj.year}</span>
                </div>
              </a>
            </ParallaxLayer>
          ))}
        </div>

      </div>
    </BaseSection>
  );
}
