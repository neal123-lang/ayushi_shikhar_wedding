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
import Gallery from "@/components/Gallery";
import Counter from "@/components/Counter";
import Form from "@/components/Form";
import Hero from "@/components/Hero";
import Events from "@/components/Events";
import ProgramTimeline from "@/components/ProgramTimeline";
const page = () => {
  return (
    <div>
      <Hero />

      <section className="relative overflow-hidden px-6 py-16 bg-[#FFF8F3] md:py-20">
        <div className="mx-auto max-w-lg text-center">
          {/* Top Decorative SVG */}
          <svg
            viewBox="0 0 400 40"
            className="mb-8 w-full text-[#af4a4a]"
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
          <p className="font-body whitespace-pre-wrap text-lg italic leading-relaxed text-[#000] md:text-lg">
            We are honored to welcome you to the Wedding ceremony of </p>
            <p className="font-body whitespace-pre-wrap text-lg italic leading-relaxed text-[#000] md:text-lg">
             Shital
             & Dev </p> 
            <p className="font-body whitespace-pre-wrap text-lg italic leading-relaxed text-[#000] md:text-lg">
            As they begin their journey together in faith
            and love, we thank you for being part of this blessed occasion{" "}
            <span className="text-[#af4a4a]">❤</span>
          </p>

          {/* Bottom Decorative SVG */}
          <svg
            viewBox="0 0 400 40"
            className="mt-8 w-full rotate-180 text-[#af4a4a]"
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

      <Gallery />

      <Counter />

      {/* <ProgramTimeline /> */}

      <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#FFF8F3]">
        {/* Header */}
        <MapPin
          size={28}
          className="mx-auto mb-4 text-[#af4a4a] text-[#af4a4a]"
        />

        <h2 className="mb-2 text-center font-calligraphy text-[#af4a4a] text-4xl text-[#af4a4a] md:text-5xl">
          Venue
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#af4a4a]/30" />

          <Heart size={10} fill="currentColor" className="text-[#af4a4a]" />

          <div className="h-px w-16 bg-[#af4a4a]/30" />
        </div>

        {/* Address */}
        <div className="mb-8 text-center">
          <p className="font-heading italic mb-2 text-xl text-[#af4a4a] font-semibold">
            The Victorian Palace
          </p>

          <p className="font-body text-[#3e3e3e]">Nangli Rd, Delhi, 110036</p>
        </div>

        <div className="mx-auto max-w-sm text-center mt-[-12px]">
          {/* Button */}
          <Link
            href="https://maps.app.goo.gl/V1XvMmqLoAA4HMHv9?g_st=iw"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="font-body inline-flex h-10 text-[#fff] items-center justify-center gap-2 rounded-md bg-[#cd6f6f] px-4 py-2 text-sm font-medium transition-colors hover:bg-[#af4a4a]/90 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer focus-visible:ring-offset-2">
              View on Google Maps
            </button>
          </Link>
        </div>
      </section>

      <Events />

      <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#FFF8F3]">
        {/* Header */}
        <Gift
          size={28}
          className="mx-auto mb-3 text-[#af4a4a] text-[#af4a4a]"
        />

        <h2 className="mb-2 text-center font-calligraphy text-[#af4a4a] text-4xl text-[#af4a4a] md:text-5xl">
          Gifts
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#af4a4a]/30" />

          <Heart size={10} fill="currentColor" className="text-[#af4a4a]" />

          <div className="h-px w-16 bg-[#af4a4a]/30" />
        </div>

        {/* Content */}
        <div className="mx-auto max-w-md text-center">
          <p className="font-body whitespace-pre-line leading-relaxed text-[#3e3e3e]">
            Your love, blessings, and presence are the greatest gifts we could
            ever ask for.
          </p>
        </div>
      </section>

      <Form />

      <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#FFF8F3]">
        <div className="mx-auto max-w-lg text-center">
          {/* Top Decorative SVG */}
          <svg
            viewBox="0 0 400 40"
            className="mb-8 w-full text-[#af4a4a]"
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
          {/* <Image
            src="/Shubham & Deeksha_Logo.png"
            alt="Thank You"
            width={220}
            height={200}
            className="mx-auto mb-6"
          /> */}

          {/* Main Text */}
          <p className="mb-4 font-calligraphy text-4xl leading-relaxed text-[#af4a4a] md:text-4xl">
            We can&apos;t wait to celebrate with you!
          </p>

          {/* Couple Names */}
          <p className="font-calligraphy text-5xl text-[#3e3e3e]">
            Mehras &amp; Patwaris
          </p>

          {/* Bottom Decorative SVG */}
          <svg
            viewBox="0 0 400 40"
            className="mt-8 w-full rotate-180 text-[#af4a4a]"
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
    </div>
  );
};

export default page;
