"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer({ src = "/music.mp3" }) {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
  const audio = audioRef.current;
  if (!audio) return;

  audio.volume = 0.4;
  audio.loop = true;

  const tryPlay = () => {
    audio.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  // Try immediately (works if page was navigated to, not cold load)
  tryPlay();

  // Fallback: wait for user interaction
  const handleInteraction = () => {
    tryPlay();
    window.removeEventListener("click", handleInteraction);
    window.removeEventListener("touchstart", handleInteraction);
    window.removeEventListener("scroll", handleInteraction);
  };

  window.addEventListener("click", handleInteraction);
  window.addEventListener("touchstart", handleInteraction);
  window.addEventListener("scroll", handleInteraction);   // added scroll

  return () => {
    window.removeEventListener("click", handleInteraction);
    window.removeEventListener("touchstart", handleInteraction);
    window.removeEventListener("scroll", handleInteraction);
  };
}, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" />

      {/* Floating music button */}
      <button
        onClick={toggleMute}
        className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-cream/90 border border-[#e75c78] shadow-soft flex items-center justify-center backdrop-blur-sm hover:scale-105 transition-transform"
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4 text-[#931f36]" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#931f36]" />
        )}

        {/* Ripple animation when playing */}
        {isPlaying && !isMuted && (
          <span className="absolute inset-0 rounded-full border border-[#e75c78]animate-ping opacity-30" />
        )}
      </button>
    </>
  );
}