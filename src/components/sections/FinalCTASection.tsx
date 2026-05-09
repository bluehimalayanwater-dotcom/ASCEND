"use client";

import { motion } from "framer-motion";
import { Particles } from "@/components/ui/Particles";

export function FinalCTASection() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Deep subtle glow in the center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neutral-900 rounded-full blur-[150px] opacity-50 z-0 pointer-events-none"></div>

      <Particles
        className="absolute inset-0 z-0"
        quantity={40}
        ease={100}
        color="#ffffff"
        staticity={60}
      />
      
      <motion.div 
        className="z-10 flex flex-col items-center justify-center text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h2 className="font-clash text-6xl md:text-8xl font-bold tracking-tighter text-white mb-12 uppercase">
          Begin Ascension
        </h2>
        
        <motion.button
          whileHover={{ 
            scale: 1.05, 
            boxShadow: "0px 0px 30px rgba(255,255,255,0.2)",
            backgroundColor: "rgba(255,255,255,1)",
            color: "rgba(0,0,0,1)"
          }}
          whileTap={{ scale: 0.95 }}
          style={{ backgroundColor: "rgba(0,0,0,0)" }}
          className="px-12 py-5 border border-neutral-700 rounded-none text-white text-lg tracking-[0.3em] uppercase transition-all duration-700 relative overflow-hidden group"
        >
          <span className="relative z-10 font-medium">[ Initialize ]</span>
          
          {/* Scanline effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out"></div>
        </motion.button>
      </motion.div>
    </section>
  );
}
