import { Clock, Heart, Users } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#fdf0e8]">
      <div className="mx-auto max-w-lg text-center">
        {/* Top Decorative SVG */}
        <svg
          viewBox="0 0 400 40"
          className="mb-8 w-full text-[#931f36]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 20 Q50 5 100 20 Q150 35 200 20 Q250 5 300 20 Q350 35 400 20"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />

          <path
            d="M0 20 Q50 10 100 20 Q150 30 200 20 Q250 10 300 20 Q350 30 400 20"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.2"
          />

          <circle
            cx="50"
            cy="27.979959892832436"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="100"
            cy="21.12896006447894"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="150"
            cy="12.179759058679224"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="200"
            cy="17.764676014408593"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="250"
            cy="27.50399981419791"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="300"
            cy="23.296947881934052"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="350"
            cy="12.96243392022664"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
        </svg>

        {/* Main Text */}

        <Users size={28} className="mx-auto mb-3 text-[#931f36] " />
        {/* Heading */}
        <h2 className="mb-3 font-calligraphy text-5xl text-[#931f36] md:text-7xl">
          The Families
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#931f36]/30" />

          <Heart size={10} fill="currentColor" className="text-[#931f36]" />
          <div className="h-px w-16 bg-[#931f36]/30" />
        </div>
        <div className="bg-cream/80 backdrop-blur-sm border border-[#f7b7c4] rounded-2xl p-8 shadow-soft">
          <p className="font-heading text-sm md:text-xl text-[#931f36] tracking-widest">
            GROOM&apos;S FAMILY
          </p>
          <div className="my-4 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-gold-soft" />
            <span className="text-gold">❀</span>
            <span className="h-px w-8 bg-gold-soft" />
          </div>
          <p className="font-heading italic text-md md:text-xl text-[#931f36] mb-2">
            Awaiting your Gracious Presence
          </p>
          <p className="font-heading text-xl md:text-2xl text-[#000] my-1">
            Mr. Chandan Bhuniya
          </p>
          <p className="font-heading text-xl md:text-2xl text-[#000] my-1">
            Mrs. Chaitali Bhuniya
          </p>
        </div>

        <div className="bg-cream/80 backdrop-blur-sm border border-[#f7b7c4] rounded-2xl p-8 shadow-soft mt-6">
          <p className="font-heading text-sm md:text-xl text-[#931f36] tracking-widest">
            BRIDE&apos;S FAMILY
          </p>
          <div className="my-4 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-gold-soft" />
            <span className="text-gold">❀</span>
            <span className="h-px w-8 bg-gold-soft" />
          </div>
          <p className="font-heading italic text-md md:text-xl text-[#931f36] mb-2">
            Awaiting your Gracious Presence
          </p>
          <p className="font-heading text-xl md:text-2xl text-[#000] my-1">
            Mr. Deb Kumar Shrestha
          </p>
          <p className="font-heading text-xl md:text-2xl text-[#000] my-1">
            Mrs. Jharna Shrestha
          </p>
        </div>

        {/* Bottom Decorative SVG */}
        <svg
          viewBox="0 0 400 40"
          className="mt-8 w-full rotate-180 text-[#931f36]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 20 Q50 5 100 20 Q150 35 200 20 Q250 5 300 20 Q350 35 400 20"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.3"
          />

          <path
            d="M0 20 Q50 10 100 20 Q150 30 200 20 Q250 10 300 20 Q350 30 400 20"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.2"
          />

          <circle
            cx="50"
            cy="27.979959892832436"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="100"
            cy="21.12896006447894"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="150"
            cy="12.179759058679224"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="200"
            cy="17.764676014408593"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="250"
            cy="27.50399981419791"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="300"
            cy="23.296947881934052"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
          <circle
            cx="350"
            cy="12.96243392022664"
            r="2"
            fill="currentColor"
            opacity="0.25"
          />
        </svg>
      </div>
    </section>
  );
};

export default Footer;
