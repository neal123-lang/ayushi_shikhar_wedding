"use client";

import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function ScratchReveal() {
  const canvasRef = useRef(null);
  const cardRef = useRef(null);

  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = card.offsetWidth;
    canvas.height = card.offsetHeight;

    // Luxury gold gradient
    const gradient = ctx.createLinearGradient(
      0,
      0,
      canvas.width,
      canvas.height,
    );

    gradient.addColorStop(0, "#931f36");
    gradient.addColorStop(0.5, "#931f36");
    gradient.addColorStop(1, "#931f36");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // subtle texture
    for (let i = 0; i < 800; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.08})`;

      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1,
        1,
      );
    }

    ctx.fillStyle = "#fff";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";

    ctx.fillText("✦ Scratch to Reveal ✦", canvas.width / 2, canvas.height / 2);
  }, []);

  const scratch = (x, y) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    checkScratchPercentage();
  };

  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const pixels = imageData.data;

    let transparent = 0;

    // check alpha channel
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) {
        transparent++;
      }
    }

    const totalPixels = canvas.width * canvas.height;

    const percent = (transparent / totalPixels) * 100;

    if (percent > 40) {
      revealAll();
    }
  };

  const revealAll = () => {
    const canvas = canvasRef.current;

    // 🎉 Main confetti burst
    confetti({
      particleCount: 120,
      spread: 100,
      colors: ["#931f36", "#ffffff"],
    });

    // Side cannons
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        origin: { x: 0 },
        colors: ["#931f36", "#fff"],
      });

      confetti({
        particleCount: 80,
        angle: 120,
        origin: { x: 1 },
        colors: ["#931f36", "#fff"],
      });
    }, 100);

    // Fade scratch layer
    canvas.style.transition = "opacity .8s ease";
    canvas.style.opacity = "0";

    setTimeout(() => {
      canvas.remove();
    }, 100);
  };

  const handleMove = (e) => {
    if (!isDrawing) return;

    const rect = canvasRef.current.getBoundingClientRect();

    const x = (e.touches?.[0]?.clientX || e.clientX) - rect.left;

    const y = (e.touches?.[0]?.clientY || e.clientY) - rect.top;

    scratch(x, y);
  };

  return (
    <section className="py-16 md:py-20 px-6 relative overflow-hidden bg-[#fdf0e8] ">
      <div className="text-center">
        {/* Heading */}

        <h2 className="font-calligraphy text-5xl md:text-7xl text-[#931f36]">
          Scratch to Reveal
        </h2>

        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-20 bg-[#931f36]/30" />

          <Heart
                      size={10}
                      fill="currentColor"
                      className="text-[#931f36]"
                    />

          <div className="h-px w-20 bg-[#931f36]/30" />
        </div>

        {/* Scratch Card */}

        <div
          ref={cardRef}
          className="relative mx-auto h-55 w-full md:w-[600px] overflow-hidden rounded-2xl shadow-[0_0_50px_rgba(201,155,65,.35)]"
        >
          {/* Hidden content */}

          <div className="absolute inset-0 bg-[#fff] flex items-center justify-center shadow-lg">
            <div className="text-center">
              <p className="mb-3 font-calligraphy text-4xl text-[#931f36] md:text-5xl">
                You&apos;re Invited
              </p>

              <p className="font-heading text-black text-2xl ">9th & 10th December, 2026</p>
                <p className="font-body text-lg text-[#931f36] my-2">Tuesday & Wednesday</p>
             
            </div>
          </div>

          {/* scratch layer */}

          <canvas
            ref={canvasRef}
            className="absolute inset-0 z-20 cursor-pointer touch-none"
            onMouseDown={() => setIsDrawing(true)}
            onMouseUp={() => setIsDrawing(false)}
            onMouseLeave={() => setIsDrawing(false)}
            onMouseMove={handleMove}
            onTouchStart={() => setIsDrawing(true)}
            onTouchEnd={() => setIsDrawing(false)}
            onTouchMove={handleMove}
          />
        </div>
      </div>
    </section>
  );
}
