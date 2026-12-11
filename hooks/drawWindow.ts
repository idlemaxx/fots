import type { Row } from "@/types/menu";

export const drawWindow = (ctx: CanvasRenderingContext2D, wide: number, high: number, rows: Row[], type: number) => {
  let seed = 913546;
  const roll = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  ctx.clearRect(0, 0, wide, high);
  ctx.fillStyle = "#1a1d3a";
  ctx.fillRect(0, 0, wide, high);
  const shade = ctx.createLinearGradient(0, 0, 0, high);
  shade.addColorStop(0, "#2b3160");
  shade.addColorStop(1, "#171a3c");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, wide, high);

  ctx.font = `bold ${type}px ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  rows.forEach((row) => {
    if (row.on) {
      const glow = ctx.createLinearGradient(row.x, 0, row.x + row.wide, 0);
      glow.addColorStop(0, "rgba(58,107,255,0.95)");
      glow.addColorStop(0.6, "rgba(58,107,255,0.85)");
      glow.addColorStop(1, "rgba(58,107,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(row.x, row.y, row.wide, row.high);
    }
    ctx.fillStyle = row.off ? "rgba(255,45,212,0.16)" : "rgba(255,45,212,0.5)";
    ctx.fillText(row.label, row.x + type * 0.45 + 2, row.y + row.high / 2 + 2);
    ctx.fillStyle = row.off ? "rgba(255,255,255,0.3)" : "#ffffff";
    ctx.fillText(row.label, row.x + type * 0.45, row.y + row.high / 2 + 1);
  });

  const pixels = ctx.getImageData(0, 0, wide, high);
  const data = pixels.data;
  for (let y = 0; y < high; y += 1) {
    const line = y % 2 ? 0.86 : 1;
    for (let x = 0; x < wide; x += 1) {
      const at = (y * wide + x) * 4;
      const noise = (roll() - 0.5) * 62;
      const blot = roll() < 0.012 ? -60 : 0;
      data[at] = Math.max(0, Math.min(255, data[at] * line + noise + blot));
      data[at + 1] = Math.max(0, Math.min(255, data[at + 1] * line + noise + blot));
      data[at + 2] = Math.max(0, Math.min(255, data[at + 2] * line + noise * 1.2 + blot + 6));
    }
  }
  for (let tear = 0; tear < 18; tear += 1) {
    const from = Math.floor(roll() * high);
    const tall = 1 + Math.floor(roll() * 3);
    const push = Math.round((roll() - 0.5) * type * 0.9);
    const tint = Math.floor(roll() * 3);
    if (rows.some((row) => from + tall > row.y + row.high * 0.22 && from < row.y + row.high * 0.78)) continue;
    for (let y = from; y < Math.min(high, from + tall); y += 1) {
      const copy = data.slice(y * wide * 4, (y + 1) * wide * 4);
      for (let x = 0; x < wide; x += 1) {
        const take = Math.max(0, Math.min(wide - 1, x - push));
        const at = (y * wide + x) * 4;
        data[at] = copy[take * 4];
        data[at + 1] = copy[take * 4 + 1];
        data[at + 2] = copy[take * 4 + 2];
        data[at + tint] = Math.min(255, data[at + tint] + 52);
      }
    }
  }
  ctx.putImageData(pixels, 0, 0);
};
