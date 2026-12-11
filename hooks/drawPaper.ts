const dice = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};

let kept: HTMLCanvasElement | null = null;

const traced = (room: HTMLImageElement) => {
  if (kept) return kept;
  const wide = room.naturalWidth;
  const tall = room.naturalHeight;
  const canvas = document.createElement("canvas");
  canvas.width = wide;
  canvas.height = tall;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) return canvas;
  pen.drawImage(room, 0, 0);
  const pixels = pen.getImageData(0, 0, wide, tall);
  const data = pixels.data;
  const tone = new Uint8Array(wide * tall);
  for (let at = 0; at < tone.length; at += 1) tone[at] = data[at * 4];
  for (let y = 1; y < tall - 1; y += 1) {
    for (let x = 1; x < wide - 1; x += 1) {
      const at = y * wide + x;
      const jump = Math.abs(tone[at - 1] - tone[at + 1]) + Math.abs(tone[at - wide] - tone[at + wide]);
      const body = tone[at] < 214;
      if (jump > 46) {
        const far = tone[at] < 90;
        data[at * 4] = far ? 174 : 120;
        data[at * 4 + 1] = far ? 190 : 136;
        data[at * 4 + 2] = far ? 236 : 186;
        data[at * 4 + 3] = far ? 235 : 170;
      } else if (body) {
        data[at * 4] = 4;
        data[at * 4 + 1] = 3;
        data[at * 4 + 2] = 9;
        data[at * 4 + 3] = tone[at] < 90 ? 235 : 120;
      } else {
        data[at * 4 + 3] = 0;
      }
    }
  }
  pen.putImageData(pixels, 0, 0);
  kept = canvas;
  return canvas;
};

const INKS =["#0e1236", "#07261f", "#1c0c2a", "#0a1c33", "#241018"];

export const drawPaper = (ctx: CanvasRenderingContext2D, width: number, height: number, room?: HTMLImageElement) => {
  const roll = dice(3546);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#06050a";
  ctx.fillRect(0, 0, width, height);

  const reach = Math.max(width, height);
  for (let blot = 0; blot < 18; blot += 1) {
    const x = roll() * width;
    const y = roll() * height;
    const size = reach * (0.18 + roll() * 0.4);
    const stain = ctx.createRadialGradient(x, y, 0, x, y, size);
    stain.addColorStop(0, INKS[blot % INKS.length]);
    stain.addColorStop(1, "rgba(6, 5, 10, 0)");
    ctx.globalAlpha = 0.35 + roll() * 0.4;
    ctx.fillStyle = stain;
    ctx.fillRect(0, 0, width, height);
  }

  const blocks: [number, number, number, number, string, number][] = [
    [0, 0, 0.17, 1, "#0d1657", 0.92],
    [0.17, 0.8, 0.83, 0.2, "#073026", 0.9],
    [0.7, 0, 0.3, 0.25, "#3a0f22", 0.88],
    [0.17, 0, 0.53, 0.07, "#15131f", 0.9],
  ];
  blocks.forEach(([left, top, wide, tall, ink, strength]) => {
    const x = left * width;
    const y = top * height;
    const w = wide * width;
    const h = tall * height;
    ctx.globalAlpha = strength;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let along = 0; along <= w; along += 24) ctx.lineTo(x + along, y + (roll() - 0.5) * 1.6);
    for (let along = 0; along <= h; along += 24) ctx.lineTo(x + w + (roll() - 0.5) * 1.6, y + along);
    for (let along = w; along >= 0; along -= 24) ctx.lineTo(x + along, y + h + (roll() - 0.5) * 1.6);
    for (let along = h; along >= 0; along -= 24) ctx.lineTo(x + (roll() - 0.5) * 1.6, y + along);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = "#ff2dd4";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 2.5, y + 2.5, w, h);
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = "#e6e9ff";
    ctx.strokeRect(x + 0.5, y + 0.5, w, h);
  });

  ctx.save();
  ctx.translate(width * 0.085, height * 0.94);
  ctx.rotate(-Math.PI / 2);
  ctx.font = `900 ${width * 0.15}px "Arial Black", Impact, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.globalAlpha = 0.7;
  ctx.fillStyle = "#1d2d9c";
  ctx.fillText("3546", 0, 0);
  ctx.restore();

  const door = [width * 0.7, 0, width * 0.3, height * 0.25];
  for (let slat = 0; slat < 6; slat += 1) {
    const y = door[3] * (0.16 + slat * 0.055);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#12050b";
    ctx.fillRect(door[0] + door[2] * 0.14, y, door[2] * 0.46, door[3] * 0.022);
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#ffb9c8";
    ctx.fillRect(door[0] + door[2] * 0.14, y + door[3] * 0.022, door[2] * 0.46, 1);
  }
  ctx.globalAlpha = 0.6;
  ctx.fillStyle = "#12050b";
  ctx.fillRect(door[0] + door[2] * 0.78, door[3] * 0.5, door[2] * 0.035, door[3] * 0.2);
  ctx.beginPath();
  ctx.arc(door[0] + door[2] * 0.797, door[3] * 0.8, door[2] * 0.014, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(door[0] + door[2] * 0.792, door[3] * 0.8, door[2] * 0.01, door[3] * 0.07);
  ctx.globalAlpha = 0.3;
  ctx.strokeStyle = "#ffb9c8";
  ctx.lineWidth = 1;
  ctx.strokeRect(door[0] + door[2] * 0.14 + 0.5, door[3] * 0.62 + 0.5, door[2] * 0.2, door[3] * 0.17);
  ctx.globalAlpha = 0.38;
  ctx.fillStyle = "#ffb9c8";
  ctx.font = `bold ${door[3] * 0.1}px "Courier New", Menlo, monospace`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillText("3546", door[0] + door[2] * 0.24, door[3] * 0.71);
  ctx.textAlign = "left";

  const cross = (x: number, y: number, size: number) => {
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = "#e6e9ff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
  };
  const mark = Math.max(7, reach * 0.008);
  cross(width * 0.17, height * 0.8, mark);
  cross(width * 0.7, height * 0.25, mark);
  cross(width * 0.985, height * 0.8, mark);
  cross(width * 0.17, height * 0.07, mark);

  const chip = Math.max(9, reach * 0.011);
  ["#ff2d2d", "#39ff6a", "#3a6bff", "#ff2dd4", "#ffe93a", "#f4f6f2"].forEach((colour, index) => {
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = colour;
    ctx.fillRect(width * 0.985 - chip * (6 - index) - chip, height * 0.955, chip, chip);
  });
  for (let tone = 0; tone < 8; tone += 1) {
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = `rgb(${tone * 30 + 20}, ${tone * 30 + 20}, ${tone * 32 + 24})`;
    ctx.fillRect(width * 0.035, height * 0.06 + tone * chip, chip, chip);
  }

  ctx.globalAlpha = 1;
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(0.38);
  const step = Math.max(5, Math.round(reach / 230));
  const trunks: [number, number, number, number][] = [];
  for (let tree = 0; tree < 22; tree += 1) {
    const near = tree < 6;
    trunks.push([roll() * width, (near ? 0.035 + roll() * 0.04 : 0.008 + roll() * 0.018) * width, (roll() - 0.5) * 0.09, near ? 1 : 0.45 + roll() * 0.3]);
  }
  if (room && room.naturalWidth) {
    const hung = traced(room);
    const w = width * 0.83;
    const h = (w * hung.height) / hung.width;
    const sheet = document.createElement("canvas");
    sheet.width = Math.ceil(w);
    sheet.height = Math.ceil(Math.min(h, height * 0.8));
    const pen = sheet.getContext("2d");
    if (pen) {
      pen.drawImage(hung, 0, 0, w, h);
      const fade = pen.createLinearGradient(0, 0, 0, sheet.height);
      fade.addColorStop(0, "#000");
      fade.addColorStop(0.55, "#000");
      fade.addColorStop(1, "rgba(0, 0, 0, 0)");
      pen.globalCompositeOperation = "destination-in";
      pen.fillStyle = fade;
      pen.fillRect(0, 0, sheet.width, sheet.height);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 0.9;
      ctx.drawImage(sheet, width * 0.17, 0);
      ctx.restore();
    }
  }

  const lair = [width * 0.962, height * 0.56, width * 0.04, height * 0.17];
  const spines: [number, number, number][] = [];
  for (let spine = 0; spine < 9; spine += 1) {
    spines.push([-Math.PI * (0.08 + (spine / 8) * 0.84) + (roll() - 0.5) * 0.18, lair[3] * (0.9 + roll() * 0.9), lair[2] * (0.22 + roll() * 0.2)]);
  }
  const beast = (sx: number, sy: number) => {
    const dx = sx - lair[0];
    const dy = sy - lair[1];
    if ((dx * dx) / (lair[2] * lair[2]) + (dy * dy) / (lair[3] * lair[3]) < 1) return true;
    return spines.some(([lean, long, base]) => {
      const along = dx * Math.cos(lean) + dy * Math.sin(lean);
      if (along < 0 || along > long) return false;
      const side = Math.abs(-dx * Math.sin(lean) + dy * Math.cos(lean));
      return side < base * (1 - along / long);
    });
  };
  const turn = [Math.cos(0.38), Math.sin(0.38)];
  ctx.fillStyle = "#9fb4e6";
  for (let y = -reach; y < reach; y += step) {
    for (let x = -reach; x < reach; x += step) {
      const sx = width / 2 + x * turn[0] - y * turn[1];
      const sy = height / 2 + x * turn[1] + y * turn[0];
      if (sx < -step || sy < -step || sx > width + step || sy > height + step) continue;
      const up = sy / height;
      let open = 1;
      trunks.forEach(([at, thick, lean, cover]) => {
        const middle = at + (sy - height) * lean;
        const half = thick * (0.42 + up * 0.58) * 0.5;
        const away = Math.abs(sx - middle);
        if (away < half) open = Math.min(open, 1 - cover);
        else if (away < half + step * 2) open = Math.min(open, 1 - cover * (1 - (away - half) / (step * 2)));
      });
      const haze = Math.max(0, 1 - Math.abs(up - 0.6) / 0.52) * (0.65 + 0.35 * Math.sin(sx * 0.0031 + 0.9) * Math.cos(sy * 0.0043));
      if (beast(sx, sy)) open = Math.min(open, 0.12);
      const size = haze * open * step * 0.5;
      if (size <= 0.3) continue;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  [-1, 1].forEach((side) => {
    const x = lair[0] + side * lair[2] * 0.3;
    const y = lair[1] - lair[3] * 0.42;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, step * 2.2);
    glow.addColorStop(0, "rgba(255, 45, 45, 0.95)");
    glow.addColorStop(0.3, "rgba(255, 45, 45, 0.4)");
    glow.addColorStop(1, "rgba(255, 45, 45, 0)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = glow;
    ctx.fillRect(x - step * 3, y - step * 3, step * 6, step * 6);
  });

  const type = Math.max(17, Math.min(32, width * 0.0205));
  const edge = width * 0.982;
  const head = height * 0.275;
  const cut = '"DIN Condensed", "Avenir Next Condensed", "Helvetica Neue Condensed", "Arial Narrow", "Roboto Condensed", Impact, sans-serif';
  ctx.save();
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "right";
  ctx.direction = "rtl";
  ctx.font = `bold ${type * 1.25}px "Geeza Pro", "Noto Naskh Arabic", Tahoma, serif`;
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = "#e6e9ff";
  ctx.fillText("ورود به جنگل تاریک muito doloroso بود", edge - type * 0.35, head + type * 0.95);
  ctx.direction = "ltr";
  const slant = `italic ${type * 1.04}px Georgia, "Times New Roman", serif`;
  const block = `bold ${type}px ${cut}`;
  ctx.font = slant;
  const tail = ctx.measureText("muito doloroso.").width;
  (
    [
      ["#ff2dd4", 2.2, 1.4, 0.4],
      ["#dfe2f2", 0, 0, 0.88],
    ] as [string, number, number, number][]
  ).forEach(([ink, dx, dy, strength]) => {
    ctx.fillStyle = ink;
    ctx.globalAlpha = strength;
    ctx.font = block;
    ctx.fillText("THE ENTRY INTO THE DARK FOREST", edge + dx, head + type * 1.7 + dy);
    ctx.fillText("WAS", edge - tail - type * 0.28 + dx, head + type * 2.62 + dy);
    ctx.font = slant;
    ctx.fillText("muito doloroso.", edge + dx, head + type * 2.62 + dy);
  });
  ctx.fillStyle = "#06050a";
  for (let fleck = 0; fleck < 520; fleck += 1) {
    ctx.globalAlpha = 0.35 + roll() * 0.55;
    const size = 0.5 + roll() * 1.7;
    ctx.fillRect(edge - roll() * type * 15, head + roll() * type * 3, size * (1 + roll() * 2.5), size);
  }
  ctx.restore();

  const small = document.createElement("canvas");
  small.width = Math.ceil(width / 2);
  small.height = Math.ceil(height / 2);
  const pen = small.getContext("2d");
  if (pen) {
    const grain = pen.createImageData(small.width, small.height);
    for (let at = 0; at < grain.data.length; at += 4) {
      const tone = roll();
      const light = tone > 0.5 ? 255 : 0;
      grain.data[at] = light;
      grain.data[at + 1] = light;
      grain.data[at + 2] = light;
      grain.data[at + 3] = Math.abs(tone - 0.5) * 2 * (light ? 26 : 70);
    }
    pen.putImageData(grain, 0, 0);
    ctx.globalAlpha = 1;
    ctx.drawImage(small, 0, 0, width, height);
  }

  const shade = ctx.createRadialGradient(width / 2, height * 0.45, reach * 0.2, width / 2, height / 2, reach * 0.75);
  shade.addColorStop(0, "rgba(0, 0, 0, 0)");
  shade.addColorStop(1, "rgba(0, 0, 0, 0.7)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height);
};

export const drawWear = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  const roll = dice(1053);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = "round";

  const fold = (across: boolean, at: number) => {
    const long = across ? width : height;
    for (let pass = 0; pass < 2; pass += 1) {
      ctx.beginPath();
      for (let along = 0; along <= long; along += 9) {
        const off = at + (roll() - 0.5) * 1.6 + pass * 2;
        if (across) ctx.lineTo(along, off);
        else ctx.lineTo(off, along);
      }
      ctx.strokeStyle = pass ? "rgba(0, 0, 0, 0.55)" : "rgba(214, 220, 255, 0.2)";
      ctx.lineWidth = pass ? 2.4 : 1.1;
      ctx.stroke();
    }
    for (let chip = 0; chip < long / 14; chip += 1) {
      const along = roll() * long;
      const off = at + (roll() - 0.5) * 7;
      ctx.fillStyle = `rgba(226, 230, 255, ${0.08 + roll() * 0.3})`;
      const size = 0.6 + roll() * 1.8;
      if (across) ctx.fillRect(along, off, size * 2.4, size);
      else ctx.fillRect(off, along, size, size * 2.4);
    }
  };
  fold(false, width * 0.5);
  fold(true, height * 0.335);
  fold(true, height * 0.668);

  for (let mark = 0; mark < 70; mark += 1) {
    const x = roll() * width;
    const y = roll() * height;
    const long = 8 + roll() * 70;
    const lean = (roll() - 0.5) * 0.9 + (roll() > 0.5 ? 0 : 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(lean) * long, y + Math.sin(lean) * long);
    ctx.strokeStyle = `rgba(225, 228, 250, ${0.03 + roll() * 0.1})`;
    ctx.lineWidth = 0.5 + roll();
    ctx.stroke();
  }

  for (let fleck = 0; fleck < 2600; fleck += 1) {
    const side = Math.floor(roll() * 4);
    const depth = Math.pow(roll(), 2.6) * Math.min(width, height) * 0.09;
    const along = roll();
    const x = side === 0 ? depth : side === 1 ? width - depth : along * width;
    const y = side === 2 ? depth : side === 3 ? height - depth : along * height;
    ctx.fillStyle = `rgba(230, 232, 250, ${0.05 + roll() * 0.28})`;
    const size = 0.5 + roll() * 2.2;
    ctx.fillRect(x, y, size, size);
  }
};
