"use client";

import type { Volume } from "@/types/pages";
import { leaves } from "@/hooks/pages";
import { FRAME, ITEM, LIST, PANEL } from "@/hooks/frame";

export default function Reader({ volumes, at, pick, className = "" }: { volumes: Volume[]; at: number; pick: (index: number) => void; className?: string }) {
  const volume = volumes[at];
  return (
    <div className={`${FRAME} ${className}`}>
      <div className={LIST}>
        {volumes.map((entry, index) => (
          <button key={entry.mark} type="button" onClick={() => pick(index)} className={`${ITEM} items-stretch cursor-pointer hover:bg-[#3a6bff] ${index === at ? "bg-[#3a6bff]" : "bg-[#101a7c]/80"}`}>
            <span className="flex relative w-[3.1em] aspect-[2/3] shrink-0 bg-[#05083a] bg-cover bg-center" style={{ backgroundImage: `url(${leaves(entry)[0]})` }} />
            <span className="flex relative flex-col justify-between py-[0.2em] min-w-0">
              <span className="flex relative font-title font-black text-[1.9em] leading-none">{entry.mark}</span>
              <span dir="auto" className="flex relative">{entry.title}</span>
            </span>
          </button>
        ))}
      </div>
      <div key={volume.mark} className={`${PANEL} items-center gap-[1.2dvh] overflow-y-auto`}>
        {leaves(volume).map((src, index) => (
          <img key={src} src={src} alt={`${volume.title}, page ${index}`} loading={index < 2 ? "eager" : "lazy"} draggable={false} className="flex relative w-[min(60dvh,100%)] h-auto shrink-0 bg-[#05083a]" />
        ))}
      </div>
    </div>
  );
}
