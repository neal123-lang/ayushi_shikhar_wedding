"use client";

import { useEffect, useRef, useState } from "react";

const PETAL_COUNT = 8;

const randomBetween = (min, max) => Math.random() * (max - min) + min;

const createPetal = () => ({
  id: Math.random(),
  left: randomBetween(0, 100),         // vw
  size: randomBetween(12, 22),          // px
  duration: randomBetween(14, 22),       // seconds to fall
  delay: randomBetween(0, 12),          // seconds before start
  sway: randomBetween(30, 80),          // px left-right sway
  rotate: randomBetween(0, 360),        // initial rotation
  opacity: randomBetween(0.6, 1),
});

export default function RosePetals() {
    const [petals, setPetals] = useState([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPetals(Array.from({ length: PETAL_COUNT }, (_, i) => createPetal(i)));
  }, []);

  
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute top-[-40px]"
            style={{
              left: `${petal.left}vw`,
              animation: `petalFall ${petal.duration}s ${petal.delay}s linear infinite`,
              fontSize: `${petal.size}px`,
              opacity: petal.opacity,
              transform: `rotate(${petal.rotate}deg)`,
            }}
          >
            🌹 🌸
          </div>
        ))}
      </div>

      <style>{`
        @keyframes petalFall {
          0% {
            transform: translateY(-40px) translateX(0px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) translateX(var(--sway, 50px)) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}