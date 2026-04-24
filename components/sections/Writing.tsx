'use client';

import React from 'react';
import BaseSection from './BaseSection';
import ParallaxLayer from '../ui/ParallaxLayer';
import { WRITING_POSTS } from '@/data/content';

export default function Writing({ index }: { index: number }) {
  const posts = WRITING_POSTS;

  return (
    <BaseSection id="writing" index={index}>
      <div className="stack" style={{ padding: '10vh 5vw' }}>
        <p className="font-secondary ui-label" style={{ marginBottom: '6vh' }}>08 / Thoughts & Writing</p>
        
        <div className="stack" style={{ borderTop: '1px solid var(--color-pumice)' }}>
           {posts.map((post, i) => (
             <ParallaxLayer key={i} speed={0.1}>
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="cluster" style={{ 
                  justifyContent: 'space-between', padding: '3rem 0', 
                  borderBottom: '1px solid var(--color-pumice)', cursor: 'pointer',
                  textDecoration: 'none', color: 'inherit'
                }}>
                  <h3 className="font-primary" style={{ fontSize: '1.5rem', fontWeight: 400 }}>{post.title}</h3>
                  <span className="font-secondary meta-text">{post.date}</span>
                </a>
             </ParallaxLayer>
           ))}
        </div>
      </div>
    </BaseSection>
  );
}
