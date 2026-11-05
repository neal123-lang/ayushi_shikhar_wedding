
"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import React from "react";

const Hero = () => {
  const scrollToNext = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FFF8F3] text-center">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_img.png"
          fill
          alt=""
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Soft luxury overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F3]/15 via-[#FFF8F3]/15 to-[#FFF8F3]/15" />
        <div className="absolute inset-0 bg-[#FFF8F3]/10 backdrop-blur-[0.5px]" />
      </div>

      {/* Decorative Border */}
      <div className="pointer-events-none absolute inset-3 z-[1] border border-[#B88F3D]/45 md:inset-6" />
      <div className="pointer-events-none absolute inset-5 z-[1] border border-[#931f36]/15 md:inset-9" />

      {/* Corner Decorations */}
      <div className="pointer-events-none absolute left-6 top-6 z-[2] h-10 w-10 border-l border-t border-[#B88F3D]/70 md:left-10 md:top-10 md:h-14 md:w-14" />
      <div className="pointer-events-none absolute right-6 top-6 z-[2] h-10 w-10 border-r border-t border-[#B88F3D]/70 md:right-10 md:top-10 md:h-14 md:w-14" />
      <div className="pointer-events-none absolute bottom-6 left-6 z-[2] h-10 w-10 border-b border-l border-[#B88F3D]/70 md:bottom-10 md:left-10 md:h-14 md:w-14" />
      <div className="pointer-events-none absolute bottom-6 right-6 z-[2] h-10 w-10 border-b border-r border-[#B88F3D]/70 md:bottom-10 md:right-10 md:h-14 md:w-14" />

      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF8F3]/25 blur-[100px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full flex-col items-center px-4 pt-12">

        {/* Ganesh Idol */}
        <div className="relative mx-auto">
          <div className="absolute -inset-5 rounded-full bg-[#B88F3D]/10 blur-2xl" />

          <Image
            src="/ganesh-idol.png"
            width={400}
            height={500}
            alt="Shree Ganesh"
            priority
            className="relative mx-auto h-auto w-[35%] min-w-[130px] max-w-[220px] object-contain drop-shadow-[0_8px_15px_rgba(75,35,20,0.15)] md:w-[25%] md:max-w-[260px]"
          />
        </div>

        {/* Ganesh Blessing */}
        <p className="mt-2 font-heading italic text-[#931f36] sm:text-lg md:text-2xl drop-shadow-sm">
          ‖ Shree Ganeshaya Namah ‖
        </p>

        {/* Invitation Text */}
        <p className="mx-auto mt-2 max-w-[82%] px-4 font-heading text-sm text-[#931f36] animate-fade-up delay-200 sm:text-base md:text-xl">
           With the divine blessings of Lord Ganesha and the love of our families,
        </p>

        {/* Bride Name */}
        <h1 className="mt-3 animate-fade-up delay-300">
          <span className="block font-calligraphy text-6xl leading-none text-[#931f36] drop-shadow-[0_2px_1px_rgba(184,143,61,0.2)] sm:text-6xl md:text-8xl">
            Beena
          </span>
        </h1>

        {/* Bride's Parents */}
        <p className="mt-2 font-heading text-sm font-semibold leading-relaxed text-[#000] sm:text-base md:text-xl">
          D/o Mr. Deb Kumar Shrestha <br />
          Mrs. Jharna Shrestha
        </p>

        {/* With */}
        <p className="mt-1 font-calligraphy text-5xl italic text-rose-deep sm:text-5xl md:text-6xl">
          &
        </p>

        {/* Groom Name */}
        <h1 className="mt-1">
          <span className="block font-calligraphy text-6xl leading-none text-[#931f36] drop-shadow-[0_2px_1px_rgba(184,143,61,0.2)] sm:text-6xl md:text-8xl">
            Ayshik
          </span>
        </h1>

        {/* Groom's Parents */}
        <p className="mt-2 pb-24 font-heading text-sm font-semibold leading-relaxed text-[#000] sm:text-base md:text-xl">
          S/o Mr. Chandan Bhuniya <br />
          Mrs. Chaitali Bhuniya
        </p>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        aria-label="Scroll to next section"
        onClick={scrollToNext}
        className="absolute inset-x-0 bottom-7 z-20 flex cursor-pointer flex-col items-center gap-1 transition-transform duration-300 hover:translate-y-1"
      >
        <span className="mb-1 font-heading text-[9px] uppercase tracking-[0.35em] text-[#931f36]/70">
          Scroll to explore
        </span>

        <div className="flex flex-col items-center">
          {[0, 1, 2, 3].map((i) => (
            <ChevronDown
              key={i}
              size={30}
              style={{
                color: "#931f36",
                marginTop: i === 0 ? 0 : -10,
                animation: `scrollFade 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.25}s`,
                opacity: 0,
              }}
            />
          ))}
        </div>
      </button>

      <style jsx>{`
        @keyframes scrollFade {
          0% {
            opacity: 0;
            transform: translateY(-4px);
          }
          50% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(4px);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
