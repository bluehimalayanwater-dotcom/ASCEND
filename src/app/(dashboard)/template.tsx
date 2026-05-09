"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // We determine the "vibe" based on the pathname to potentially pass different transition parameters
  const isAura = pathname.includes("aura");
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
        transition={{ 
          duration: isAura ? 1.2 : 0.6, // Aura transitions are slower and more ethereal 
          ease: [0.22, 1, 0.36, 1] 
        }}
        className="h-full w-full relative"
      >
        {/* Global transition sweeping effect */}
        <motion.div 
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-0 z-50 origin-top pointer-events-none ${isAura ? 'bg-[#0A0514]' : 'bg-[#050505]'}`}
        />
        
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
