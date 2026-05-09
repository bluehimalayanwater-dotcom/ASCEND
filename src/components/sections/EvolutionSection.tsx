"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const levels = [
  "Initiate",
  "Disciplined",
  "Ascendant",
  "Elite",
  "Transcendent"
];

export function EvolutionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollPercentage = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)));
      
      const newIndex = Math.min(
        levels.length - 1,
        Math.max(0, Math.floor(scrollPercentage * levels.length))
      );
      
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={containerRef} className="py-40 bg-base-900 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="font-clash text-5xl md:text-7xl font-bold text-white mb-32 tracking-tight"
        >
          Your current self is only <span className="text-neutral-500 italic">Version 1.</span>
        </motion.h2>

        <div className="relative flex flex-col items-center">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 w-px bg-neutral-800 left-1/2 -translate-x-1/2 z-0"></div>
          
          {/* Active Line Fill */}
          <motion.div 
            className="absolute top-0 w-px bg-gradient-to-b from-white via-neutral-400 to-transparent left-1/2 -translate-x-1/2 z-0"
            animate={{ height: `${(activeIndex / (levels.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          ></motion.div>

          {levels.map((level, index) => {
            const isActive = index <= activeIndex;
            const isCurrent = index === activeIndex;

            return (
              <div key={level} className="relative z-10 w-full flex justify-center py-16 group">
                {/* Node */}
                <motion.div 
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-white border-white shadow-[0_0_20px_rgba(255,255,255,0.5)]' : 'bg-base-900 border-neutral-700'}`}
                  animate={{ scale: isCurrent ? 1.5 : 1 }}
                >
                  {isActive && <div className="w-2 h-2 rounded-full bg-black"></div>}
                </motion.div>

                {/* Label */}
                <motion.div 
                  className={`absolute left-1/2 ml-12 top-1/2 -translate-y-1/2 transition-all duration-500 ${isActive ? 'opacity-100 x-0' : 'opacity-30 -translate-x-4'}`}
                >
                  <h3 className={`font-clash text-3xl font-semibold uppercase tracking-widest ${isActive ? 'text-white' : 'text-neutral-600'}`}>
                    {level}
                  </h3>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
