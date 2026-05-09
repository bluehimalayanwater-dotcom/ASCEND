"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PenTool, Sparkles, Loader2 } from "lucide-react";
import { useAscend } from "@/context/AscendContext";

export function AuraJournal() {
  const { generateTimelineFromText, isAnalyzingTimeline } = useAscend();
  const [text, setText] = useState("");

  const handleAnalyze = () => {
    if (text.trim() && !isAnalyzingTimeline) {
      generateTimelineFromText(text);
    }
  };

  return (
    <div className="bg-[#0A0514]/80 backdrop-blur-xl border border-aura-primary/10 rounded-3xl p-8 relative overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-clash text-2xl text-white tracking-wide font-medium flex items-center gap-3">
          <span className="p-2 bg-aura-primary/10 rounded-full">
            <PenTool className="w-5 h-5 text-aura-primary" />
          </span>
          Neural Input
        </h2>
      </div>

      <div className="flex-1 flex flex-col relative z-10">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Log your current mental state, feelings, or focus levels... (Max 5 lines)"
          rows={5}
          className="w-full bg-[#1A1025]/50 border border-aura-primary/20 rounded-2xl p-4 text-neutral-300 font-mono text-sm leading-relaxed focus:outline-none focus:border-aura-primary/50 transition-colors resize-none mb-6 shadow-inner"
        />

        <div className="mt-auto flex justify-end">
          <button
            onClick={handleAnalyze}
            disabled={!text.trim() || isAnalyzingTimeline}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-mono text-xs uppercase tracking-widest transition-all ${
              !text.trim() || isAnalyzingTimeline
                ? "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                : "bg-aura-primary text-white hover:bg-aura-primary/80 hover:shadow-[0_0_20px_rgba(157,107,255,0.4)]"
            }`}
          >
            {isAnalyzingTimeline ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analyze Resonance
              </>
            )}
          </button>
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-aura-primary/5 blur-[80px] pointer-events-none rounded-full" />
    </div>
  );
}
