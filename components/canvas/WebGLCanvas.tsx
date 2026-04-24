'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import NodeGraph from './NodeGraph';

export default function WebGLCanvas() {
  return (
    // overflow: hidden strictly prevents 3D components from bleeding into background elements when scrolled
    <div style={{ position: 'relative', width: '100%', height: '500px', overflow: 'hidden' }}>
      <Canvas orthographic camera={{ zoom: 55, position: [0, 0, 100] }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[20, 20, 20]} intensity={0.8} />
        <directionalLight position={[-10, 10, 5]} intensity={0.5} />
        <NodeGraph />
      </Canvas>
    </div>
  );
}
