"use client";

import { useCallback, useState } from "react";
import type { Device } from "@/types/device";
import type { Choice } from "@/types/menu";
import Backdrop from "@/modules/Backdrop";
import Girl from "@/modules/Girl";
import Title from "@/modules/Title";
import Shortcut from "@/modules/Shortcut";
import Menu from "@/modules/Menu";
import Player from "@/modules/Player";
import Music from "@/modules/Music";
import Library from "@/modules/Library";
import Machines from "@/modules/Machines";
import { REPO } from "@/hooks/site";
import { CHAPTERS } from "@/hooks/story";

const HOME: Choice[] = [
  { key: "story", label: "Story" },
  { key: "pages", label: "Pages" },
  { key: "machines", label: "Machines" },
];

const STORY: Choice[] = [{ key: "back", label: "Back" }];

export default function Shell({ devices }: { devices: Device[] }) {
  const [view, setView] = useState("home");
  const [episode, setEpisode] = useState(0);
  const [up, setUp] = useState(false);

  const pick = useCallback((key: string) => {
    if (key === "story" || key === "machines") setView(key);
    if (key === "back") {
      setView("home");
      setUp(false);
    }
  }, []);

  return (
    <div className="flex relative w-full h-screen min-h-[560px] overflow-hidden bg-black" data-count={devices.length}>
      <Backdrop />
      <Title className="flex absolute inset-x-0 top-[32%] z-[1] flex-row items-center justify-center font-title font-black text-[min(27.8vw,44vh)] leading-none" />
      {view !== "machines" && <Shortcut href={REPO} label="sostituisci ogni parte di me, quando la preda diventa cacciatore...non sono materia, solo spazzino v0.00001xxxxx (code)" className="absolute right-[2%] bottom-[7%] z-20" />}
      <Music className="absolute right-[2%] top-[3%] z-20" />
      <Menu key={view} choices={view === "home" ? HOME : STORY} pick={pick} className={`absolute left-[1.5%] z-20 ${view === "home" ? "bottom-[3%]" : "top-[3%]"}`} />
      <span className="sr-only">The entry into the dark forest was muito doloroso.</span>
      {view === "story" ? (
        <div className={`flex absolute inset-0 flex-row items-center justify-center gap-[1.6em] bg-[#04030a]/75 ${up ? "z-40" : "z-10"}`}>
          <Player chapter={CHAPTERS[episode]} lift={setUp} className="relative" />
          <Library chapters={CHAPTERS} at={episode} pick={setEpisode} className="relative" />
        </div>
      ) : view === "machines" ? (
        <div className="flex absolute inset-0 z-10 flex-row items-end justify-center pb-[3vh] bg-[#04030a]/75">
          <Machines devices={devices} className="relative" />
        </div>
      ) : (
        <Girl className="flex absolute bottom-0 left-1/2 -translate-x-1/2 h-[92%] w-auto z-10" />
      )}
      <Backdrop over />
    </div>
  );
}
