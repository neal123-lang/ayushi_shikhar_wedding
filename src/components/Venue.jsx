import { Heart, Link, MapPin } from 'lucide-react'
import React from 'react'

const Venue = () => {
  return (
     <section className="relative overflow-hidden px-6 py-16 md:py-20 bg-[#FFF8F3]">
        {/* Header */}
        <MapPin
          size={28}
          className="mx-auto mb-4 text-[#931f36]"
        />

        <h2 className="mb-2 text-center font-calligraphy text-[#931f36] text-5xl md:text-7xl">
          Venue
        </h2>

        {/* Divider */}
        <div className="my-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#931f36]/30" />

          <Heart size={10} fill="currentColor" className="text-[#931f36]" />

          <div className="h-px w-16 bg-[#931f36]/30" />
        </div>

        {/* Address */}
        <div className="mb-8 text-center">
          <p className="font-heading italic mb-2 text-2xl md:text-3xl text-[#931f36] font-semibold">
            The Victorian Palace
          </p>

          <p className="font-body text-[#3e3e3e] md:text-xl">Nangli Rd, Delhi, 110036</p>
        </div>

        <div className="mx-auto max-w-sm md:max-w-[80%] text-center mt-[-12px]">
        
       <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3497.1681574559902!2d77.14135617534102!3d28.77424327558756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d00f4901b8b43%3A0x226b618ee2b9264f!2sThe%20Victorian%20Palace%2C%20Banquet%20Hall%2C%20North%20Delhi!5e0!3m2!1sen!2sin!4v1782461816630!5m2!1sen!2sin"
        style={{ border: 0 , width: "100%", height: "400px" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
        </div>
      </section>
  )
}

export default Venue