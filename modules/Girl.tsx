"use client";

import { useEffect, useRef } from "react";
import { lined } from "@/hooks/cutout";
import { GLYPHS, hash } from "@/hooks/whispers";

const BANDS: [number, number][] = [
  [0, 0.34],
  [0.5, 1],
  [0.2, 0.62],
  [0, 1],
];

export default function Girl({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let live = true;
    let timer = 0;
    Promise.all([lined("/girl/a.webp"), lined("/girl/b.webp")]).then(([bare, veiled]) => {
      const canvas = ref.current;
      const ctx = canvas?.getContext("2d");
      if (!live || !canvas || !ctx) return;
      const wide = bare.width;
      const tall = bare.height;
      canvas.width = wide;
      canvas.height = tall;
      const side = document.createElement("canvas");
      side.width = wide;
      side.height = tall;
      const pen = side.getContext("2d") as CanvasRenderingContext2D;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const draw = () => {
        const time = still ? 0 : performance.now() / 1000;
        const tick = Math.floor(time * 10);
        const span = Math.floor(time / 2.6);
        const turned = time / 2.6 - span < 0.1;
        const main = hash(span * 3.7) < 0.32 ? veiled : bare;
        const other = main === bare ? veiled : bare;
        const glitch = !still && (turned || hash(tick * 1.9) < 0.05);
        const base = glitch && hash(tick * 1.3) < 0.5 ? other : main;
        const fade = Math.floor(time / 3.3);
        const thin = !still && hash(fade * 6.1) < 0.5;
        canvas.style.opacity = thin ? String(0.3 + hash(fade * 2.9) * 0.25) : "1";
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, wide, tall);
        ctx.drawImage(base, 0, 0);
        const turn = Math.floor(time / 1.7);
        if (!still && hash(turn * 5.1) < 0.42) {
          const [from, to] = BANDS[Math.floor(hash(turn * 2.3) * BANDS.length)];
          const top = Math.floor(from * tall);
          const deep = Math.floor((to - from) * tall);
          pen.globalCompositeOperation = "source-over";
          pen.clearRect(0, 0, wide, tall);
          pen.fillStyle = "#1a25c4";
          pen.fillRect(0, top, wide, deep);
          pen.font = "bold 22px Menlo, Monaco, monospace";
          pen.textBaseline = "top";
          for (let row = 0; row * 24 < deep; row += 1) {
            let line = "";
            for (let col = 0; col < 62; col += 1) {
              const pick = hash(row * 13.7 + col * 3.1 + Math.floor(tick / 2) * 0.37);
              line += pick < 0.24 ? " " : GLYPHS[Math.floor(pick * GLYPHS.length)];
            }
            pen.fillStyle = row % 3 ? "#9db1ff" : "#e9eeff";
            pen.fillText(line, 0, top + row * 24);
          }
          pen.globalCompositeOperation = "destination-in";
          pen.drawImage(base, 0, 0);
          ctx.drawImage(side, 0, 0);
        }
        if (glitch) {
          for (let strip = 0; strip < 7; strip += 1) {
            const y = Math.floor(hash(tick * 2.1 + strip * 7.3) * tall);
            const deep = 8 + Math.floor(hash(tick * 3.3 + strip * 1.7) * 70);
            const push = Math.round((hash(tick * 4.7 + strip * 5.9) - 0.5) * 170);
            ctx.clearRect(0, y, wide, deep);
            ctx.drawImage(strip % 2 ? other : base, 0, y, wide, deep, push, y, wide, deep);
          }
        }
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = "rgba(0, 0, 0, 0.12)";
        for (let line = tick % 2; line < tall; line += 5) ctx.fillRect(0, line, wide, 1);
        ctx.globalCompositeOperation = "source-over";
      };
      draw();
      if (!still) timer = window.setInterval(draw, 100);
    });
    return () => {
      live = false;
      window.clearInterval(timer);
    };
  }, []);

  return <canvas ref={ref} className={className} style={{ transition: "opacity 0.7s ease-in-out" }} />;
}
