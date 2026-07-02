"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden text-center bg-transparent">
      {/* Background */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Image
          src="/hero_img.png"
          fill
          alt=""
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Ganesh Idol (foreground image) */}
      <div className="relative z-10">
        <Image
          src="/ganesh-idol.png"
          width={400}
          height={500}
          alt=""
          className="h-full w-[22%] md:w-[25%] mx-auto object-cover"
        />
        <p className="font-heading italic text-[#931f36] sm:text-lg md:text-2xl mt-1">
          ‖ Shree Ganeshaya Namah ‖
        </p>
        <p className="mt-2 max-w-[82%] font-heading text-sm sm:text-base md:text-xl text-[#931f36] animate-fade-up delay-200 px-4 mx-auto">
          We cordially invite you to witness the beginning of our forever and
          celebrate the wedding ceremony of
        </p>
        <h1 className="mt-2 animate-fade-up delay-300">
          <span className="block font-calligraphy text-6xl sm:text-6xl md:text-8xl text-[#931f36] leading-none">
            Riya
          </span>
        </h1>
        <p className="mt-1 font-heading text-[#000] text-sm sm:text-base md:text-xl font-semibold leading-relaxed">
          D/o Mr. B R Singh <br/> Mrs. Anita Singh
        </p>
        <p className="mt-1 font-calligraphy text-5xl sm:text-5xl md:text-6xl text-rose-deep italic">
          with
        </p>
        <h1 className="mt-1">
          <span className="block font-calligraphy text-6xl sm:text-6xl md:text-8xl text-[#931f36] leading-none">
            Rahul
          </span>
        </h1>
        <p className="mt-1 font-heading text-[#000] text-sm sm:text-base md:text-xl font-semibold leading-relaxed pb-20">
          S/o Mr. Amit A Mehra <br/>  Mrs. Rekha Mehra
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute cursor-pointer bottom-10 inset-x-0 z-10 flex translate-y-[1.27px] flex-col items-center gap-2"
        onClick={() =>
          window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
        }
      >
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

        <style>{`
      @keyframes scrollFade {
        0%   { opacity: 0; transform: translateY(-4px); }
        50%  { opacity: 1; transform: translateY(0px); }
        100% { opacity: 0; transform: translateY(4px); }
      }
    `}</style>
      </div>
    </section>
  );
};

export default Hero;
