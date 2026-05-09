"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";
import { useAscend } from "@/context/AscendContext";

export function EnergyReading() {
  const { energyReadings, isAnalyzingTimeline } = useAscend();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="bg-[#0A0514]/80 backdrop-blur-xl border border-aura-primary/10 rounded-3xl p-8 relative overflow-hidden h-full flex flex-col group">
      
      {/* Dynamic Scanning Line from Journal */}
      <AnimatePresence>
        {isAnalyzingTimeline && (
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 800, opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-aura-secondary/20 to-transparent z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between mb-8">
        <h2 className="font-clash text-2xl text-white tracking-wide font-medium flex items-center gap-3">
          Energy Frequencies
        </h2>
        <span className="text-xs text-aura-primary font-mono tracking-widest uppercase flex items-center gap-2">
          {isAnalyzingTimeline ? (
            <>
              <motion.span 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-aura-primary" 
              />
              Recalibrating
            </>
          ) : (
            <>
              <Activity className="w-4 h-4" />
              Live
            </>
          )}
        </span>
      </div>

      <div className="space-y-6 flex-1 flex flex-col justify-center">
        {energyReadings.map((energy, i) => (
          <div key={energy.label} className="relative">
            <div className="flex justify-between items-end mb-2">
              <div className="flex items-center gap-2">
                <energy.icon className="w-4 h-4 text-neutral-400" />
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-300">{energy.label}</span>
              </div>
              <span className="font-clash font-medium text-white">{energy.value}%</span>
            </div>
            
            {/* Base Bar */}
            <div className="w-full h-3 bg-neutral-900/50 rounded-full overflow-hidden backdrop-blur-sm border border-white/5 relative">
              {/* Animated Fill Bar */}
              {mounted && (
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${energy.value}%` }}
                  transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                  className={`absolute top-0 left-0 h-full bg-gradient-to-r ${energy.color} rounded-full`}
                />
              )}
            </div>

            {/* Glowing Aura (Behind the bar) */}
            {mounted && (
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 0.3, width: `${energy.value}%` }}
                transition={{ duration: 2, delay: 0.5 + (i * 0.2) }}
                className={`absolute bottom-0 left-0 h-4 bg-gradient-to-r ${energy.color} blur-md -z-10`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 z-[-1] opacity-5 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#9D6BFF 1px, transparent 1px), linear-gradient(90deg, #9D6BFF 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>
  );
}
