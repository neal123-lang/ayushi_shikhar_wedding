"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden text-center bg-transparent">
      {/* Background */}
      <div>
        <Image
          src="/hero_banner.png"
          width={700}
          height={900}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      {/* Glow */}
      {/* <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(at 50% 40%, rgba(191,149,64,0.06), transparent 60%)",
        }}
      /> */}

      {/* Corner ornaments */}
      {/* {[
        "top-6 left-6",
        "top-6 right-6 -scale-x-100",
        "bottom-6 left-6 -scale-y-100",
        "bottom-6 right-6 -scale-x-100 -scale-y-100",
      ].map((pos, i) => (
        <svg
          key={i}
          viewBox="0 0 80 80"
          fill="none"
          className={`absolute ${pos} z-10 h-20 w-20 opacity-20`}
        >
          <path
            d="M5 5 L5 30 Q5 50 25 60 L50 70"
            stroke="hsl(40,50%,50%)"
            strokeWidth="0.8"
          />

          <path
            d="M8 5 L8 25 Q8 40 20 48"
            stroke="hsl(40,50%,50%)"
            strokeWidth="0.5"
            opacity="0.5"
          />

          <circle cx="5" cy="5" r="2" fill="hsl(40,50%,50%)" opacity="0.4" />
        </svg>
      ))} */}

      {/* Top line */}
      {/* <div className="absolute left-1/2 top-16 z-10 w-64 -translate-x-1/2 md:top-20 md:w-80">
        <div className="flex items-center gap-4">
          <div
            className="h-px flex-1"
            style={{
              background: "linear-gradient(90deg, transparent, rgb(134,45,45))",
            }}
          />

          <div
            className="h-2 w-2 rotate-45"
            style={{ background: "rgb(191,149,64)" }}
          />

          <div
            className="h-px flex-1"
            style={{
              background:
                "linear-gradient(270deg, transparent, rgb(134,45,45))",
            }}
          />
        </div>
      </div> */}

      {/* Main Content */}
      {/* <div className="relative z-10 max-w-lg">
        <Image
          src="/Shubham & Deeksha_Logo.png"
          alt="Wedding Rings"
          width={220}
          height={100}
          priority
          className="mx-auto mb-6 h-auto w-40 md:w-56"
        />
        <p
          className="font-heading mb-10 whitespace-pre-line text-xs uppercase tracking-[0.4em]"
          style={{ color: "#f3d595" }}
        >
          We are honored to welcome you to the Wedding ceremony of..
        </p>

        <h1
          className="mb-3 font-calligraphy text-4xl font-light tracking-[0.1em] md:text-6xl"
          style={{ color: "rgb(213,190,144)" }}
        >
          Shubham Mehra
        </h1>

        <div className="my-5 flex items-center justify-center gap-6">
          <div
            className="h-px w-20"
            style={{
              background: "linear-gradient(90deg, transparent, rgb(141,53,53))",
            }}
          />

          <div
            className="h-3 w-3 rotate-45"
            style={{ background: "rgb(191,149,64)" }}
          />

          <div
            className="h-px w-20"
            style={{
              background:
                "linear-gradient(270deg, transparent, rgb(141,53,53))",
            }}
          />
        </div>

        <h1
          className="mb-10 font-calligraphy text-4xl font-light tracking-[0.1em] md:text-6xl"
          style={{ color: "rgb(213,190,144)" }}
        >
          Deeksha Khetan
        </h1>

        
      </div> */}

      {/* Bottom line */}
      {/* <div className="absolute bottom-16 left-1/2 z-10 w-64 -translate-x-1/2 md:bottom-20 md:w-80">
        <div className="flex items-center gap-4">
          <div
            className="h-px flex-1"
            style={{
              background: "linear-gradient(90deg, transparent, rgb(134,45,45))",
            }}
          />

          <div
            className="h-2 w-2 rotate-45"
            style={{ background: "rgb(191,149,64)" }}
          />

          <div
            className="h-px flex-1"
            style={{
              background:
                "linear-gradient(270deg, transparent, rgb(134,45,45))",
            }}
          />
        </div>
      </div> */}

      {/* Scroll indicator */}
      <div
        className="absolute cursor-pointer  bottom-40 inset-x-0 z-10 flex translate-y-[1.27px] flex-col items-center gap-2"
        onClick={() =>
          window.scrollBy({ top: window.innerHeight, behavior: "smooth" })
        }
      >
        {/* <span
          className="text-[15px] font-body uppercase font-bold"
          style={{ color: "#9e4f4f" }}
        >
          Scroll
        </span> */}

        <div className="flex flex-col items-center">
          {[0, 1, 2, 3].map((i) => (
            <ChevronDown
              key={i}
              size={30}
              style={{
                color: "#9e4f4f",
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
