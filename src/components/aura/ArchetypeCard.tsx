"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";

export function ArchetypeCard() {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "High synthesis capability. You are currently drawing connections between disparate disciplines.";

  useEffect(() => {
    const analyzeTimer = setTimeout(() => {
      setIsAnalyzing(false);
    }, 2500); // 2.5 seconds of "analyzing"
    return () => clearTimeout(analyzeTimer);
  }, []);

  useEffect(() => {
    if (!isAnalyzing) {
      let i = 0;
      const typeTimer = setInterval(() => {
        if (i <= fullText.length) {
          setDisplayedText(fullText.slice(0, i));
          i++;
        } else {
          clearInterval(typeTimer);
        }
      }, 30); // Typewriter speed
      return () => clearInterval(typeTimer);
    }
  }, [isAnalyzing]);

  return (
    <motion.div 
      animate={{ y: [-10, 10, -10] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="h-full"
    >
      <div className="bg-gradient-to-b from-[#1c1235] to-[#0A0514] border border-aura-primary/20 rounded-3xl p-8 h-full relative overflow-hidden flex flex-col items-center justify-center text-center shadow-[0_0_50px_rgba(157,107,255,0.1)] min-h-[350px]">
        
        {/* Soft floating particles inside the card */}
        <motion.div 
          animate={{ opacity: [0.3, 0.7, 0.3], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,211,105,0.1)_0%,transparent_70%)] pointer-events-none"
        />

        <div className="relative z-10 w-full flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center h-full"
              >
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mb-6"
                >
                  <Loader2 className="w-12 h-12 text-aura-primary opacity-50" />
                </motion.div>
                <motion.p 
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="text-aura-primary font-mono tracking-widest text-sm uppercase"
                >
                  System Analyzing...
                </motion.p>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full flex flex-col items-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full border border-aura-secondary/30 flex items-center justify-center bg-black/50 backdrop-blur-sm relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border border-dashed border-aura-secondary/50"
                  />
                  <Sparkles className="w-8 h-8 text-aura-secondary drop-shadow-[0_0_10px_rgba(255,211,105,0.8)]" />
                </div>

                <h3 className="text-sm text-neutral-400 tracking-[0.3em] uppercase mb-2">Current Archetype</h3>
                <h2 className="font-clash text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-aura-secondary to-aura-primary tracking-tight mb-4 drop-shadow-sm">
                  Visionary
                </h2>
                
                <div className="h-16">
                  <p className="text-neutral-400 text-sm leading-relaxed max-w-[250px] mx-auto font-mono text-[11px] uppercase text-left">
                    {displayedText}
                    <motion.span 
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-2 h-3 bg-aura-secondary ml-1"
                    />
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom subtle glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-aura-primary/10 blur-[50px] pointer-events-none rounded-t-full" />
      </div>
    </motion.div>
  );
}
