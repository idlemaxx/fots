let made: Promise<HTMLCanvasElement> | null = null;

const build = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  const W = image.naturalWidth;
  const H = image.naturalHeight;
  const N = W * H;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) return canvas;
  pen.drawImage(image, 0, 0);
  const d = pen.getImageData(0, 0, W, H).data;

  const raw = new Uint8Array(N);
  for (let at = 0; at < N; at += 1) {
    if (Math.max(d[at * 4], d[at * 4 + 1], d[at * 4 + 2]) > 100) raw[at] = 1;
  }
  const label = new Int32Array(N);
  let best = 0;
  let most = 0;
  let count = 0;
  for (let start = 0; start < N; start += 1) {
    if (!raw[start] || label[start]) continue;
    count += 1;
    let size = 0;
    const stack = [start];
    label[start] = count;
    while (stack.length) {
      const at = stack.pop() as number;
      size += 1;
      const x = at % W;
      [at - 1, at + 1, at - W, at + W].forEach((near) => {
        if (near < 0 || near >= N || Math.abs((near % W) - x) > 1) return;
        if (raw[near] && !label[near]) {
          label[near] = count;
          stack.push(near);
        }
      });
    }
    if (size > most) {
      most = size;
      best = count;
    }
  }

  let x0 = W;
  let x1 = 0;
  let y0 = H;
  let y1 = 0;
  for (let at = 0; at < N; at += 1) {
    if (label[at] !== best) continue;
    const x = at % W;
    const y = (at - x) / W;
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  const pad = 3;
  const wide = y1 - y0 + 1 + pad * 2;
  const high = x1 - x0 + 1 + pad * 2;
  const mask = new Uint8Array(wide * high);
  const tone = new Float32Array(wide * high);
  for (let y = y0; y <= y1; y += 1) {
    for (let x = x0; x <= x1; x += 1) {
      const at = y * W + x;
      if (label[at] !== best) continue;
      const spot = (x - x0 + pad) * wide + (y1 - y + pad);
      mask[spot] = 1;
      tone[spot] = d[at * 4] * 0.3 + d[at * 4 + 1] * 0.59 + d[at * 4 + 2] * 0.11;
    }
  }

  const out = document.createElement("canvas");
  out.width = wide;
  out.height = high;
  const ink = out.getContext("2d");
  if (!ink) return out;
  const result = ink.createImageData(wide, high);
  const has = (x: number, y: number) => x >= 0 && x < wide && y >= 0 && y < high && mask[y * wide + x] === 1;
  let seed = 3546;
  const roll = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < high; y += 1) {
    for (let x = 0; x < wide; x += 1) {
      const spot = y * wide + x;
      let grey = -1;
      if (mask[spot]) {
        const level = Math.round(Math.max(0, Math.min(1, (tone[spot] - 105) / 110)) * 3) / 3;
        grey = 132 + level * 66;
        if (!has(x - 1, y) || !has(x, y - 1) || !has(x - 2, y) || !has(x, y - 2)) grey = 242;
        if (!has(x + 1, y) || !has(x, y + 1) || !has(x + 2, y) || !has(x, y + 2)) grey = 74;
        grey += (roll() - 0.5) * 38;
      } else if (has(x - 1, y) || has(x + 1, y) || has(x, y - 1) || has(x, y + 1) || has(x + 1, y + 1) || has(x - 1, y - 1)) {
        grey = 10;
      }
      if (grey < 0) continue;
      const value = Math.max(0, Math.min(255, grey));
      result.data[spot * 4] = value;
      result.data[spot * 4 + 1] = value;
      result.data[spot * 4 + 2] = Math.min(255, value * 0.97 + 4);
      result.data[spot * 4 + 3] = 255;
    }
  }
  ink.putImageData(result, 0, 0);
  return out;
};

export const glove = () => {
  if (!made) made = build("/world/glove.png");
  return made;
};
