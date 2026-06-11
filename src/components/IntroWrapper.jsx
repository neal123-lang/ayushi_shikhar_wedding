// components/IntroWrapper.jsx
"use client";
import { useState, useEffect } from "react";
import IntroVideo from "./IntroVideo";

export default function IntroWrapper({ children }) {
  const [introDone, setIntroDone] = useState(false);
//   const [mounted, setMounted] = useState(false);

  // Wait for client mount before rendering — fixes iOS blank screen
//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     setMounted(true);
//   }, []);

//   if (!mounted) return <>{children}</>;



  return (
    <>
      {children}

      {!introDone && <IntroVideo onComplete={() => setIntroDone(true)} />}
    </>
  );
}
