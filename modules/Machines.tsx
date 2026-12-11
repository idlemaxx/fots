"use client";

import { useMemo, useState } from "react";
import type { Device } from "@/types/device";
import { commandsFor } from "@/hooks/instructions";
import { PORTS, repoLink, treeLink } from "@/hooks/site";

const HEAD = "flex relative font-title font-black text-[0.95em] tracking-wide text-[#ffe93a]";
const LINK = "underline break-all hover:text-[#39ff6a]";

export default function Machines({ devices, className = "" }: { devices: Device[]; className?: string }) {
  const [at, setAt] = useState(0);
  const [view, setView] = useState(0);
  const [copied, setCopied] = useState(false);
  const device = devices[at];
  const commands = useMemo(() => (device ? commandsFor([device]) : []), [device]);

  if (!device) return null;

  const choose = (index: number) => {
    setAt(index);
    setView(0);
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(commands.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const drawing = device.drawings[Math.min(view, device.drawings.length - 1)];

  return (
    <div className={`flex flex-row items-stretch justify-center gap-[1.2em] w-[min(94vw,74em)] h-[82vh] font-sans text-[clamp(11px,1.05vw,16px)] leading-[1.3] text-[#e9ecff] ${className}`}>
      <div className="library flex relative flex-col items-stretch gap-[0.5em] w-[12em] shrink-0 overflow-y-auto pr-[0.3em]">
        {devices.map((each, index) => (
          <button key={each.name} type="button" onClick={() => choose(index)} className={`flex relative flex-row items-center gap-[0.6em] p-[0.4em] text-left shrink-0 cursor-pointer hover:bg-[#3a6bff] ${index === at ? "bg-[#3a6bff]" : "bg-[#101a7c]/80"}`}>
            <span className="flex relative w-[3.4em] h-[3.4em] shrink-0 items-center justify-center bg-[#05083a]">
              {each.drawings[0] && <img src={each.drawings[0].src} alt="" className="flex relative max-w-[86%] max-h-[86%] invert" />}
            </span>
            <span className="flex relative flex-col min-w-0">
              <span className="flex relative font-title font-black text-[1.15em] leading-none break-all">{each.name}</span>
              <span className="flex relative opacity-70">{each.level}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="library flex relative flex-col flex-1 min-w-0 gap-[1em] p-[1em] overflow-y-auto bg-[#101a7c]/85">
        <div className="flex relative flex-row flex-wrap items-end justify-between gap-[0.6em]">
          <span className="flex relative font-title font-black text-[2.4em] leading-none">{device.name}</span>
          <span className="flex relative opacity-80">
            {device.device} / {device.kind} / {device.level}
          </span>
        </div>

        {drawing && (
          <div className="flex relative flex-col gap-[0.4em]">
            <div className="flex relative items-center justify-center h-[30vh] bg-[#05083a]">
              <img src={drawing.src} alt={`${device.name} ${drawing.view}`} className="flex relative max-w-[92%] max-h-[92%] invert" />
            </div>
            {device.drawings.length > 1 && (
              <div className="flex relative flex-row flex-wrap gap-[0.4em]">
                {device.drawings.map((each, index) => (
                  <button key={each.src} type="button" onClick={() => setView(index)} className={`flex relative px-[0.5em] py-[0.2em] cursor-pointer hover:bg-[#3a6bff] ${index === view ? "bg-[#3a6bff]" : "bg-[#05083a]"}`}>
                    {each.view}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex relative flex-col gap-[0.3em]">
          <span className={HEAD}>GAME</span>
          {(device.game || "none")
            .split(";")
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => (
              <span key={line} className="flex relative">
                {line}
              </span>
            ))}
        </div>

        <div className="flex relative flex-col gap-[0.3em] min-w-0">
          <span className={HEAD}>CODE</span>
          <a href={treeLink(`${PORTS}/${device.name}`)} target="_blank" rel="noopener noreferrer" className={`${LINK} self-start`}>
            {PORTS}/{device.name}/
          </a>
          {device.files
            .filter((file) => file.label !== "code" && file.label !== "drawings")
            .map((file) => (
              <div key={file.label} className="flex relative flex-row flex-wrap gap-x-[0.8em]">
                <span className="flex relative opacity-70">{file.label}</span>
                {file.paths.map((each) => (
                  <a key={each} href={repoLink(each)} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {each}
                  </a>
                ))}
              </div>
            ))}
        </div>

        <div className="flex relative flex-col gap-[0.3em]">
          <span className={HEAD}>LINKS</span>
          <span className="flex relative">{device.tests} tests</span>
          {device.reach && (
            <span className="flex relative">
              {device.reach.how} over {device.reach.link} by {device.reach.by.join(", ")}
            </span>
          )}
          {device.carries.length > 0 && <span className="flex relative">carries {device.carries.join(", ")}</span>}
          {device.needs.length > 0 && <span className="flex relative">needs {device.needs.join(", ")}</span>}
        </div>

        <div className="flex relative flex-col gap-[0.3em] min-w-0">
          <div className="flex relative flex-row items-center justify-between">
            <span className={HEAD}>CLONE</span>
            <button type="button" onClick={copy} className="flex relative px-[0.5em] py-[0.2em] bg-[#05083a] cursor-pointer hover:bg-[#3a6bff]">
              {copied ? "ok" : "copy"}
            </button>
          </div>
          <pre className="library flex relative p-[0.6em] bg-[#05083a] overflow-auto whitespace-pre">{commands.join("\n")}</pre>
        </div>

        {device.missing.length > 0 && (
          <div className="flex relative flex-col gap-[0.3em]">
            <span className={HEAD}>MISSING</span>
            {device.missing.map((line) => (
              <span key={line} className="flex relative opacity-80">
                {line}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
