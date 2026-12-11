export const BAR = 2;
export const BARS = 32;

const EIGHTH = BAR / 8;
const C = [261.63, 329.63, 392, 523.25];
const G = [196, 246.94, 293.66, 392];
const AM = [220, 261.63, 329.63, 440];
const F = [174.61, 220, 261.63, 349.23];
const GB = [246.94, 293.66, 392, 493.88];
const CE = [329.63, 392, 523.25, 659.25];
const FUP = [349.23, 440, 523.25, 698.46];
const GUP = [392, 493.88, 587.33, 783.99];
const DM = [293.66, 349.23, 440, 587.33];
const HOME = [C, G, AM, F];
const ROAD = [C, GB, AM, F, CE, FUP, GUP, GUP];
const BRIDGE = [F, C, DM, G];
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
const TUNE = [2, 4, 3, 2, 0, 2, 3, 5, 4, 3, 2, 3, 4, 2, 1, 0];
const PLACES = [
  [0, 0.42],
  [0.5, 0.42],
  [1, 0.9],
  [2.5, 0.42],
  [3, 0.9],
];

export const desk = (ctx: AudioContext) => {
  const open = ctx.createBiquadFilter();
  open.type = "lowpass";
  open.frequency.value = 2600;
  open.Q.value = 0.7;
  const bus = ctx.createGain();
  bus.gain.value = 4.2;
  const room = ctx.createConvolver();
  const long = Math.floor(ctx.sampleRate * 2.4);
  const tail = ctx.createBuffer(2, long, ctx.sampleRate);
  let seed = 24601;
  for (let side = 0; side < 2; side += 1) {
    const data = tail.getChannelData(side);
    for (let spot = 0; spot < long; spot += 1) {
      seed = (Math.imul(seed, 1103515245) + 12345) | 0;
      data[spot] = ((seed >>> 0) / 2147483648 - 1) * Math.pow(1 - spot / long, 2.6);
    }
  }
  room.buffer = tail;
  const wet = ctx.createGain();
  wet.gain.value = 0.22;
  const squeeze = ctx.createDynamicsCompressor();
  const master = ctx.createGain();
  master.gain.value = 0;
  open.connect(bus);
  bus.connect(squeeze);
  bus.connect(room).connect(wet).connect(squeeze);
  squeeze.connect(master).connect(ctx.destination);
  return { open, bus, master };
};

export const playBar = (ctx: AudioContext, open: AudioNode, bus: AudioNode, index: number, at: number) => {
  const note = (freq: number, when: number, hold: number, amount: number, type: OscillatorType) => {
    const key = ctx.createOscillator();
    const gain = ctx.createGain();
    key.type = type;
    key.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(amount, when + 0.012);
    gain.gain.exponentialRampToValueAtTime(amount * 0.1, when + hold);
    gain.gain.linearRampToValueAtTime(0.0001, when + hold + 0.07);
    key.connect(gain).connect(open);
    key.start(when);
    key.stop(when + hold + 0.1);
  };
  const kick = (when: number, amount: number) => {
    const key = ctx.createOscillator();
    const gain = ctx.createGain();
    key.type = "sine";
    key.frequency.setValueAtTime(130, when);
    key.frequency.exponentialRampToValueAtTime(44, when + 0.13);
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(amount, when + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0005, when + 0.3);
    key.connect(gain).connect(bus);
    key.start(when);
    key.stop(when + 0.32);
  };
  const sing = (step: number, when: number, hold: number, amount: number, type: OscillatorType, down = 1) => note(SCALE[Math.max(0, Math.min(SCALE.length - 1, step))] / down, when, hold, amount, type);

  const place = index % BARS;
  const part = place < 8 ? "home" : place < 16 ? "road" : place < 24 ? "full" : "breath";
  const inside = place % 8;
  const chord = part === "road" ? ROAD[inside] : part === "breath" ? BRIDGE[inside % 4] : HOME[inside % 4];
  const low = chord[0] / 4;

  chord.forEach((freq, voice) => note(freq / 2, at + voice * 0.03, BAR * 0.95, 0.036, voice % 2 ? "sine" : "triangle"));
  note(chord[0] / 8, at, BAR * 0.98, 0.09, "sine");

  if (part === "home") {
    for (let beat = 0; beat < 8; beat += 1) {
      const when = at + beat * EIGHTH;
      sing(TUNE[(inside * 8 + beat) % TUNE.length], when, EIGHTH * 1.5, 0.017, "triangle");
      if (inside >= 4 && beat % 2 === 0) note(chord[(beat * 3 + inside) % 4] * 2, when, EIGHTH * 1.6, 0.009, "triangle");
    }
    if (inside >= 4) [0, 4].forEach((beat) => kick(at + beat * EIGHTH, 0.04));
  }

  if (part === "road") {
    const lines = (inside >> 1) % 2 ? [2, 3, 4, 2, 1, 0, 2, 1, 0, 0] : [2, 4, 3, 2, 0, 2, 3, 5, 4, 3];
    const half = inside % 2;
    for (let beat = 0; beat < 8; beat += 1) {
      const when = at + beat * EIGHTH;
      note(chord[(beat * 3 + inside) % 4] * 2, when, EIGHTH * 1.6, 0.013, "triangle");
      if (beat % 2 === 1) note(low, when, EIGHTH * 0.8, 0.03, "triangle");
    }
    PLACES.forEach(([spot, hold], which) => {
      const when = at + spot * EIGHTH * 2;
      sing(lines[half * 5 + which], when, hold * EIGHTH * 2, 0.026, "sine", 2);
      sing(lines[half * 5 + which], when, hold * EIGHTH * 2, 0.008, "triangle");
    });
    [0, 4].forEach((beat) => kick(at + beat * EIGHTH, 0.045));
  }

  if (part === "full") {
    const shift = inside % 4 === 1 ? -1 : inside % 4 === 3 ? 1 : 0;
    for (let beat = 0; beat < 8; beat += 1) {
      const when = at + beat * EIGHTH;
      sing(TUNE[(inside * 8 + beat) % TUNE.length] + shift, when, EIGHTH * 1.5, 0.019, "triangle");
      sing(TUNE[(inside * 8 + beat) % TUNE.length] + shift, when, EIGHTH * 1.5, 0.014, "sine", 2);
      note(chord[(beat * 3 + 2) % 4] * 2, when + EIGHTH / 2, EIGHTH * 0.8, 0.007, "triangle");
      note(beat % 4 === 2 ? low * 2 : beat === 7 ? low * 1.5 : low, when, EIGHTH * 0.85, 0.045, "triangle");
    }
    [0, 4].forEach((beat) => kick(at + beat * EIGHTH, 0.06));
    [2, 6].forEach((beat) => note(6272, at + beat * EIGHTH, 0.03, 0.004, "square"));
  }

  if (part === "breath") {
    [0, 4].forEach((beat, which) => sing(TUNE[(inside * 2 + which) % TUNE.length], at + beat * EIGHTH, EIGHTH * 3.8, 0.04, "sine", 2));
    for (let beat = 0; beat < 8; beat += 2) note(chord[(beat * 3 + inside) % 4] * 2, at + beat * EIGHTH, EIGHTH * 1.6, 0.011, "triangle");
    if (inside === 7) for (let beat = 2; beat < 8; beat += 1) sing(beat - 2, at + beat * EIGHTH, EIGHTH * 1.3, 0.008 + beat * 0.0015, "triangle");
  }
};
