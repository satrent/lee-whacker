// The school eagle, taking a nap. Shh! Don't wake it up.
export default function Eagle({ awake = false }: { awake?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="eagle-svg"
      role="img"
      aria-label={awake ? "The school eagle, wide awake" : "The school eagle, napping"}
    >
      {/* brown body / shoulders */}
      <path d="M10 200 q10 -70 90 -70 q80 0 90 70 z" fill="#5b3a1e" />
      <path d="M40 200 q8 -40 30 -55 M160 200 q-8 -40 -30 -55" stroke="#3e2711" strokeWidth="5" fill="none" />
      {/* white head */}
      <path d="M45 150 q-15 -60 15 -100 q40 -40 85 -5 q30 30 15 105 q-55 20 -115 0 z" fill="#fff" stroke="#2b1a0e" strokeWidth="4" />
      {/* head feather tufts */}
      <path d="M70 42 l-8 -20 l18 14 l4 -22 l12 22 l10 -18 l4 22" fill="#fff" stroke="#2b1a0e" strokeWidth="4" strokeLinejoin="round" />

      {awake ? (
        <>
          {/* surprised: raised brows, big round eyes */}
          <path d="M60 74 q14 -10 28 0" stroke="#2b1a0e" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M112 74 q14 -10 28 0" stroke="#2b1a0e" strokeWidth="6" fill="none" strokeLinecap="round" />
          <circle cx="76" cy="98" r="14" fill="#ffcf33" stroke="#2b1a0e" strokeWidth="3" />
          <circle cx="124" cy="98" r="14" fill="#ffcf33" stroke="#2b1a0e" strokeWidth="3" />
          <circle cx="76" cy="98" r="5" fill="#2b1a0e" />
          <circle cx="124" cy="98" r="5" fill="#2b1a0e" />
          {/* open beak: SQUAWK! */}
          <path d="M80 116 q20 -12 40 0 q4 12 -4 20 l-32 0 q-8 -8 -4 -20 z" fill="#ffb703" stroke="#2b1a0e" strokeWidth="4" strokeLinejoin="round" />
          <ellipse cx="100" cy="136" rx="13" ry="9" fill="#b5651d" stroke="#2b1a0e" strokeWidth="3" />
          <text x="150" y="44" fontSize="34" fontWeight="700" fill="#e63946" stroke="#2b1a0e" strokeWidth="1.5">!</text>
        </>
      ) : (
        <>
          {/* sleepy closed eyes */}
          <path d="M64 100 q12 9 24 0" stroke="#2b1a0e" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M112 100 q12 9 24 0" stroke="#2b1a0e" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* rosy cheeks */}
          <ellipse cx="62" cy="116" rx="9" ry="6" fill="#f4a3a3" opacity="0.7" />
          <ellipse cx="138" cy="116" rx="9" ry="6" fill="#f4a3a3" opacity="0.7" />
          {/* relaxed hooked beak */}
          <path d="M82 116 q18 -10 36 0 q6 16 -6 30 q-4 -10 -12 -10 q-12 0 -18 -20 z" fill="#ffb703" stroke="#2b1a0e" strokeWidth="4" strokeLinejoin="round" />
          {/* Zzz */}
          <g className="zzz" fill="#3a6ea5" fontWeight="700" stroke="#fff" strokeWidth="1">
            <text x="140" y="60" fontSize="22">z</text>
            <text x="154" y="42" fontSize="28">z</text>
            <text x="170" y="22" fontSize="34">Z</text>
          </g>
        </>
      )}
    </svg>
  );
}
