"use client";

import type { Chapter } from "@/types/story";

export default function Library({ chapters, at, pick, className = "" }: { chapters: Chapter[]; at: number; pick: (index: number) => void; className?: string }) {
  return (
    <div className={`library flex flex-col items-stretch gap-[0.5em] w-[13em] max-h-[78vh] overflow-y-auto pr-[0.3em] font-sans text-[clamp(11px,1.05vw,16px)] leading-[1.25] text-[#e9ecff] ${className}`}>
      {chapters.map((chapter, index) => (
        <button
          key={chapter.mark}
          type="button"
          disabled={!chapter.src}
          onClick={() => pick(index)}
          className={`flex relative flex-row items-stretch gap-[0.6em] p-[0.35em] text-left shrink-0 ${index === at ? "bg-[#3a6bff]" : "bg-[#101a7c]/80"} ${chapter.src ? "cursor-pointer hover:bg-[#3a6bff]" : "opacity-40"}`}
        >
          <span className="flex relative w-[3.1em] aspect-[9/16] shrink-0 bg-[#05083a] bg-cover bg-center" style={chapter.poster ? { backgroundImage: `url(${chapter.poster})` } : undefined} />
          <span className="flex relative flex-col justify-between py-[0.2em]">
            <span className="flex relative font-title font-black text-[1.9em] leading-none">{chapter.mark}</span>
            <span dir="auto" className="flex relative">{chapter.title}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
