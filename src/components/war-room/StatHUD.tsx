"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Flame, Clock, Dumbbell, Beef, Edit2 } from "lucide-react";
import { useAscend, Metrics } from "@/context/AscendContext";

export function StatHUD() {
  const { metrics, updateMetric, focusScore } = useAscend();
  const [editingField, setEditingField] = useState<keyof Metrics | null>(null);
  const [editValue, setEditValue] = useState("");

  const handleEditClick = (key: keyof Metrics, currentValue: string | number) => {
    setEditingField(key);
    setEditValue(currentValue.toString());
  };

  const handleSave = () => {
    if (editingField) {
      if (editingField === 'proteinIntake' || editingField === 'targetProtein') {
        updateMetric(editingField, Number(editValue));
      } else {
        updateMetric(editingField, editValue);
      }
      setEditingField(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') setEditingField(null);
  };

  const stats = [
    { key: "streak" as keyof Metrics, label: "Current Streak", value: metrics.streak, unit: "Days", icon: Flame, color: "text-war-primary" },
    { key: null, label: "Focus Score", value: focusScore.toString(), unit: "%", icon: Activity, color: "text-white" },
    { key: "studyHours" as keyof Metrics, label: "Study Hours", value: metrics.studyHours, unit: "Hrs", icon: Clock, color: "text-neutral-400" },
    { key: "gymProgress" as keyof Metrics, label: "Gym Progress", value: metrics.gymProgress, unit: "Day", icon: Dumbbell, color: "text-neutral-400" },
    { key: "proteinIntake" as keyof Metrics, label: "Protein Intake", value: `${metrics.proteinIntake}/${metrics.targetProtein}`, unit: "g", icon: Beef, color: "text-neutral-400" },
  ];

  return (
    <div className="bg-base-800 border border-neutral-800 rounded-sm p-6 relative overflow-hidden group">
      
      {/* Scanning Line Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 hidden group-hover:block">
        <motion.div 
          className="w-full h-1 bg-war-primary/20 shadow-[0_0_15px_rgba(255,59,59,0.5)]"
          initial={{ y: -10 }}
          animate={{ y: 400 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6 border-b border-neutral-800 pb-2">
          <h2 className="font-clash text-lg text-neutral-400 uppercase tracking-widest font-semibold flex items-center gap-2">
            <Activity className="w-4 h-4 text-war-primary" />
            Performance Metrics
          </h2>
          <span className="text-[10px] text-war-primary font-mono border border-war-primary/30 px-2 py-1 rounded-sm bg-war-primary/5">
            LIVE
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              whileHover={{ 
                scale: 1.02, 
                backgroundColor: "rgba(30, 30, 30, 1)",
                borderColor: "rgba(255, 59, 59, 0.3)"
              }}
              className="bg-neutral-900 border border-neutral-800 p-4 flex flex-col gap-2 rounded-sm transition-colors duration-200 relative group/stat"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono truncate">{stat.label}</span>
                </div>
                {stat.key && (
                  <button 
                    onClick={() => handleEditClick(stat.key!, stat.key === 'proteinIntake' ? metrics.proteinIntake : stat.value)}
                    className="opacity-0 group-hover/stat:opacity-100 text-neutral-500 hover:text-white transition-opacity"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div className="flex items-baseline gap-1 mt-1">
                {editingField === stat.key && stat.key ? (
                  <input 
                    autoFocus
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="w-full bg-black text-white font-clash text-xl font-bold border-b border-war-primary focus:outline-none px-1"
                  />
                ) : (
                  <>
                    <span className="font-clash text-3xl font-bold text-white tracking-tight">{stat.value}</span>
                    <span className="text-xs text-neutral-500 font-mono uppercase">{stat.unit}</span>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Corner UI Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-war-primary/50" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-war-primary/50" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-war-primary/50" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-war-primary/50" />
    </div>
  );
}
