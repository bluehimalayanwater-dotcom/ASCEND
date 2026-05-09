"use client";

import { motion } from "framer-motion";
import { Target, Activity, Zap, Eye, BarChart3 } from "lucide-react";

const cards = [
  {
    title: "Missions",
    description: "Daily tactical objectives to build discipline.",
    icon: Target,
    color: "text-war-primary",
    bg: "bg-war-primary/10",
  },
  {
    title: "Discipline Score",
    description: "Real-time metrics on your consistency.",
    icon: Activity,
    color: "text-war-primary",
    bg: "bg-war-primary/10",
  },
  {
    title: "Aura Analysis",
    description: "AI-driven insights into your current state.",
    icon: Eye,
    color: "text-aura-primary",
    bg: "bg-aura-primary/10",
  },
  {
    title: "Archetypes",
    description: "Discover your evolving psychological profile.",
    icon: Zap,
    color: "text-aura-primary",
    bg: "bg-aura-primary/10",
  },
  {
    title: "Evolution Levels",
    description: "Track your journey from Initiate to Transcendent.",
    icon: BarChart3,
    color: "text-neutral-400",
    bg: "bg-neutral-800",
  },
];

export function SystemPreviewSection() {
  return (
    <section className="py-32 bg-base-900 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="font-clash text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-wider">
            System Capabilities
          </h2>
          <p className="text-neutral-500 max-w-xl text-lg">
            A dual-engine approach to self-mastery. Tactical execution meets psychological insight.
          </p>
        </motion.div>

        <div className="flex overflow-x-auto pb-12 gap-6 snap-x snap-mandatory hide-scrollbar">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="min-w-[300px] md:min-w-[350px] h-[400px] bg-base-800 border border-neutral-800 rounded-2xl p-8 flex flex-col snap-center group relative overflow-hidden"
            >
              <div className={`w-14 h-14 rounded-xl ${card.bg} flex items-center justify-center mb-8`}>
                <card.icon className={`w-7 h-7 ${card.color}`} />
              </div>
              
              <h3 className="font-clash text-2xl font-semibold text-white mb-3">
                {card.title}
              </h3>
              
              <p className="text-neutral-400 leading-relaxed">
                {card.description}
              </p>

              <div className="mt-auto flex items-center text-sm font-medium text-neutral-500 group-hover:text-white transition-colors duration-300">
                <span className="uppercase tracking-widest">Initialize Module</span>
                <motion.span 
                  className="ml-2"
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                >→</motion.span>
              </div>

              {/* Hover Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${card.bg.replace('/10', '/5')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
