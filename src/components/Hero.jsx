
"use client";

import { ChevronDown } from "lucide-react";

const Hero = () => {
  const handleScroll = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#fff8f2]">

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          src="/video/Ayushi & Shikhar_Banner Video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover object-center"
          aria-label="Ayushi and Shikhar wedding banner video"
        />

        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={handleScroll}
        aria-label="Scroll to explore"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1 transition-opacity duration-300 hover:opacity-70"
      >
        <div className="flex flex-col items-center">
          {[0, 1, 2, 3].map((i) => (
            <ChevronDown
              key={i}
              size={30}
              strokeWidth={1.5}
              className="text-[#9e4f4f]"
              style={{
                marginTop: i === 0 ? 0 : -12,
                animation: "scrollFade 1.5s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </button>

      {/* Scroll Animation */}
      <style jsx>{`
        @keyframes scrollFade {
          0% {
            opacity: 0;
            transform: translateY(-5px);
          }
          50% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(5px);
          }
        }
      `}</style>

    </section>
  );
};

export default Hero;
