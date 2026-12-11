import type { Chapter } from "@/types/story";

export const CHAPTERS: Chapter[] = [
  {
    mark: "I",
    title: "huellas",
    src: "/story/forest.mp4",
    poster: "/story/forest.jpg",
  },
  {
    mark: "II",
    title: "أرض نوري",
    src: "/story/light.mp4",
    poster: "/story/light.jpg",
  },
];

export const clock = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

export const recall = (mark: string) => {
  try {
    return Number(window.localStorage.getItem(`fots:${mark}`)) || 0;
  } catch {
    return 0;
  }
};

export const keep = (mark: string, seconds: number) => {
  try {
    window.localStorage.setItem(`fots:${mark}`, String(Math.floor(seconds)));
  } catch {
    return;
  }
};
