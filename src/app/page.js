import React from "react";
import {
  Car,
  ChevronDown,
  Clock,
  Gift,
  Heart,
  Mail,
  MapPin,
  PartyPopper,
  Shirt,
  Users,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ScratchReveal from "@/components/ScratchReveal";
import Counter from "@/components/Counter";
import Form from "@/components/Form";
import Hero from "@/components/Hero";
import Events from "@/components/Events";
import ProgramTimeline from "@/components/ProgramTimeline";
import About_Couple from "@/components/About_Couple";
import Journey from "@/components/Journey";
import Venue from "@/components/Venue";
import Footer from "@/components/Footer";
const page = () => {
  return (
    <div>
      <Hero />

      <section className="relative overflow-hidden px-6 py-16 bg-[#FFF8F3] md:py-20">
        <div className="mx-auto max-w-lg text-center">
          {/* Top Decorative SVG */}
          <svg
            viewBox="0 0 400 40"
            className="mb-8 w-full text-[#931f36]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 20 Q50 5 100 20 Q150 35 200 20 Q250 5 300 20 Q350 35 400 20"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
            />
            <path
              d="M0 20 Q50 10 100 20 Q150 30 200 20 Q250 10 300 20 Q350 30 400 20"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.2"
            />

            <circle
              cx="50"
              cy="27.979959892832436"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="100"
              cy="21.12896006447894"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="150"
              cy="12.179759058679224"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="200"
              cy="17.764676014408593"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="250"
              cy="27.50399981419791"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="300"
              cy="23.296947881934052"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="350"
              cy="12.96243392022664"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
          </svg>

          {/* Text */}
          <p className="font-script whitespace-pre-wrap text-[24px] leading-relaxed text-[#8c3b4a] md:text-xl">
            We are honored to welcome you to the Wedding & Reception celebration on 27 Nov, 2026 of  <span className="font-script whitespace-pre-wrap text-[24px] leading-relaxed text-[#e25757] md:text-xl">
            Beena & Ayshik{" "}
          </span>
          </p>
          

          <p className="font-script whitespace-pre-wrap text-[24px]  leading-relaxed text-[#8c3b4a] md:text-xl">
            As they begin their journey together in faith and love, we thank you
            for being part of this blessed occasion{" "}
            <span className="text-[#931f36]">❤</span>
          </p>

          {/* Bottom Decorative SVG */}
          <svg
            viewBox="0 0 400 40"
            className="mt-8 w-full rotate-180 text-[#931f36]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 20 Q50 5 100 20 Q150 35 200 20 Q250 5 300 20 Q350 35 400 20"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.3"
            />
            <path
              d="M0 20 Q50 10 100 20 Q150 30 200 20 Q250 10 300 20 Q350 30 400 20"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.2"
            />

            <circle
              cx="50"
              cy="27.979959892832436"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="100"
              cy="21.12896006447894"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="150"
              cy="12.179759058679224"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="200"
              cy="17.764676014408593"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="250"
              cy="27.50399981419791"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="300"
              cy="23.296947881934052"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
            <circle
              cx="350"
              cy="12.96243392022664"
              r="2"
              fill="currentColor"
              opacity="0.25"
            />
          </svg>
        </div>
      </section>

      <ScratchReveal />

      <Journey />

      <Counter />

      {/* <ProgramTimeline /> */}

      <Venue />

      <Events />

      <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#FFF8F3]">
        {/* Header */}
        <Gift size={28} className="mx-auto mb-3 text-[#931f36]" />

        <h2 className="mb-2 text-center font-calligraphy text-[#931f36] text-5xl md:text-7xl">
          Gifts
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#931f36]/30" />

          <Heart size={10} fill="currentColor" className="text-[#931f36]" />

          <div className="h-px w-16 bg-[#931f36]/30" />
        </div>

        {/* Content */}
        <div className="mx-auto max-w-md text-center">
          <p className="font-body md:text-xl whitespace-pre-line leading-relaxed text-[#3e3e3e]">
            Your love, blessings, and presence are the greatest gifts we could
            ever ask for.
          </p>
        </div>
      </section>

      {/* <Form /> */}

      <Footer />
    </div>
  );
};

export default page;
