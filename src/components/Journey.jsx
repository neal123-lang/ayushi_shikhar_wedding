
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
    if (galleryImages.length === 0) return;
    setActiveImage((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    if (galleryImages.length === 0) return;
    setActiveImage(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF8ED] px-5 py-16 md:px-8 md:py-28">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute left-[8%] top-[12%] text-3xl text-[#C5A15C]/30">
          ✦
        </span>

        <span className="absolute right-[10%] top-[20%] text-2xl text-[#C5A15C]/40">
          ✧
        </span>

        <span className="absolute bottom-[15%] left-[12%] text-2xl text-[#C5A15C]/30">
          ✧
        </span>

        <span className="absolute bottom-[18%] right-[12%] text-3xl text-[#C5A15C]/30">
          ✦
        </span>

        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D8B66A]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">

          <Sparkles
            size={23}
            className="mx-auto mb-5 text-[#C5A15C]"
          />

          <p className="mb-4 font-body text-xs uppercase tracking-[0.4em] text-[#A17B3C]">
            Since 2024
          </p>

          <h2 className="font-calligraphy text-5xl text-[#64172D] md:text-7xl">
            Our Journey
          </h2>

          <div className="my-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-[#C5A15C]/60" />

            <Heart
              size={15}
              fill="currentColor"
              className="text-[#8E263E]"
            />

            <div className="h-px w-16 bg-[#C5A15C]/60" />
          </div>

          <p className="mx-auto max-w-xl font-body text-sm leading-relaxed text-[#66534F] md:text-base">
            Different cultures, one neighbourhood, one beautiful story.
            More than two years of love, memories and choosing each other
            through every high and low.
          </p>

        </div>

        {/* Main Image Carousel */}
        <div className="relative">

          <div className="relative overflow-hidden rounded-2xl border border-[#C5A15C]/60 bg-[#E8D5A3] p-2 shadow-[0_25px_70px_rgba(75,16,34,0.15)] md:p-3">

            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#64172D] sm:aspect-[4/3] md:aspect-[16/8]">

              {galleryImages.length > 0 ? (
                galleryImages.map((image, index) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                      activeImage === index
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-105 opacity-0"
                    }`}
                  />
                ))
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#64172D] via-[#8E263E] to-[#4B1022] px-6 text-center">
                  <Camera
                    size={42}
                    strokeWidth={1}
                    className="mb-5 text-[#D8B66A]"
                  />

                  <p className="font-calligraphy text-3xl text-[#FFF8ED] md:text-5xl">
                    Our Beautiful Memories
                  </p>

                  <p className="mt-3 font-body text-[10px] tracking-[0.3em] text-[#E8D5A3]">
                    A LOVE STORY SINCE 2024
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="h-px w-10 bg-[#C5A15C]/70" />
                    <Heart
                      size={15}
                      fill="currentColor"
                      className="text-[#D8B66A]"
                    />
                    <div className="h-px w-10 bg-[#C5A15C]/70" />
                  </div>
                </div>
              )}

              {/* Image Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260b12]/75 via-transparent to-transparent" />

              {/* Image Border */}
              <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#FFF0C2]/40 md:inset-6" />

              {/* Caption */}
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                <p className="font-body text-[10px] uppercase tracking-[0.35em] text-[#E8D5A3] md:text-xs">
                  A Love Story Since 2024
                </p>

                <h3 className="mt-3 font-calligraphy text-4xl text-white md:text-7xl">
                  Ayushi & Shikhar
                </h3>
              </div>

              {/* Previous */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D5A3]/60 bg-[#64172D]/60 text-[#FFF8ED] backdrop-blur-md transition duration-300 hover:border-[#D8B66A] hover:bg-[#8E263E] md:left-5 md:h-12 md:w-12"
                >
                  <ChevronLeft size={24} />
                </button>
              )}

              {/* Next */}
              {galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D5A3]/60 bg-[#64172D]/60 text-[#FFF8ED] backdrop-blur-md transition duration-300 hover:border-[#D8B66A] hover:bg-[#8E263E] md:right-5 md:h-12 md:w-12"
                >
                  <ChevronRight size={24} />
                </button>
              )}

              {/* Counter */}
              {galleryImages.length > 0 && (
                <div className="absolute bottom-5 right-5 rounded-full border border-[#E8D5A3]/30 bg-[#64172D]/60 px-4 py-2 text-xs tracking-widest text-[#FFF8ED] backdrop-blur-md">
                  {String(activeImage + 1).padStart(2, "0")} /{" "}
                  {String(galleryImages.length).padStart(2, "0")}
                </div>
              )}

            </div>
          </div>

          {/* Thumbnail Carousel */}
          {/*
          <div className="mt-5 flex gap-3 overflow-x-auto pb-3">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`View photograph ${index + 1}`}
                aria-pressed={activeImage === index}
                className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 md:h-24 md:w-32 ${
                  activeImage === index
                    ? "border-[#8E263E] opacity-100"
                    : "border-[#C5A15C]/40 opacity-60 hover:opacity-100"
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
          </div>
          */}

        </div>

        {/* Our Story */}

        {/* Minimal Closing */}
        {/*
        <div className="mt-24 text-center">

          <div className="mb-5 flex items-center justify-center gap-4">
            <div className="h-px w-14 bg-[#C5A15C]/60" />

            <Heart
              size={19}
              fill="currentColor"
              className="text-[#8E263E]"
            />

            <div className="h-px w-14 bg-[#C5A15C]/60" />
          </div>

          <h3 className="font-calligraphy text-4xl text-[#64172D] md:text-6xl">
            And Now, Forever Begins...
          </h3>

          <p className="mt-4 font-body text-xs tracking-wider text-[#A17B3C] md:text-sm">
            8+ YEARS OF TOGETHERNESS. A LIFETIME TO GO.
          </p>

        </div>
        */}

      </div>
    </section>
  );
};

export default Journey;
