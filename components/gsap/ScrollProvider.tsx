'use client';

import React, { ReactNode, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Register plugins once
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ScrollProviderProps {
  children: ReactNode;
}

export default function ScrollProvider({ children }: ScrollProviderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Ensuring GSAP detects our specific overflow container
    // so ScrollTrigger can map correct start/end positions based on the perspective scroller.
    ScrollTrigger.defaults({
      scroller: containerRef.current,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="spatial-perspective">
      {children}
    </div>
  );
}
