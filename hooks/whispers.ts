export const WHISPERS: Record<string, string> = {
  mac: "it carries the others.",
  strix: "it never sleeps.",
  esp32: "found in the leaves. still answers.",
  stm32mp1: "keeps a room nobody enters.",
  de10lite: "can become anything.",
  galaxya01: "someone's old voice.",
  se051: "will not tell you.",
  I: "totally not a forest. trust me... i'm rain.",
  II: "something small is watching.",
  M: "pages. later.",
  take: "take what you found.",
};

export const LOCKED = ["LOCKED", "BLOQUEADO", "مُقفَل", "ЗАБЛОКОВАНО", "قفل شده", "VERROUILLÉ", "අගුළු දමා ඇත", "TRANCADO", "مقفول"];

export const FOREST = ["වනය", "ЛІС", "الغابة"];

export const SIDE = [">>> forest.is_real()", "نامعلوم", ">>> type(forest)", "<class 'rain'> | <class 'code'>"];

export const LOG = [
  "03:54:06.37  found حتّة: esp32-s3-mini-1, තවම පිළිතුරු දෙයි",
  "03:54:07.11  підібрано. حفظ mémoire...",
  "03:54:08.22  mãos: درست",
  "03:54:10.81  нести قطعة en dark الغابة...",
  "03:54:10.18  نواصل.",
];

export const GLYPHS = "01<>{}[]/\\=+*#$%&|_-:;ابتثجحخدذرزسشصضطظعغفقكلمنهويකගචජටඩණතදනපබමයරලවසහЖБГДЇЄФЦЧШЩЮЯabcdefxyz";

export const hash = (value: number) => {
  const wave = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return wave - Math.floor(wave);
};
