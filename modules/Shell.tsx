"use client";

import type { Device } from "@/types/device";
import Backdrop from "@/modules/Backdrop";
import Girl from "@/modules/Girl";
import Title from "@/modules/Title";
import Shortcut from "@/modules/Shortcut";
import Menu from "@/modules/Menu";
import type { Choice } from "@/types/menu";
import { REPO } from "@/hooks/site";

const CHOICES: Choice[] = [
  { key: "story", label: "Story" },
  { key: "pages", label: "Pages" },
  { key: "machines", label: "Machines" },
];

const hold = (key: string) => key;

export default function Shell({ devices }: { devices: Device[] }) {
  return (
    <div className="flex relative w-full h-screen min-h-[560px] overflow-hidden bg-black" data-count={devices.length}>
      <Backdrop />
      <Title className="flex absolute inset-x-0 top-[32%] z-[1] flex-row items-center justify-center font-title font-black text-[min(27.8vw,44vh)] leading-none" />
      <Shortcut href={REPO} label="sostituisci ogni parte di me, quando la preda diventa cacciatore...non sono materia, solo spazzino v0.00001xxxxx (code)" className="absolute right-[2%] bottom-[7%] z-20" />
      <Menu choices={CHOICES} pick={hold} className="absolute left-[1.5%] bottom-[3%] z-20" />
      <span className="sr-only">The entry into the dark forest was muito doloroso.</span>
      <Girl className="flex absolute bottom-0 left-1/2 -translate-x-1/2 h-[92%] w-auto z-10" />
      <Backdrop over />
    </div>
  );
}
