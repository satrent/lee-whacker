// Tiny synthesized sound effects (no audio files needed).
let ctx: AudioContext | null = null;

function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = "square", vol = 0.15, slideTo?: number, delay = 0) {
  const a = ac();
  if (!a) return;
  const t = a.currentTime + delay;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur);
}

export const sfx = {
  pop: () => tone(500, 0.08, "sine", 0.06, 900),
  bonk: () => {
    tone(180, 0.15, "square", 0.18, 60);
    tone(900, 0.1, "triangle", 0.1, 1400);
  },
  apple: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.12, "triangle", 0.12, undefined, i * 0.07)),
  oops: () => {
    tone(400, 0.25, "sawtooth", 0.12, 120);
    tone(300, 0.3, "sawtooth", 0.1, 90, 0.12);
  },
  tick: () => tone(1000, 0.05, "square", 0.05),
  start: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.12, "square", 0.08, undefined, i * 0.09)),
  gameOver: () => [784, 659, 523, 392].forEach((f, i) => tone(f, 0.2, "triangle", 0.12, undefined, i * 0.15)),
};
