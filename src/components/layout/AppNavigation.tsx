"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Crosshair, Sparkles, Zap, Archive, Settings, Compass } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "War Room", href: "/war-room", icon: Crosshair, color: "text-war-primary" },
  { name: "Aura", href: "/aura", icon: Sparkles, color: "text-aura-primary" },
  { name: "Inner State", href: "/inner-state", icon: Compass, color: "text-blue-300" },
  { name: "Evolution", href: "/evolution", icon: Zap, color: "text-white" },
  { name: "Archive", href: "/archive", icon: Archive, color: "text-neutral-400" },
  { name: "Settings", href: "/settings", icon: Settings, color: "text-neutral-400" },
];

export function AppNavigation() {
  const pathname = usePathname();

  return (
    <>
      {/* ─── SIDEBAR — visible on md+ ──────────────────────────── */}
      <aside className="fixed left-0 top-0 bottom-0 w-20 md:w-64 bg-base-900 border-r border-neutral-800 z-50 flex-col justify-between hidden md:flex">
        <div>
          {/* Logo */}
          <div className="h-20 flex items-center justify-center md:justify-start md:px-8 border-b border-neutral-800">
            <Link href="/">
              <h1 className="font-clash text-xl md:text-2xl font-bold tracking-widest text-white">
                A<span className="hidden md:inline">SCEND</span>
              </h1>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="mt-8 px-4 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <div className={`relative flex items-center p-3 rounded-lg cursor-pointer transition-colors duration-300 group ${isActive ? "bg-neutral-800/50" : "hover:bg-neutral-800/30"}`}>
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-sidebar"
                        className="absolute left-0 w-1 h-full bg-white rounded-r-full"
                      />
                    )}
                    <item.icon className={`w-6 h-6 shrink-0 ${isActive ? item.color : "text-neutral-500 group-hover:text-neutral-300"} transition-colors duration-300`} />
                    <span className={`ml-4 hidden md:block font-medium tracking-wide uppercase text-sm ${isActive ? "text-white" : "text-neutral-500 group-hover:text-neutral-300"} transition-colors duration-300`}>
                      {item.name}
                    </span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-neutral-800 hidden md:block">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
              <span className="text-sm font-clash">V1</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Initiate</p>
              <p className="text-xs text-neutral-500">System Active</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ─── BOTTOM NAV — visible on mobile only (<md) ─────────── */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-base-900/95 backdrop-blur-md border-t border-neutral-800">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href} className="flex-1">
                <div className={`flex flex-col items-center justify-center gap-1 py-2 rounded-lg transition-colors duration-200 relative ${isActive ? "" : ""}`}>
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-bottom"
                      className="absolute inset-0 rounded-lg bg-neutral-800/50"
                    />
                  )}
                  <item.icon className={`w-5 h-5 relative z-10 ${isActive ? item.color : "text-neutral-500"} transition-colors duration-300`} />
                  <span className={`text-[9px] font-mono uppercase tracking-wide relative z-10 ${isActive ? "text-white" : "text-neutral-600"} transition-colors duration-300`}>
                    {item.name === "Inner State" ? "Psyche" : item.name === "War Room" ? "War" : item.name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
