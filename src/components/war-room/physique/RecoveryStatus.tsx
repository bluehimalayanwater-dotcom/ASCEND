"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAscend } from "@/context/AscendContext";
import { AlertTriangle, Battery, BatteryCharging, Moon, Clock } from "lucide-react";

export function RecoveryStatus() {
  const { recoveryStatus, updateSleepScore } = useAscend();
  const [bedtime, setBedtime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [sleepLogged, setSleepLogged] = useState(false);

  const handleLogSleep = () => {
    if (!bedtime || !wakeTime) return;
    updateSleepScore(bedtime, wakeTime);
    setSleepLogged(true);
  };

  // Calculate display hours from inputs
  const getSleepDuration = () => {
    if (!bedtime || !wakeTime) return null;
    const [bedH, bedM] = bedtime.split(':').map(Number);
    const [wakeH, wakeM] = wakeTime.split(':').map(Number);
    let bedMin = bedH * 60 + bedM;
    let wakeMin = wakeH * 60 + wakeM;
    if (wakeMin <= bedMin) wakeMin += 24 * 60;
    const totalMin = wakeMin - bedMin;
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return `${h}h ${m > 0 ? m + 'm' : ''}`;
  };

  return (
    <div className="bg-[#050505] border border-neutral-800/50 rounded-2xl p-4 md:p-6 relative overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-clash text-lg md:text-xl text-white font-medium tracking-wide">
          Recovery Status
        </h2>
        <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
          Diagnostics
        </span>
      </div>

      {/* ─── Sleep Input Section ─────────────────────────────── */}
      <div className="mb-5 p-3 md:p-4 bg-neutral-900/50 border border-neutral-800 rounded-xl">
        <div className="flex items-center gap-2 mb-3">
          <Moon className="w-4 h-4 text-blue-400" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-blue-300">
            Sleep Log
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!sleepLogged ? (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
                    Slept At
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      value={bedtime}
                      onChange={(e) => setBedtime(e.target.value)}
                      className="w-full bg-black border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500/50 transition-colors [color-scheme:dark]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1.5">
                    Woke Up
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      value={wakeTime}
                      onChange={(e) => setWakeTime(e.target.value)}
                      className="w-full bg-black border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-blue-500/50 transition-colors [color-scheme:dark]"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogSleep}
                disabled={!bedtime || !wakeTime}
                className="w-full py-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 rounded-lg font-mono text-[10px] uppercase tracking-widest hover:bg-blue-500/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Calculate Sleep Score
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Duration</span>
                  <span className="font-clash text-lg text-white font-medium">{getSleepDuration()}</span>
                </div>
                <div className="w-px h-8 bg-neutral-800" />
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">Window</span>
                  <span className="font-mono text-xs text-neutral-300">{bedtime} → {wakeTime}</span>
                </div>
              </div>
              <button
                onClick={() => { setSleepLogged(false); setBedtime(""); setWakeTime(""); }}
                className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest hover:text-white transition-colors border border-neutral-800 px-2 py-1 rounded"
              >
                Edit
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Recovery Metrics ────────────────────────────────── */}
      <div className="space-y-4 flex-1">
        {/* Sleep Score */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${recoveryStatus.sleepScore > 0 ? 'text-blue-400' : 'text-neutral-600'}`} />
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-300">Sleep Score</span>
            </div>
            <span className={`font-clash font-medium text-sm ${
              recoveryStatus.sleepScore === 0 ? 'text-neutral-600' :
              recoveryStatus.sleepScore >= 80 ? 'text-blue-400' :
              recoveryStatus.sleepScore >= 60 ? 'text-yellow-400' : 'text-war-primary'
            }`}>
              {recoveryStatus.sleepScore === 0 ? '—' : `${recoveryStatus.sleepScore}%`}
            </span>
          </div>
          <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${recoveryStatus.sleepScore}%` }}
              transition={{ duration: 1 }}
              className={`h-full rounded-full ${
                recoveryStatus.sleepScore >= 80 ? 'bg-blue-500' :
                recoveryStatus.sleepScore >= 60 ? 'bg-yellow-500' : 'bg-war-primary'
              }`}
            />
          </div>
        </div>

        {/* Central Fatigue */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <div className="flex items-center gap-2">
              <Battery className={`w-4 h-4 ${recoveryStatus.centralFatigue > 70 ? 'text-war-primary' : 'text-neutral-400'}`} />
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-300">Central Fatigue</span>
            </div>
            <span className="font-clash font-medium text-white text-sm">{recoveryStatus.centralFatigue}%</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${recoveryStatus.centralFatigue}%` }}
              transition={{ duration: 1 }}
              className={`h-full rounded-full ${recoveryStatus.centralFatigue > 70 ? 'bg-war-primary' : 'bg-neutral-500'}`}
            />
          </div>
        </div>

        {/* Local Soreness */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <div className="flex items-center gap-2">
              <BatteryCharging className="w-4 h-4 text-neutral-400" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-300">Local Soreness</span>
            </div>
            <span className="font-clash font-medium text-white text-sm">{recoveryStatus.sorenessLevel}%</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${recoveryStatus.sorenessLevel}%` }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-orange-500"
            />
          </div>
        </div>
      </div>

      {/* Warning Block */}
      {recoveryStatus.intensityWarning && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-war-primary/10 border border-war-primary/30 rounded-xl flex items-start gap-3"
        >
          <AlertTriangle className="w-4 h-4 text-war-primary shrink-0 mt-0.5" />
          <p className="text-[11px] font-mono text-war-primary leading-relaxed uppercase tracking-wider">
            {recoveryStatus.intensityWarning}
          </p>
        </motion.div>
      )}
    </div>
  );
}
