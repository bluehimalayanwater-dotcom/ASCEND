"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const prompts = [
  "What triggered your ego today, and how did you respond?",
  "Are you avoiding a difficult emotion by seeking distraction?",
  "Did you react instinctively, or respond intentionally?",
  "What made you feel validated today? Was it internal or external?",
  "Where did you compromise your boundaries to keep the peace?",
];

export function ReflectionSystem() {
  const [currentPrompt, setCurrentPrompt] = useState(0);

  // Rotate prompt every 24h (mocked by random on load, but we'll cycle every 10s for the prototype)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPrompt((prev) => (prev + 1) % prompts.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#050505] border border-neutral-800/50 rounded-2xl p-8 relative overflow-hidden h-full flex flex-col justify-center">
      <div className="absolute top-6 left-6 opacity-10">
        <Quote className="w-16 h-16 text-neutral-500" />
      </div>

      <div className="relative z-10">
        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 mb-4 block">
          Daily Reflection Point
        </span>
        
        <div className="min-h-[80px]">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentPrompt}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="font-clash text-2xl text-neutral-200 leading-snug tracking-wide"
            >
              "{prompts[currentPrompt]}"
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
