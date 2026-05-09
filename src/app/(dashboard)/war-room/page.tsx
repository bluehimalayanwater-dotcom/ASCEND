"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAscend } from "@/context/AscendContext";
import { CommandCenterTab } from "@/components/war-room/CommandCenterTab";
import { PhysiqueProtocolTab } from "@/components/war-room/PhysiqueProtocolTab";

type Tab = "command" | "physique";

export default function WarRoomPage() {
  const { warScore } = useAscend();
  const [activeTab, setActiveTab] = useState<Tab>("command");
  
  const gridOpacity = 0.05 + (warScore * 0.015);
  const glowIntensity = warScore > 0 ? `0 0 ${10 + (warScore * 2)}px rgba(255, 59, 59, ${0.5 + (warScore * 0.05)})` : '';

  return (
    <div className="min-h-full w-full bg-base-900 p-6 md:p-10 relative transition-colors duration-1000">
      
      {/* Background Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-1000" 
        style={{ 
          opacity: gridOpacity * 4,
          backgroundImage: `linear-gradient(rgba(255, 59, 59, ${gridOpacity}) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 59, 59, ${gridOpacity}) 1px, transparent 1px)`, 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header & Tabs */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="border-b border-neutral-800 pb-6 mb-8"
        >
          <div className="flex flex-col gap-4">
            {/* Title row */}
            <div className="flex items-start justify-between">
              <div>
                <h1 
                  className="font-clash text-3xl md:text-5xl font-bold tracking-tight text-white uppercase flex items-center gap-3 transition-all duration-1000"
                  style={{ textShadow: glowIntensity }}
                >
                  War Room
                  <span className="flex h-2.5 w-2.5 md:h-3 md:w-3">
                    <span className="animate-ping absolute inline-flex h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-war-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-war-primary"></span>
                  </span>
                </h1>
                <p className="text-neutral-500 uppercase tracking-widest text-xs md:text-sm mt-1.5 font-mono">
                  Build Power // Operational
                </p>
              </div>
              <div className="hidden lg:flex flex-col items-end shrink-0">
                <span className="text-xs text-neutral-600 font-mono uppercase">System Date</span>
                <span className="text-sm text-neutral-400 font-mono">
                  {new Date().toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '.')}
                </span>
              </div>
            </div>

            {/* Tab Navigation — full width on mobile */}
            <div className="flex w-full sm:w-auto bg-neutral-900/50 p-1 rounded-xl border border-neutral-800">
              <button
                onClick={() => setActiveTab("command")}
                className={`relative flex-1 sm:flex-none px-4 md:px-6 py-2 rounded-lg font-mono text-[10px] md:text-xs uppercase tracking-widest transition-colors ${
                  activeTab === "command" ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {activeTab === "command" && (
                  <motion.div
                    layoutId="war-tab"
                    className="absolute inset-0 bg-neutral-800 border border-neutral-700 rounded-lg"
                    style={{ zIndex: -1 }}
                  />
                )}
                Command Center
              </button>
              <button
                onClick={() => setActiveTab("physique")}
                className={`relative flex-1 sm:flex-none px-4 md:px-6 py-2 rounded-lg font-mono text-[10px] md:text-xs uppercase tracking-widest transition-colors ${
                  activeTab === "physique" ? "text-war-primary" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {activeTab === "physique" && (
                  <motion.div
                    layoutId="war-tab"
                    className="absolute inset-0 bg-war-primary/10 border border-war-primary/30 rounded-lg"
                    style={{ zIndex: -1 }}
                  />
                )}
                Physique Protocol
              </button>
            </div>
          </div>
        </motion.header>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "command" ? (
            <motion.div key="command" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <CommandCenterTab />
            </motion.div>
          ) : (
            <motion.div key="physique" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <PhysiqueProtocolTab />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
