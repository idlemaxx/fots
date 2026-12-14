import type { Volume } from "@/types/pages";

export const VOLUMES: Volume[] = [
  {
    mark: "01",
    title: "Найсильніший смак металу",
    folder: "/pages/ch01",
    count: 18,
  },
  {
    mark: "02",
    title: "Переривчаста свідомість",
    folder: "/pages/ch02",
    count: 54,
  },
  {
    mark: "03",
    title: "Не турбувати",
    folder: "/pages/ch03",
    count: 27,
  },
  {
    mark: "04",
    title: "Місцеві спостереження",
    folder: "/pages/ch04",
    count: 21,
  },
];

export const leaves = (volume: Volume) =>
  Array.from({ length: volume.count }, (_, index) => `${volume.folder}/${String(index).padStart(2, "0")}.jpg`);
