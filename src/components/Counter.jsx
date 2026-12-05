
"use client";

import { Clock, Heart, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const weddingDate = new Date("2027-01-29T00:00:00").getTime();

const initialTime = {
  days: "00",
  hours: "00",
  minutes: "00",
  seconds: "00",
};

export default function Counter() {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const distance = weddingDate - now;

      if (distance <= 0) {
        setTimeLeft(initialTime);
        return false;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });

      return true;
    };

    updateCountdown();

    const interval = setInterval(() => {
      if (!updateCountdown()) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-[#4B1022] px-5 py-20 md:px-8 md:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,161,92,0.16),_transparent_55%)]" />
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute -left-20 top-20 h-56 w-56 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute -right-20 bottom-12 h-64 w-64 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute inset-0 opacity-[0.035] bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]" />
      </div>

      <div className="relative mx-auto max-w-6xl">

        {/* Decorative top ornament */}
        <div className="mb-10 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />
          <Sparkles size={17} className="text-[#D8B66A]" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
        </div>

        {/* Heading */}
        <div className="mb-12 text-center md:mb-16">

          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#C5A15C]/30 bg-[#C5A15C]/10 px-5 py-2">
            <Clock size={13} className="text-[#D8B66A]" />
            <span className="font-body text-[9px] font-semibold uppercase tracking-[0.35em] text-[#E8D5A3]">
              The Celebration Begins In
            </span>
          </div>

          <h2 className="font-calligraphy text-5xl leading-tight text-[#FFF8ED] md:text-7xl lg:text-8xl">
            Counting Down
            <span className="mt-1 block text-[#D8B66A]">
              to Forever
            </span>
          </h2>

          <div className="my-7 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C5A15C]/70 md:w-24" />
            <Heart
              size={15}
              fill="currentColor"
              className="text-[#D8B66A]"
            />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C5A15C]/70 md:w-24" />
          </div>

          <p className="mx-auto max-w-lg font-body text-xs leading-7 tracking-wide text-[#E8D5A3]/80 md:text-sm">
            Every second brings us closer to the beginning of our
            beautiful forever. We cannot wait to celebrate this special
            moment with you.
          </p>
        </div>

        {/* Countdown cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 md:gap-6">
          {countdownItems.map((item, index) => (
            <div
              key={item.label}
              className="group relative"
            >
              {/* Outer gold border */}
              <div className="relative rounded-xl border border-[#C5A15C]/40 bg-gradient-to-b from-[#8E263E]/80 to-[#64172D]/90 p-[1px] shadow-[0_15px_45px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-[#D8B66A]/80 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">

                <div className="relative flex min-h-[125px] flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-[#761E36] to-[#4B1022] px-4 py-6 md:min-h-[155px] md:py-8">

                  {/* Card shine */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(216,182,106,0.13),_transparent_70%)]" />

                  {/* Top decorative line */}
                  <div className="absolute left-1/2 top-0 h-[2px] w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D8B66A] to-transparent" />

                  <span className="relative font-heading text-4xl font-semibold tabular-nums tracking-wider text-[#FFF8ED] md:text-5xl lg:text-6xl">
                    {item.value}
                  </span>

                  <div className="my-3 h-px w-8 bg-[#C5A15C]/50" />

                  <span className="relative font-body text-[9px] font-semibold uppercase tracking-[0.3em] text-[#D8B66A] md:text-[10px]">
                    {item.label}
                  </span>

                  {/* Bottom corner decoration */}
                  <div className="absolute bottom-3 right-3 h-2 w-2 rotate-45 border border-[#C5A15C]/40" />
                  <div className="absolute bottom-3 left-3 h-2 w-2 rotate-45 border border-[#C5A15C]/40" />
                </div>
              </div>

              {/* Gold glow */}
              <div className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl bg-[#C5A15C]/5 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>

        {/* Wedding date */}
        <div className="mt-12 text-center md:mt-16">
          <div className="inline-flex flex-col items-center">

            <p className="mb-3 font-body text-[9px] uppercase tracking-[0.4em] text-[#C5A15C]/80">
              Save the Date
            </p>

            <h3 className="font-heading text-xl font-medium tracking-[0.18em] text-[#FFF8ED] md:text-2xl">
              29 JANUARY 2027
            </h3>

            <div className="mt-5 flex items-center gap-3">
              <div className="h-px w-8 bg-[#C5A15C]/40" />
              <Heart
                size={12}
                fill="currentColor"
                className="text-[#C5A15C]"
              />
              <div className="h-px w-8 bg-[#C5A15C]/40" />
            </div>

            <p className="mt-4 font-calligraphy text-3xl text-[#D8B66A] md:text-4xl">
              Forever starts here
            </p>
          </div>
        </div>

        {/* Bottom ornament */}
        <div className="mt-12 flex items-center justify-center gap-3 opacity-70">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C5A15C]" />
          <Sparkles size={12} className="text-[#D8B66A]" />
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C5A15C]" />
        </div>

      </div>
    </section>
  );
}
