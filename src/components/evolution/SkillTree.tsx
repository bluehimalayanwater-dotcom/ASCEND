"use client";

import { motion } from "framer-motion";
import { Shield, Brain, Zap, Target, Infinity as InfinityIcon } from "lucide-react";

const nodes = [
  { id: 1, label: "Initiate", icon: Target, position: "col-start-2", color: "text-neutral-400", border: "border-neutral-700", shadow: "", unlocked: true },
  
  // Branching paths
  { id: 2, label: "Tactician", icon: Shield, position: "col-start-1 mt-12", color: "text-war-primary", border: "border-war-primary/50", shadow: "shadow-[0_0_20px_rgba(255,59,59,0.3)]", unlocked: true },
  { id: 3, label: "Visionary", icon: Brain, position: "col-start-3 mt-12", color: "text-aura-primary", border: "border-aura-primary/50", shadow: "shadow-[0_0_20px_rgba(157,107,255,0.3)]", unlocked: true },
  
  { id: 4, label: "Elite Operator", icon: Zap, position: "col-start-1 mt-12", color: "text-war-primary", border: "border-war-primary/20", shadow: "", unlocked: false },
  { id: 5, label: "Mystic", icon: Zap, position: "col-start-3 mt-12", color: "text-aura-secondary", border: "border-aura-secondary/20", shadow: "", unlocked: false },
  
  // Convergence
  { id: 6, label: "Transcendent", icon: InfinityIcon, position: "col-start-2 mt-24", color: "text-white", border: "border-white/50", shadow: "shadow-[0_0_30px_rgba(255,255,255,0.5)]", unlocked: false },
];

export function SkillTree() {
  return (
    <div className="relative w-full max-w-4xl mx-auto py-12 flex flex-col items-center">
      
      {/* SVG connecting lines */}
      <div className="absolute inset-0 pointer-events-none z-0 flex justify-center w-full h-full">
        <svg className="w-full h-full" preserveAspectRatio="none">
          {/* Main vertical to branch */}
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            d="M 50% 10% L 50% 25%" 
            stroke="rgba(255,255,255,0.2)" 
            strokeWidth="2" 
            fill="none" 
          />
          {/* Branch to Tactician */}
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            d="M 50% 25% L 25% 25% L 25% 35%" 
            stroke="rgba(255,59,59,0.4)" 
            strokeWidth="2" 
            fill="none" 
          />
          {/* Branch to Visionary */}
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            d="M 50% 25% L 75% 25% L 75% 35%" 
            stroke="rgba(157,107,255,0.4)" 
            strokeWidth="2" 
            fill="none" 
          />
          
          {/* Downward paths (locked) */}
          <path d="M 25% 45% L 25% 65%" stroke="rgba(255,59,59,0.1)" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 75% 45% L 75% 65%" stroke="rgba(255,211,105,0.1)" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          
          {/* Convergence (locked) */}
          <path d="M 25% 75% L 25% 85% L 50% 85% L 50% 90%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 75% 75% L 75% 85% L 50% 85% L 50% 90%" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="5,5" fill="none" />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-x-8 gap-y-6 relative z-10 w-full place-items-center">
        {nodes.map((node, i) => (
          <motion.div 
            key={node.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className={`flex flex-col items-center ${node.position} ${!node.unlocked && 'opacity-40 grayscale'}`}
          >
            <div className={`w-20 h-20 rounded-full border-2 bg-base-900 flex items-center justify-center relative group cursor-pointer transition-all hover:scale-110 ${node.border} ${node.shadow}`}>
              {/* Inner glowing pulse for unlocked nodes */}
              {node.unlocked && (
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className={`absolute inset-0 rounded-full bg-current opacity-20 ${node.color}`}
                />
              )}
              <node.icon className={`w-8 h-8 ${node.color} relative z-10`} />
            </div>
            <div className="mt-4 text-center">
              <span className="text-xs text-neutral-500 font-mono tracking-widest uppercase mb-1 block">
                {node.unlocked ? 'Unlocked' : 'Locked'}
              </span>
              <h3 className={`font-clash text-lg font-medium tracking-wide ${node.unlocked ? 'text-white' : 'text-neutral-500'}`}>
                {node.label}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
