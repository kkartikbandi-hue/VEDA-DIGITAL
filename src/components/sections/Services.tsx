"use client";

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Services() {
  const { scrollYProgress } = useScroll();
  const yOffset = useTransform(scrollYProgress, [0.3, 0.6], [50, -50]);
  const scale = useTransform(scrollYProgress, [0.3, 0.45], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);

  return (
    <motion.section 
      style={{ y: yOffset, scale, opacity }}
      className="container mx-auto px-6 py-32 relative z-30"
    >
      <div className="mb-20">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-4">Agency Architecture.</h2>
        <div className="text-[#CCFF00] font-bold text-sm tracking-[0.2em] uppercase">Bento-Solarium Layout</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Agentic Item */}
        <div className="lg:col-span-2 row-span-2 relative overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/[0.02] backdrop-blur-[20px] p-8 md:p-12 transition-all duration-500 hover:border-white/40 group">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-1/3 bg-gradient-to-r from-transparent via-[#CCFF00]/40 to-transparent" />
          <h3 className="text-3xl md:text-4xl font-medium mb-4 tracking-tight group-hover:text-[#CCFF00] transition-colors">AI Agents</h3>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 font-light">
            24/7 autonomous support & sales systems trained on your specific business logic.
          </p>
          <div className="w-full h-48 md:h-64 rounded-[2rem] bg-gradient-to-tr from-[#CCFF00]/5 to-transparent border border-[#CCFF00]/10 flex items-center justify-center overflow-hidden relative">
            <div className="w-16 h-16 rounded-full bg-[#CCFF00] blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-700 animate-pulse" />
          </div>
        </div>

        {/* Workflow Architecture */}
        <div className="col-span-1 lg:col-span-2 relative overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/[0.02] backdrop-blur-[20px] p-8 transition-all duration-500 hover:border-white/40 group hover:bg-[#00D1FF]/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <h3 className="text-2xl font-medium mb-3 tracking-tight group-hover:text-[#00D1FF] transition-colors">Workflow Architecture</h3>
          <p className="text-white/60 text-base md:text-lg font-light">
            Multi-step automation via Make.com and Python orchestrating operations invisibly.
          </p>
        </div>

        {/* Ecosystems */}
        <div className="col-span-1 relative overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/[0.02] backdrop-blur-[20px] p-8 transition-all duration-500 hover:border-white/40 group">
          <h3 className="text-xl font-medium mb-3 tracking-tight">Digital Ecosystems</h3>
          <p className="text-white/60 text-base font-light">
            Web development explicitly built for the Agentic Era using modern stacks.
          </p>
        </div>

        {/* Data Intel */}
        <div className="col-span-1 relative overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/[0.02] backdrop-blur-[20px] p-8 transition-all duration-500 hover:border-[#CCFF00]/40 group">
          <h3 className="text-xl font-medium mb-3 tracking-tight">Data Intelligence</h3>
          <p className="text-white/60 text-base font-light">
            Turning raw operational noise into predictive, actionable growth metrics.
          </p>
        </div>
        
      </div>
    </motion.section>
  );
}
