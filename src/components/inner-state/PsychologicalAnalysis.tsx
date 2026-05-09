"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAscend } from "@/context/AscendContext";
import { BrainCircuit, Loader2 } from "lucide-react";

export function PsychologicalAnalysis() {
  const { analyzePsychology, isAnalyzingPsychology, innerAnalysisResult } = useAscend();
  const [text, setText] = useState("");

  const handleAnalyze = () => {
    if (text.trim() && !isAnalyzingPsychology) {
      analyzePsychology(text);
    }
  };

  return (
    <div className="bg-[#0A0A0A] border border-neutral-800/50 rounded-3xl p-8 relative overflow-hidden h-full flex flex-col shadow-2xl">
      <div className="flex items-center justify-between mb-6 relative z-10">
        <h2 className="font-clash text-2xl text-white tracking-wide font-medium flex items-center gap-3">
          <BrainCircuit className="w-5 h-5 text-neutral-400" />
          Neural Logging
        </h2>
        <span className="text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
          Confidential
        </span>
      </div>

      <div className="flex-1 flex flex-col relative z-10">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Log your raw thoughts, frustrations, fears, or motivations. Do not filter yourself..."
          rows={6}
          className="w-full bg-[#050505] border border-neutral-800/50 rounded-2xl p-5 text-neutral-300 font-mono text-sm leading-relaxed focus:outline-none focus:border-neutral-600 transition-colors resize-none shadow-inner"
        />

        <div className="mt-4 flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={!text.trim() || isAnalyzingPsychology}
            className={`px-8 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all flex items-center gap-2 ${
              !text.trim() || isAnalyzingPsychology
                ? "bg-neutral-900 text-neutral-600 cursor-not-allowed"
                : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white border border-neutral-700"
            }`}
          >
            {isAnalyzingPsychology ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing
              </>
            ) : (
              "Submit to Engine"
            )}
          </button>
        </div>
      </div>

      {/* Analysis Result Modal/Overlay inside the component */}
      <AnimatePresence>
        {innerAnalysisResult && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-4"
          >
            {/* Shloka Block */}
            <div className="p-5 bg-neutral-900/50 border border-neutral-800 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
              <p className="text-lg font-medium text-blue-200 text-center leading-relaxed font-sans mb-3">
                {innerAnalysisResult.shloka}
              </p>
              <p className="text-xs text-neutral-400 text-center italic tracking-wide">
                "{innerAnalysisResult.translation}"
              </p>
            </div>

            {/* Insight Block */}
            <div className="p-5 bg-[#050505] border-l-2 border-neutral-500 rounded-r-2xl">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-2 block">
                Behavioral Insight
              </span>
              <p className="text-sm font-medium leading-relaxed text-neutral-300">
                {innerAnalysisResult.insight}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
