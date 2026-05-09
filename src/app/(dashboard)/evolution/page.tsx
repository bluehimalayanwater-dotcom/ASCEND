"use client";

import { motion } from "framer-motion";
import { SkillTree } from "@/components/evolution/SkillTree";

export default function EvolutionPage() {
  return (
    <div className="min-h-full w-full bg-[#080808] p-6 md:p-10 relative overflow-hidden">
      
      {/* Background Gradient Blend */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-war-primary/5 to-transparent pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-aura-primary/5 to-transparent pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-8 h-full flex flex-col">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="border-b border-neutral-800 pb-6 flex items-end justify-between"
        >
          <div>
            <h1 className="font-clash text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-war-primary via-white to-aura-primary uppercase flex items-center gap-4">
              Evolution
            </h1>
            <p className="text-neutral-500 uppercase tracking-widest text-sm mt-2 font-mono">
              The Path of Ascension
            </p>
          </div>
          
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs text-neutral-600 font-mono uppercase">Current Rank</span>
            <span className="text-sm text-white font-mono uppercase tracking-widest">
              Visionary
            </span>
          </div>
        </motion.header>

        {/* Tree Container */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative">
          <SkillTree />
        </div>
      </div>
    </div>
  );
}
