"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function ActionButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4 pointer-events-auto">
        
        {/* Mocked YourGPT Interface Window */}
        <AnimatePresence>
          {isOpen && (
             <motion.div
               initial={{ opacity: 0, y: 20, scale: 0.9 }}
               animate={{ opacity: 1, y: 0, scale: 1 }}
               exit={{ opacity: 0, y: 20, scale: 0.9 }}
               transition={{ type: "spring", bounce: 0.5 }}
               className="w-[calc(100vw-3rem)] sm:w-[350px] h-[500px] bg-[#050505]/95 backdrop-blur-2xl border border-white/20 rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
             >
                <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#CCFF00]/20 border border-[#CCFF00] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-white text-sm font-bold">Veda Digital Agent</h3>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest">YourGPT Powered</p>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="ml-auto text-white/50 hover:text-white">✕</button>
                </div>
                
                <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
                  <div className="self-start max-w-[85%] bg-white/10 p-3 rounded-2xl rounded-tl-sm text-sm text-white/90">
                    Hello. I am the Veda Intelligence Agent. How can I assist you with your transition to autonomy?
                  </div>
                </div>

                <div className="p-4 border-t border-white/10">
                  <div className="bg-white/5 border border-white/10 rounded-full p-1 pl-4 flex items-center gap-2">
                    <input type="text" placeholder="Message agent..." className="bg-transparent text-sm w-full text-white outline-none" />
                    <button className="w-8 h-8 rounded-full bg-[#CCFF00] flex items-center justify-center">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                    </button>
                  </div>
                </div>
             </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Toggle Button */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 rounded-full bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] flex items-center justify-center border-2 border-transparent transition-all"
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          )}
        </motion.button>
        
      </div>
      {/* Low priority script execution for YourGPT */}
      <script defer src="https://widget.yourgpt.ai/script.js" />
    </>
  );
}
