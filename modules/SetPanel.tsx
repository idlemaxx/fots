"use client";

import { useMemo, useState } from "react";
import type { Device } from "@/types/device";
import { absent, commandsFor, instructionsFor } from "@/hooks/instructions";
import { PORTS, REPO, repoLink, treeLink } from "@/hooks/site";

const KEY = "font-type font-bold text-[#39ff6a] hover:text-[#ffe93a]";
const HEAD = "flex relative flex-row items-center justify-between font-type font-bold text-[#f4f6f2]";
const PRE = "code flex relative p-2 border border-[#3a6bff] text-[#f4f6f2] overflow-auto whitespace-pre";

export default function SetPanel({ devices, chosen, toggle }: { devices: Device[]; chosen: string[]; toggle: (name: string) => void }) {
  const [copied, setCopied] = useState("");
  const picked = useMemo(() => devices.filter((device) => chosen.includes(device.name)), [devices, chosen]);
  const text = useMemo(() => instructionsFor(picked), [picked]);
  const commands = useMemo(() => commandsFor(picked), [picked]);
  const lacking = picked.filter((device) => absent(device, chosen));

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("");
    }
  };

  const save = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    link.download = `idm-${chosen.join("-")}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex relative flex-col gap-4 min-w-0">
      {lacking.map((device) => (
        <div key={device.name} className="flex relative flex-row flex-wrap items-center gap-3 font-type font-bold text-[#ff2d2d]">
          <span>
            ! {device.name} / {device.reach?.link}
          </span>
          {device.reach?.by.map((name) => (
            <button key={name} type="button" onClick={() => toggle(name)} className={KEY}>
              + {name}
            </button>
          ))}
        </div>
      ))}

      <div className="flex relative flex-col gap-1 min-w-0">
        {picked.map((device) => (
          <div key={device.name} className="code flex relative flex-col min-w-0">
            <a href={treeLink(`${PORTS}/${device.name}`)} rel="noreferrer noopener" target="_blank" className="underline text-[#ffe93a] break-all self-start">
              {PORTS}/{device.name}/
            </a>
            <div className="flex relative flex-row flex-wrap gap-x-3 pl-3 text-[#f4f6f2]">
              {device.files
                .filter((file) => file.label !== "code")
                .flatMap((file) =>
                  file.paths.map((each) => (
                    <a key={each} href={repoLink(each)} rel="noreferrer noopener" target="_blank" className="underline break-all">
                      {each.split("/").filter(Boolean).pop()}
                    </a>
                  ))
                )}
            </div>
          </div>
        ))}
      </div>

      <div className="flex relative flex-col gap-1 min-w-0">
        <div className={HEAD}>
          <span>clone</span>
          <button type="button" onClick={() => copy("commands", commands.join("\n"))} className={KEY}>
            {copied === "commands" ? "ok" : "copy"}
          </button>
        </div>
        <pre className={PRE}>{commands.join("\n")}</pre>
      </div>

      <div className="flex relative flex-col gap-1 min-w-0">
        <div className={HEAD}>
          <span>machine.txt</span>
          <span className="flex relative flex-row gap-4">
            <button type="button" onClick={() => copy("text", text)} className={KEY}>
              {copied === "text" ? "ok" : "copy"}
            </button>
            <button type="button" onClick={save} className={KEY}>
              save
            </button>
          </span>
        </div>
        <pre className={`${PRE} max-h-[38vh]`}>{text}</pre>
      </div>

      <div className="flex relative flex-row flex-wrap gap-4">
        <a href={REPO} rel="noreferrer noopener" target="_blank" className={KEY}>
          github
        </a>
        <a href="/llms.txt" className={KEY}>
          llms.txt
        </a>
        <a href="/devices.json" className={KEY}>
          devices.json
        </a>
      </div>
    </div>
  );
}
