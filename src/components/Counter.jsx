"use client";

import { Clock, Heart } from "lucide-react";
import { useEffect, useState } from "react";

export default function Counter() {
  // Set Wedding Date
  const weddingDate = new Date("2026-11-27T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      // If countdown finished
      if (distance < 0) {
        clearInterval(interval);

        setTimeLeft({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });

        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
          (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
          (1000 * 60)
      );
      const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
      );

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [weddingDate]);

  return (
    <section className="relative overflow-hidden bg-[#fdf0e8] px-6 py-16 md:py-20">
      <div className="relative text-center">
        <Clock size={28} className="mx-auto mb-3 text-[#931f36] " />
        {/* Heading */}
        <h2 className="mb-3 font-calligraphy text-5xl text-[#931f36] md:text-7xl">
          Counting Down to Forever
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#931f36]/30" />

          <Heart
            size={10}
            fill="currentColor"
            className="text-[#931f36]"
          />

          <div className="h-px w-16 bg-[#931f36]/30" />
        </div>

        {/* Countdown */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          
          {/* Days */}
          <div className="text-center">
            <div className="mb-2 rounded-lg border border-[#b88f3d33] bg-[#b88f3d1a] px-4 py-3 backdrop-blur-sm md:px-6 md:py-4">
              <div className="font-body text-xl font-bold text-[#931f36] md:text-2xl">
                {timeLeft.days}
              </div>
            </div>
            <p className="font-body text-xs uppercase tracking-wider text-[#3e3e3e] md:text-lg">
              Days
            </p>
          </div>

          {/* Hours */}
          <div className="text-center">
            <div className="mb-2 rounded-lg border border-[#b88f3d33] bg-[#b88f3d1a] px-4 py-3 backdrop-blur-sm md:px-6 md:py-4">
              <div className="font-body text-xl font-bold text-[#931f36] md:text-2xl">
                {timeLeft.hours}
              </div>
            </div>
            <p className="font-body text-xs uppercase tracking-wider text-[#3e3e3e] md:text-lg">
              Hours
            </p>
          </div>

          {/* Minutes */}
          <div className="text-center">
            <div className="mb-2 rounded-lg border border-[#b88f3d33] bg-[#b88f3d1a] px-4 py-3 backdrop-blur-sm md:px-6 md:py-4">
              <div className="font-body text-xl font-bold text-[#931f36] md:text-2xl">
                {timeLeft.minutes}
              </div>
            </div>
            <p className="font-body text-xs uppercase tracking-wider text-[#3e3e3e] md:text-lg">
              Minutes
            </p>
          </div>

          {/* Seconds */}
          <div className="text-center">
            <div className="mb-2 rounded-lg border border-[#b88f3d33] bg-[#b88f3d1a] px-4 py-3 backdrop-blur-sm md:px-6 md:py-4">
              <div className="font-body text-xl font-bold text-[#931f36] md:text-2xl">
                {timeLeft.seconds}
              </div>
            </div>
            <p className="font-body text-xs uppercase tracking-wider text-[#3e3e3e] md:text-lg">
              Seconds
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}