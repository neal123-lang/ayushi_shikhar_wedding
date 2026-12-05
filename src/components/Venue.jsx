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
             Chokar Dhani, Raipur, India
          </p>

          <p className="font-body text-[#3e3e3e] md:text-xl">Kh No. 48/2, Near Agrasen Dham, Fundahar, Raipur, Chhattisgarh 492001</p>
        </div>

        <div className="mx-auto max-w-sm md:max-w-[80%] text-center mt-[-12px]">
        
       {/* <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.2641240910757!2d88.377877!3d22.456706800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0271bcad155555%3A0xdbbf760559b17e38!2sKalyan%20Parishad%20Playground!5e0!3m2!1sen!2sin!4v1793899600222!5m2!1sen!2sin"
        style={{ border: 0 , width: "100%", height: "400px" }}
       
      /> */}
     {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.233262340327!2d88.3743983!3d22.457867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0271a5249f1d81%3A0x8c62f5406f84bc47!2sUsha%20Pally%20Milon%20Sangha%20Club!5e0!3m2!1sen!2sin!4v1795067371153!5m2!1sen!2sin" style={{ border: 0 , width: "100%", height: "400px" }} allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"></iframe> */}

        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.1202595446557!2d81.6928430750864!3d21.22707928047209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28c3ce540a2d81%3A0xf7d4044a5ced8c7a!2sChokar%20Dhani%2C%20Raipur!5e0!3m2!1sen!2sin!4v1796315789220!5m2!1sen!2sin" style={{ border: 0 , width: "100%", height: "400px" }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
        </div>
      </section>
  )
}

export default Venue