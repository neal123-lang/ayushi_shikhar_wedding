
"use client";

import { useState } from "react";
import { Heart, Sparkles, RotateCcw } from "lucide-react";
import confetti from "canvas-confetti";

export default function ScratchReveal() {
  const [dartThrown, setDartThrown] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const weddingColors = [
    "#64172D",
    "#8E263E",
    "#C5A15C",
    "#E8D5A3",
    "#FFF8ED",
  ];

  const throwDart = () => {
    if (dartThrown || revealed) return;
    setDartThrown(true);
  };

  const handleDartHit = () => {
    if (revealed) return;

    setRevealed(true);

    confetti({
      particleCount: 150,
      spread: 100,
      startVelocity: 38,
      gravity: 0.9,
      ticks: 220,
      colors: weddingColors,
      origin: { x: 0.5, y: 0.5 },
    });

    setTimeout(() => {
      confetti({
        particleCount: 75,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.65 },
        colors: weddingColors,
      });

      confetti({
        particleCount: 75,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.65 },
        colors: weddingColors,
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 140,
        startVelocity: 28,
        origin: { x: 0.5, y: 0.65 },
        colors: weddingColors,
      });
    }, 600);
  };

  const resetReveal = () => {
    setDartThrown(false);
    setRevealed(false);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 py-24 md:px-8 md:py-32">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#C5A15C]/10 blur-[110px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#64172D]/10 blur-[110px]" />

        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(#806020 0.7px, transparent 0.7px)",
            backgroundSize: "22px 22px",
          }}
        />

        <span className="absolute left-[8%] top-[16%] font-serif text-3xl text-[#C5A15C]/40">
          ✦
        </span>
        <span className="absolute right-[9%] top-[25%] font-serif text-4xl text-[#C5A15C]/40">
          ✧
        </span>
        <span className="absolute bottom-[18%] left-[12%] font-serif text-3xl text-[#C5A15C]/40">
          ✧
        </span>
        <span className="absolute bottom-[12%] right-[12%] font-serif text-3xl text-[#C5A15C]/40">
          ✦
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">

        {/* Section eyebrow */}
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#C5A15C] md:w-16" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.4em] text-[#A17B3C] md:text-[10px]">
            A Special Moment
          </span>
          <span className="h-px w-10 bg-[#C5A15C] md:w-16" />
        </div>

        {/* Heading */}
        <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl">
          A Little Surprise
        </h2>

        <div className="my-6 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
          <Heart
            size={16}
            fill="#C5A15C"
            className="text-[#C5A15C]"
          />
          <span className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
        </div>

        <p className="font-body text-[10px] font-medium uppercase tracking-[0.32em] text-[#64172D]/65 md:text-xs">
          Something beautiful awaits you
        </p>

        {/* Dartboard stage */}
        <div className="relative mx-auto mt-12 flex aspect-square w-[min(88vw,440px)] items-center justify-center md:mt-14">

          {/* Ambient glow */}
          <div className="absolute inset-[8%] rounded-full bg-[#C5A15C]/25 blur-[55px]" />

          {/* Decorative outer rings */}
          <div className="absolute inset-[5%] rounded-full border border-[#C5A15C]/25" />
          <div className="absolute inset-[9%] rounded-full border border-dashed border-[#C5A15C]/35" />

          {/* Heart board */}
          <div className="relative z-10 w-full drop-shadow-[0_25px_35px_rgba(75,16,34,0.25)]">
            <svg
              viewBox="0 0 400 360"
              className="h-auto w-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="heartBoardClip">
                  <path d="M200 345 C170 318 18 205 18 112 C18 12 130 -12 200 78 C270 -12 382 12 382 112 C382 205 230 318 200 345 Z" />
                </clipPath>

                <linearGradient
                  id="boardGold"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFF0C2" />
                  <stop offset="35%" stopColor="#D8B66A" />
                  <stop offset="70%" stopColor="#B58A3B" />
                  <stop offset="100%" stopColor="#806020" />
                </linearGradient>

                <radialGradient id="boardCenter">
                  <stop offset="0%" stopColor="#A83A50" />
                  <stop offset="65%" stopColor="#741B32" />
                  <stop offset="100%" stopColor="#4B1022" />
                </radialGradient>

                <linearGradient
                  id="boardHighlight"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFF8ED" />
                  <stop offset="100%" stopColor="#E8D5A3" />
                </linearGradient>

                <filter id="softShadow">
                  <feGaussianBlur stdDeviation="3" />
                </filter>
              </defs>

              {/* Heart silhouette */}
              <path
                d="M200 345 C170 318 18 205 18 112 C18 12 130 -12 200 78 C270 -12 382 12 382 112 C382 205 230 318 200 345 Z"
                fill="url(#boardGold)"
                stroke="#806020"
                strokeWidth="5"
              />

              <g clipPath="url(#heartBoardClip)">
                <rect width="400" height="360" fill="#64172D" />

                <circle
                  cx="200"
                  cy="160"
                  r="165"
                  fill="url(#boardHighlight)"
                  stroke="#B58A3B"
                  strokeWidth="5"
                />

                <circle
                  cx="200"
                  cy="160"
                  r="137"
                  fill="#64172D"
                  stroke="#E8D5A3"
                  strokeWidth="5"
                />

                <circle
                  cx="200"
                  cy="160"
                  r="108"
                  fill="#E8D5A3"
                  stroke="#B58A3B"
                  strokeWidth="5"
                />

                <circle
                  cx="200"
                  cy="160"
                  r="78"
                  fill="#8E263E"
                  stroke="#FFF0C2"
                  strokeWidth="5"
                />

                <circle
                  cx="200"
                  cy="160"
                  r="49"
                  fill="url(#boardCenter)"
                  stroke="#D8B66A"
                  strokeWidth="5"
                />

                <circle
                  cx="200"
                  cy="160"
                  r="19"
                  fill="#C5A15C"
                  stroke="#FFF0C2"
                  strokeWidth="4"
                />

                <circle
                  cx="200"
                  cy="160"
                  r="6"
                  fill="#FFF8ED"
                />
              </g>

              {/* Outer metallic border */}
              <path
                d="M200 345 C170 318 18 205 18 112 C18 12 130 -12 200 78 C270 -12 382 12 382 112 C382 205 230 318 200 345 Z"
                fill="none"
                stroke="#FFF0C2"
                strokeWidth="5"
              />

              {/* Inner highlight */}
              <path
                d="M200 331 C166 303 34 201 34 112 C34 30 126 5 200 94 C274 5 366 30 366 112 C366 201 234 303 200 331 Z"
                fill="none"
                stroke="#FFF8ED"
                strokeWidth="1.5"
                opacity="0.55"
              />
            </svg>

            {/* Invitation reveal */}
            <div
              className={`absolute inset-0 z-20 flex items-center justify-center px-8 text-center transition-all duration-1000 ${
                revealed
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-75 opacity-0"
              }`}
            >
              <div className="relative w-[88%] max-w-[310px] rounded-sm border border-[#C5A15C] bg-[#FFF8ED] px-5 py-7 shadow-[0_20px_55px_rgba(75,16,34,0.35)] ring-4 ring-[#D8B66A]/30 md:px-8 md:py-9">

                <div className="pointer-events-none absolute inset-1 border border-[#C5A15C]/35" />

                <div className="relative">
                  <Sparkles
                    size={19}
                    className="mx-auto mb-3 text-[#C5A15C]"
                  />

                  <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
                    You&apos;re Invited
                  </p>

                  <div className="my-4 flex items-center justify-center gap-2">
                    <span className="h-px w-8 bg-[#C5A15C]" />
                    <Heart
                      size={13}
                      fill="#C5A15C"
                      className="text-[#C5A15C]"
                    />
                    <span className="h-px w-8 bg-[#C5A15C]" />
                  </div>

                  <p className="font-heading text-lg font-semibold tracking-wide text-[#4B1022] md:text-xl">
                    29th January, 2027
                  </p>

                  <p className="mt-2 font-body text-xs tracking-[0.2em] text-[#8E263E]">
                    FRIDAY
                  </p>

                  <div className="mx-auto my-4 h-px w-12 bg-[#C5A15C]/70" />

                  <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#A17B3C]">
                    Save the Date
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Flying dart */}
          {!revealed && (
            <button
              type="button"
              onClick={throwDart}
              disabled={dartThrown}
              aria-label="Throw the dart to reveal the wedding date"
              className={`absolute bottom-[4%] left-[4%] z-30 rounded-full p-1 transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15C] ${
                dartThrown
                  ? "pointer-events-none dart-flight"
                  : "animate-bounce"
              }`}
              onAnimationEnd={() => {
                if (dartThrown) handleDartHit();
              }}
            >
              <svg
                viewBox="0 0 120 100"
                className="h-24 w-28 drop-shadow-xl md:h-28 md:w-32"
                fill="none"
              >
                <path
                  d="M18 83 L84 24"
                  stroke="#806020"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d="M18 83 L84 24"
                  stroke="#F9E7A0"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M84 24 L109 8 L96 39 Z"
                  fill="#64172D"
                  stroke="#C5A15C"
                  strokeWidth="2"
                />
                <path
                  d="M18 83 L3 56 L34 62 Z"
                  fill="#8E263E"
                  stroke="#D8B66A"
                  strokeWidth="2"
                />
                <path
                  d="M18 83 L44 96 L39 66 Z"
                  fill="#C5A15C"
                  stroke="#806020"
                  strokeWidth="2"
                />
                <path
                  d="M43 59 L50 66 M52 51 L59 58 M61 43 L68 50"
                  stroke="#FFF0C2"
                  strokeWidth="2"
                />
              </svg>
            </button>
          )}

          {/* Reveal sparkle */}
          {revealed && (
            <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
              <Sparkles
                className="animate-ping text-[#FFF0C2]"
                size={60}
              />
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mt-8 min-h-[75px]">
          {!dartThrown && !revealed && (
            <>
              <p className="font-calligraphy text-2xl text-[#64172D] md:text-3xl">
                A moment of magic awaits...
              </p>
              <p className="mt-3 font-body text-[10px] tracking-wide text-[#806020]/80 md:text-xs">
                Click the golden dart to unveil your invitation
              </p>
            </>
          )}

          {dartThrown && !revealed && (
            <p className="animate-pulse text-[10px] font-medium uppercase tracking-[0.3em] text-[#8E263E]">
              A little magic is on its way...
            </p>
          )}

          {revealed && (
            <>
              <p className="font-calligraphy text-3xl text-[#64172D] md:text-4xl">
                We can&apos;t wait to celebrate with you!
              </p>

              <button
                type="button"
                onClick={resetReveal}
                className="mt-5 inline-flex items-center gap-2 border border-[#C5A15C]/60 px-5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#64172D] transition-all duration-300 hover:bg-[#64172D] hover:text-[#FFF8ED]"
              >
                <RotateCcw size={12} />
                Play Again
              </button>
            </>
          )}
        </div>

        {/* Bottom ornament */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
          <span className="rotate-45 border border-[#C5A15C] p-1" />
          <span className="h-px w-12 bg-[#C5A15C]/50 md:w-20" />
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        .dart-flight {
          animation: dartThrow 850ms cubic-bezier(0.25, 0.8, 0.25, 1)
            forwards;
        }

        @keyframes dartThrow {
          0% {
            left: 4%;
            bottom: 4%;
            transform: rotate(-15deg) scale(1);
          }

          45% {
            transform: rotate(10deg) scale(1.15);
          }

          100% {
            left: 50%;
            bottom: 50%;
            transform: translate(-50%, 50%) rotate(0deg) scale(0.8);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dart-flight {
            animation-duration: 150ms;
          }
        }
      `}</style>
    </section>
  );
}
