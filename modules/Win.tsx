"use client";

import type { ReactNode } from "react";

export default function Win({ title, close, children, wide = false }: { title: string; close: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="flex fixed inset-0 z-40 items-center justify-center p-3 bg-[#05030b]/70" onClick={close}>
      <div
        className={`flex relative flex-col max-h-[92vh] w-full ${wide ? "max-w-[720px]" : "max-w-[380px]"} bg-[#05030b] border border-[#f4f6f2] shadow-[9px_8px_0_#ff2dd4]`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex relative flex-row items-center justify-between gap-3 px-3 py-1.5 border-b border-[#f4f6f2] font-type font-bold text-[#f4f6f2]">
          <span className="truncate">{title}</span>
          <button type="button" onClick={close} className="flex relative text-[#ffe93a]">
            x
          </button>
        </div>
        <div className="flex relative flex-col min-h-0 overflow-y-auto p-3">{children}</div>
      </div>
    </div>
  );
}
