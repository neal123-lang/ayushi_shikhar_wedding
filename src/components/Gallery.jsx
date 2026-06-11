"use client";

import { Heart, PartyPopper } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Gallery() {
  const images = [
    "/story_1.jpeg",
    "/story_2.jpeg",
    "/story_3.jpeg",
    "/story_4.jpeg",
  ];

  const [active, setActive] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative overflow-hidden bg-[#FFF8F3] px-6 py-16 md:py-20">
      <Heart
          size={28}
          className="mx-auto mb-3 text-[#af4a4a] text-[#af4a4a]"
        />
      <h2 className="mb-2 text-center font-calligraphy text-[#af4a4a] text-4xl text-[#af4a4a] md:text-5xl">
          Our Story
        </h2>
      {/* Divider */}
      <div className="my-6 flex items-center justify-center gap-3">
        <div className="h-px w-16 bg-[#af4a4a]/30" />

        <Heart
            size={10}
            fill="currentColor"
            className="text-[#af4a4a]"
          />

        <div className="h-px w-16 bg-[#af4a4a]/30" />
      </div>

      {/* Slider */}
      <div className="relative mx-auto h-[250px] w-full max-w-4xl overflow-hidden rounded-3xl shadow-2xl md:h-[500px]">

        {images.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              active === i
                ? "opacity-100 z-10"
                : "opacity-0 z-0"
            }`}
          >
            <Image
              src={img}
              alt={`Wedding ${i + 1}`}
              fill
              priority={i === 0}
              className="object-cover"
            />
          </div>
        ))}

        {/* Overlay */}
        {/* <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/30 via-black/10 to-transparent" /> */}

        {/* Dots */}
        <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`cursor-pointer rounded-full transition-all duration-300 ${
                active === i
                  ? "h-2 w-8 bg-[#af4a4a]"
                  : "h-2 w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}