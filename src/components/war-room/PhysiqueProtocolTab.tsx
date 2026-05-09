"use client";

import { motion } from "framer-motion";
import { ProtocolSequence } from "@/components/war-room/physique/ProtocolSequence";
import { MuscleHeatmap } from "@/components/war-room/physique/MuscleHeatmap";
import { PhysiqueAnalysis } from "@/components/war-room/physique/PhysiqueAnalysis";
import { RecoveryStatus } from "@/components/war-room/physique/RecoveryStatus";

export function PhysiqueProtocolTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Protocol Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Protocol Sequence — auto height, scrollable internally */}
          <div className="min-h-[400px] md:min-h-[500px]">
            <ProtocolSequence />
          </div>
          <PhysiqueAnalysis />
        </div>

        {/* Diagnostics Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="min-h-[280px] md:min-h-[350px]">
            <MuscleHeatmap />
          </div>
          <RecoveryStatus />
        </div>
      </div>
    </motion.div>
  );
}
