"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Particles } from "@/components/ui/Particles";
import { Crosshair, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export function SplitWorldSection() {
  const [hoveredSide, setHoveredSide] = useState<"left" | "right" | null>(null);
  const router = useRouter();

  return (
    <section className="relative w-full h-screen flex flex-col md:flex-row bg-base-900 overflow-hidden">
      
      {/* Left Side: WAR ROOM */}
      <motion.div
        className="relative flex-1 h-full flex flex-col items-center justify-center cursor-crosshair group overflow-hidden border-b md:border-b-0 md:border-r border-neutral-800"
        onHoverStart={() => setHoveredSide("left")}
        onHoverEnd={() => setHoveredSide(null)}
        onClick={() => router.push("/war-room")}
        animate={{
          flex: hoveredSide === "left" ? 1.5 : hoveredSide === "right" ? 0.5 : 1,
          backgroundColor: hoveredSide === "left" ? "rgba(10, 0, 0, 0.9)" : "rgba(5, 5, 5, 1.0)",
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {hoveredSide === "left" && (
          <div className="absolute inset-0 pointer-events-none opacity-20" 
               style={{ backgroundImage: 'linear-gradient(rgba(255, 59, 59, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 59, 59, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        )}
        
        <motion.div 
          className="z-10 flex flex-col items-center"
          animate={{
            y: hoveredSide === "left" ? -20 : 0,
            scale: hoveredSide === "left" ? 1.05 : 1,
          }}
          transition={{ duration: 0.5 }}
        >
          <Crosshair className="w-12 h-12 text-neutral-600 mb-6 group-hover:text-war-primary transition-colors duration-500" />
          <h2 className="font-clash text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 group-hover:text-war-primary transition-colors duration-500 uppercase">
            War Room
          </h2>
          <p className="text-neutral-500 uppercase tracking-widest text-sm group-hover:text-white transition-colors duration-500">
            Build Power
          </p>
        </motion.div>

        {hoveredSide === "left" && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-20 flex flex-col items-center"
          >
            <div className="w-px h-16 bg-gradient-to-b from-war-primary to-transparent mb-4"></div>
            <span className="text-war-primary text-xs uppercase tracking-widest font-mono">System Active</span>
          </motion.div>
        )}
      </motion.div>

      {/* Middle Divider Glow */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-neutral-800 z-20 pointer-events-none hidden md:block">
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-32 blur-md"
          animate={{
            backgroundColor: hoveredSide === "left" ? "rgba(255,59,59,0.8)" : hoveredSide === "right" ? "rgba(157,107,255,0.8)" : "rgba(0,0,0,0)",
            height: hoveredSide ? "100%" : "32px",
          }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Right Side: AURA */}
      <motion.div
        className="relative flex-1 h-full flex flex-col items-center justify-center cursor-pointer group overflow-hidden"
        onHoverStart={() => setHoveredSide("right")}
        onHoverEnd={() => setHoveredSide(null)}
        animate={{
          flex: hoveredSide === "right" ? 1.5 : hoveredSide === "left" ? 0.5 : 1,
          backgroundColor: hoveredSide === "right" ? "rgba(10, 5, 20, 0.9)" : "rgba(5, 5, 5, 1.0)",
        }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {hoveredSide === "right" && (
          <Particles 
            className="absolute inset-0 pointer-events-none opacity-50"
            color="#9D6BFF"
            quantity={60}
            ease={120}
          />
        )}

        <motion.div 
          className="z-10 flex flex-col items-center"
          animate={{
            y: hoveredSide === "right" ? -20 : 0,
            scale: hoveredSide === "right" ? 1.05 : 1,
          }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles className="w-12 h-12 text-neutral-600 mb-6 group-hover:text-aura-primary transition-colors duration-500" />
          <h2 className="font-clash text-5xl md:text-7xl font-bold tracking-tight text-white mb-4 group-hover:text-aura-primary transition-colors duration-500 uppercase">
            Aura
          </h2>
          <p className="text-neutral-500 uppercase tracking-widest text-sm group-hover:text-white transition-colors duration-500">
            Understand Yourself
          </p>
        </motion.div>

        {hoveredSide === "right" && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-20 flex flex-col items-center"
          >
            <div className="w-px h-16 bg-gradient-to-b from-aura-primary to-transparent mb-4"></div>
            <span className="text-aura-primary text-xs uppercase tracking-widest font-mono">Energy Flowing</span>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
