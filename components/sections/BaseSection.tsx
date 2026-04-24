'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useStore } from '@/store/useStore';

interface BaseSectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  index: number;
}

export default function BaseSection({ id, children, className = '', index }: BaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const setActiveSection = useStore((state) => state.setActiveSection);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Pillar 05: SPATIAL SCROLL NAVIGATION
    // Section transition: current section fades + recedes, next section advances.
    gsap.fromTo(
      section, 
      { 
        z: -200, 
        opacity: 0,
      }, 
      {
        z: 0, 
        opacity: 1,
        ease: 'none',
        scrollTrigger: { 
          trigger: section, 
          start: "top 80%",
          end: "top 20%",
          scrub: 1.5,
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section 
      id={id} 
      ref={sectionRef} 
      className={`spatial-section ${className}`}
      // Absolute indexing allows stacking rooms properly along the Z axis
      style={{ position: 'relative', zIndex: index }}
    >
      {children}
    </section>
  );
}
