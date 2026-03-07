"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';

const DynamicBrainCanvas = dynamic(() => import('../3d/BrainCanvas'), { 
  ssr: false, 
  loading: () => <div className="absolute inset-0 flex items-center justify-center"><div className="w-[300px] h-[300px] rounded-full bg-[#CCFF00]/10 blur-[100px] animate-pulse" /></div>
});

export function Hero() {
  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Handle Cyber Lime Glow Event from form submission
  const [successGlow, setSuccessGlow] = useState(false);
  useEffect(() => {
    const handleGlow = () => {
      setSuccessGlow(true);
      setTimeout(() => setSuccessGlow(false), 5000);
    };
    window.addEventListener('veda-audit-complete', handleGlow);
    return () => window.removeEventListener('veda-audit-complete', handleGlow);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden pt-20">
      
      {/* Dynamic Success Glow activated on Form Submit */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 z-10 ${successGlow ? 'opacity-20' : 'opacity-0'}`} 
        style={{ background: 'radial-gradient(circle at center, #CCFF00 0%, transparent 70%)' }} 
      />

      {/* 3D Neural Mesh Background - Follows scroll loosely */}
      <motion.div style={{ y: yOffset }} className="absolute top-0 inset-x-0 h-[60svh] md:h-full md:inset-0 z-0 w-full pointer-events-auto opacity-90 md:opacity-100">
        <DynamicBrainCanvas />
        <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#000000] via-[#000000]/80 to-transparent pointer-events-none" />
      </motion.div>

      {/* Hero Typography Content */}
      <motion.div style={{ opacity }} className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center pointer-events-none mt-40 md:mt-20">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
        >
          <span className="px-5 py-2.5 rounded-full border border-white/20 bg-white/5 text-white/90 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-8 inline-flex items-center gap-3 backdrop-blur-xl shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse shadow-[0_0_10px_#CCFF00]" />
            Veda Digital Agency
          </span>
        </motion.div>

        <motion.h1 
          className="text-5xl sm:text-7xl md:text-[6.5rem] font-bold tracking-tight leading-[1] mb-6 max-w-5xl pointer-events-auto filter drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.3 }}
        >
          Beyond Automation.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-[#E5E5E5] drop-shadow-[0_0_20px_rgba(204,255,0,0.2)]">
            Autonomy.
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-white/60 max-w-3xl font-light mb-12 pointer-events-auto leading-relaxed drop-shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Veda Digital architects the AI systems that run your business, so you can lead it.
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="pointer-events-auto px-8 py-4 bg-[#CCFF00] text-black rounded-full font-bold text-lg flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(204,255,0,0.3)] hover:shadow-[0_0_50px_rgba(204,255,0,0.5)] border border-[#CCFF00]"
        >
          Request Your AI Audit
        </motion.button>
      </motion.div>
      
    </section>
  );
}
