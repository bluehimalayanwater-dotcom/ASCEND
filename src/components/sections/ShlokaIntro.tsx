"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Pre-baked particle data — no Math.random(), no hydration mismatch
const PARTICLES = [
  { angle: 12, delay: 0.1, distance: 140, size: 2.5, hue: 8, lightness: 65 },
  { angle: 38, delay: 0.4, distance: 220, size: 1.8, hue: 22, lightness: 80 },
  { angle: 65, delay: 0.7, distance: 160, size: 3.0, hue: 5, lightness: 58 },
  { angle: 95, delay: 0.2, distance: 280, size: 2.0, hue: 18, lightness: 72 },
  { angle: 125, delay: 0.6, distance: 190, size: 2.8, hue: 12, lightness: 88 },
  { angle: 155, delay: 0.3, distance: 250, size: 1.6, hue: 25, lightness: 60 },
  { angle: 180, delay: 0.8, distance: 170, size: 3.2, hue: 3, lightness: 75 },
  { angle: 210, delay: 0.1, distance: 300, size: 2.2, hue: 15, lightness: 85 },
  { angle: 238, delay: 0.5, distance: 200, size: 1.9, hue: 20, lightness: 68 },
  { angle: 265, delay: 0.9, distance: 150, size: 2.6, hue: 10, lightness: 78 },
  { angle: 290, delay: 0.3, distance: 260, size: 3.4, hue: 2, lightness: 62 },
  { angle: 318, delay: 0.6, distance: 180, size: 2.1, hue: 28, lightness: 90 },
  { angle: 340, delay: 0.2, distance: 230, size: 1.7, hue: 7, lightness: 70 },
  { angle: 358, delay: 0.7, distance: 290, size: 2.9, hue: 16, lightness: 82 },
];

const FLAME_POSITIONS = [25, 35, 50, 65, 75];

export function ShlokaIntro({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"ignite" | "reveal" | "exit">("ignite");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("reveal"), 500);
    const t2 = setTimeout(() => setPhase("exit"), 4000);
    const t3 = setTimeout(() => onComplete(), 4800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="shloka-intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === "exit" ? 0 : 1 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden will-change-[opacity]"
        style={{ backgroundColor: "#020000" }}
      >
        {/* ─── FIRE GLOW — radial gradients, no blur ─────────── */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.8, 1.5], opacity: [0, 0.9, 0.6] }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full pointer-events-none will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(255,40,0,0.45) 0%, rgba(180,15,0,0.2) 35%, rgba(80,0,0,0.08) 65%, transparent 100%)",
          }}
        />

        {/* Warm inner core */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 2.5, 2], opacity: [0, 0.7, 0.3] }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full pointer-events-none will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(255,220,150,0.5) 0%, rgba(255,80,20,0.3) 45%, rgba(200,20,0,0.1) 80%, transparent 100%)",
          }}
        />

        {/* ─── EMBER SPARKS — deterministic, no randomness ───── */}
        {PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0],
              x: Math.cos((p.angle * Math.PI) / 180) * p.distance,
              y: Math.sin((p.angle * Math.PI) / 180) * p.distance - 60,
            }}
            transition={{ duration: 2.2, delay: p.delay, ease: "easeOut" }}
            className="absolute rounded-full pointer-events-none will-change-transform"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: `hsl(${p.hue}, 100%, ${p.lightness}%)`,
              boxShadow: `0 0 4px 1px hsla(${p.hue}, 100%, 55%, 0.6)`,
            }}
          />
        ))}

        {/* Rising flame lines */}
        {FLAME_POSITIONS.map((left, i) => (
          <motion.div
            key={`flame-${i}`}
            initial={{ opacity: 0, y: 150 }}
            animate={{ opacity: [0, 0.2, 0], y: -250 }}
            transition={{ duration: 3, delay: 0.3 + i * 0.2, ease: "easeOut" }}
            className="absolute w-px h-36 pointer-events-none will-change-transform"
            style={{
              left: `${left}%`,
              background: "linear-gradient(to top, rgba(255,60,20,0.5), rgba(255,180,50,0.15), transparent)",
            }}
          />
        ))}

        {/* ─── THE SHLOKA ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{
            opacity: phase === "reveal" ? 1 : 0,
            y: phase === "reveal" ? 0 : 35,
          }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl will-change-[opacity,transform]"
        >
          {/* Sanskrit — blood red, bold */}
          <h2
            className="text-2xl md:text-4xl lg:text-5xl font-black leading-snug md:leading-snug tracking-wide mb-6"
            style={{
              fontFamily: "'Noto Sans Devanagari', sans-serif",
              color: "#FF2020",
              textShadow: "0 0 20px rgba(255,30,0,0.5), 0 0 50px rgba(200,0,0,0.2)",
            }}
          >
            यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।
            <br />
            अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥
          </h2>

          {/* Fiery divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: phase === "reveal" ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-28 md:w-44 h-[2px] mb-5 will-change-transform"
            style={{
              background: "linear-gradient(90deg, transparent, #FF4020, #FFaa30, #FF4020, transparent)",
            }}
          />

          {/* Translation */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "reveal" ? 1 : 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-base md:text-xl font-bold tracking-wide max-w-xl leading-relaxed text-white"
            style={{
              textShadow: "0 0 15px rgba(255,80,40,0.25)",
            }}
          >
            &ldquo;Whenever righteousness declines and unrighteousness rises — I manifest myself.&rdquo;
          </motion.p>

          {/* Attribution */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "reveal" ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-5 text-[10px] md:text-xs font-mono uppercase tracking-[0.4em]"
            style={{ color: "#FF5030" }}
          >
            — Bhagavad Gita 4.7
          </motion.span>
        </motion.div>

        {/* Bottom fire wash */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none opacity-20"
          style={{
            background: "linear-gradient(to top, rgba(255,40,0,0.3), transparent)",
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
