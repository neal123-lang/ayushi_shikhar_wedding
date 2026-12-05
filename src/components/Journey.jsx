
"use client";

import React, { useState } from "react";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Camera,
} from "lucide-react";

const galleryImages = [
  // { src: "/images/gallery-1.jpeg", alt: "Our journey together" },
  // { src: "/images/gallery-2.jpeg", alt: "A beautiful memory" },
  // { src: "/images/gallery-3.jpeg", alt: "Together forever" },
  // { src: "/images/gallery-4.jpeg", alt: "A special moment" },
  // { src: "/images/gallery-5.jpeg", alt: "Our favourite memory" },
  // { src: "/images/gallery-6.jpeg", alt: "Celebrating love" },
];

const Journey = () => {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setActiveImage(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#fff8f3] px-5 py-16 md:px-8 md:py-28">

      {/* Decorative Background */}
     

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <Sparkles
            size={23}
            className="mx-auto mb-5 text-[#b88f3d]"
          />

          <p className="font-body text-xs uppercase tracking-[0.4em] text-[#b88f3d] mb-4">
            Since 2024
          </p>

          <h2 className="font-calligraphy text-5xl md:text-7xl text-[#931f36]">
            Our Journey
          </h2>

          <div className="my-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[#b88f3d]/50" />
            <Heart size={15} fill="currentColor" className="text-[#931f36]" />
            <div className="h-px w-16 bg-[#b88f3d]/50" />
          </div>

          <p className="max-w-xl mx-auto font-body text-sm md:text-base leading-relaxed text-[#66534f]">
            Different cultures, one neighbourhood, one beautiful story.
            More than two years of love, memories and choosing each other
            through every high and low.
          </p>

        </div>

        {/* Main Image Carousel */}
        <div className="relative">

          <div className="relative overflow-hidden rounded-2xl border border-[#b88f3d]/50 bg-[#ead9c9] p-2 md:p-3 shadow-[0_25px_70px_rgba(75,35,35,0.14)]">

            <div className="relative aspect-[4/5] sm:aspect-[4/3] md:aspect-[16/8] overflow-hidden rounded-xl">

              {galleryImages.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    activeImage === index
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105 pointer-events-none"
                  }`}
                />
              ))}

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#260b12]/70 via-transparent to-transparent pointer-events-none" />

              {/* Image Border */}
              <div className="absolute inset-3 md:inset-6 rounded-lg border border-white/30 pointer-events-none" />

              {/* Caption */}
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                <p className="font-body text-[10px] md:text-xs uppercase tracking-[0.35em] text-[#f2d59b]">
                  A Love Story Since 2024
                </p>

                <h3 className="font-calligraphy text-4xl md:text-7xl text-white mt-3">
                  Ayushi & Shikhar
                </h3>
              </div>

              {/* Previous */}
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous image"
                className="absolute left-0 top-1/2 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-md transition hover:bg-[#931f36]"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next */}
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-0 top-1/2 -translate-y-1/2 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-white/50 bg-black/25 text-white backdrop-blur-md transition hover:bg-[#931f36]"
              >
                <ChevronRight size={24} />
              </button>

              {/* Counter */}
              <div className="absolute right-7 bottom-7 rounded-full bg-black/30 px-4 py-2 text-xs tracking-widest text-white backdrop-blur-md">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </div>

            </div>
          </div>

          {/* Thumbnail Carousel */}
          {/* <div className="mt-5 flex gap-3 overflow-x-auto pb-3">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`View photograph ${index + 1}`}
                aria-pressed={activeImage === index}
                className={`relative h-20 w-24 md:h-24 md:w-32 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                  activeImage === index
                    ? "border-[#931f36] opacity-100"
                    : "border-[#b88f3d]/30 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div> */}

        </div>

        {/* Our Story */}
        

        {/* Minimal Closing */}
        {/* <div className="mt-24 text-center">

          <div className="flex justify-center items-center gap-4 mb-5">
            <div className="h-px w-14 bg-[#b88f3d]/50" />
            <Heart size={19} fill="currentColor" className="text-[#931f36]" />
            <div className="h-px w-14 bg-[#b88f3d]/50" />
          </div>

          <h3 className="font-calligraphy text-4xl md:text-6xl text-[#931f36]">
            And Now, Forever Begins...
          </h3>

          <p className="font-body text-xs md:text-sm tracking-wider text-[#8b7770] mt-4">
            8+ YEARS OF TOGETHERNESS. A LIFETIME TO GO.
          </p>

        </div> */}

      </div>
    </section>
  );
};

export default Journey;
