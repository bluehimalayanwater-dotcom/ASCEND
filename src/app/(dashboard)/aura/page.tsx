"use client";

import { motion } from "framer-motion";
import { Particles } from "@/components/ui/Particles";
import { EnergyReading } from "@/components/aura/EnergyReading";
import { ArchetypeCard } from "@/components/aura/ArchetypeCard";
import { CosmicTimeline } from "@/components/aura/CosmicTimeline";
import { AuraJournal } from "@/components/aura/AuraJournal";
import { useAscend } from "@/context/AscendContext";

export default function AuraPage() {
  const { auraScore } = useAscend();
  
  // Calculate dynamic visual properties based on score (0-10)
  const orbScale1 = 1 + (auraScore * 0.05); 
  const orbScale2 = 1.5 + (auraScore * 0.05);
  const orbOpacity = 0.3 + (auraScore * 0.04);
  const particleCount = 80 + (auraScore * 10);

  return (
    <div className="min-h-full w-full bg-[#050014] p-6 md:p-10 relative overflow-hidden transition-colors duration-1000">
      
      {/* Cosmic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft glowing orbs */}
        <motion.div 
          animate={{ 
            scale: [orbScale1, orbScale1 * 1.2, orbScale1],
            opacity: [orbOpacity, orbOpacity * 1.5, orbOpacity],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-aura-primary/30 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ 
            scale: [orbScale2, orbScale2 * 1.2, orbScale2],
            opacity: [orbOpacity * 0.7, orbOpacity * 1.2, orbOpacity * 0.7],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 -right-20 w-[500px] h-[500px] bg-aura-secondary/20 rounded-full blur-[150px]"
        />
        
        <Particles 
          quantity={particleCount}
          ease={120 - (auraScore * 5)}
          color="#9D6BFF"
          staticity={50 - (auraScore * 2)}
          className="absolute inset-0 opacity-50 transition-opacity duration-1000"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="border-b border-aura-primary/20 pb-6 mb-8 flex items-end justify-between"
        >
          <div>
            <h1 className="font-clash text-4xl md:text-5xl font-bold tracking-tight text-white uppercase flex items-center gap-4">
              Aura
              <motion.span 
                animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-3 w-3 rounded-full bg-aura-primary shadow-[0_0_15px_rgba(157,107,255,0.8)]"
              />
            </h1>
            <p className="text-aura-primary/60 uppercase tracking-widest text-sm mt-2 font-mono">
              Understand Yourself // Flow State
            </p>
          </div>
        </motion.header>

        {/* Top Row: Archetype & Energy */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 h-full">
            <ArchetypeCard />
          </div>
          <div className="lg:col-span-2">
            <EnergyReading />
          </div>
        </div>

        {/* Bottom Row: Journal & Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <AuraJournal />
          <CosmicTimeline />
        </div>
      </div>
    </div>
  );
}
