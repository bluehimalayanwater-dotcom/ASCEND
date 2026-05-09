"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Target, CheckSquare, Square, Zap, Plus, X } from "lucide-react";
import { useAscend } from "@/context/AscendContext";

export function DailyMissions() {
  const { missions, toggleMission, deleteMission, addMission } = useAscend();
  const [newMissionText, setNewMissionText] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMissionText.trim()) {
      addMission(newMissionText);
      setNewMissionText("");
    }
  };

  return (
    <div className="bg-base-800 border border-neutral-800 rounded-sm p-6 relative">
      <div className="flex items-center justify-between mb-6 border-b border-neutral-800 pb-2">
        <h2 className="font-clash text-lg text-neutral-400 uppercase tracking-widest font-semibold flex items-center gap-2">
          <Target className="w-4 h-4 text-war-primary" />
          Daily Objectives
        </h2>
        <div className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
          {missions.filter(m => m.completed).length} / {missions.length} Completed
        </div>
      </div>

      <div className="space-y-3">
        {missions.map((mission) => (
          <motion.div
            key={mission.id}
            layout
            className={`group relative flex items-center justify-between p-4 border rounded-sm transition-all duration-200 ${
              mission.completed 
                ? "bg-neutral-900 border-neutral-800 opacity-60" 
                : "bg-base-900 border-neutral-700 hover:border-war-primary/50"
            }`}
          >
            <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => toggleMission(mission.id)}>
              <div className={`flex items-center justify-center transition-colors ${mission.completed ? "text-war-primary" : "text-neutral-600 group-hover:text-neutral-400"}`}>
                {mission.completed ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
              </div>
              <span className={`font-mono text-sm tracking-wide ${mission.completed ? "text-neutral-500 line-through" : "text-white"}`}>
                {mission.text}
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-1 font-mono text-xs ${mission.completed ? "text-neutral-600" : "text-war-primary"}`}>
                <Zap className="w-3 h-3" />
                +{mission.xp} XP
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); deleteMission(mission.id); }}
                className="text-neutral-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Hover Glitch Effect */}
            {!mission.completed && (
              <div className="absolute inset-0 bg-war-primary/5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity mix-blend-screen" />
            )}
          </motion.div>
        ))}
      </div>

      <form onSubmit={handleAdd} className="mt-4 flex gap-2">
        <input 
          type="text" 
          value={newMissionText}
          onChange={(e) => setNewMissionText(e.target.value)}
          placeholder="Add custom objective..."
          className="flex-1 bg-neutral-900 border border-neutral-700 text-white px-4 py-3 font-mono text-sm focus:outline-none focus:border-war-primary transition-colors rounded-sm"
        />
        <button 
          type="submit"
          className="bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white px-4 py-3 rounded-sm transition-colors flex items-center justify-center"
          disabled={!newMissionText.trim()}
        >
          <Plus className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
