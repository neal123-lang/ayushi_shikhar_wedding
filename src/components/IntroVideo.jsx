// components/IntroVideo.jsx
"use client";
import { useEffect, useRef, useState } from "react";

const IntroVideo = ({ onComplete }) => {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [posterReady, setPosterReady] = useState(false);

  // Preload the poster image first so it's ready before anything paints
  useEffect(() => {
    const img = new Image();
    img.src = "/video/video_cover.png";
    img.onload = () => setPosterReady(true);
    img.onerror = () => setPosterReady(true); // still continue even if poster fails
  }, []);

  // Lock body scroll while intro is showing
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = ""; // restore on unmount
    };
  }, []);

  const handleClick = () => {
    const video = videoRef.current;
    if (!video || started) return;
    setStarted(true);
    video.play().catch(() => onComplete());
  };

  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 60000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 "
      style={{
          // Use the poster as the background — seamlessly sits behind the video
        // so when Safari flickers during decode, it sees the same image not a flash
        backgroundImage: "url('/video/video_cover.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s",
        height: "100dvh",
        // Only render once the poster bg is preloaded to avoid any initial flash
        visibility: posterReady ? "visible" : "hidden",
      }}
    >
      

      <div
        className="absolute top-[28%] inset-0 flex items-center justify-center pointer-events-none z-20"
        style={{
          opacity: started ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
      >
        {/* <p className="text-[#931f36] font-body italic text-lg uppercase animate-pulse rotate-[5deg] origin-center">
          Tap to begin
        </p> */}
      </div>

      <video
        ref={videoRef}
        className="w-full object-cover"
        style={{
          display: "block", // ← removes inline baseline gap
          width: "100%",
          height: "100dvh",
          objectFit: "cover",
          height: "100dvh",
           transform: "translateZ(0)",
          WebkitTransform: "translateZ(0)",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
        poster="/video/video_cover.png"
        muted
        playsInline
        preload="auto" //
        src="/video/start_video.mp4"
        onClick={handleClick}
        onEnded={() => {
          setVisible(false);
          setTimeout(onComplete, 500);
        }}
        onError={() => onComplete()}
      />
    </div>
  );
};

export default IntroVideo;
