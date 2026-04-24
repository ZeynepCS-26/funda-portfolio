'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { audioEngine } from '@/utils/audio';

export default function AudioController() {
  const { audioEnabled, toggleAudio, setCursorState } = useStore();

  const handleToggle = () => {
    // Crucial: AudioContext must be initiated by valid user interaction
    if (!audioEnabled) {
      audioEngine.init();
      // Play a confirmation sound
      setTimeout(() => audioEngine.playClick(), 50);
    }
    toggleAudio();
  };

  return (
    <button
      onClick={handleToggle}
      onPointerEnter={() => setCursorState('hover')}
      onPointerLeave={() => setCursorState('default')}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 50,
        background: 'none',
        border: '1px solid var(--color-pumice)',
        padding: '0.8rem 1.2rem',
        borderRadius: '30px',
        color: audioEnabled ? 'var(--color-charcoal)' : 'var(--color-fog)',
        backgroundColor: audioEnabled ? 'var(--color-alabaster)' : 'transparent',
        fontSize: 'var(--text-xs)',
        fontFamily: 'var(--font-dm-mono), monospace',
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        backdropFilter: 'blur(10px)'
      }}
    >
      <div style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: audioEnabled ? 'var(--color-clay)' : 'var(--color-pumice)'
      }} />
      Sound: {audioEnabled ? 'ON' : 'OFF'}
    </button>
  );
}
