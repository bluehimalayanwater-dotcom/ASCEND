"use client";

import { motion } from "framer-motion";

export function MuscleHeatmap() {
  // Mock tactical grid data representing muscle groups
  const muscleGroups = [
    { name: "Upper Chest", status: "optimal", colSpan: 2, rowSpan: 1 },
    { name: "Lats", status: "recovering", colSpan: 1, rowSpan: 2 },
    { name: "Delts", status: "fatigued", colSpan: 1, rowSpan: 1 },
    { name: "Triceps", status: "optimal", colSpan: 1, rowSpan: 1 },
    { name: "Quads", status: "optimal", colSpan: 2, rowSpan: 2 },
    { name: "Hamstrings", status: "fatigued", colSpan: 2, rowSpan: 1 },
    { name: "Calves", status: "optimal", colSpan: 1, rowSpan: 1 },
    { name: "Abs", status: "recovering", colSpan: 1, rowSpan: 1 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal": return "bg-neutral-800/50 border-neutral-700 text-neutral-400";
      case "recovering": return "bg-orange-900/20 border-orange-700/50 text-orange-400";
      case "fatigued": return "bg-war-primary/20 border-war-primary/50 text-war-primary";
      default: return "bg-neutral-800/50 border-neutral-700";
    }
  };

  return (
    <div className="bg-[#050505] border border-neutral-800/50 rounded-2xl p-6 relative overflow-hidden h-full flex flex-col">
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div>
          <h2 className="font-clash text-xl text-white font-medium tracking-wide">
            Neural Map
          </h2>
          <p className="text-neutral-500 font-mono text-[10px] uppercase tracking-widest mt-1">
            Muscle Fatigue Topography
          </p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-war-primary"></span>
            <span className="text-[9px] font-mono text-neutral-500 uppercase">Fatigued</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-neutral-700"></span>
            <span className="text-[9px] font-mono text-neutral-500 uppercase">Optimal</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-4 auto-rows-[minmax(56px,1fr)] gap-2 relative z-10">
        {muscleGroups.map((muscle, i) => (
          <motion.div
            key={muscle.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className={`border rounded-lg p-2 md:p-3 flex flex-col justify-end relative overflow-hidden group ${getStatusColor(muscle.status)}`}
            style={{ 
              gridColumn: `span ${muscle.colSpan} / span ${muscle.colSpan}`,
              gridRow: `span ${muscle.rowSpan} / span ${muscle.rowSpan}`
            }}
          >
            {/* Pulse effect if fatigued */}
            {muscle.status === "fatigued" && (
              <motion.div 
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-war-primary pointer-events-none"
              />
            )}
            
            <div className="relative z-10">
              <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest block font-bold mix-blend-screen leading-tight">
                {muscle.name}
              </span>
              <span className="font-mono text-[7px] md:text-[8px] uppercase tracking-wider opacity-70 mt-0.5 block">
                {muscle.status}
              </span>
            </div>

            {/* Tactical overlay lines */}
            <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-current opacity-20" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-current opacity-20" />
          </motion.div>
        ))}
      </div>

      {/* Abstract Grid Background */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-10" 
        style={{ 
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`, 
          backgroundSize: '20px 20px' 
        }} 
      />
    </div>
  );
}
