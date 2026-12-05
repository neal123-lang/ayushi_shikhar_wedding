
"use client";

import { Heart, MapPin, Navigation, Sparkles } from "lucide-react";
import Link from "next/link";

const Venue = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 py-20 md:px-8 md:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full border border-[#C5A15C]/15" />
        <div className="absolute -left-20 top-20 h-52 w-52 rounded-full border border-[#C5A15C]/10" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full border border-[#C5A15C]/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,161,92,0.08),_transparent_65%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-12 text-center md:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C5A15C]" />
            <Sparkles size={17} className="text-[#C5A15C]" />
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C5A15C]" />
          </div>

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C5A15C]/50 bg-[#C5A15C]/10 shadow-[0_5px_25px_rgba(100,23,45,0.08)]">
            <MapPin size={23} className="text-[#64172D]" />
          </div>

          <p className="mb-3 font-body text-[10px] font-semibold uppercase tracking-[0.4em] text-[#A47D38]">
            Join Us at Our Celebration
          </p>

          <h2 className="font-calligraphy text-5xl text-[#64172D] md:text-7xl">
            The Venue
          </h2>

          <div className="my-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[#C5A15C]/60" />
            <Heart size={13} fill="currentColor" className="text-[#8E263E]" />
            <div className="h-px w-16 bg-[#C5A15C]/60" />
          </div>

          <p className="mx-auto max-w-lg font-body text-sm leading-7 text-[#75645D]">
            A beautiful place, a special day, and the beginning of
            forever. We would love to have you with us.
          </p>
        </div>

        {/* Venue information */}
        <div className="mx-auto max-w-5xl">

          <div className="overflow-hidden rounded-2xl border border-[#C5A15C]/50 bg-white shadow-[0_20px_65px_rgba(75,16,34,0.10)]">

            {/* Top decorative border */}
            <div className="h-1.5 bg-gradient-to-r from-[#64172D] via-[#D8B66A] to-[#64172D]" />

            <div className="grid md:grid-cols-2">

              {/* Address panel */}
              <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#64172D] via-[#711D35] to-[#4B1022] px-7 py-12 text-center md:px-12 md:py-16">

                {/* Panel decoration */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#D8B66A]/15" />
                <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-[#D8B66A]/10" />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-[#D8B66A]/10" />

                <div className="relative">

                  <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8B66A]/50 bg-[#D8B66A]/10">
                    <MapPin size={27} className="text-[#E8D5A3]" />
                  </div>

                  <p className="mb-4 font-body text-[9px] font-semibold uppercase tracking-[0.4em] text-[#D8B66A]">
                    Our Wedding Destination
                  </p>

                  <h3 className="font-calligraphy text-4xl leading-tight text-[#FFF8ED] md:text-5xl">
                    Chokar Dhani
                  </h3>

                  <p className="mt-3 font-heading text-sm italic tracking-wider text-[#E8D5A3] md:text-base">
                    Raipur, Chhattisgarh
                  </p>

                  <div className="my-7 flex items-center justify-center gap-3">
                    <div className="h-px w-10 bg-[#D8B66A]/50" />
                    <Heart size={11} fill="currentColor" className="text-[#D8B66A]" />
                    <div className="h-px w-10 bg-[#D8B66A]/50" />
                  </div>

                  <p className="mx-auto max-w-xs font-body text-sm leading-7 text-[#FFF8ED]/75">
                    Kh No. 48/2, Near Agrasen Dham,
                    Fundahar, Raipur,
                    Chhattisgarh 492001
                  </p>

                  <Link
                    href="https://www.google.com/maps/search/?api=1&query=Chokar+Dhani+Raipur+Chhattisgarh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-9 inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#D8B66A] bg-[#C5A15C] px-7 py-4 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-[#4B1022] transition-all duration-500 hover:bg-[#E8D5A3] hover:shadow-[0_8px_30px_rgba(197,161,92,0.2)]"
                  >
                    <Navigation size={14} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    Get Directions
                  </Link>

                </div>
              </div>

              {/* Map panel */}
              <div className="relative min-h-[340px] bg-[#E8D5A3] p-3 md:min-h-[480px] md:p-4">

                <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-[#C5A15C]/50 bg-[#FFF8ED] md:min-h-[448px]">

                  <iframe
                    title="Chokar Dhani Raipur Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.1202595446557!2d81.6928430750864!3d21.22707928047209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28c3ce540a2d81%3A0xf7d4044a5ced8c7a!2sChokar%20Dhani%2C%20Raipur!5e0!3m2!1sen!2sin!4v1796315789220!5m2!1sen!2sin"
                    className="absolute inset-0 h-full w-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />

                  {/* Map label */}
                  <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg border border-[#C5A15C]/40 bg-[#FFF8ED]/95 px-4 py-3 shadow-lg backdrop-blur-md">
                    <MapPin size={15} className="text-[#8E263E]" />
                    <span className="font-body text-[10px] font-bold uppercase tracking-[0.15em] text-[#64172D]">
                      Chokar Dhani
                    </span>
                  </div>

                </div>
              </div>

            </div>

            {/* Bottom detail strip */}
            <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#C5A15C]/30 bg-[#FFF8ED] px-5 py-5 text-center">
              <Sparkles size={13} className="text-[#C5A15C]" />
              <p className="font-body text-[9px] font-semibold uppercase tracking-[0.25em] text-[#806020]">
                We look forward to celebrating with you
              </p>
              <Sparkles size={13} className="text-[#C5A15C]" />
            </div>

          </div>
        </div>

        {/* Closing ornament */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]/70" />
          <Heart size={12} fill="currentColor" className="text-[#8E263E]" />
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]/70" />
        </div>

      </div>
    </section>
  );
};

export default Venue;
