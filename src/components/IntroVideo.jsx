
"use client";

import { useEffect, useRef, useState } from "react";

const IntroVideo = ({ onComplete }) => {
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const transitionTimerRef = useRef(null);

  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Lock scrolling while intro is visible
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Complete intro safely only once
  const finishIntro = () => {
    if (completedRef.current) return;

    completedRef.current = true;

    const video = videoRef.current;

    if (video) {
      video.pause();
    }

    setVisible(false);

    transitionTimerRef.current = setTimeout(() => {
      onComplete?.();
    }, 500);
  };

  // Start playback from an actual user interaction
  const handleStart = async () => {
    const video = videoRef.current;

    if (!video || completedRef.current || loading) return;

    setLoading(true);
    setError(false);

    try {
      video.muted = true;
      video.playsInline = true;

      const playPromise = video.play();

      await playPromise;

      setStarted(true);
      setLoading(false);
    } catch (err) {
      console.error("Intro playback error:", err);

      setStarted(false);
      setLoading(false);
      setError(true);
    }
  };

  // Handle video playback errors
  const handleVideoError = () => {
    setLoading(false);
    setStarted(false);
    setError(true);

    console.error(
      "Unable to load intro video:",
      videoRef.current?.error
    );
  };

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-black transition-opacity duration-500 ${
        visible
          ? "opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      style={{
        height: "100dvh",
        minHeight: "100vh",
      }}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          display: "block",
          backgroundColor: "#000",
          objectFit: "cover",
        }}
        src="/video/ayshikbeenascroll.mp4"
        // poster="/video/video_cover.png"
        preload="auto"
        autoPlay={false}
        muted
        playsInline
        controls={false}
        disablePictureInPicture
        onEnded={finishIntro}
        onError={handleVideoError}
      />

      {/* Initial Play Screen */}
      {!started && visible && (
        <button
          type="button"
          onClick={handleStart}
          disabled={loading}
          aria-label="Play wedding invitation"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/20 text-center text-white"
        >
          {/* Play Button */}
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D6B46A]/80 bg-black/30 shadow-xl backdrop-blur-md transition-transform duration-300 hover:scale-110">
            {loading ? (
              <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/30 border-t-[#D6B46A]" />
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 fill-[#D6B46A]"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </div>

          {/* <p className="mt-5 font-heading text-sm uppercase tracking-[0.3em] text-[#F5DCA4]">
            {loading
              ? "Preparing your invitation"
              : error
                ? "Unable to play video"
                : "A Wedding Invitation"}
          </p>

          <p className="mt-2 font-body text-xs text-white/80">
            {error
              ? "Please try again or continue to the invitation"
              : "Tap anywhere to begin"}
          </p> */}
        </button>
      )}

      {/* Skip Intro */}
      {started && visible && (
        <button
          type="button"
          onClick={finishIntro}
          className="absolute bottom-12 right-6 z-20 rounded-full border border-white/40 bg-black/40 px-5 py-2 font-body text-xs tracking-widest text-white backdrop-blur-md transition hover:bg-black/70"
        >
          SKIP INTRO
        </button>
      )}

      {/* Continue if Video Fails */}
      {error && visible && (
        <button
          type="button"
          onClick={finishIntro}
          className="absolute bottom-8 z-20 rounded-full border border-[#D6B46A]/70 bg-[#931f36] px-6 py-3 font-body text-xs uppercase tracking-widest text-white transition hover:bg-[#75172b]"
        >
          Continue to Invitation
        </button>
      )}
    </div>
  );
};

export default IntroVideo;
