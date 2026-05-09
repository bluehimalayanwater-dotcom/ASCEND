"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function AudioManager() {
  const pathname = usePathname();
  
  // We use refs to store the audio elements so they persist across re-renders
  const warRoomAudioRef = useRef<HTMLAudioElement | null>(null);
  const auraAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio elements only on the client side
    if (typeof window !== "undefined") {
      // These paths point to files in the public folder (which we haven't actually created, but this is the logic)
      warRoomAudioRef.current = new Audio("/sounds/war-room-enter.mp3");
      warRoomAudioRef.current.volume = 0.4;
      
      auraAudioRef.current = new Audio("/sounds/aura-enter.mp3");
      auraAudioRef.current.volume = 0.5;
    }
  }, []);

  useEffect(() => {
    // Attempt to play sounds on route change.
    // Note: Browser autoplay policies might block this if the user hasn't interacted with the document yet.
    // Since they have to click a navigation link to change the route, it usually works.
    
    const playSound = async (audioRef: React.RefObject<HTMLAudioElement | null>) => {
      if (audioRef.current) {
        try {
          audioRef.current.currentTime = 0;
          await audioRef.current.play();
        } catch (error) {
          console.log("Audio playback blocked by browser policy or missing file:", error);
        }
      }
    };

    if (pathname.includes("war-room")) {
      playSound(warRoomAudioRef);
    } else if (pathname.includes("aura")) {
      playSound(auraAudioRef);
    }

  }, [pathname]);

  return null; // This component does not render anything
}
