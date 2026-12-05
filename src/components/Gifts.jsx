
import { Gift, Heart, Sparkles } from "lucide-react";

const Gifts = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8ED] px-5 py-20 md:px-8 md:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#C5A15C]/[0.07] blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#64172D]/[0.05] blur-3xl" />

        <div className="absolute left-5 top-5 h-16 w-16 border-l border-t border-[#C5A15C]/35 md:left-10 md:top-10 md:h-24 md:w-24" />
        <div className="absolute right-5 top-5 h-16 w-16 border-r border-t border-[#C5A15C]/35 md:right-10 md:top-10 md:h-24 md:w-24" />
        <div className="absolute bottom-5 left-5 h-16 w-16 border-b border-l border-[#C5A15C]/35 md:bottom-10 md:left-10 md:h-24 md:w-24" />
        <div className="absolute bottom-5 right-5 h-16 w-16 border-b border-r border-[#C5A15C]/35 md:bottom-10 md:right-10 md:h-24 md:w-24" />
      </div>

      <div className="relative mx-auto max-w-3xl">

        {/* Gift card */}
        <div className="relative border border-[#C5A15C]/50 bg-[#FFFDF8] p-2 shadow-[0_20px_65px_rgba(75,16,34,0.08)] md:p-3">

          <div className="relative border border-[#C5A15C]/30 px-6 py-12 text-center md:px-16 md:py-16">

            {/* Top ornament */}
            <div className="mb-7 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />
              <Sparkles size={16} className="text-[#A47D38]" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
            </div>

            {/* Gift icon */}
            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#C5A15C]/50 bg-gradient-to-br from-[#FFF8ED] to-[#F0E3CB] shadow-[0_8px_25px_rgba(100,23,45,0.08)]">
              <Gift
                size={33}
                strokeWidth={1.3}
                className="text-[#64172D]"
              />
            </div>

            {/* Heading */}
            <p className="mb-3 font-body text-[9px] font-semibold uppercase tracking-[0.4em] text-[#A47D38]">
              A Note from Our Hearts
            </p>

            <h2 className="font-calligraphy text-5xl text-[#64172D] md:text-7xl">
              Gifts
            </h2>

            {/* Divider */}
            <div className="my-7 flex items-center justify-center gap-4">
              <div className="h-px w-14 bg-[#C5A15C]/50" />
              <Heart
                size={13}
                fill="currentColor"
                className="text-[#8E263E]"
              />
              <div className="h-px w-14 bg-[#C5A15C]/50" />
            </div>

            {/* Message */}
            <p className="mx-auto max-w-lg font-heading text-base italic leading-8 text-[#705C53] md:text-lg md:leading-9">
              Your love, blessings, and presence are the greatest gifts
              we could ever ask for. Having you with us on our special
              day means more than words can express.
            </p>

            {/* Closing note */}
            <div className="mt-9">
              <p className="font-calligraphy text-3xl text-[#8E263E] md:text-4xl">
                Your blessings are our treasure
              </p>
            </div>

            {/* Bottom ornament */}
            <div className="mt-9 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C5A15C]" />
              <Sparkles size={13} className="text-[#A47D38]" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C5A15C]" />
            </div>

          </div>
        </div>

       

      </div>
    </section>
  );
};

export default Gifts;
