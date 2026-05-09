"use client";

import { motion } from "framer-motion";
import { PsychologicalAnalysis } from "@/components/inner-state/PsychologicalAnalysis";
import { MaturityScore } from "@/components/inner-state/MaturityScore";
import { ReflectionSystem } from "@/components/inner-state/ReflectionSystem";

export default function InnerStatePage() {
  return (
    <div className="min-h-full w-full bg-[#020202] p-6 md:p-10 relative overflow-hidden transition-colors duration-1000">
      
      {/* Calm, dim floating gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen opacity-40">
        <motion.div 
          animate={{ 
            x: ["-10%", "10%", "-10%"],
            y: ["-10%", "10%", "-10%"],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[800px] h-[800px] bg-neutral-800/20 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            x: ["10%", "-10%", "10%"],
            y: ["10%", "-10%", "10%"],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[0%] -right-[10%] w-[600px] h-[600px] bg-neutral-900/40 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="border-b border-neutral-800/50 pb-6 mb-8 flex items-end justify-between"
        >
          <div>
            <h1 className="font-clash text-4xl md:text-5xl font-bold tracking-tight text-neutral-200 uppercase flex items-center gap-4">
              Inner State
            </h1>
            <p className="text-neutral-500 uppercase tracking-widest text-sm mt-2 font-mono">
              Emotional Core // Reflection
            </p>
          </div>
        </motion.header>

        {/* Top Row: Reflection & Maturity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-full"
          >
            <ReflectionSystem />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-full"
          >
            <MaturityScore />
          </motion.div>
        </div>

        {/* Bottom Row: Psychological Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <PsychologicalAnalysis />
        </motion.div>
      </div>
    </div>
  );
}
