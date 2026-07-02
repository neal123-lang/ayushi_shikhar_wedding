"use client";

import React, { useEffect, useState } from "react";

import { Mail, Sparkles, Plane, Heart } from "lucide-react";
import Image from "next/image";

const timelineEvents = [
  {
    id: 1,
    icon: <Mail className="h-4 w-4 text-gold" />,
    side: "left",
    title: "💌 Where It All Began",
    description:
      "A simple Facebook message started a story we never saw coming.",
    card: (
      <div className="w-full max-w-sm ml-auto bg-neutral-50 rounded-2xl border border-blue-500/20 shadow-soft overflow-hidden text-left">
        <div className="bg-blue-50/70 px-4 py-3 border-b border-blue-500/10 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-blue-400 bg-white">
            <img
              src="/assets/11-Cm9yiQRk.png"
              alt="Anoop avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-heading text-sm font-semibold text-blue-600">
              Rahul
            </p>
            <p className="text-[10px] text-blue-500/80 tracking-wide font-body">
              Active on Messenger
            </p>
          </div>
        </div>
        <div className="p-4 space-y-3 text-sm font-body flex flex-col">
          <div className="self-start max-w-[80%] bg-[#f0f2f5] rounded-2xl rounded-tl-none px-3.5 py-2 text-neutral-800 leading-relaxed">
            Hello 😊
          </div>
          <div className="self-end max-w-[80%] bg-[#0084FF] text-white rounded-2xl rounded-tr-none px-3.5 py-2 text-right shadow-sm leading-relaxed">
            Hi
          </div>
        </div>
        <div className="px-4 py-2 bg-blue-50/30 text-center text-[12px] text-blue-500 font-heading italic border-t border-blue-500/10">
          And the conversation turned into a lifetime...
        </div>
      </div>
    ),
  },
  {
    id: 2,
    icon: <Sparkles className="h-4 w-4 text-gold" />,
    side: "right",
    title: "❤️ Building Our Story",
    description:
      "Over the next 2.5 years in India, friendship turned into love, and moments turned into memories.",
  },
  {
    id: 3,
    icon: <Plane className="h-4 w-4 text-gold" />,
    side: "left",
    title: "✈️ Across Oceans",
    description:
      "When Riya moved to the USA for her Master's, distance became part of our journey for the next 1.5 years, but so did patience, trust, and commitment.",
  },
  {
    id: 4,
    icon: <Heart className="h-4 w-4 fill-gold text-gold" />,
    side: "right",
    title: "💍 Our Forever",
    description:
      "Through every high and low, we chose each other. And now, we're ready to begin our forever.",
  },
];

const TimelineItem = ({ icon, side, title, description, card }) => {
  const isLeft = side === "left";

  return (
    <div
      className={`relative flex flex-col md:flex-row items-start md:justify-between ${
        !isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Icon dot */}
      <div className="absolute -left-12.5 md:left-1/2 top-1 md:-translate-x-1/2 w-9 h-9 rounded-full bg-white/80 border-2 border-gold-soft flex items-center justify-center shadow-sm z-10">
        {icon}
      </div>

      {/* Content */}
      <div
        className={`w-full md:w-[45%] animate-fade-up ${
          isLeft ? "md:text-right pr-0 md:pr-8" : "pl-0 md:pl-8"
        }`}
      >
        <h4 className="font-heading text-xl md:text-3xl text-[#931f36] mt-1 mb-2">
          {title}
        </h4>
        <p className="font-body text-sm md:text-lg text-[#3e3e3e] leading-relaxed mb-4">
          {description}
        </p>
        {card && card}
      </div>

      {/* Spacer */}
      <div className="hidden md:block w-[45%]" />
    </div>
  );
};



  

const Journey = () => {
    const [active, setActive] = useState(0);
 const images = [
    "/story_1.jpeg",
    "/story_2.jpeg",
    "/story_3.jpeg",
    "/story_4.jpeg",
  ];
  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);
  return (
    <section className="relative overflow-hidden bg-[#FFF8F3] px-6 pb-16 md:py-20">
      {/* Section Header */}
      <div className="text-center mb-8">
        <h2 className="mb-1 text-center font-calligraphy text-[#931f36] text-5xl md:text-7xl">
          Our Love Story
        </h2>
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
      <div className="relative border-l-2 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:h-full md:before:w-0.5 md:before:-translate-x-1/2 md:before:bg-gold-soft/50 pl-8 md:pl-0 space-y-16">
        {timelineEvents.map((event) => (
          <TimelineItem key={event.id} {...event} />
        ))}
      </div>


       {/* Slider */}
   {/* <div className="relative mx-auto h-[250px] w-full max-w-4xl mt-6 overflow-hidden rounded-3xl shadow-2xl md:h-[500px]">

        {/* {images.map((img, i) => (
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
         ))} */}

         {/* Overlay */}
         {/* <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/30 via-black/10 to-transparent" /> */}

         {/* Dots */}
         {/* <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 gap-3">
           {images.map((_, i) => (
             <button
               key={i}
               onClick={() => setActive(i)}
               aria-label={`Go to slide ${i + 1}`}
               className={`cursor-pointer rounded-full transition-all duration-300 ${
                 active === i
                   ? "h-2 w-8 bg-[#931f36]"
                   : "h-2 w-2 bg-white/50"
               }`}
             />
           ))}
         </div> 
       </div> */}
    </section>
  );
};

export default Journey;
