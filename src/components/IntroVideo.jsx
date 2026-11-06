"use client";
import { useEffect, useRef, useState } from "react";

const IntroVideo = ({ onComplete }) => {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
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
      className="fixed inset-0 z-99999 bg-white"
      style={{
        // backgroundImage: "url('/video/video_cover.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s",
        height: "100dvh",
      }}
    >
      <video
        ref={videoRef}
        className="w-full object-cover"
        style={{
          display: "block",
          width: "100%",
          height: "100dvh",
          objectFit: "cover",
          transform: "translateZ(0)",
          WebkitTransform: "translateZ(0)",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
        // poster="/video/video_cover.png"
        muted
        playsInline
        preload="auto"
        src="/video/ayshikbeenascroll.mp4"
        onClick={handleClick}
        onEnded={() => {
          setVisible(false);
          setTimeout(onComplete, 100);
        }}
        onError={() => onComplete()}
      />
    </div>
  );
};

export default IntroVideo;