"use client";

import { Clock, Heart, HouseHeart, PartyPopper } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function About_Couple() {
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
    // <section className="relative overflow-hidden bg-[#FFF8F3] px-6 py-16 md:py-20">
    //   <Heart
    //       size={28}
    //       className="mx-auto mb-3 text-[#931f36] text-[#931f36]"
    //     />
    //   <h2 className="mb-2 text-center font-calligraphy text-[#931f36] text-4xl text-[#931f36] md:text-5xl">
    //       Our Story
    //     </h2>
    //   {/* Divider */}
    //   <div className="my-6 flex items-center justify-center gap-3">
    //     <div className="h-px w-16 bg-[#931f36]/30" />

    //     <Heart
    //         size={10}
    //         fill="currentColor"
    //         className="text-[#931f36]"
    //       />

    //     <div className="h-px w-16 bg-[#931f36]/30" />
    //   </div>

    //   {/* Slider */}
    //   <div className="relative mx-auto h-[250px] w-full max-w-4xl overflow-hidden rounded-3xl shadow-2xl md:h-[500px]">

    //     {images.map((img, i) => (
    //       <div
    //         key={i}
    //         className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
    //           active === i
    //             ? "opacity-100 z-10"
    //             : "opacity-0 z-0"
    //         }`}
    //       >
    //         <Image
    //           src={img}
    //           alt={`Wedding ${i + 1}`}
    //           fill
    //           priority={i === 0}
    //           className="object-cover"
    //         />
    //       </div>
    //     ))}

    //     {/* Overlay */}
    //     {/* <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/30 via-black/10 to-transparent" /> */}

    //     {/* Dots */}
    //     <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-3">
    //       {images.map((_, i) => (
    //         <button
    //           key={i}
    //           onClick={() => setActive(i)}
    //           aria-label={`Go to slide ${i + 1}`}
    //           className={`cursor-pointer rounded-full transition-all duration-300 ${
    //             active === i
    //               ? "h-2 w-8 bg-[#931f36]"
    //               : "h-2 w-2 bg-white/50"
    //           }`}
    //         />
    //       ))}
    //     </div>
    //   </div>
    // </section>


    <>
    <section className="relative overflow-hidden bg-[#FFF8F3] px-6 py-16 md:py-20">
      {/* Section Header */}
      <div className="text-center mb-16">
        <HouseHeart size={28} className="mx-auto mb-3 text-[#931f36] " />
        <h2 className="mb-2 text-center font-calligraphy text-[#931f36] text-5xl text-[#931f36] md:text-7xl">
          Meet the Couple
        </h2>
        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#931f36]/30" />

          <Heart
            size={10}
            fill="currentColor"
            className="text-[#931f36]"
          />

          <div className="h-px w-16 bg-[#931f36]/30" />
        </div>
      </div>

      {/* Bride */}
      <div className="flex flex-col mt-[-22px] md:flex-row items-center gap-8 md:gap-12 mb-16 animate-fade-up">
        <div className="w-[100%] h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] shrink-0 rounded-[2.5rem] overflow-hidden shadow">
          <img
            src="/bride_1.jfif"
            alt="Roopa (Bride)"
            className="w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="text-center md:text-left">
          <span className="font-heading text-sm md:text-lg text-[#931f36] tracking-wider uppercase">
            The Bride
          </span>
          <h3 className="font-calligraphy text-5xl md:text-7xl text-[#931f36]  mt-1 mb-3">
            Riya
          </h3>
          <p className="font-body text-[#3e3e3e] text-md md:text-lg leading-relaxed max-w-xl italic">
            &quot;Riya is the creative and adventurous one, always ready for a new
            experience and currently pursuing her master&apos;s in the USA.&quot;
          </p>
        </div>
      </div>

      {/* Groom */}
      <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12 mb-16 animate-fade-up">
        <div className="w-full h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] shrink-0 rounded-[2.5rem] overflow-hidden shadow">
          <img
            src="/groom_1.jpg"
            alt="Anoop (Groom)"
            className="w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="text-center md:text-right">
          <span className="font-heading text-sm md:text-lg text-[#931f36] tracking-wider uppercase">
            The Groom
          </span>
          <h3 className="font-calligraphy text-5xl text-[#931f36] mt-1 mb-3 md:text-7xl">
            Rahul
          </h3>
          <p className="font-body text-[#3e3e3e] text-md md:text-lg leading-relaxed max-w-xl italic">
            &quot;Rahul is a software engineer, travel enthusiast, and the responsible
            planner of the duo — always armed with a plan, a backup plan, and a
            spreadsheet to track both!&quot;
          </p>
        </div>
      </div>

      {/* Quote Card */}
      <div className="mt-4 max-w-2xl mx-auto p-8 bg-sage-soft/30 border border-gold-soft rounded-3xl shadow-soft text-center relative animate-fade-up">
        <span className="absolute top-2 left-6 text-4xl text-gold-soft/20 font-heading leading-none select-none">
          &quot;
        </span>
        <p className="font-heading text-lg md:text-2xl text-[#931f36] leading-relaxed px-2 italic">
          She&apos;s all about spontaneity, he&apos;s all about strategy. She follows her
          heart, he trusts his mind. Between her &quot;Let&apos;s do it!&quot; and his &quot;Let&apos;s
          plan it!&quot;, they found their perfect match.
        </p>
        <span className="absolute bottom-2 right-6 text-4xl text-gold-soft/20 font-heading leading-none select-none">
          &quot;
        </span>
      </div>
    </section>

    

    </>
    

    

  );
}