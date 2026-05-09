"use client";

import { motion } from "framer-motion";
import { ActivitySquare } from "lucide-react";

export function PhysiqueAnalysis() {
  return (
    <div className="bg-[#0A0A0A] border-l-2 border-war-primary/50 p-6 relative overflow-hidden h-full">
      <div className="flex items-center gap-3 mb-4">
        <ActivitySquare className="w-5 h-5 text-war-primary" />
        <h3 className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
          System Analysis
        </h3>
      </div>
      
      <div className="space-y-4">
        <p className="text-sm font-medium leading-relaxed text-neutral-300">
          "Upper chest progression increasing rapidly. However, back width progression is lagging slightly behind pressing strength."
        </p>
        <p className="text-sm font-medium leading-relaxed text-neutral-300">
          "Front delt dominance detected. Recommended to increase isolation volume on lateral and posterior deltoids to maintain structural integrity."
        </p>
      </div>
    </div>
  );
}
