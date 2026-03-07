"use client";

import React from 'react';
import { motion } from 'framer-motion';

export function BentoBox({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string, delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, backgroundColor: "rgba(255, 255, 255, 0.04)" }}
      className={`relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.02] backdrop-blur-[20px] p-8 md:p-12 transition-all duration-500 ${className}`}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
      {children}
    </motion.div>
  );
}
