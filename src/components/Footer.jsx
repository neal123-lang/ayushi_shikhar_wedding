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

        <p className="mb-4 font-calligraphy text-4xl leading-relaxed text-[#e25757] md:text-4xl">We can&apos;t wait to celebrate with you!</p>
       <p className="font-calligraphy text-5xl text-[#646464]">Bhuniya&apos;s & Shrestha&apos;s</p>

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
