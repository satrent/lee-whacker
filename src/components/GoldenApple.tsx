import { useId } from "react";

// A shiny golden apple for the teacher, drawn so it looks the same on every device.
export default function GoldenApple() {
  const id = useId();
  const body = `${id}-body`;
  const glow = `${id}-glow`;
  return (
    <svg viewBox="0 0 200 200" className="apple-svg" role="img" aria-label="Golden apple">
      <defs>
        <radialGradient id={glow}>
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#ffd60a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd60a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={body} cx="38%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fff6c4" />
          <stop offset="35%" stopColor="#ffd23f" />
          <stop offset="75%" stopColor="#f0a500" />
          <stop offset="100%" stopColor="#b97800" />
        </radialGradient>
      </defs>

      {/* soft glow behind */}
      <circle cx="100" cy="112" r="96" fill={`url(#${glow})`} />

      {/* stem and leaf */}
      <path d="M100 62 q-2 -22 10 -36" stroke="#5b3a1e" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M108 44 q30 -26 56 -8 q-26 26 -56 8 z" fill="#4caf50" stroke="#2b1a0e" strokeWidth="4" strokeLinejoin="round" />
      <path d="M114 42 q20 -8 40 -6" stroke="#2e7d32" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* apple body */}
      <path
        d="M100 66 C 82 52, 36 52, 34 100 C 32 146, 66 182, 84 180 C 92 179, 96 175, 100 175 C 104 175, 108 179, 116 180 C 134 182, 168 146, 166 100 C 164 52, 118 52, 100 66 Z"
        fill={`url(#${body})`}
        stroke="#2b1a0e"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* shine */}
      <ellipse cx="68" cy="96" rx="12" ry="22" fill="#fff" opacity="0.7" transform="rotate(20 68 96)" />
      <circle cx="80" cy="130" r="5" fill="#fff" opacity="0.5" />

      {/* sparkles */}
      <path className="twinkle" d="M166 140 l4 -12 l4 12 l12 4 l-12 4 l-4 12 l-4 -12 l-12 -4 z" fill="#fff" stroke="#f0a500" strokeWidth="2" />
      <path className="twinkle late" d="M30 52 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 z" fill="#fff" stroke="#f0a500" strokeWidth="2" />
    </svg>
  );
}
