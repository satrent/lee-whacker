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

function clap() {
  const a = ac();
  if (!a) return;
  const len = Math.floor(a.sampleRate * 0.12);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
  const src = a.createBufferSource();
  src.buffer = buf;
  const bp = a.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 1500;
  const g = a.createGain();
  g.gain.value = 0.5;
  src.connect(bp).connect(g).connect(a.destination);
  src.start();
}

export const sfx = {
  pop: () => tone(500, 0.08, "sine", 0.06, 900),
  // a hand-clap "slap" plus a happy little chime
  highFive: () => {
    clap();
    tone(880, 0.12, "triangle", 0.1, undefined, 0.04);
    tone(1320, 0.14, "triangle", 0.08, undefined, 0.1);
  },
  apple: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.12, "triangle", 0.12, undefined, i * 0.07)),
  // a surprised "squawk"
  oops: () => {
    tone(700, 0.12, "sawtooth", 0.1, 1400);
    tone(1100, 0.18, "sawtooth", 0.08, 500, 0.12);
  },
  tick: () => tone(1000, 0.05, "square", 0.05),
  start: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.12, "square", 0.08, undefined, i * 0.09)),
  gameOver: () => [784, 659, 523, 392].forEach((f, i) => tone(f, 0.2, "triangle", 0.12, undefined, i * 0.15)),
};
