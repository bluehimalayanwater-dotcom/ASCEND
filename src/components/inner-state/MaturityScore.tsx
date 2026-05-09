"use client";

import { motion } from "framer-motion";
import { useAscend } from "@/context/AscendContext";

export function MaturityScore() {
  const { maturityMetrics } = useAscend();

  const metricsList = [
    { label: "Emotional Control", value: maturityMetrics.emotionalControl, desc: "Ability to hold space between trigger and response" },
    { label: "Self-Awareness", value: maturityMetrics.selfAwareness, desc: "Clarity of internal motivations and ego traps" },
    { label: "Consistency", value: maturityMetrics.consistency, desc: "Alignment of values across different emotional states" },
    { label: "Reaction Patterns", value: maturityMetrics.reactionPatterns, desc: "Quality of default responses under stress" },
    // Impulsiveness is lower = better, so we invert it for the bar visual or label it "Impulse Control"
    { label: "Impulse Control", value: 100 - maturityMetrics.impulsiveness, desc: "Resistance to immediate gratification or outburst" },
  ];

  return (
    <div className="bg-[#050505] border border-neutral-800/50 rounded-2xl p-8 relative overflow-hidden h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] to-transparent pointer-events-none z-0" />
      
      <div className="relative z-10 mb-8">
        <h2 className="font-clash text-2xl text-white tracking-wide font-medium">
          Maturity Matrix
        </h2>
        <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest mt-1">
          Pillars of Psychological Stability
        </p>
      </div>

      <div className="space-y-6 relative z-10">
        {metricsList.map((metric, i) => (
          <div key={metric.label} className="group">
            <div className="flex justify-between items-end mb-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-neutral-300 block">{metric.label}</span>
                <span className="text-[10px] text-neutral-600 block mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity absolute bg-[#0a0a0a] border border-neutral-800 p-2 rounded z-20 shadow-xl -mt-8 translate-x-32 pointer-events-none">
                  {metric.desc}
                </span>
              </div>
              <span className="font-clash font-medium text-white text-sm">{metric.value} / 100</span>
            </div>
            
            {/* Bar Track */}
            <div className="w-full h-1.5 bg-neutral-900 overflow-hidden relative">
              {/* Bar Fill */}
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${metric.value}%` }}
                transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full bg-neutral-400"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
