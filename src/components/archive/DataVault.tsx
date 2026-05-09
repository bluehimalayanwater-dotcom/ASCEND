"use client";

import { motion } from "framer-motion";
import { Archive as ArchiveIcon, Database, CheckCircle2, ShieldAlert } from "lucide-react";

const archiveData = [
  { id: "A-001", date: "2026.04.12", type: "Achievement", title: "7-Day Streak Complete", status: "Verified", icon: CheckCircle2 },
  { id: "A-002", date: "2026.04.10", type: "Evolution", title: "Unlocked: Tactician", status: "Logged", icon: Database },
  { id: "A-003", date: "2026.04.05", type: "System", title: "Initial Calibration", status: "Verified", icon: ShieldAlert },
  { id: "A-004", date: "2026.03.28", type: "Mission", title: "Deep Work Protocol", status: "Archived", icon: ArchiveIcon },
  { id: "A-005", date: "2026.03.15", type: "Evolution", title: "Unlocked: Initiate", status: "Logged", icon: Database },
];

export function DataVault() {
  return (
    <div className="w-full bg-[#050A0F] border border-[#1A2530] rounded-sm p-1">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-[#0A121A] border-b border-[#1A2530] text-xs font-mono text-neutral-500 uppercase tracking-widest">
        <div className="col-span-2">ID_REF</div>
        <div className="col-span-2">Sys_Date</div>
        <div className="col-span-2">Class</div>
        <div className="col-span-4">Designation</div>
        <div className="col-span-2 text-right">Status</div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-[#1A2530]">
        {archiveData.map((row, i) => (
          <motion.div 
            key={row.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
            className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-[#0A121A] transition-colors group cursor-default"
          >
            <div className="col-span-2 font-mono text-sm text-blue-400/70 group-hover:text-blue-400 transition-colors flex items-center gap-2">
              <row.icon className="w-4 h-4 opacity-50" />
              {row.id}
            </div>
            <div className="col-span-2 font-mono text-sm text-neutral-400">{row.date}</div>
            <div className="col-span-2">
              <span className="text-[10px] uppercase tracking-widest font-mono bg-[#1A2530] text-neutral-300 px-2 py-1 rounded-sm border border-[#2A3540]">
                {row.type}
              </span>
            </div>
            <div className="col-span-4 font-medium text-neutral-200 tracking-wide">{row.title}</div>
            <div className="col-span-2 text-right font-mono text-xs text-neutral-500 flex items-center justify-end gap-2 uppercase tracking-widest">
              <div className={`w-1.5 h-1.5 rounded-full ${row.status === 'Verified' ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-blue-500 shadow-[0_0_5px_#3b82f6]'}`} />
              {row.status}
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="px-6 py-4 bg-[#0A121A] border-t border-[#1A2530] flex justify-between items-center mt-1">
        <span className="text-xs text-neutral-600 font-mono uppercase tracking-widest">End of Record</span>
        <span className="text-xs text-blue-400/50 font-mono uppercase tracking-widest animate-pulse">Encrypted</span>
      </div>
    </div>
  );
}
