"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as Press } from "react";
import type { Chapter } from "@/types/story";
import { clock, keep, recall } from "@/hooks/story";

const SPEEDS = [1, 1.25, 1.5, 0.75];

export default function Player({ chapter, lift, className = "" }: { chapter: Chapter; lift: (up: boolean) => void; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const saved = useRef(0);
  const big = useRef(false);
  const [on, setOn] = useState(false);
  const [now, setNow] = useState(0);
  const [long, setLong] = useState(0);
  const [mute, setMute] = useState(false);
  const [loud, setLoud] = useState(1);
  const [speed, setSpeed] = useState(0);
  const [full, setFull] = useState(false);

  const toggle = useCallback(() => {
    const video = film.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  }, []);

  const jump = useCallback((by: number) => {
    const video = film.current;
    if (!video || !video.duration) return;
    video.currentTime = Math.max(0, Math.min(video.duration - 0.2, video.currentTime + by));
  }, []);

  const wide = useCallback(() => {
    const next = !big.current;
    big.current = next;
    setFull(next);
    lift(next);
    if (next) stage.current?.requestFullscreen?.().catch(() => undefined);
    else if (document.fullscreenElement) document.exitFullscreen();
  }, [lift]);

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key === " ") {
        event.preventDefault();
        toggle();
      }
      if (event.key === "ArrowRight") jump(5);
      if (event.key === "ArrowLeft") jump(-5);
      if (event.key === "f") wide();
      if (event.key === "Escape" && big.current) wide();
      if (event.key === "m") setMute((was) => !was);
    };
    const change = () => {
      if (document.fullscreenElement || !big.current) return;
      big.current = false;
      setFull(false);
      lift(false);
    };
    window.addEventListener("keydown", press);
    document.addEventListener("fullscreenchange", change);
    return () => {
      window.removeEventListener("keydown", press);
      document.removeEventListener("fullscreenchange", change);
    };
  }, [toggle, jump, wide]);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    video.muted = mute;
    video.volume = loud;
    video.playbackRate = SPEEDS[speed];
  }, [mute, loud, speed, chapter]);

  const seek = (event: Press<HTMLDivElement>) => {
    const video = film.current;
    if (!video || !video.duration || (event.type === "pointermove" && event.buttons !== 1)) return;
    if (event.type === "pointerdown") event.currentTarget.setPointerCapture(event.pointerId);
    const place = event.currentTarget.getBoundingClientRect();
    video.currentTime = Math.max(0, Math.min(1, (event.clientX - place.left) / place.width)) * video.duration;
  };

  const level = (event: Press<HTMLDivElement>) => {
    if (event.type === "pointermove" && event.buttons !== 1) return;
    if (event.type === "pointerdown") event.currentTarget.setPointerCapture(event.pointerId);
    const place = event.currentTarget.getBoundingClientRect();
    setLoud(Math.max(0, Math.min(1, (event.clientX - place.left) / place.width)));
    setMute(false);
  };

  const size = full ? "min(100vw, calc((100dvh - 4.6em) * 0.5625))" : "min(100%, calc((var(--room, 76dvh) - 4.6em) * 0.5625))";
  const key = "flex relative items-center justify-center h-[2em] min-w-[2em] px-[0.4em] cursor-pointer hover:bg-[#3a6bff]";

  return (
    <div ref={stage} className={`flex flex-col items-center justify-center font-sans text-[clamp(11px,1.05vw,16px)] leading-none text-[#e9ecff] ${full ? "fixed inset-0 z-50 bg-black" : className}`}>
      <div className="flex relative flex-col items-stretch" style={{ width: size }}>
        <div className="flex relative w-full aspect-[9/16] bg-black cursor-pointer" onClick={toggle}>
          <video
            key={chapter.mark}
            ref={film}
            src={chapter.src ?? undefined}
            poster={chapter.poster ?? undefined}
            playsInline
            preload="metadata"
            className="flex absolute inset-0 w-full h-full object-contain"
            onPlay={() => setOn(true)}
            onPause={() => setOn(false)}
            onEnded={() => keep(chapter.mark, 0)}
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              setLong(video.duration);
              const left = recall(chapter.mark);
              const from = left > 3 && left < video.duration - 5 ? left : 0;
              video.currentTime = from;
              saved.current = from;
              setNow(from);
            }}
            onTimeUpdate={(event) => {
              const at = event.currentTarget.currentTime;
              setNow(at);
              if (Math.abs(at - saved.current) > 4) {
                saved.current = at;
                keep(chapter.mark, at);
              }
            }}
          />
          {!on && (
            <span className="flex absolute inset-0 items-center justify-center pointer-events-none">
              <svg viewBox="0 0 12 12" className="flex relative w-[18%] h-auto" shapeRendering="crispEdges">
                <path d="M3 1h2v1h2v1h2v2h1v2h-1v2h-2v1h-2v1h-2z" fill="#f4f6f2" />
              </svg>
            </span>
          )}
        </div>
        <div className="flex relative w-full h-[1.6em] mt-[0.4em] items-center cursor-pointer touch-none" onPointerDown={seek} onPointerMove={seek}>
          <span className="flex relative w-full h-[0.7em] overflow-hidden bg-[#05083a]">
            <span className="flex absolute left-0 top-0 h-full bg-[#f4f6f2]" style={{ width: `${long ? Math.min(1, Math.max(0, now / long)) * 100 : 0}%` }} />
          </span>
        </div>
        <div className="flex relative flex-row items-center gap-[0.5em] h-[2.6em] px-[0.4em] bg-[#101a7c]/90">
          <button type="button" aria-label={on ? "pause" : "play"} onClick={toggle} className={key}>
            <svg viewBox="0 0 8 8" className="flex relative w-[1em] h-[1em]" shapeRendering="crispEdges">
              {on ? <path d="M1 1h2v6h-2zM5 1h2v6h-2z" fill="currentColor" /> : <path d="M2 1h1v1h2v1h1v2h-1v1h-2v1h-1z" fill="currentColor" />}
            </svg>
          </button>
          <span className="flex relative flex-1 whitespace-nowrap">
            {clock(long ? Math.min(now, long) : now)} / {clock(long)}
          </span>
          <button type="button" aria-label={mute ? "sound on" : "sound off"} onClick={() => setMute((was) => !was)} className={key}>
            <svg viewBox="0 0 8 8" className="flex relative w-[1em] h-[1em]" shapeRendering="crispEdges">
              <path d="M1 3h2v-1h1v-1h1v6h-1v-1h-1v-1h-2z" fill="currentColor" />
              {mute ? <path d="M6 3h1v1h-1zM7 4h1v1h-1zM6 5h1v1h-1zM7 2h1v1h-1z" fill="#ff2dd4" /> : <path d="M6 2h1v4h-1z" fill="currentColor" />}
            </svg>
          </button>
          <div className="flex relative w-[3.4em] h-[2em] items-center cursor-pointer touch-none" onPointerDown={level} onPointerMove={level}>
            <span className="flex relative w-full h-[0.5em] bg-[#05083a]">
              <span className="flex absolute left-0 top-0 h-full bg-[#f4f6f2]" style={{ width: `${mute ? 0 : loud * 100}%` }} />
            </span>
          </div>
          <button type="button" aria-label="speed" onClick={() => setSpeed((was) => (was + 1) % SPEEDS.length)} className={key}>
            {SPEEDS[speed]}x
          </button>
          <button type="button" aria-label="full screen" onClick={wide} className={key}>
            <svg viewBox="0 0 8 8" className="flex relative w-[1em] h-[1em]" shapeRendering="crispEdges">
              <path d="M1 1h3v1h-2v2h-1zM4 6h2v-2h1v3h-3z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
