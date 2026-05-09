"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAscend } from "@/context/AscendContext";
import { CheckCircle2, ChevronRight, Battery, Check } from "lucide-react";

export function ProtocolSequence() {
  const { physiqueSplits, currentSplitIndex, isRestDay, dayNumber, completedExercises, toggleExercise } = useAscend();
  
  // REST DAY VIEW
  if (isRestDay) {
    return (
      <div className="bg-[#050505] border border-neutral-800/30 rounded-2xl p-6 relative overflow-hidden flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Battery className="w-16 h-16 text-blue-400 mx-auto mb-6 opacity-50" />
          <span className="text-blue-400/50 font-mono text-[10px] uppercase tracking-[0.3em] mb-3 block">
            Day {dayNumber} of 7
          </span>
          <h2 className="font-clash text-4xl text-white font-bold tracking-wide uppercase mb-3">
            Recovery Day
          </h2>
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest max-w-sm">
            System restoration active. No protocol scheduled. Allow muscles to rebuild and the nervous system to reset.
          </p>
          
          <div className="mt-8 flex items-center gap-3 justify-center">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-400 font-mono text-[10px] uppercase tracking-widest">
              Passive Recovery Mode
            </span>
          </div>
        </motion.div>

        {/* Subtle background pulse */}
        <motion.div
          animate={{ opacity: [0.02, 0.05, 0.02] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-blue-500 pointer-events-none"
        />
      </div>
    );
  }

  const currentSplit = physiqueSplits[currentSplitIndex];
  
  if (!currentSplit) return null;

  // Count total exercises and completed ones for this split
  const totalExercises = currentSplit.groups.reduce((sum, g) => sum + g.list.length, 0);
  const completedCount = currentSplit.groups.reduce((sum, g) => {
    return sum + g.list.filter(ex => completedExercises.has(`${currentSplit.id}::${ex.name}`)).length;
  }, 0);
  const completionPercent = totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;
  const isComplete = completedCount === totalExercises;

  return (
    <div className="bg-[#050505] border border-war-primary/20 rounded-2xl p-6 relative overflow-hidden flex flex-col h-full">
      <div className="flex items-start justify-between mb-6">
        <div>
          <span className="text-war-primary font-mono text-[10px] uppercase tracking-[0.2em] mb-1 block">
            Day {dayNumber} of 7 — Today&apos;s Session
          </span>
          <h2 className="font-clash text-3xl text-white font-bold tracking-wide uppercase">
            {currentSplit.name}
          </h2>
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest mt-1">
            {currentSplit.subtitle}
          </p>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest mb-1">Status</span>
          <AnimatePresence mode="wait">
            {isComplete ? (
              <motion.span
                key="complete"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-mono uppercase tracking-wider"
              >
                Complete ✓
              </motion.span>
            ) : (
              <motion.span
                key="incomplete"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="px-3 py-1 bg-war-primary/10 text-war-primary border border-war-primary/30 rounded-full text-xs font-mono uppercase tracking-wider animate-pulse"
              >
                {completedCount}/{totalExercises}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionPercent}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`h-full rounded-full ${isComplete ? 'bg-emerald-500' : 'bg-war-primary'}`}
          />
        </div>
        <span className="text-[10px] font-mono text-neutral-600 mt-1 block text-right">
          {completionPercent}% Complete
        </span>
      </div>

      <div className="space-y-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {currentSplit.groups.map((group, gIdx) => (
          <div key={gIdx}>
            <h3 className="font-mono text-xs text-neutral-400 uppercase tracking-widest mb-4 border-b border-neutral-800 pb-2">
              {group.category}
            </h3>
            <div className="space-y-3">
              {group.list.map((ex, eIdx) => {
                const exerciseKey = `${currentSplit.id}::${ex.name}`;
                const isDone = completedExercises.has(exerciseKey);

                return (
                  <motion.div
                    key={eIdx}
                    layout
                    className={`bg-[#0a0a0a] border rounded-xl p-4 flex items-center justify-between group cursor-pointer transition-all duration-300 ${
                      isDone
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-neutral-800/50 hover:border-war-primary/30'
                    }`}
                    onClick={() => toggleExercise(exerciseKey)}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                        isDone
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-600 group-hover:text-war-primary group-hover:border-war-primary/30'
                      }`}>
                        {isDone ? <Check className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className={`text-sm font-medium transition-colors duration-300 ${isDone ? 'text-neutral-500 line-through' : 'text-neutral-200'}`}>
                          {ex.name}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs font-mono text-neutral-500">{ex.sets}</span>
                          {ex.lastWeight && (
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded transition-colors duration-300 ${
                              isDone
                                ? 'text-emerald-400 bg-emerald-500/10'
                                : 'text-war-primary bg-war-primary/10'
                            }`}>
                              Target: {ex.lastWeight}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Checkbox */}
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      isDone
                        ? 'border-emerald-500 bg-emerald-500'
                        : 'border-neutral-700 group-hover:border-war-primary/50'
                    }`}>
                      {isDone && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                          <Check className="w-3.5 h-3.5 text-white" />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
