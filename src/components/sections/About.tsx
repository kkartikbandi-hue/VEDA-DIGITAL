"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function About() {
  const { scrollYProgress } = useScroll();
  const yOffset = useTransform(scrollYProgress, [0.1, 0.4], [100, -50]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);

  return (
    <motion.section 
      style={{ y: yOffset, opacity }}
      className="container mx-auto px-6 py-32 relative z-20 border-t border-white/5 mt-10 mix-blend-screen bg-black/50 backdrop-blur-sm rounded-[3rem]"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-[#00D1FF] mb-8 tracking-tight drop-shadow-[0_0_10px_rgba(0,209,255,0.4)]">
          Our Philosophy.
        </h2>
        
        <p className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.4] tracking-tight mb-20 text-white drop-shadow-md">
          "We architect the transition from manual chaos to autonomous excellence. Intelligence should be invisible, autonomous, and ethical."
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <div className="text-sm font-bold tracking-[0.2em] text-[#E5E5E5] mb-4 uppercase">Dharma 01</div>
            <h3 className="text-2xl font-bold mb-3 text-white">Righteous Design</h3>
            <p className="text-white/60 leading-relaxed font-light">AI that respects privacy and amplifies human potential.</p>
          </div>
          
          <div className="p-8 rounded-3xl border border-[#CCFF00]/20 bg-[#CCFF00]/[0.02] backdrop-blur-md">
            <div className="text-sm font-bold tracking-[0.2em] text-[#CCFF00] mb-4 uppercase">Autonomy</div>
            <h3 className="text-2xl font-bold mb-3 text-white">Seamless Workflows</h3>
            <p className="text-white/60 leading-relaxed font-light">We replace 20+ hours of manual friction with neural automation.</p>
          </div>
          
          <div className="p-8 rounded-3xl border border-[#00D1FF]/20 bg-[#00D1FF]/[0.02] backdrop-blur-md">
            <div className="text-sm font-bold tracking-[0.2em] text-[#00D1FF] mb-4 uppercase">Velocity</div>
            <h3 className="text-2xl font-bold mb-3 text-white">Absolute Efficiency</h3>
            <p className="text-white/60 leading-relaxed font-light">In a world of noise, we deliver signal. Faster execution. Smarter agents.</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
