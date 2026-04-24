'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useStore } from '@/store/useStore';
import { audioEngine } from '@/utils/audio';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorState = useStore(state => state.cursorState);
  const audioEnabled = useStore(state => state.audioEnabled);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Ensure GSAP offsets exactly by 50% relative to its size so the mouse point is always dead center
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    // Hardware accelerated tracking bypassing the React render cycle entirely
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // State machine for the custom aesthetic behaviors
    if (cursorState === 'hover') {
      if (audioEnabled) audioEngine.playHoverThock();
      
      gsap.to(cursor, {
        width: 48,
        height: 48,
        backgroundColor: 'rgba(255,255,255,0.0)',
        border: '1.5px solid var(--color-clay)',
        duration: 0.4,
        ease: 'expo.out',
      });
    } else if (cursorState === 'drag') {
      gsap.to(cursor, {
        width: 16,
        height: 16,
        backgroundColor: 'var(--color-clay)',
        border: 'none',
        duration: 0.3,
        ease: 'power2.out',
      });
    } else {
      // Default rest state (Charcoal dot)
      gsap.to(cursor, {
        width: 8,
        height: 8,
        backgroundColor: 'var(--color-charcoal)',
        border: 'none',
        duration: 0.4,
        ease: 'expo.out',
      });
    }
  }, [cursorState]);

  return (
    <div 
      ref={cursorRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        borderRadius: '50%',
        pointerEvents: 'none', // Crucial: so you can actually click through the cursor
        zIndex: 9999, // Absolute topmost guaranteed
        mixBlendMode: 'difference', // Enforces the brutalist contract rule
        willChange: 'transform, width, height'
      }}
    />
  );
}
