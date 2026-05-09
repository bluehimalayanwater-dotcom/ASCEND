"use client";

import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";

export function AscensionProgress() {
  const currentXP = 2450;
  const nextLevelXP = 5000;
  const progressPercentage = (currentXP / nextLevelXP) * 100;

  return (
    <div className="bg-base-800 border border-neutral-800 rounded-sm p-6 relative h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-6 border-b border-neutral-800 pb-2">
          <h2 className="font-clash text-lg text-neutral-400 uppercase tracking-widest font-semibold flex items-center gap-2">
            <ChevronUp className="w-4 h-4 text-white" />
            Evolution Status
          </h2>
          <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
            Rank 2
          </span>
        </div>

        <div className="flex flex-col items-center justify-center py-6">
          <div className="text-center mb-2">
            <span className="text-xs text-neutral-500 font-mono uppercase tracking-widest">Current Rank</span>
            <h3 className="font-clash text-3xl font-bold text-white tracking-widest uppercase mt-1">Disciplined</h3>
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="font-mono text-xl font-semibold text-war-primary">{currentXP}</span>
            <span className="font-mono text-xs text-neutral-600">/ {nextLevelXP} XP</span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        {/* Progress Bar Container */}
        <div className="h-3 w-full bg-neutral-900 border border-neutral-700 relative overflow-hidden rounded-sm">
          {/* Grid lines behind progress */}
          <div className="absolute inset-0 z-0 flex justify-between">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-px h-full bg-neutral-800"></div>
            ))}
          </div>
          
          {/* Actual Progress Fill */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            className="h-full bg-white relative z-10"
          >
            {/* Inner glow/texture for the progress bar */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.2)_100%)]"></div>
          </motion.div>
        </div>
        
        <div className="flex justify-between mt-2">
          <span className="text-[9px] font-mono text-neutral-600 uppercase">Disciplined</span>
          <span className="text-[9px] font-mono text-neutral-600 uppercase">Ascendant</span>
        </div>
      </div>
    </div>
  );
}
