
"use client";

import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function ScratchReveal() {
  const canvasRef = useRef(null);
  const cardRef = useRef(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Draw the golden scratch layer
  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;

    if (!canvas || !card) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawCanvas = () => {
      const rect = card.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);

      // Responsive heart shape
      const heart = new Path2D();

      heart.moveTo(width * 0.5, height * 0.96);

      heart.bezierCurveTo(
        width * 0.42, height * 0.88,
        width * 0.03, height * 0.58,
        width * 0.03, height * 0.30
      );

      heart.bezierCurveTo(
        width * 0.03, height * 0.08,
        width * 0.30, height * 0.00,
        width * 0.5, height * 0.23
      );

      heart.bezierCurveTo(
        width * 0.70, height * 0.00,
        width * 0.97, height * 0.08,
        width * 0.97, height * 0.30
      );

      heart.bezierCurveTo(
        width * 0.97, height * 0.58,
        width * 0.58, height * 0.88,
        width * 0.5, height * 0.96
      );

      heart.closePath();

      // Clip all artwork inside heart
      ctx.save();
      ctx.clip(heart);

      // Luxury metallic gold gradient
      const gradient = ctx.createLinearGradient(
        0,
        0,
        width,
        height
      );

      gradient.addColorStop(0, "#a77b20");
      gradient.addColorStop(0.18, "#f9e7a0");
      gradient.addColorStop(0.35, "#d4aa48");
      gradient.addColorStop(0.50, "#fff4c4");
      gradient.addColorStop(0.68, "#d6ae51");
      gradient.addColorStop(0.85, "#f8e4a0");
      gradient.addColorStop(1, "#a77b20");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Fine glitter texture
      for (let i = 0; i < 2500; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;

        const size = Math.random() * 1.8 + 0.3;

        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.65})`;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Golden sparkle stars
      for (let i = 0; i < 90; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = Math.random() * 3 + 1.5;

        ctx.save();

        ctx.fillStyle = "#fffbe5";
        ctx.shadowColor = "#fff4ad";
        ctx.shadowBlur = 12;

        ctx.beginPath();

        ctx.moveTo(x, y - size * 2);
        ctx.lineTo(x + size * 0.4, y - size * 0.4);
        ctx.lineTo(x + size * 2, y);
        ctx.lineTo(x + size * 0.4, y + size * 0.4);
        ctx.lineTo(x, y + size * 2);
        ctx.lineTo(x - size * 0.4, y + size * 0.4);
        ctx.lineTo(x - size * 2, y);
        ctx.lineTo(x - size * 0.4, y - size * 0.4);

        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      // Scratch instruction
      ctx.save();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fffdf0";
      ctx.shadowColor = "rgba(120,80,10,0.4)";
      ctx.shadowBlur = 5;
      ctx.font = "600 16px sans-serif";

      ctx.fillText(
        "✦ Scratch to Reveal ✦",
        width / 2,
        height * 0.51
      );

      ctx.restore();
      ctx.restore();

      return heart;
    };

    drawCanvas();

    const observer = new ResizeObserver(() => {
      if (!revealed) drawCanvas();
    });

    observer.observe(card);

    return () => {
      observer.disconnect();
    };
  }, [revealed]);

  // Scratch interaction
  const scratch = (e) => {
    if (!isDrawing || revealed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();
  };

  // Calculate scratched percentage only inside the heart
  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    const card = cardRef.current;

    if (!canvas || !card || revealed) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = card.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const dpr = window.devicePixelRatio || 1;

    const pixels = ctx.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    ).data;

    // Recreate the same heart path
    const heart = new Path2D();

    heart.moveTo(width * 0.5, height * 0.96);

    heart.bezierCurveTo(
      width * 0.42, height * 0.88,
      width * 0.03, height * 0.58,
      width * 0.03, height * 0.30
    );

    heart.bezierCurveTo(
      width * 0.03, height * 0.08,
      width * 0.30, height * 0.00,
      width * 0.5, height * 0.23
    );

    heart.bezierCurveTo(
      width * 0.70, height * 0.00,
      width * 0.97, height * 0.08,
      width * 0.97, height * 0.30
    );

    heart.bezierCurveTo(
      width * 0.97, height * 0.58,
      width * 0.58, height * 0.88,
      width * 0.5, height * 0.96
    );

    heart.closePath();

    let transparent = 0;
    let total = 0;

    // Sample points inside heart only
    const step = 4;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        if (ctx.isPointInPath(heart, x, y)) {
          const px = Math.floor(x * dpr);
          const py = Math.floor(y * dpr);

          const index =
            (py * canvas.width + px) * 4 + 3;

          total++;

          if (pixels[index] < 128) {
            transparent++;
          }
        }
      }
    }

    if (total === 0) return;

    const percentage = (transparent / total) * 100;

    if (percentage > 35) {
      revealAll();
    }
  };

  // Confetti reveal
  const revealAll = () => {
    if (revealed) return;

    setRevealed(true);

    // Main golden confetti burst
    confetti({
      particleCount: 150,
      spread: 110,
      startVelocity: 40,
      gravity: 0.9,
      ticks: 220,
      colors: [
        "#D4AF37",
        "#FFF1B8",
        "#931f36",
        "#ffffff",
        "#F5D77A",
      ],
      origin: { y: 0.55 },
    });

    // Left and right confetti cannons
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.65 },
        colors: ["#D4AF37", "#931f36", "#fff1b8"],
      });

      confetti({
        particleCount: 80,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.65 },
        colors: ["#D4AF37", "#931f36", "#fff1b8"],
      });
    }, 200);

    // Extra celebration
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 150,
        startVelocity: 25,
        origin: { x: 0.5, y: 0.7 },
        colors: ["#D4AF37", "#FFF1B8", "#ffffff"],
      });
    }, 500);
  };

  // Stop scratching and check progress
  const handlePointerUp = () => {
    if (!isDrawing) return;

    setIsDrawing(false);

    checkScratchPercentage();
  };

  return (
    <section className="relative overflow-hidden bg-[#fdf0e8] px-5 py-20 md:px-6 md:py-28">

      {/* Decorative background sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <span className="absolute left-[10%] top-[15%] animate-pulse text-2xl text-[#c99a35]/50">
          ✦
        </span>

        <span className="absolute right-[12%] top-[25%] animate-pulse text-3xl text-[#c99a35]/40">
          ✧
        </span>

        <span className="absolute left-[15%] bottom-[20%] animate-pulse text-xl text-[#c99a35]/50">
          ✧
        </span>

        <span className="absolute right-[15%] bottom-[15%] animate-pulse text-2xl text-[#c99a35]/40">
          ✦
        </span>

      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">

        {/* Heading */}
        <h2 className="font-calligraphy text-5xl leading-tight text-[#931f36] md:text-7xl">
          A Little Surprise
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">

          <div className="h-px w-16 bg-[#931f36]/30 md:w-20" />

          <Heart
            size={12}
            fill="currentColor"
            className="text-[#931f36]"
          />

          <div className="h-px w-16 bg-[#931f36]/30 md:w-20" />

        </div>

        <p className="mb-12 font-body text-[10px] tracking-[0.25em] text-[#931f36]/70 md:text-xs">
          SOMETHING SPECIAL AWAITS YOU
        </p>

        {/* Heart Scratch Card */}
        <div className="relative mx-auto aspect-square w-[min(82vw,390px)]">

          {/* SVG heart clip path shared by both layers */}
          <svg
            className="absolute h-0 w-0"
            aria-hidden="true"
          >
            <defs>
              <clipPath
                id="scratchHeartClip"
                clipPathUnits="objectBoundingBox"
              >
                <path
                  d="
                    M 0.5 0.96
                    C 0.42 0.88, 0.03 0.58, 0.03 0.30
                    C 0.03 0.08, 0.30 0.00, 0.5 0.23
                    C 0.70 0.00, 0.97 0.08, 0.97 0.30
                    C 0.97 0.58, 0.58 0.88, 0.5 0.96
                    Z
                  "
                />
              </clipPath>
            </defs>
          </svg>

          {/* Golden heart shadow */}
          <div
            className="absolute inset-0 bg-[#c99a35]/30 blur-2xl"
            style={{
              clipPath: "url(#scratchHeartClip)",
            }}
          />

          {/* Hidden invitation content */}
          <div
            ref={cardRef}
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath: "url(#scratchHeartClip)",
            }}
          >

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#fffaf3] px-8 text-center">

              <Heart
                size={30}
                fill="#931f36"
                className="mb-3 text-[#931f36] md:mb-4"
              />

              <p className="font-calligraphy text-4xl text-[#931f36] md:text-5xl">
                You&apos;re Invited
              </p>

              <div className="my-4 h-px w-20 bg-[#c99a35] md:w-24" />

              <p className="font-heading text-xl text-[#291c18] md:text-2xl">
                29th January, 2027
              </p>

              <p className="mt-2 font-body text-base text-[#931f36] md:text-lg">
                Friday
              </p>

              <p className="mt-4 text-[10px] tracking-[0.2em] text-[#a17b3c] md:text-xs">
                SAVE THE DATE
              </p>

            </div>

          </div>

          {/* Golden scratch canvas */}
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 z-20 h-full w-full touch-none ${
              revealed
                ? "pointer-events-none opacity-0 transition-opacity duration-1000"
                : "cursor-pointer"
            }`}
            style={{
              clipPath: "url(#scratchHeartClip)",
            }}
            onPointerDown={(e) => {
              if (revealed) return;

              setIsDrawing(true);

              e.currentTarget.setPointerCapture(e.pointerId);

              const canvas = canvasRef.current;
              const rect = canvas.getBoundingClientRect();
              const ctx = canvas.getContext("2d");

              if (ctx) {
                ctx.globalCompositeOperation = "destination-out";

                ctx.beginPath();
                ctx.arc(
                  e.clientX - rect.left,
                  e.clientY - rect.top,
                  25,
                  0,
                  Math.PI * 2
                );
                ctx.fill();
              }
            }}
            onPointerMove={scratch}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          />

        </div>

        {/* Bottom instruction */}
        <p className="mx-auto mt-10 max-w-sm font-body text-xs italic leading-relaxed text-[#931f36]/65 md:text-sm">
          Gently scratch the golden heart to uncover your surprise ✨
        </p>

      </div>

    </section>
  );
}
