// The school eagle: proud, fluffy, and definitely not for bonking.
export default function Eagle() {
  return (
    <svg viewBox="0 0 200 200" className="eagle-svg" role="img" aria-label="The school eagle">
      {/* brown body / shoulders */}
      <path d="M10 200 q10 -70 90 -70 q80 0 90 70 z" fill="#5b3a1e" />
      <path d="M40 200 q8 -40 30 -55 M160 200 q-8 -40 -30 -55" stroke="#3e2711" strokeWidth="5" fill="none" />
      {/* white head */}
      <path d="M45 150 q-15 -60 15 -100 q40 -40 85 -5 q30 30 15 105 q-55 20 -115 0 z" fill="#fff" stroke="#2b1a0e" strokeWidth="4" />
      {/* head feather tufts */}
      <path d="M70 42 l-8 -20 l18 14 l4 -22 l12 22 l10 -18 l4 22" fill="#fff" stroke="#2b1a0e" strokeWidth="4" strokeLinejoin="round" />
      {/* determined brows */}
      <path d="M58 82 l32 10" stroke="#2b1a0e" strokeWidth="7" strokeLinecap="round" />
      <path d="M142 82 l-32 10" stroke="#2b1a0e" strokeWidth="7" strokeLinecap="round" />
      {/* eyes */}
      <circle cx="76" cy="100" r="11" fill="#ffcf33" stroke="#2b1a0e" strokeWidth="3" />
      <circle cx="124" cy="100" r="11" fill="#ffcf33" stroke="#2b1a0e" strokeWidth="3" />
      <circle cx="78" cy="101" r="5" fill="#2b1a0e" />
      <circle cx="122" cy="101" r="5" fill="#2b1a0e" />
      <circle cx="80" cy="99" r="1.8" fill="#fff" />
      <circle cx="124" cy="99" r="1.8" fill="#fff" />
      {/* hooked yellow beak */}
      <path d="M82 116 q18 -10 36 0 q6 16 -6 30 q-4 -10 -12 -10 q-12 0 -18 -20 z" fill="#ffb703" stroke="#2b1a0e" strokeWidth="4" strokeLinejoin="round" />
      <path d="M92 124 q8 4 16 0" stroke="#2b1a0e" strokeWidth="3" fill="none" />
    </svg>
  );
}
