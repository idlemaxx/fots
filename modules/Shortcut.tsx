"use client";

import { useEffect, useRef } from "react";
import { pack } from "@/hooks/pack";

export default function Shortcut({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    pack().then((bag) => {
      const scale = Math.min((canvas.width - 6) / bag.width, (canvas.height - 4) / bag.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#5a5fc4";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bag, (canvas.width - bag.width * scale) / 2, (canvas.height - bag.height * scale) / 2, bag.width * scale, bag.height * scale);
    });
  }, []);

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`shortcut flex flex-col items-center gap-[0.5em] w-[12.5em] font-sans text-[clamp(11px,1vw,15px)] leading-[1.25] text-[#e9ecff] ${className}`}>
      <span className="flex relative w-[4.6em] aspect-square">
        <canvas ref={ref} width={84} height={84} className="flex relative w-full h-full" style={{ imageRendering: "pixelated" }} />
        <span className="flex absolute left-0 bottom-0 w-[32%] aspect-square items-center justify-center bg-[#f2f2ee]">
          <svg viewBox="0 0 8 8" className="flex relative w-[76%] h-[76%]" shapeRendering="crispEdges">
            <path d="M3 1h4v4h-1v-2l-4 4-1-1 4-4h-2z" fill="#0b0b12" />
          </svg>
        </span>
      </span>
      <span className="tag flex relative w-full px-[0.45em] py-[0.3em] text-left">{label}</span>
    </a>
  );
}
