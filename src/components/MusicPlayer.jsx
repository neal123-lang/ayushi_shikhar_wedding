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
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          // Keep this during testing so you can see WHY it fails on mobile
          console.warn("Audio play blocked:", err.name, err.message);
        });
    };

    // Try immediately (works on some desktop browsers with prior interaction)
    tryPlay();

    const handleInteraction = () => {
      tryPlay();
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchend", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };

    // Only use events that count as real user activation
    window.addEventListener("click", handleInteraction, { once: true });
    window.addEventListener("touchend", handleInteraction, { once: true });
    window.addEventListener("keydown", handleInteraction, { once: true });

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchend", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !isMuted;
    setIsMuted(!isMuted);

    // If audio hasn't started yet (blocked autoplay), this tap is a valid
    // gesture too — use it to kick off playback
    if (!isPlaying) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" playsInline />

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

        {isPlaying && !isMuted && (
          <span className="absolute inset-0 rounded-full border border-[#e75c78] animate-ping opacity-30" />
        )}
      </button>
    </>
  );
}