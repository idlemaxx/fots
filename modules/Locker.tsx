"use client";

import type { ReactNode } from "react";

export default function Locker({ number, name, on, open, own = false, children }: { number: number; name: string; on: boolean; open: () => void; own?: boolean; children?: ReactNode }) {
  return (
    <button type="button" onClick={open} aria-pressed={on} aria-label={name} className="locker flex relative flex-col items-center gap-1.5 w-[clamp(74px,10.5vw,150px)]">
      <span className="flex relative items-center justify-center w-[72%] py-0.5 bg-[#2a9d92] border-2 border-[#16213f] font-poster text-[clamp(12px,1.7vw,22px)] leading-none text-[#dff6f0]">{number}</span>
      <span className="flex relative w-full aspect-[5/6] bg-[#0a0720] border-[3px] border-[#16213f]">
        <span className="flex absolute inset-0 flex-col items-center justify-center gap-1 p-[8%] overflow-hidden">
          {children}
          <span className="led flex absolute right-[10%] top-[10%] w-[7%] aspect-square rounded-full bg-[#ff3c5a]" />
        </span>
        <span className={`door flex absolute inset-0 ${own ? "bg-[#f3e98a]" : "bg-[#4fd3c4]"} border-r-[3px] border-[#16213f] ${on ? "ajar" : ""}`}>
          <span className="flex absolute right-[10%] top-[38%] w-[16%] h-[5%] bg-[#dfe3f5] border border-[#16213f]" />
          {own ? <span className="flex absolute left-[14%] top-[34%] w-[18%] aspect-[4/5] bg-[#f6f0b8] border-2 border-[#16213f] rounded-t-full" /> : null}
        </span>
      </span>
      <span className={`flex relative px-1.5 font-type font-bold text-[clamp(10px,1.25vw,15px)] leading-tight bg-[#05030b] ${on ? "text-[#ffe93a]" : "text-[#f4f6f2]"}`}>{name}</span>
    </button>
  );
}
