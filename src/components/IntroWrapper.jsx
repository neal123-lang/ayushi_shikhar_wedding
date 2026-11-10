
"use client";

import { useState } from "react";
import IntroVideo from "./IntroVideo";

export default function IntroWrapper({ children }) {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="min-h-screen">
      {!introDone ? (
        <IntroVideo
          onComplete={() => setIntroDone(true)}
        />
      ) : (
        <div className="animate-fade-up">
          {children}
        </div>
      )}
    </div>
  );
}
