import { Clock, Heart } from "lucide-react";
import React from "react";

const ProgramTimeline = () => {
  return (
    <div>
      <section className="relative overflow-hidden px-6 py-16 bg-[#FFF8F3] md:py-20">
        {/* Heading */}
        <div className="text-center">
          <Clock
            size={28}
            className="mx-auto mb-3 text-[#CB7D7D] text-[#CB7D7D]"
          />

          <h2 className="mb-2 font-calligraphy text-[#CB7D7D] text-4xl text-[#CB7D7D] md:text-5xl">
            Program Timeline
          </h2>

          {/* Divider */}
          <div className="my-6 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-[#CB7D7D]/30" />

            <Heart size={10} fill="currentColor" className="text-[#CB7D7D]" />

            <div className="h-px w-16 bg-[#CB7D7D]/30" />
          </div>
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-md">
          {/* Item 1 */}
          <div className="mb-6 flex gap-4 last:mb-0">
            <div className="flex flex-col items-center pt-1.5">
              <div className="h-3 w-3 rounded-full bg-[#CB7D7D] shadow-gold" />
              <div className="mt-1 w-px flex-1 bg-[#CB7D7D]/30" />
            </div>

            <div className="flex-1 pb-4">
              <p className="font-heading italic text-[#CB7D7D] text-lg font-semibold leading-tight ">
                Guest Arrival
              </p>

              <p className="font-body mt-1 text-sm text-[#000]">
                30 Jun 2026, 10:00 am
              </p>

              <p className="font-body mt-1 text-[#646464] whitespace-pre-wrap break-words text-sm leading-relaxed">
                We Warmly welcome you.. !
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="mb-6 flex gap-4 last:mb-0">
            <div className="flex flex-col items-center pt-1.5">
              <div className="h-3 w-3 rounded-full bg-[#CB7D7D] shadow-gold" />
              <div className="mt-1 w-px flex-1 bg-[#CB7D7D]/30" />
            </div>

            <div className="flex-1 pb-4">
              <p className="font-heading italic text-[#CB7D7D] text-lg font-semibold leading-tight text-[#CB7D7D]">
                Wedding Ceremony
              </p>

              <p className="font-body mt-1 text-sm text-[#000]">
                30 Jun 2026, 10:30 am
              </p>

              <p className="font-body mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#646464]">
                Your gracious presence is requested{" "}
                <span className="text-[#CB7D7D]">❤</span>
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="mb-6 flex gap-4 last:mb-0">
            <div className="flex flex-col items-center pt-1.5">
              <div className="h-3 w-3 rounded-full bg-[#CB7D7D] shadow-gold" />
            </div>

            <div className="flex-1 pb-4">
              <p className="font-heading italic text-[#CB7D7D] text-lg font-semibold leading-tight text-[#CB7D7D]">
                Reception
              </p>

              <p className="font-body mt-1 text-sm text-[#000]">
                2 Jul 2026, 7:30 pm
              </p>

              <p className="font-body mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-[#646464]">
                Your gracious presence is requested at the Reception at 7:30 PM
                onwards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramTimeline;
