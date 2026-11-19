import { Heart, PartyPopper, Users, Sparkles, Music2, Gem, Flower2 } from "lucide-react";
import React from "react";

const Events = () => {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#fdf0e8]">
      {/* Header */}
      <PartyPopper size={28} className="mx-auto mb-3 text-[#931f36]" />

      <h2 className="mb-2 text-center font-calligraphy text-[#931f36] text-5xl md:text-7xl">
        Celebrations
      </h2>

      <p className="text-center font-body text-[#3e3e3e] text-sm md:text-lg max-w-2xl mx-auto">
        Two special occasions, one beautiful journey. We would love to celebrate
        these memorable moments with you.
      </p>

      {/* Divider */}
      <div className="my-6 flex items-center justify-center gap-3">
        <div className="h-px w-16 bg-[#931f36]/30" />
        <Heart size={10} fill="currentColor" className="text-[#931f36]" />
        <div className="h-px w-16 bg-[#931f36]/30" />
      </div>

      {/* Events */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 24 November - Mehendi & Sangeet */}
        <div className="text-center rounded-xl border border-[#b88f3d]/30 bg-[#b88f3d]/5 px-5 py-8 md:px-8">
          <Music2 size={30} className="mx-auto mb-4 text-[#931f36]" />

          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#b88f3d] mb-3">
            24 November 2026
          </p>

          <h3 className="font-heading italic text-2xl md:text-4xl font-semibold text-[#931f36]">
            Mehendi & Sangeet
          </h3>

          <div className="my-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#931f36]/30" />
            <Heart size={10} fill="currentColor" className="text-[#931f36]" />
            <div className="h-px w-10 bg-[#931f36]/30" />
          </div>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base leading-relaxed">
            An evening of music, dance and vibrant Mehendi festivities as we
            come together to celebrate love, laughter and the joy of upcoming
            wedding celebrations.
          </p>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base mt-5">
            Shrestha&apos;s Residence
          </p>

          <p className="font-body text-[#931f36] text-sm md:text-lg mt-2 font-semibold">
            3:00 PM onwards
          </p>
          <video
            className="mx-auto h-auto w-full block object-contain rounded-lg mt-6"
            muted
            loop
            autoPlay
            playsInline
          >
            <source src="/video/mehendi.mp4" type="video/mp4" />
          </video>
        </div>

         {/* 25 November - Haldi */}
        <div className="text-center rounded-xl border border-[#b88f3d]/30 bg-[#b88f3d]/5 px-5 py-8 md:px-8">
          <Flower2 size={30} className="mx-auto mb-4 text-[#931f36]" />

          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#b88f3d] mb-3">
            25 November 2026
          </p>

          <h3 className="font-heading italic text-2xl md:text-4xl font-semibold text-[#931f36]">
            Haldi Ceremony
          </h3>

          <div className="my-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#931f36]/30" />
            <Heart size={10} fill="currentColor" className="text-[#931f36]" />
            <div className="h-px w-10 bg-[#931f36]/30" />
          </div>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base leading-relaxed">
            A joyful gathering of loved ones, filled with the warmth of Haldi, heartfelt blessings and beautiful moments as we prepare to celebrate the wedding.
          </p>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base mt-5">
           Bhuniya&apos;s Residence
          </p>

          <p className="font-body text-[#931f36] text-sm md:text-lg mt-2 font-semibold">
            10:00 AM onwards
          </p>
          <video
            className="mx-auto h-auto w-full block object-contain rounded-lg mt-6"
            muted
            loop
            autoPlay
            playsInline
          >
            <source src="/video/haldi.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 25 November - Family Get Together */}
        <div className="text-center rounded-xl border border-[#b88f3d]/30 bg-[#b88f3d]/5 px-5 py-8 md:px-8">
          <Gem size={30} className="mx-auto mb-4 text-[#931f36]" />

          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#b88f3d] mb-3">
            25 November 2026
          </p>

          <h3 className="font-heading italic text-2xl md:text-4xl font-semibold text-[#931f36]">
            Wedding
          </h3>

          <div className="my-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#931f36]/30" />
            <Heart size={10} fill="currentColor" className="text-[#931f36]" />
            <div className="h-px w-10 bg-[#931f36]/30" />
          </div>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base leading-relaxed">
            An intimate gathering of family and close friends to share laughter,
            love and happiness before the big celebration.
          </p>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base mt-5">
            Parliament Club, Kolkata - 700096
          </p>

          <p className="font-body text-[#931f36] text-sm md:text-lg mt-2 font-semibold">
            6:00 PM onwards
          </p>

          <video
            className="mx-auto h-auto w-full block object-contain rounded-lg mt-6"
            muted
            loop
            autoPlay
            playsInline
          >
            <source src="/video/wedding.mp4" type="video/mp4" />
          </video>
        </div>

        {/* 27 November - Wedding & Reception */}
        <div className="text-center rounded-xl border border-[#b88f3d]/50 bg-[#b88f3d]/10 px-5 py-8 md:px-8">
          <Sparkles size={30} className="mx-auto mb-4 text-[#931f36]" />

          <p className="font-body text-xs uppercase tracking-[0.25em] text-[#b88f3d] mb-3">
            27 November 2026
          </p>

          <h3 className="font-heading italic text-2xl md:text-4xl font-semibold text-[#931f36]">
            Wedding & Reception Celebration
          </h3>

          <div className="my-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#931f36]/30" />
            <Heart size={10} fill="currentColor" className="text-[#931f36]" />
            <div className="h-px w-10 bg-[#931f36]/30" />
          </div>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base leading-relaxed">
            Join us as we celebrate the beginning of our forever, surrounded by
            the love and blessings of our family and friends.
          </p>

          <p className="font-body text-[#3e3e3e] text-sm md:text-base mt-5">
            Usha Pally Milan Sangha Club, Kolkata - 700084
          </p>

          <p className="font-body text-[#931f36] text-sm md:text-lg mt-2 font-semibold">
            7:00 PM onwards
          </p>

          {/* Wedding Video */}
          <video
            className="mx-auto h-auto w-full block object-contain rounded-lg mt-6"
            muted
            loop
            autoPlay
            playsInline
          >
            <source src="/video/reception.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
};

export default Events;
