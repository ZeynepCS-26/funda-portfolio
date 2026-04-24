'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

export default function TerminalAnimation() {
  const [text, setText] = useState('');
  const activeSection = useStore(state => state.activeSection);
  const hasPlayed = useRef(false);

  const codeSequence = `> Initializing system...
> Loading core modules [||||||||||] 100%
> Compiling algorithms... SUCCESS
> Establishing neural graph
> 
> ROLE_IDENTIFIER: 
> [ FULL-STACK ENGINEER ] █`;

  useEffect(() => {
    // Only play the animation when the user scrolls into the 'About' section
    if (activeSection === 'about' && !hasPlayed.current) {
      hasPlayed.current = true;
      let currentIndex = 0;
      
      const interval = setInterval(() => {
        setText(codeSequence.substring(0, currentIndex));
        currentIndex++;
        
        if (currentIndex > codeSequence.length) {
          clearInterval(interval);
        }
      }, 35); // 35ms per character typing speed
      
      return () => clearInterval(interval);
    }
  }, [activeSection]);

  return (
    <div style={{ 
      width: '100%', maxWidth: '350px', height: '100%', minHeight: '250px',
      backgroundColor: 'var(--color-charcoal)', 
      borderRadius: '4px', padding: '2rem',
      display: 'flex', flexDirection: 'column',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-rust)' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-pumice)' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-sage)' }} />
      </div>
      <pre className="font-secondary" style={{ 
        color: 'var(--color-alabaster)', 
        fontSize: '0.8rem', 
        lineHeight: 1.6,
        whiteSpace: 'pre-wrap',
        margin: 0
      }}>
        {text || '> _'}
      </pre>
    </div>
  );
}
