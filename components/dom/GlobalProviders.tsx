'use client';

import React, { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import Cursor from './Cursor';
import AudioController from './AudioController';

export default function GlobalProviders({ children }: { children: React.ReactNode }) {
  const setMousePosition = useStore((state) => state.setMousePosition);
  const theme = useStore((state) => state.theme);

  useEffect(() => {
    // Map zustand theme directly to the HTML tag for CSS variables to catch
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Map to normalized device coordinates for Three.js Raycaster
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [setMousePosition]);

  return (
    <div style={{ position: 'relative', zIndex: 1, pointerEvents: 'auto' }}>
      <Cursor />
      <AudioController />
      {children}
    </div>
  );
}
