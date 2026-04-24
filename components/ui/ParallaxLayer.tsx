'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // 0.3x for text, 0.6x for image as per instructions
  className?: string;
  yOffset?: number; // max translation mapping in px height bounds
  style?: React.CSSProperties;
}

export default function ParallaxLayer({ children, speed = 0.3, className = '', yOffset = 150, style }: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = layerRef.current;
    if (!el) return;

    gsap.fromTo(el, 
      { y: 0 }, 
      {
        y: -yOffset * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      }
    );
  }, { scope: layerRef });

  return (
    <div ref={layerRef} className={className} style={{ willChange: 'transform', ...style }}>
      {children}
    </div>
  );
}
