'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { skillsNodes, GraphNodeData } from '@/data/skills';
import { useStore } from '@/store/useStore';

// Mathematical perfection: The Golden Ratio
const PHI = (1 + Math.sqrt(5)) / 2;
const SPHERE_RADIUS = 6.5;

function getIcosahedronVertices() {
  const normalize = (x: number, y: number, z: number) => {
    const len = Math.sqrt(x*x + y*y + z*z);
    return [x/len, y/len, z/len];
  };

  return [
    [-1,  PHI, 0], [ 1,  PHI, 0], [-1, -PHI, 0], [ 1, -PHI, 0],
    [0, -1,  PHI], [0,  1,  PHI], [0, -1, -PHI], [0,  1, -PHI],
    [ PHI, 0, -1], [ PHI, 0,  1], [-PHI, 0, -1], [-PHI, 0,  1]
  ].map(v => normalize(v[0], v[1], v[2]));
}

const getWidthForText = (text: string) => Math.max(text.length * 0.28, 2.0);

function OrbitalTile({ node, position, theme, index }: { node: GraphNodeData; position: number[]; theme: string; index: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const width = useMemo(() => getWidthForText(node.label), [node.label]);
  
  const [isHovered, setHovered] = useState(false);
  const setCursorState = useStore(state => state.setCursorState);
  
  // Create a gentle floating offset specific to this tile
  const randomOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Gentle sine wave breathing effect
    const breathe = Math.sin(state.clock.elapsedTime * 1.5 + randomOffset) * 0.2;
    
    // Scale on hover
    const targetScale = isHovered ? 1.15 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    
    // Keep positioned on the sphere but push out/in slightly based on breathing
    const factor = SPHERE_RADIUS + breathe + (isHovered ? 0.5 : 0);
    groupRef.current.position.set(
      position[0] * factor,
      position[1] * factor,
      position[2] * factor
    );
  });

  const bgColor = theme === 'dark' ? '#1C1C1E' : '#F4F1EC'; 
  const textColor = theme === 'dark' ? '#D6D2C8' : '#3D3D3F'; 
  const accentColor = theme === 'dark' ? '#D95A4B' : '#A33B31'; // Rust Red

  return (
    <group ref={groupRef}>
      {/* Billboard ensures the tile is ALWAYS facing the camera perfectly, guaranteeing absolute readability regardless of 3D rotation */}
      <Billboard
        follow={true}
        lockX={false}
        lockY={false}
        lockZ={false}
      >
        <group
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); setCursorState('hover') }}
          onPointerOut={() => { setHovered(false); setCursorState('default') }}
        >
          <RoundedBox args={[width, 0.8, 0.15]} radius={0.06} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial 
              color={isHovered ? accentColor : bgColor} 
              roughness={1.0} 
              metalness={0.0} 
            />
          </RoundedBox>
          <Text 
            position={[0, 0, 0.08]} 
            color={isHovered ? '#F4F1EC' : textColor} 
            fontSize={0.24} 
            letterSpacing={0.02}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZJhjp-Ek-_EeA.woff"
            anchorX="center" 
            anchorY="middle"
            toneMapped={false}
          >
            {node.label}
          </Text>
        </group>
      </Billboard>
    </group>
  );
}

export default function NodeGraph() {
  const theme = useStore(state => state.theme);
  const constellationRef = useRef<THREE.Group>(null);
  
  const vertices = useMemo(() => getIcosahedronVertices(), []);

  useFrame((state) => {
    if (!constellationRef.current) return;
    // Hypnotic, ultra-smooth continuous architectural rotation
    constellationRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    constellationRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.2;
    constellationRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <group>
      {/* Atmospheric core lighting */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[0, 10, 10]} intensity={1} />
      
      <group ref={constellationRef}>
        {/* We have exactly 12 skills and exactly 12 vertices on an icosahedron! */}
        {skillsNodes.map((node, i) => (
          <OrbitalTile 
            key={node.id} 
            node={node} 
            position={vertices[i]} 
            theme={theme} 
            index={i} 
          />
        ))}
      </group>
    </group>
  );
}
