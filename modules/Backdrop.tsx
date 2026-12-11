"use client";

import { useEffect, useRef } from "react";
import { drawPaper, drawWear } from "@/hooks/drawPaper";

export default function Backdrop({ over = false }: { over?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const room = new Image();
    const fit = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (over) drawWear(ctx, canvas.width, canvas.height);
      else drawPaper(ctx, canvas.width, canvas.height, room);
    };
    fit();
    if (!over) {
      room.onload = fit;
      room.src = "/world/room.jpg";
    }
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [over]);

  return <canvas ref={ref} className={`flex absolute inset-0 w-full h-full pointer-events-none ${over ? "z-30" : "z-0"}`} />;
}
