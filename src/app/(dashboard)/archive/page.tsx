"use client";

import { motion } from "framer-motion";
import { DataVault } from "@/components/archive/DataVault";

export default function ArchivePage() {
  return (
    <div className="min-h-full w-full bg-[#02050A] p-6 md:p-10 relative overflow-hidden transition-colors duration-1000">
      
      {/* Monochromatic Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(148, 163, 184, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 1) 1px, transparent 1px)', 
          backgroundSize: '20px 20px' 
        }} 
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="border-b border-[#1A2530] pb-6 mb-8 flex items-end justify-between"
        >
          <div>
            <h1 className="font-clash text-4xl md:text-5xl font-bold tracking-tight text-neutral-200 uppercase flex items-center gap-4">
              Archive
              <span className="flex h-2 w-2 rounded-sm bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></span>
            </h1>
            <p className="text-neutral-600 uppercase tracking-widest text-sm mt-2 font-mono">
              Historical Records // Encrypted
            </p>
          </div>
          
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs text-neutral-600 font-mono uppercase">Total Entries</span>
            <span className="text-sm text-blue-400 font-mono tracking-widest">
              005
            </span>
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <DataVault />
        </motion.div>
      </div>
    </div>
  );
}
