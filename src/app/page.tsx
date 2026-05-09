"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeroSection } from "@/components/sections/HeroSection";
import { SplitWorldSection } from "@/components/sections/SplitWorldSection";
import { SystemPreviewSection } from "@/components/sections/SystemPreviewSection";
import { EvolutionSection } from "@/components/sections/EvolutionSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { ShlokaIntro } from "@/components/sections/ShlokaIntro";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <>
      {/* Shloka Intro — blocks everything until done */}
      <AnimatePresence>
        {!introComplete && (
          <ShlokaIntro onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      {/* Main Landing Page — fades in after intro */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex min-h-screen flex-col items-center justify-between bg-base-900 overflow-hidden"
      >
        <HeroSection />
        <SplitWorldSection />
        <SystemPreviewSection />
        <EvolutionSection />
        <FinalCTASection />
      </motion.main>
    </>
  );
}
