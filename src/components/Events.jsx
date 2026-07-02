import { Heart, PartyPopper } from "lucide-react";
import React from "react";

const Events = () => {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#fdf0e8]">
      {/* Header */}
      <PartyPopper size={28} className="mx-auto mb-3 text-[#931f36]" />

      <h2 className="mb-2 text-center font-calligraphy text-[#931f36] text-5xl md:text-7xl">
        Wedding Events
      </h2>

      {/* Divider */}
      <div className="my-6 flex items-center justify-center gap-3">
        <div className="h-px w-16 bg-[#931f36]/30" />

        <Heart size={10} fill="currentColor" className="text-[#931f36]" />

        <div className="h-px w-16 bg-[#931f36]/30" />
      </div>

      {/* Events */}
      <div className="w-full overflow-hidden rounded-lg">
        {/* Mehendi */}
        <div className="py-4 text-center">
          <p className="font-heading italic text-2xl md:text-4xl font-semibold leading-tight text-[#931f36] whitespace-pre-wrap wrap-break-word">
            Mehendi & Mayra
          </p>
          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            Big Lawn Beside Pool
          </p>
          <p className="font-body md:text-xl text-[#931f36] mt-1">
            9th Dec 2026
          </p>
          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            11:00 AM onwards
          </p>

          <>
            <video
              className="mx-auto h-auto w-full block object-contain rounded-lg mt-4"
              muted
              loop
              autoPlay
              playsInline
            >
              <source src="/video/mehendi.mp4" type="video/mp4" />
            </video>
          </>
        </div>
        {/* sangeet */}
        <div className="py-4 text-center">
          <p className="font-heading italic text-2xl md:text-4xl font-semibold leading-tight text-[#931f36] whitespace-pre-wrap wrap-break-word">
            Sangeet
          </p>
          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            Rai Banquet
          </p>
          <p className="font-body md:text-xl text-[#931f36] mt-1">
            9th Dec 2026
          </p>
          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            7:00 PM onwards
          </p>

          <>
            <video
              className="mx-auto h-auto w-full block object-contain rounded-lg mt-4"
              muted
              loop
              autoPlay
              playsInline
            >
              <source src="/video/sangeet.mp4" type="video/mp4" />
            </video>
          </>
        </div>

        {/* Haldi */}
        <div className="py-4 text-center">
          <p className="font-heading italic text-2xl md:text-4xl font-semibold leading-tight text-[#931f36] whitespace-pre-wrap wrap-break-word">
            Haldi & Carnival
          </p>

          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">Pool Side</p>
          <p className="font-body md:text-xl text-[#931f36] mt-1">
            10th Dec 2026
          </p>
          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            10:00 AM onwards
          </p>

          <>
            <video
              className="mx-auto h-auto w-full block object-contain rounded-lg mt-4"
              muted
              loop
              autoPlay
              playsInline
            >
              <source src="/video/haldi.mp4" type="video/mp4" />
            </video>
          </>
        </div>

        {/* wedding */}
        <div className="py-4 text-center">
          <p className="font-heading italic text-2xl md:text-4xl font-semibold leading-tight text-[#931f36] whitespace-pre-wrap wrap-break-word">
            Wedding
          </p>

          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            Rai Banquet & Lawn
          </p>
          <p className="font-body md:text-xl  text-[#931f36] mt-1">
            10th Dec 2026
          </p>
          <p className="font-body md:text-xl text-[#3e3e3e] mt-1">
            7:00 PM onwards
          </p>

          <>
            <video
              className="mx-auto h-auto w-full block object-contain rounded-lg mt-4"
              muted
              loop
              autoPlay
              playsInline
            >
              <source src="/video/wedding.mp4" type="video/mp4" />
            </video>
          </>
        </div>
      </div>
    </section>
  );
};

export default Events;
