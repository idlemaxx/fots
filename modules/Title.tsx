"use client";

import { useEffect, useState } from "react";
import { NEON } from "@/hooks/drawTitles";

export default function Title({ className = "" }: { className?: string }) {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setBeat((now) => now + 1), 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={className}>
      {"FOTS".split("").map((letter, index) => (
        <span key={index} className="flex relative justify-center w-[0.8em]" style={{ color: NEON[(index * 2 + beat) % NEON.length] }}>
          {letter}
        </span>
      ))}
    </div>
  );
}
