"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Bell, Shield, Key, Eye } from "lucide-react";

export function ControlPanel() {
  const [activeTab, setActiveTab] = useState("Account");

  const tabs = [
    { id: "Account", icon: User },
    { id: "Preferences", icon: Eye },
    { id: "Security", icon: Shield },
    { id: "Notifications", icon: Bell },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8 min-h-[500px]">
      
      {/* Sidebar Tabs */}
      <div className="w-full md:w-64 shrink-0 flex flex-col gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-4 py-3 text-sm font-mono tracking-widest uppercase text-left transition-all relative overflow-hidden ${
              activeTab === tab.id 
                ? "text-white bg-neutral-900 border border-neutral-700" 
                : "text-neutral-500 hover:text-neutral-300 hover:bg-neutral-900/50 border border-transparent"
            }`}
          >
            <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-neutral-600'}`} />
            <span className="relative z-10">{tab.id}</span>
            
            {activeTab === tab.id && (
              <motion.div 
                layoutId="activeTabIndicator"
                className="absolute left-0 top-0 bottom-0 w-1 bg-white"
              />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-neutral-950 border border-neutral-800 p-8 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === "Account" && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-clash text-2xl text-white tracking-wide mb-1">Operative Details</h3>
                  <p className="text-neutral-500 text-sm font-mono uppercase">Modify your core identity parameters</p>
                </div>
                
                <div className="space-y-6 max-w-md">
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-400 font-mono uppercase tracking-widest block">Callsign</label>
                    <input type="text" defaultValue="GHOST_01" className="w-full bg-neutral-900 border border-neutral-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-white transition-colors" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-400 font-mono uppercase tracking-widest block">Comm Link (Email)</label>
                    <input type="email" defaultValue="operative@ascend.sys" className="w-full bg-neutral-900 border border-neutral-700 text-white px-4 py-3 font-mono focus:outline-none focus:border-white transition-colors opacity-70 cursor-not-allowed" readOnly />
                  </div>

                  <button className="bg-white text-black font-clash uppercase tracking-widest font-semibold px-6 py-3 hover:bg-neutral-200 transition-colors w-full sm:w-auto">
                    Update Parameters
                  </button>
                </div>
              </div>
            )}

            {activeTab === "Preferences" && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-clash text-2xl text-white tracking-wide mb-1">System Behavior</h3>
                  <p className="text-neutral-500 text-sm font-mono uppercase">Configure environmental feedback</p>
                </div>

                <div className="space-y-6">
                  {/* Toggle items */}
                  {[
                    { label: "Adaptive UI Evolution", desc: "Allow environment to react to your performance", active: true },
                    { label: "Cinematic Transitions", desc: "Enable deep crossfades between zones", active: true },
                    { label: "Audio Feedback", desc: "Play system sounds on route changes", active: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-neutral-800 last:border-0">
                      <div>
                        <div className="text-sm font-mono text-white uppercase tracking-wider">{item.label}</div>
                        <div className="text-xs text-neutral-500 mt-1">{item.desc}</div>
                      </div>
                      <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${item.active ? 'bg-white' : 'bg-neutral-800'}`}>
                        <div className={`w-4 h-4 bg-black rounded-full transition-transform ${item.active ? 'translate-x-6' : 'translate-x-0'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeTab === "Security" || activeTab === "Notifications") && (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <Key className="w-12 h-12 text-neutral-800 mb-4" />
                <h3 className="font-clash text-xl text-neutral-400 tracking-widest uppercase mb-2">Module Restricted</h3>
                <p className="text-neutral-600 text-sm font-mono max-w-xs">
                  Insufficient clearance level to modify {activeTab} parameters at this time.
                </p>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Decorative corner */}
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neutral-700 m-1" />
      </div>
    </div>
  );
}
