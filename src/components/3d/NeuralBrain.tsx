"use client";

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, MeshDistortMaterial, Float, useCursor } from '@react-three/drei';
import * as THREE from 'three';

export function NeuralBrain() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useCursor(hovered);

  const [deviceOrientation, setDeviceOrientation] = useState({ alpha: 0, beta: 0, gamma: 0 });

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      setDeviceOrientation({
        alpha: e.alpha || 0,
        beta: e.beta || 0,
        gamma: e.gamma || 0,
      });
    };
    // Safe check if DeviceOrientationEvent exists
    if (typeof window !== 'undefined' && window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation);
    }
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Mouse movement interaction (desktop) - smooth interpolation
    const targetX = (state.pointer.x * Math.PI) / 4;
    const targetY = (state.pointer.y * Math.PI) / 4;

    // Gyroscope interaction (mobile) 
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
      // Tilt interaction based on device orientation
      const gyroX = (deviceOrientation.beta / 90) * Math.PI;
      const gyroY = (deviceOrientation.gamma / 90) * Math.PI;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, gyroX, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, gyroY, 0.1);
    } else {
      // Hover interaction logic
      const scaleTarget = hovered ? 1.1 : 1;
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, scaleTarget, 0.1));
      
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.1);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.1);
    }

    // Core pulsing logic
    if (coreRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      coreRef.current.scale.setScalar(1 + pulse);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group 
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Outer Obsidian Frosted Glass */}
        <mesh>
          <icosahedronGeometry args={[2, 8]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.8}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transmission={0.9}
            ior={1.5}
            color="#050505"
            resolution={256}
          />
        </mesh>

        {/* Inner Cyber Lime Pulsing Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.1, 16]} />
          <MeshDistortMaterial
            color="#CCFF00"
            emissive="#CCFF00"
            emissiveIntensity={2}
            distort={0.5}
            speed={4}
            roughness={0.2}
            metalness={0.8}
            wireframe={false}
          />
        </mesh>
      </group>
    </Float>
  );
}
