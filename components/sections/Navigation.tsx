'use client';

import React, { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';

export default function Navigation() {
  const { theme, setTheme, setCursorState } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scroller = document.querySelector('.spatial-perspective');
    if (!scroller) return;

    const handleScroll = () => setScrolled(scroller.scrollTop > 80);
    scroller.addEventListener('scroll', handleScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: string) => {
    const id = link.toLowerCase();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, width: '100%', padding: '1.5rem 5vw',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100,
      borderBottom: scrolled ? '0.5px solid var(--color-pumice)' : 'none',
      transition: 'all 0.3s ease'
    }} className={scrolled ? 'nav-backdrop' : ''}>
       
       <div className="font-primary" style={{ fontWeight: 500, letterSpacing: '-0.03em', fontSize: '1.2rem' }}>
         FUNDA.
       </div>
       
       <ul className="font-secondary cluster" style={{ textTransform: 'uppercase', fontSize: 'var(--text-xs)', gap: '2.5rem' }}>
          {['Work', 'About', 'Process', 'Contact'].map(link => (
            <li key={link} 
                onPointerEnter={() => setCursorState('hover')} 
                onPointerLeave={() => setCursorState('default')}
                onClick={() => handleNavClick(link)}
                style={{ cursor: 'pointer', position: 'relative' }}
                className="nav-link"
            >
              {link}
            </li>
          ))}
       </ul>
       
       <div className="cluster" style={{ alignItems: 'center' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '0.5px solid var(--color-pumice)', padding: '6px 12px', borderRadius: '20px' }}>
            <div style={{ 
              width: '8px', height: '8px', borderRadius: '50%', 
              backgroundColor: 'var(--color-rust)',
              animation: 'pulse 2s infinite'
            }} />
            <span className="font-secondary" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-slate)' }}>
              Available for hire
            </span>
         </div>
         
         <button 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            onPointerEnter={() => setCursorState('hover')} 
            onPointerLeave={() => setCursorState('default')}
            style={{ 
              marginLeft: '1.5rem', background: 'none', border: 'none', 
              color: 'var(--color-charcoal)', cursor: 'pointer', fontSize: '1.2rem'
            }}
         >
           {theme === 'dark' ? '☼' : '☾'}
         </button>
       </div>
    </nav>
  );
}
