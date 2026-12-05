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
import Gifts from "@/components/Gifts";
const page = () => {
  return (
    <div>
      <Hero />

     
<section className="relative isolate overflow-hidden bg-[#FFF8ED] px-6 py-20 md:py-28">

  {/* Background decoration */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-[#C5A15C]/[0.06] blur-3xl" />
    <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#64172D]/[0.05] blur-3xl" />

    <div className="absolute left-5 top-5 h-16 w-16 border-l border-t border-[#C5A15C]/40 md:left-10 md:top-10 md:h-24 md:w-24" />
    <div className="absolute right-5 top-5 h-16 w-16 border-r border-t border-[#C5A15C]/40 md:right-10 md:top-10 md:h-24 md:w-24" />
    <div className="absolute bottom-5 left-5 h-16 w-16 border-b border-l border-[#C5A15C]/40 md:bottom-10 md:left-10 md:h-24 md:w-24" />
    <div className="absolute bottom-5 right-5 h-16 w-16 border-b border-r border-[#C5A15C]/40 md:bottom-10 md:right-10 md:h-24 md:w-24" />
  </div>

  <div className="relative mx-auto max-w-4xl">

    {/* Invitation frame */}
    <div className="relative border border-[#C5A15C]/50 p-2 md:p-3">

      <div className="relative border border-[#C5A15C]/30 px-6 py-12 text-center md:px-16 md:py-20">

        {/* Top ornament */}
        <div className="mb-9 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C] md:w-20" />
          <svg
            viewBox="0 0 40 40"
            className="h-9 w-9 text-[#A47D38]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 3C24 12 28 16 37 20C28 24 24 28 20 37C16 28 12 24 3 20C12 16 16 12 20 3Z"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M20 11C22.5 15.5 24.5 17.5 29 20C24.5 22.5 22.5 24.5 20 29C17.5 24.5 15.5 22.5 11 20C15.5 17.5 17.5 15.5 20 11Z"
              fill="currentColor"
              fillOpacity="0.15"
              stroke="currentColor"
              strokeWidth="0.8"
            />
            <circle cx="20" cy="20" r="2" fill="currentColor" />
          </svg>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C] md:w-20" />
        </div>

        {/* Eyebrow */}
        <p className="mb-5 font-body text-[9px] font-semibold uppercase tracking-[0.45em] text-[#A47D38] md:text-[10px]">
          A Celebration of Love & Togetherness
        </p>

        {/* Main invitation */}
        <p className="mx-auto max-w-2xl font-heading text-sm leading-8 text-[#705C53] md:text-lg md:leading-9">
          With immense joy and heartfelt blessings, we are delighted
          to welcome you to the wedding celebration of
        </p>

        {/* Couple names */}
        <div className="my-8 md:my-10">

          <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl lg:text-8xl">
            Ayushi
          </h2>

          <div className="my-3 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
            <span className="font-calligraphy text-3xl italic text-[#B58A43] md:text-4xl">
              &
            </span>
            <div className="h-px w-12 bg-[#C5A15C]/60 md:w-20" />
          </div>

          <h2 className="font-calligraphy text-5xl leading-tight text-[#64172D] md:text-7xl lg:text-8xl">
            Shikhar
          </h2>

        </div>

        {/* Decorative divider */}
        <div className="my-8 flex items-center justify-center gap-3">
          <div className="h-px w-10 bg-[#C5A15C]/50" />
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-[#8E263E]"
            fill="currentColor"
          >
            <path d="M12 21s-9-5.8-9-12.1A5.1 5.1 0 0 1 12 5.8a5.1 5.1 0 0 1 9 3.1C21 15.2 12 21 12 21Z" />
          </svg>
          <div className="h-px w-10 bg-[#C5A15C]/50" />
        </div>

        {/* Closing message */}
        <p className="mx-auto max-w-xl font-heading text-sm italic leading-8 text-[#705C53] md:text-base md:leading-9">
          As they begin their beautiful journey together in faith and love,
          we are grateful for your presence, blessings and warm wishes.
          May this celebration be filled with unforgettable memories
          and moments to cherish forever.
        </p>

        {/* Signature */}
        <div className="mt-10">
          <p className="font-calligraphy text-3xl text-[#8E263E] md:text-4xl">
            With love &amp; gratitude
          </p>
        </div>

        {/* Bottom ornament */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C] md:w-20" />
          <svg
            viewBox="0 0 40 20"
            className="h-5 w-10 text-[#A47D38]"
            fill="none"
          >
            <path
              d="M2 10C10 10 12 2 20 10C28 18 30 10 38 10"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="20" cy="10" r="2" fill="currentColor" />
          </svg>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C] md:w-20" />
        </div>

      </div>
    </div>

    {/* Small finishing detail */}
    <p className="mt-7 text-center font-body text-[8px] uppercase tracking-[0.4em] text-[#A47D38]/80">
      A New Chapter • A Lifetime of Love
    </p>

  </div>
</section>


      <ScratchReveal />

      <Journey />

      <Counter />

      {/* <ProgramTimeline /> */}

      <Venue />

      <Events />

      <Gifts />

      {/* <Form /> */}

      <Footer />
    </div>
  );
};

export default page;
