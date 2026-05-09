"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAscend } from "@/context/AscendContext";

export function CosmicTimeline() {
  const { timelineEvents, isAnalyzingTimeline } = useAscend();

  return (
    <div className="bg-[#0A0514]/80 backdrop-blur-xl border border-aura-primary/10 rounded-3xl p-8 relative overflow-hidden h-full">
      <div className="flex items-center justify-between mb-8 relative z-20">
        <h2 className="font-clash text-2xl text-white tracking-wide font-medium flex items-center gap-3">
          Cosmic Timeline
        </h2>
        <span className="text-xs text-aura-primary/60 font-mono tracking-widest uppercase px-3 py-1 bg-aura-primary/5 rounded-full border border-aura-primary/20">
          {isAnalyzingTimeline ? "Recalibrating..." : "Predictive"}
        </span>
      </div>

      <div className="relative h-[400px] overflow-y-auto custom-scrollbar pr-4">
        <AnimatePresence mode="wait">
          {isAnalyzingTimeline ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-20"
            >
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-aura-primary/20 blur-xl mb-4"
              />
              <p className="text-aura-primary font-mono tracking-widest text-sm uppercase animate-pulse">
                Aligning Frequencies...
              </p>
            </motion.div>
          ) : (
            <motion.div 
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              {/* Continuous Flowing Line */}
              <div className="absolute left-6 top-4 bottom-4 w-1 bg-neutral-800/50 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-full h-1/2 bg-gradient-to-b from-transparent via-aura-primary to-transparent"
                />
              </div>

              <div className="space-y-8 relative z-10 pb-4">
                {timelineEvents.map((item, i) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-6 group"
                  >
                    {/* Glowing Node */}
                    <div className="relative mt-1 shrink-0">
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${item.bg} ${item.glow} border border-white/10 backdrop-blur-sm z-10 relative transition-colors`}
                      >
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col pt-2 pb-6 border-b border-white/5 w-full group-last:border-0 group-last:pb-0">
                      <span className="text-xs text-neutral-500 font-mono tracking-widest mb-1">{item.time}</span>
                      <h4 className={`font-medium text-lg ${item.type === 'warning' ? 'text-neutral-300' : 'text-white'}`}>
                        {item.event}
                      </h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
