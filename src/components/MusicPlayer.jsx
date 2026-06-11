"use client"

import { useRef } from "react";

export default function MusicPlayer() {
  const audioRef = useRef();

  return (
    <button
      onClick={() => audioRef.current.play()}
      className="fixed bottom-5 right-5 bg-black text-white p-3 rounded-full"
    >
      ▶
      <audio ref={audioRef} src="/music.mp3" />
    </button>
  );
}