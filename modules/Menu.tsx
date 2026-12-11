"use client";

import { useEffect, useRef, useState } from "react";
import type { Choice } from "@/types/menu";
import { drawWindow } from "@/hooks/drawWindow";
import { glove } from "@/hooks/glove";

const FADE = "linear-gradient(to right, #000 55%, transparent 100%)";

export default function Menu({ choices, pick, className = "" }: { choices: Choice[]; pick: (key: string) => void; className?: string }) {
  const [at, setAt] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLCanvasElement>(null);
  const hand = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown") setAt((now) => (now + 1) % choices.length);
      if (event.key === "ArrowUp") setAt((now) => (now + choices.length - 1) % choices.length);
      if (event.key === "Enter") {
        const choice = choices[at];
        if (choice.off) return;
        if (choice.href) window.open(choice.href, "_blank", "noopener");
        else pick(choice.key);
      }
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [at, choices, pick]);

  useEffect(() => {
    const canvas = hand.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      glove().then((drawn) => {
        canvas.width = drawn.width;
        canvas.height = drawn.height;
        ctx.drawImage(drawn, 0, 0);
      });
    }
  }, []);

  useEffect(() => {
    const paint = () => {
      const box = frame.current;
      const canvas = face.current;
      const ctx = canvas?.getContext("2d", { willReadFrequently: true });
      if (!box || !canvas || !ctx) return;
      const area = box.getBoundingClientRect();
      const wide = Math.round(area.width);
      const high = Math.round(area.height);
      if (!wide || !high) return;
      canvas.width = wide;
      canvas.height = high;
      const type = parseFloat(getComputedStyle(box).fontSize);
      const rows = Array.from(box.querySelectorAll<HTMLElement>("[data-row]")).map((row, index) => {
        const place = row.getBoundingClientRect();
        return { x: Math.round(place.left - area.left), y: Math.round(place.top - area.top), wide: Math.round(place.width), high: Math.round(place.height), label: choices[index].label, on: index === at, off: Boolean(choices[index].off) };
      });
      drawWindow(ctx, wide, high, rows, type);
    };
    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, [at, choices]);

  return (
    <div className={`flex flex-row items-start font-serif font-bold text-[clamp(14px,min(2.5vw,3.6vh),36px)] leading-[1.24] ${className}`}>
      <div ref={frame} className="flex relative flex-col items-stretch min-w-[9.5em] ml-[2.5em] py-[0.45em]">
        <canvas ref={face} className="flex absolute inset-0 w-full h-full" style={{ imageRendering: "pixelated", maskImage: FADE, WebkitMaskImage: FADE }} />
        {choices.map((choice, index) => {
          const look = "flex relative flex-row items-center pl-[0.45em] pr-[2.4em] text-left text-transparent cursor-pointer";
          return choice.href ? (
            <a key={choice.key} data-row href={choice.href} target="_blank" rel="noopener noreferrer" onMouseEnter={() => setAt(index)} onFocus={() => setAt(index)} className={look}>
              {choice.label}
            </a>
          ) : (
            <button key={choice.key} data-row type="button" onMouseEnter={() => setAt(index)} onFocus={() => setAt(index)} onClick={() => (choice.off ? undefined : pick(choice.key))} className={look}>
              {choice.label}
            </button>
          );
        })}
        <canvas ref={hand} className="icon flex absolute pointer-events-none w-[2.5em] h-auto" style={{ left: "-2.35em", top: `${0.45 + at * 1.24 - 0.25}em`, imageRendering: "pixelated" }} />
      </div>
    </div>
  );
}
