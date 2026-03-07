"use client";

import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { NeuralMesh } from './NeuralMesh';
import { useEffect, useState } from 'react';

export default function BrainCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Canvas 
      camera={{ position: [0, 0, 8], fov: 35 }}
      dpr={isMobile ? [1, 1.5] : [1, 2]} // Eco-mode DPR scaling for optimized performance
      performance={{ min: 0.5 }} // Adapts performance automatically
    >
      <color attach="background" args={['#050505']} />
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={2} color="#00F5FF" />
      <directionalLight position={[-5, -5, 5]} intensity={1} color="#6200EA" />
      
      <Environment resolution={isMobile ? 64 : 256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={10} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} color="#00F5FF" />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} color="#6200EA" />
        </group>
      </Environment>

      <NeuralMesh isMobile={isMobile} />
    </Canvas>
  );
}
