import { Heart, Mail, Users } from 'lucide-react'
import React from 'react'

const Form = () => {
  return (
    <section className="relative overflow-hidden px-6 py-16 bg-[#fdf0e8] md:py-20">
        {/* Left Decorative SVG */}
        <svg
          viewBox="0 0 100 100"
          className="absolute bottom-4 left-4 h-16 w-16 -scale-y-100 text-[#931f36] opacity-20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 5C5 5 20 10 30 25C40 40 35 55 25 60C15 65 10 55 15 45C20 35 35 30 45 35C55 40 50 55 40 60"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M10 2C10 2 25 8 32 20C39 32 36 42 30 46"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.3"
          />
          <circle cx="30" cy="25" r="2" fill="currentColor" opacity="0.4" />
          <circle cx="25" cy="60" r="1.5" fill="currentColor" opacity="0.3" />
          <circle cx="45" cy="35" r="1.5" fill="currentColor" opacity="0.3" />
        </svg>

        {/* Right Decorative SVG */}
        <svg
          viewBox="0 0 100 100"
          className="absolute bottom-4 right-4 h-16 w-16 -scale-x-100 -scale-y-100 text-[#931f36] opacity-20"
          fill="none"
        >
          <path
            d="M5 5C5 5 20 10 30 25C40 40 35 55 25 60C15 65 10 55 15 45C20 35 35 30 45 35C55 40 50 55 40 60"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M10 2C10 2 25 8 32 20C39 32 36 42 30 46"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.3"
          />
          <circle cx="30" cy="25" r="2" fill="currentColor" opacity="0.4" />
          <circle cx="25" cy="60" r="1.5" fill="currentColor" opacity="0.3" />
          <circle cx="45" cy="35" r="1.5" fill="currentColor" opacity="0.3" />
        </svg>

        {/* Header */}
        <Mail size={28} className="mx-auto mb-3 text-[#931f36] " />

        <h2 className="mb-3 text-center font-calligraphy text-5xl text-[#931f36] md:text-7xl">
          Send a Message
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

        {/* Form */}
        <form className="mx-auto max-w-md space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <label className="font-body text-sm md:text-xl font-medium text-[#000]">Your Name</label>

            <input
              required
              placeholder="Your full name"
              className="flex mt-2 h-10 md:h-12 w-full rounded-md border border-input border-[#d8d8d8] text-[#3e3e3e] bg-background px-3 py-2 text-base placeholder:text-[#3e3e3e] focus-visible:outline-none  md:text-lg"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="font-body text-sm md:text-xl font-medium text-[#000]">Phone Number</label>

            <input
              type="number"
              required
              placeholder="Your phone number"
              className="flex mt-2 h-10 md:h-12 w-full rounded-md border border-input border-[#d8d8d8] text-[#3e3e3e] bg-background px-3 py-2 text-base placeholder:text-[#3e3e3e] focus-visible:outline-none md:text-lg"
            />
          </div>

          
          {/* Attendance */}
<div className="space-y-3">
  <label className="font-body flex items-center gap-2 text-sm md:text-xl font-medium text-[#000]">
    <Users size={14} />
    Events You&apos;ll Attend
  </label>

  <div className="grid grid-cols-2 gap-3">
    
    {[
      "Mehndi",
      "Mayra ",
      "Tilak Sangeet",
      "Haldi ",
      "Sehra Band",
      "Baraat ",
      "Varmala  ",
      "Mandap / Byaah ",
      "Reception  ",
    ].map((event) => (
      <label
        key={event}
        className="font-body flex cursor-pointer items-center gap-2 rounded-md border border-[#d8d8d8] bg-white px-3 py-2 text-sm md:text-lg text-[#3e3e3e] transition hover:border-[#931f36]"
      >
        <input
          type="checkbox"
          value={event}
          className="accent-[#931f36]"
        />
        {event}
      </label>
    ))}
  </div>
</div>

          {/* Message */}
          <div className="space-y-2">
            <label className="font-body text-sm md:text-xl font-medium text-[#000]">
              Your Message
            </label>

            <textarea
              rows={3}
              required
              placeholder="Write your wishes..."
              className="flex mt-2  min-h-[80px] w-full rounded-md border border-input border-[#d8d8d8] bg-background px-3 py-2 text-sm md:text-lg placeholder:text-[#3e3e3e] text-[#3e3e3e] focus-visible:outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="font-body inline-flex h-10 md:h-12 w-full items-center justify-center gap-2 rounded-md bg-[#931f36] px-4 py-2 text-sm font-medium md:text-xl text-white shadow-gold transition-colors hover:bg-[#931f36]/90 hover:opacity-90"
          >
            Send Message
          </button>
        </form>
      </section>
  )
}

export default Form