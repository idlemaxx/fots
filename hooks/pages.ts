import type { Volume } from "@/types/pages";

export const VOLUMES: Volume[] = [
  {
    mark: "01",
    title: "Найсильніший смак металу",
    folder: "/pages/ch01",
    count: 18,
  },
];

export const leaves = (volume: Volume) =>
  Array.from({ length: volume.count }, (_, index) => `${volume.folder}/${String(index).padStart(2, "0")}.jpg`);
