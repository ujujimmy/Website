/**
 * SEO artwork: one map pin standing above its neighbours. Drawn in SVG, so it
 * costs nothing to load and matches the glass renders beside it.
 */
const pin = "M0 0C-5-9-13-15-13-25a13 13 0 1 1 26 0C13-15 5-9 0 0Z";
const others = [
  [70, 150, 0.85],
  [120, 95, 0.65],
  [255, 90, 0.65],
  [318, 138, 0.85],
  [262, 205, 1],
  [112, 212, 1],
];

export function RankVisual() {
  return (
    <svg
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="A map where one business pin stands taller and brighter than the rest"
    >
      <defs>
        <linearGradient id="rv-pin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6d5cf6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <radialGradient id="rv-glow">
          <stop offset="0" stopColor="#22d3ee" stopOpacity=".34" />
          <stop offset=".5" stopColor="#6d5cf6" stopOpacity=".14" />
          <stop offset="1" stopColor="#6d5cf6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="#2b3350" strokeWidth="1.4" fill="none">
        {[-120, -60, 0, 60, 120, 180, 240, 300, 360, 420, 480].map((x) => (
          <path key={x} d={`M${200 + (x - 180) * 0.62} 60L${200 + (x - 180) * 1.5} 260`} />
        ))}
        {[62, 78, 98, 124, 156, 196, 246].map((y) => (
          <path key={y} d={`M0 ${y}H400`} />
        ))}
      </g>
      <ellipse cx="190" cy="168" rx="170" ry="92" fill="url(#rv-glow)" />
      {[34, 62, 92].map((r) => (
        <ellipse key={r} cx="190" cy="168" rx={r} ry={r * 0.36} fill="none" stroke="#22d3ee" strokeOpacity={0.62 - r / 180} strokeWidth="1.5" />
      ))}
      {others.map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d={pin} fill="#262c42" stroke="#4a5375" />
          <circle cy="-25" r="4.5" fill="#0a0c14" />
        </g>
      ))}
      <g transform="translate(190 168) scale(3)">
        <path d={pin} fill="url(#rv-pin)" stroke="#a5f3fc" strokeWidth=".5" />
        <circle cy="-25" r="5" fill="#06070c" />
      </g>
    </svg>
  );
}
