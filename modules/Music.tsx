"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BAR, desk, playBar } from "@/hooks/theme";

export default function Music({ className = "" }: { className?: string }) {
  const stage = useRef<{ ctx: AudioContext; open: AudioNode; bus: AudioNode; master: GainNode } | null>(null);
  const clock = useRef<number | null>(null);
  const bar = useRef(0);
  const next = useRef(0);
  const wanted = useRef(false);
  const [on, setOn] = useState(false);

  const stop = useCallback(() => {
    wanted.current = false;
    setOn(false);
    if (clock.current !== null) window.clearInterval(clock.current);
    clock.current = null;
    const set = stage.current;
    if (!set) return;
    const { ctx, master } = set;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
    window.setTimeout(() => {
      if (!wanted.current) ctx.suspend();
    }, 2600);
  }, []);

  const start = useCallback(async () => {
    wanted.current = true;
    setOn(true);
    document.querySelectorAll("video").forEach((video) => video.pause());
    if (!stage.current) {
      const ctx = new AudioContext();
      stage.current = { ctx, ...desk(ctx) };
    }
    const { ctx, open, bus, master } = stage.current;
    await ctx.resume();
    if (!wanted.current || clock.current !== null) return;
    next.current = ctx.currentTime + 0.12;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(0, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.6);
    const fill = () => {
      while (next.current < ctx.currentTime + 1.2) {
        playBar(ctx, open, bus, bar.current, next.current);
        bar.current += 1;
        next.current += BAR;
      }
    };
    fill();
    clock.current = window.setInterval(fill, 250);
  }, []);

  useEffect(() => {
    const other = (event: Event) => {
      if (event.target instanceof HTMLVideoElement && wanted.current) stop();
    };
    document.addEventListener("play", other, true);
    return () => {
      document.removeEventListener("play", other, true);
      if (clock.current !== null) window.clearInterval(clock.current);
      stage.current?.ctx.close();
    };
  }, [stop]);

  return (
    <button type="button" aria-label={on ? "music off" : "music on"} onClick={() => (on ? stop() : start())} className={`music flex items-center justify-center w-[clamp(30px,2.9vw,46px)] aspect-square cursor-pointer ${on ? "playing" : ""} ${className}`}>
      <svg viewBox="0 0 12 12" className="flex relative w-[72%] h-[72%]" shapeRendering="crispEdges">
        <path d="M4 1h7v2h-5v6h-1v1h-3v-1h-1v-2h1v-1h2zM9 3h2v5h-1v1h-3v-1h-1v-2h1v-1h2z" fill="currentColor" />
      </svg>
    </button>
  );
}
