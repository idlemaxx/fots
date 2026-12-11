const kept = new Map<string, Promise<HTMLCanvasElement>>();

const cut = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;
  ctx.drawImage(image, 0, 0);
  const { width, height } = canvas;
  const pixels = ctx.getImageData(0, 0, width, height);
  const data = pixels.data;
  const pale = (at: number) => data[at * 4] > 234 && data[at * 4 + 1] > 234 && data[at * 4 + 2] > 234;
  const done = new Uint8Array(width * height);
  const todo: number[] = [];
  const push = (at: number) => {
    if (done[at] || !pale(at)) return;
    done[at] = 1;
    todo.push(at);
  };
  for (let x = 0; x < width; x += 1) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    push(y * width);
    push(y * width + width - 1);
  }
  while (todo.length) {
    const at = todo.pop() as number;
    data[at * 4 + 3] = 0;
    const x = at % width;
    if (x > 0) push(at - 1);
    if (x < width - 1) push(at + 1);
    if (at >= width) push(at - width);
    if (at < width * (height - 1)) push(at + width);
  }
  ctx.putImageData(pixels, 0, 0);
  return canvas;
};

const drawn = new Map<string, Promise<HTMLCanvasElement>>();

const trace = async (src: string) => {
  const source = await cutout(src);
  const { width, height } = source;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const from = source.getContext("2d", { willReadFrequently: true });
  if (!ctx || !from) return source;
  const pixels = from.getImageData(0, 0, width, height);
  const data = pixels.data;
  const edge = new Uint8Array(width * height);
  const gap = (a: number, b: number) =>
    Math.abs(data[a * 4] - data[b * 4]) + Math.abs(data[a * 4 + 1] - data[b * 4 + 1]) + Math.abs(data[a * 4 + 2] - data[b * 4 + 2]) + Math.abs(data[a * 4 + 3] - data[b * 4 + 3]);
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const at = y * width + x;
      if (!data[at * 4 + 3] && !data[(at + 1) * 4 + 3] && !data[(at + width) * 4 + 3]) continue;
      if (gap(at - 1, at + 1) + gap(at - width, at + width) > 150) edge[at] = 1;
    }
  }
  const out = ctx.createImageData(width, height);
  const made = out.data;
  const lum = (at: number) => data[at * 4] * 0.3 + data[at * 4 + 1] * 0.59 + data[at * 4 + 2] * 0.11;
  const capAt = (at: number) => {
    if (at < 0 || at >= width * Math.floor(height * 0.19) || !data[at * 4 + 3]) return false;
    return data[at * 4 + 1] > data[at * 4 + 2] + 14 && Math.abs(data[at * 4] - data[at * 4 + 1]) < 28;
  };
  const left = Math.floor(width * 0.3);
  const top = Math.floor(height * 0.135);
  const boxWide = Math.ceil(width * 0.2);
  const boxTall = Math.ceil(height * 0.08);
  const inkAt = (at: number) => data[at * 4 + 3] > 0 && lum(at) < 74 && Math.abs(data[at * 4] - data[at * 4 + 1]) < 22 && Math.abs(data[at * 4 + 1] - data[at * 4 + 2]) < 22;
  const thin = new Uint8Array(boxWide * boxTall);
  for (let y = 0; y < boxTall; y += 1) {
    for (let x = 0; x < boxWide; x += 1) {
      const at = (top + y) * width + left + x;
      if (!inkAt(at)) continue;
      let dark = 0;
      for (let dy = -5; dy <= 5; dy += 1) {
        for (let dx = -5; dx <= 5; dx += 1) {
          if (inkAt(at + dy * width + dx)) dark += 1;
        }
      }
      if (dark < 44) thin[y * boxWide + x] = 1;
    }
  }
  const frame = new Uint8Array(boxWide * boxTall);
  for (let y = 5; y < boxTall - 5; y += 1) {
    for (let x = 5; x < boxWide - 5; x += 1) {
      let near = 9;
      for (let dy = -4; dy <= 4; dy += 1) {
        for (let dx = -4; dx <= 4; dx += 1) {
          if (thin[(y + dy) * boxWide + x + dx]) near = Math.min(near, Math.max(Math.abs(dx), Math.abs(dy)));
        }
      }
      frame[y * boxWide + x] = near <= 1 ? 1 : near <= 2 ? 2 : 0;
    }
  }
  const iceAt = (at: number) => data[at * 4 + 3] > 0 && data[at * 4 + 2] > data[at * 4] + 18 && data[at * 4 + 2] > 150;
  for (let y = 2; y < height - 2; y += 1) {
    for (let x = 2; x < width - 2; x += 1) {
      const at = y * width + x;
      const line = edge[at] || edge[at - 1] || edge[at - width];
      if (!line && !data[at * 4 + 3]) continue;
      const red = data[at * 4];
      const green = data[at * 4 + 1];
      const blue = data[at * 4 + 2];
      const boxed = x >= left && x < left + boxWide && y >= top && y < top + boxTall;
      const ring = boxed ? frame[(y - top) * boxWide + (x - left)] : 0;
      const icy = y < height * 0.36 && (iceAt(at) || iceAt(at - 2) || iceAt(at + 2) || iceAt(at - 2 * width) || iceAt(at + 2 * width));
      if (ring === 1) {
        made[at * 4] = 0;
        made[at * 4 + 1] = 0;
        made[at * 4 + 2] = 0;
        made[at * 4 + 3] = 255;
      } else if (ring === 2) {
        made[at * 4] = icy ? 120 : 226;
        made[at * 4 + 1] = icy ? 176 : 226;
        made[at * 4 + 2] = icy ? 255 : 236;
        made[at * 4 + 3] = 255;
      } else if (icy) {
        made[at * 4] = line ? 132 : red * 0.3;
        made[at * 4 + 1] = line ? 190 : green * 0.42;
        made[at * 4 + 2] = line ? 255 : blue * 0.62;
        made[at * 4 + 3] = 255;
      } else if (line && y < height * 0.19 && (capAt(at) || capAt(at - 3) || capAt(at + 3) || capAt(at - 3 * width) || capAt(at + 3 * width))) {
        made[at * 4] = 70 + red * 0.1;
        made[at * 4 + 1] = 214;
        made[at * 4 + 2] = 84 + blue * 0.1;
        made[at * 4 + 3] = 255;
      } else if (line) {
        let best = at;
        [at - 2, at + 2, at - 2 * width, at + 2 * width].forEach((near) => {
          if (data[near * 4 + 3] && lum(near) > lum(best)) best = near;
        });
        const top = Math.max(60, data[best * 4], data[best * 4 + 1], data[best * 4 + 2]);
        for (let c = 0; c < 3; c += 1) made[at * 4 + c] = Math.min(255, (data[best * 4 + c] / top) * 255 * 0.72 + 72);
        made[at * 4 + 3] = 255;
      } else {
        for (let c = 0; c < 3; c += 1) made[at * 4 + c] = data[at * 4 + c] * 0.1;
        made[at * 4 + 3] = 235;
      }
    }
  }
  ctx.putImageData(out, 0, 0);
  return canvas;
};

export const lined = (src: string) => {
  if (!drawn.has(src)) drawn.set(src, trace(src));
  return drawn.get(src) as Promise<HTMLCanvasElement>;
};

export const cutout = (src: string) => {
  if (!kept.has(src)) kept.set(src, cut(src));
  return kept.get(src) as Promise<HTMLCanvasElement>;
};
