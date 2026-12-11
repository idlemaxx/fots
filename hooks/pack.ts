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
  const back = [d[(W - 2) * 4], d[(W - 2) * 4 + 1], d[(W - 2) * 4 + 2]];

  let mask: Uint8Array = new Uint8Array(N);
  for (let at = 0; at < N; at += 1) {
    const red = d[at * 4];
    const green = d[at * 4 + 1];
    const blue = d[at * 4 + 2];
    const flat = Math.abs(red - back[0]) + Math.abs(green - back[1]) + Math.abs(blue - back[2]) < 7;
    if (!flat && red - green <= 6) mask[at] = 1;
  }

  const morph = (from: Uint8Array, reach: number, grow: boolean) => {
    const next = new Uint8Array(N);
    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        let value = grow ? 0 : 1;
        for (let dy = -reach; dy <= reach && (grow ? !value : value); dy += 1) {
          for (let dx = -reach; dx <= reach; dx += 1) {
            const yy = y + dy;
            const xx = x + dx;
            const has = yy < 0 || yy >= H || xx < 0 || xx >= W ? 0 : from[yy * W + xx];
            if (grow && has) {
              value = 1;
              break;
            }
            if (!grow && !has) {
              value = 0;
              break;
            }
          }
        }
        next[y * W + x] = value;
      }
    }
    return next;
  };

  const largest = (from: Uint8Array) => {
    const label = new Int32Array(N);
    let best = 0;
    let most = 0;
    let count = 0;
    for (let start = 0; start < N; start += 1) {
      if (!from[start] || label[start]) continue;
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
          if (from[near] && !label[near]) {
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
    const next = new Uint8Array(N);
    for (let at = 0; at < N; at += 1) if (label[at] === best) next[at] = 1;
    return next;
  };

  mask = largest(mask);
  mask = morph(morph(mask, 2, true), 2, false);
  const open = new Uint8Array(N);
  const stack: number[] = [];
  for (let x = 0; x < W; x += 1) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y += 1) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const at = stack.pop() as number;
    if (at < 0 || at >= N || open[at] || mask[at]) continue;
    open[at] = 1;
    const x = at % W;
    if (x > 0) stack.push(at - 1);
    if (x < W - 1) stack.push(at + 1);
    stack.push(at - W, at + W);
  }
  for (let at = 0; at < N; at += 1) if (!open[at]) mask[at] = 1;
  mask = largest(morph(morph(mask, 3, false), 3, true));

  const left = new Int32Array(H).fill(-1);
  const right = new Int32Array(H).fill(-1);
  let top = H;
  let bottom = 0;
  const span = () => {
    left.fill(-1);
    right.fill(-1);
    top = H;
    bottom = 0;
    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        if (!mask[y * W + x]) continue;
        if (left[y] < 0) left[y] = x;
        right[y] = x;
      }
      if (left[y] >= 0) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
  };
  span();
  const tall = bottom - top + 1;
  const body: number[] = [];
  for (let y = top + Math.round(tall * 0.3); y < top + Math.round(tall * 0.5); y += 1) body.push(left[y]);
  body.sort((a, b) => a - b);
  const wall = body[body.length >> 1] - 1;
  for (let y = top; y < top + Math.round(tall * 0.3); y += 1) {
    for (let x = 0; x < wall; x += 1) mask[y * W + x] = 0;
  }
  mask = largest(mask);
  span();

  const middle = (list: Int32Array, y: number, reach: number) => {
    const values: number[] = [];
    for (let step = -reach; step <= reach; step += 1) values.push(list[Math.min(bottom, Math.max(top, y + step))]);
    values.sort((a, b) => a - b);
    return values[values.length >> 1];
  };
  let from = W;
  let to = 0;
  for (let y = top; y <= bottom; y += 1) {
    from = Math.min(from, left[y]);
    to = Math.max(to, right[y]);
  }
  const pad = 4;
  const wide = to - from + 1 + pad * 2;
  const high = bottom - top + 1 + pad * 2;
  const out = document.createElement("canvas");
  out.width = wide;
  out.height = high;
  const ink = out.getContext("2d");
  if (!ink) return out;
  const result = ink.createImageData(wide, high);
  const filled = new Uint8Array(wide * high);
  const tone = (value: number) => Math.max(0, Math.min(255, (255 * Math.pow(value / 255, 1 / 2.4) - 62) * 2.3));
  for (let y = top; y <= bottom; y += 1) {
    const l = Math.min(left[y], middle(left, y, 5));
    const r = Math.max(right[y], middle(right, y, 5));
    for (let x = l; x <= r; x += 1) {
      let pick = x;
      if (!mask[y * W + pick]) {
        let ahead = x;
        while (ahead <= right[y] && !mask[y * W + ahead]) ahead += 1;
        let behind = x;
        while (behind >= left[y] && !mask[y * W + behind]) behind -= 1;
        pick = ahead <= right[y] && (behind < left[y] || ahead - x <= x - behind) ? ahead : Math.max(left[y], behind);
      }
      const source = (y * W + pick) * 4;
      const spot = (y - top + pad) * wide + (x - from + pad);
      for (let c = 0; c < 3; c += 1) result.data[spot * 4 + c] = tone(d[source + c]);
      result.data[spot * 4 + 3] = 255;
      filled[spot] = 1;
    }
  }
  for (let at = 0; at < wide * high; at += 1) {
    if (filled[at]) continue;
    const x = at % wide;
    const touches = [at - 1, at + 1, at - wide, at + wide].some((near) => near >= 0 && near < wide * high && Math.abs((near % wide) - x) <= 1 && filled[near]);
    if (!touches) continue;
    result.data[at * 4] = 6;
    result.data[at * 4 + 1] = 5;
    result.data[at * 4 + 2] = 12;
    result.data[at * 4 + 3] = 255;
  }
  ink.putImageData(result, 0, 0);
  return out;
};

export const pack = () => {
  if (!made) made = build("/world/pack.png");
  return made;
};
