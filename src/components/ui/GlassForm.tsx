"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function GlassForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API webhook to Make.com
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Trigger mobile haptic feedback if available when form is analyzed
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([200, 100, 200]);
    }
    
    // Dispatch a custom event to trigger global cyber lime glow
    window.dispatchEvent(new CustomEvent('veda-audit-complete'));

    setSuccess(true);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full mx-auto relative z-10">
      <AnimatePresence mode="wait">
        {success ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="p-10 text-center rounded-[2.5rem] bg-[#CCFF00]/5 border border-[#CCFF00]/20 flex flex-col items-center justify-center min-h-[380px] backdrop-blur-[20px]"
          >
             <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="w-20 h-20 rounded-full bg-[#CCFF00]/20 flex items-center justify-center mb-6 border border-[#CCFF00] shadow-[0_0_50px_rgba(204,255,0,0.4)]"
              >
              <svg className="w-8 h-8 text-[#CCFF00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
            <h3 className="text-[#CCFF00] font-medium text-3xl mb-3 tracking-tight drop-shadow-[0_0_10px_rgba(204,255,0,0.8)]">Audit Initiated</h3>
            <p className="text-white/70 text-lg font-light">Intelligence integrated. Prepare for autonomous transition.</p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col gap-5 p-2"
          >
            <div>
              <input required name="name" type="text" className="w-full bg-white/[0.03] border border-white/20 rounded-2xl p-5 text-white/90 placeholder:text-white/40 focus:outline-none focus:border-[#CCFF00] focus:bg-white/[0.05] transition-all backdrop-blur-[20px] font-light shadow-inner" placeholder="Name" />
            </div>
            <div>
              <input required name="company" type="text" className="w-full bg-white/[0.03] border border-white/20 rounded-2xl p-5 text-white/90 placeholder:text-white/40 focus:outline-none focus:border-[#CCFF00] focus:bg-white/[0.05] transition-all backdrop-blur-[20px] font-light shadow-inner" placeholder="Company" />
            </div>
            <div>
              <input required name="industry" type="text" className="w-full bg-white/[0.03] border border-white/20 rounded-2xl p-5 text-white/90 placeholder:text-white/40 focus:outline-none focus:border-[#CCFF00] focus:bg-white/[0.05] transition-all backdrop-blur-[20px] font-light shadow-inner" placeholder="Industry" />
            </div>
            
            <motion.button 
              type="submit" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="mt-4 p-5 rounded-2xl font-semibold text-black bg-[#CCFF00] transition-all flex items-center justify-center overflow-hidden relative group text-lg shadow-[0_0_20px_rgba(204,255,0,0.2)] hover:shadow-[0_0_40px_rgba(204,255,0,0.5)]"
            >
              <span className="relative z-10">{loading ? 'Processing...' : 'Analyze My Business'}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
