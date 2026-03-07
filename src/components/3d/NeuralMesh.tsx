"use client";

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function NeuralMesh({ isMobile }: { isMobile?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Points>(null);

  // Hybrid Mesh: Core Brain + Connecting Nodes
  const nodeCount = isMobile ? 80 : 200;

  // Outer spatial mesh structure
  const [positions] = useState(() => {
    const pos = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
        // Distribute loosely around an expanded field
        pos[i * 3] = (Math.random() - 0.5) * 8;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  });

  // Mobile Gyro Sync
  const [deviceOrientation, setDeviceOrientation] = useState({ beta: 0, gamma: 0 });
  
  useEffect(() => {
    if (isMobile && typeof window !== 'undefined' && window.DeviceOrientationEvent) {
      const handleOrientation = (e: DeviceOrientationEvent) => {
        setDeviceOrientation({ beta: e.beta || 0, gamma: e.gamma || 0 });
      };
      window.addEventListener('deviceorientation', handleOrientation);
      return () => window.removeEventListener('deviceorientation', handleOrientation);
    }
  }, [isMobile]);

  useFrame((state, delta) => {
    if (!groupRef.current || !coreRef.current || !nodesRef.current) return;

    if (isMobile) {
      const gyroX = (deviceOrientation.beta / 90) * Math.PI;
      const gyroY = (deviceOrientation.gamma / 90) * Math.PI;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, gyroX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, gyroY, 0.05);
    } else {
      // Magnetic pull to cursor
      const targetX = (state.pointer.x * Math.PI) / 8;
      const targetY = (state.pointer.y * Math.PI) / 8;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.03);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.03);
    }

    // Scroll expansion (Simulated via global scroll listener if preferred, simplified here to time-based for effect)
    const scrollY = window.scrollY;
    const expandFactor = Math.min(scrollY / 1000, 1); // 0 to 1 based on scroll
    
    // Scale nodes outwards as we scroll down into the network mesh
    nodesRef.current.scale.setScalar(1 + expandFactor * 2);
    
    // Pulse the core
    const corePulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    coreRef.current.scale.setScalar(corePulse);

    // Continuous slight ambient rotation
    groupRef.current.rotation.y += delta * 0.05;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef}>

        {/* Liquid-Glass Shell (Frosted Obsidian) */}
        <mesh>
          <icosahedronGeometry args={[2.5, 6]} />
          <MeshTransmissionMaterial
            backside
            samples={isMobile ? 2 : 4}
            thickness={2.0} // Thick glass property
            roughness={0.15}
            transmission={0.9} // High transmission
            ior={1.3}
            color="#050505"
            resolution={isMobile ? 128 : 256}
          />
        </mesh>

        {/* Pulsing Core Emission (Cyber Lime) */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.5, 8]} />
          <meshStandardMaterial
            color="#CCFF00"
            emissive="#CCFF00"
            emissiveIntensity={2.5}
            wireframe={true}
          />
        </mesh>

        {/* Expanding Network Mesh Nodes */}
        <Points ref={nodesRef} positions={positions} stride={3} frustumCulled={false}>
          <PointMaterial
            transparent
            color="#CCFF00"
            size={0.06}
            sizeAttenuation={true}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.6}
          />
        </Points>

      </group>
    </Float>
  );
}
