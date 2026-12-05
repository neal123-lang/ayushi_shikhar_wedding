
import React from "react";
import { Heart, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#4B1022] px-5 py-20 md:py-28">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C5A15C]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#C5A15C]/10 blur-3xl" />

      {/* Subtle Background Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(#D8B66A 0.7px, transparent 0.7px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Ornamental Frame */}
        <div className="relative border border-[#C5A15C]/50 p-3 md:p-5">
          <div className="border border-[#C5A15C]/25 px-5 py-14 text-center md:px-16 md:py-20">

            {/* Top Ornament */}
            <div className="mb-9 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#C5A15C]/60 md:w-24" />
              <Sparkles
                size={18}
                strokeWidth={1}
                className="text-[#D8B66A]"
              />
              <span className="h-px w-12 bg-[#C5A15C]/60 md:w-24" />
            </div>

            {/* Eyebrow */}
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.45em] text-[#D8B66A] md:text-[10px]">
              With Love & Gratitude
            </p>

            {/* Main Message */}
            <h2 className="mx-auto max-w-2xl font-calligraphy text-4xl leading-relaxed text-[#FFF8ED] md:text-6xl">
              We can&apos;t wait to celebrate with you!
            </h2>

            {/* Decorative Divider */}
            <div className="my-9 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#C5A15C]/50 md:w-16" />
              <Heart
                size={15}
                fill="#C5A15C"
                strokeWidth={1}
                className="text-[#C5A15C]"
              />
              <span className="h-px w-10 bg-[#C5A15C]/50 md:w-16" />
            </div>

            {/* Family Name */}
            <p className="font-calligraphy text-5xl tracking-wide text-[#D8B66A] md:text-7xl">
              Singh&apos;s
            </p>

            {/* Bottom Ornament */}
            <div className="mt-10 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#C5A15C]/40 md:w-14" />
              <span className="h-2 w-2 rotate-45 border border-[#D8B66A]" />
              <span className="h-px w-8 bg-[#C5A15C]/40 md:w-14" />
            </div>

            {/* Closing Note */}
            <p className="mt-8 text-[9px] uppercase tracking-[0.35em] text-[#FFF8ED]/55 md:text-[10px]">
              A Celebration of Love, Family & Forever
            </p>
          </div>

          {/* Corner Ornaments */}
          <span className="absolute left-1 top-1 h-7 w-7 border-l border-t border-[#D8B66A] md:left-2 md:top-2" />
          <span className="absolute right-1 top-1 h-7 w-7 border-r border-t border-[#D8B66A] md:right-2 md:top-2" />
          <span className="absolute bottom-1 left-1 h-7 w-7 border-b border-l border-[#D8B66A] md:bottom-2 md:left-2" />
          <span className="absolute bottom-1 right-1 h-7 w-7 border-b border-r border-[#D8B66A] md:bottom-2 md:right-2" />
        </div>

        {/* Footer Signature */}
        <div className="mt-9 text-center">
          <p className="text-[9px] uppercase tracking-[0.3em] text-[#D8B66A]/70">
            Made with
            <Heart
              size={10}
              fill="#C5A15C"
              className="mx-1 inline-block text-[#C5A15C]"
            />
            for a beautiful beginning
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
