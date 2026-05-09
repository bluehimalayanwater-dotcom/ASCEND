"use client";

import { motion } from "framer-motion";
import { ControlPanel } from "@/components/settings/ControlPanel";

export default function SettingsPage() {
  return (
    <div className="min-h-full w-full bg-[#050505] p-6 md:p-10 relative overflow-hidden transition-colors duration-1000">
      
      {/* Tactical Dotted Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="border-b border-neutral-800 pb-6 mb-8 flex items-end justify-between"
        >
          <div>
            <h1 className="font-clash text-4xl md:text-5xl font-bold tracking-tight text-white uppercase flex items-center gap-4">
              System Settings
            </h1>
            <p className="text-neutral-500 uppercase tracking-widest text-sm mt-2 font-mono">
              Configuration & Overrides
            </p>
          </div>
          
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs text-neutral-600 font-mono uppercase">Status</span>
            <span className="text-sm text-green-500 font-mono tracking-widest uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Online
            </span>
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ControlPanel />
        </motion.div>
      </div>
    </div>
  );
}
