import { hash } from "@/hooks/whispers";

export const TITLES = [
  "FOREST OF THE SCAVENGER",
  "EL BOSQUE DEL CARROÑERO",
  "غابة القمّام",
  "ЛІС ПАДАЛЬНИКА",
  "غابة النبّاش",
  "LA FORÊT DU CHAROGNARD",
  "جنگل لاشخور",
  "A FLORESTA DO CARNICEIRO",
  "කුණු එකතු කරන්නාගේ වනය",
];

export const NEON = ["#ff2d2d", "#39ff6a", "#3a6bff", "#ff2dd4", "#ffe93a", "#f4f6f2"];

export const FOTS = ["#ffe93a", "#ff2d2d", "#3a6bff", "#ffe93a"];

export const drawBack = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
  const unit = height / 1920;
  const tick = Math.floor(time * 12);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, width, height);
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.font = `900 ${430 * unit}px "Arial Black", Impact, sans-serif`;
  const ghost = "3546 / 3546 / ";
  const lap = ctx.measureText(ghost).width * 2.1;
  const drift = -((time * 150 * unit) % lap);
  (
    [
      ["#ff0038", -16],
      ["#21ff6b", 0],
      ["#2a5bff", 16],
    ] as [string, number][]
  ).forEach(([colour, shift]) => {
    ctx.setTransform(2.1, 0, 0, 1, drift + shift * unit, 0);
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = colour;
    ctx.fillText(ghost.repeat(Math.ceil(width / lap) + 2), 0, (1560 + shift * 0.4) * unit);
  });
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.font = `bold ${62 * unit}px "Courier New", Menlo, monospace`;
  const step = 54 * unit;
  (
    [
      [TITLES[1], 520, 1],
      [TITLES[3], 612, -0.4],
      [TITLES[7], 1840, 1],
    ] as [string, number, number][]
  ).forEach(([text, y, way], row) => {
    const loop = Math.max(width + 200 * unit, text.length * step + 260 * unit);
    for (let index = 0; index < text.length; index += 1) {
      const x = (((index * step - time * 90 * unit * way) % loop) + loop) % loop - 100 * unit;
      ctx.fillStyle = NEON[(index + row * 2 + (hash(tick * 0.3 + index) < 0.1 ? 1 : 0)) % NEON.length];
      ctx.globalAlpha = 0.5 + hash(tick * 1.7 + index * 3.1) * 0.45;
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 10 * unit;
      ctx.fillText(text[index], x, y * unit);
    }
  });
  ctx.restore();

  ctx.save();
  ctx.font = `bold ${46 * unit}px "Helvetica Neue", Arial, sans-serif`;
  (
    [
      [TITLES[2], 0.985, 120],
      [TITLES[6], 0.012, -95],
    ] as [string, number, number][]
  ).forEach(([column, at, speed]) => {
    const long = ctx.measureText(`${column}    `).width;
    ctx.setTransform(0, 1, -1, 0, at * width, 0);
    let y = speed > 0 ? -((time * speed * unit) % long) : -long + ((time * -speed * unit) % long);
    while (y < height) {
      ctx.fillStyle = "rgba(244, 246, 242, 0.7)";
      ctx.fillText(column, y, 0);
      y += long;
    }
  });
  ctx.restore();

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (hash(tick * 4.7 + 9.9) < 0.16) {
    for (let slice = 0; slice < 4; slice += 1) {
      const y = Math.floor(hash(tick * 3.1 + slice * 7.7) * height);
      const tall = 10 + Math.floor(hash(tick * 5.3 + slice * 2.9) * 90 * unit);
      const push = Math.round((hash(tick * 9.1 + slice * 4.3) - 0.5) * 220 * unit);
      ctx.drawImage(ctx.canvas, 0, y, width, tall, push, y, width, tall);
    }
  }
};
