const GOLD = '#E5B842';

/** One tall church door, hinged on its left side. The other door is the same drawing, mirrored. */
const Leaf = ({ side }: { side: 'left' | 'right' }) => (
  <svg className={`door door-${side}`} viewBox="0 0 120 300" preserveAspectRatio="none">
    <g transform={side === 'right' ? 'matrix(-1 0 0 1 120 0)' : undefined} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0H120V300H0Z" fill="url(#oak)" />
      <path d="M20 0V300M40 0V300M60 0V300M80 0V300M100 0V300" stroke="#120d09" strokeWidth="1.200" />
      <path d="M21.200 0V300M41.200 0V300M61.200 0V300M81.200 0V300M101.200 0V300" stroke="#8a5a2c" strokeWidth=".5" opacity=".5" />
      <path d="M116 0V300M112 0V300" stroke={GOLD} strokeWidth=".9" />
      <g stroke={GOLD}>
        {/* A pointed window with a cross, a row of leaves, and a panel below */}
        <path d="M24 150V84Q26 50 64 26Q102 50 104 84V150Z" strokeWidth="1.300" />
        <path d="M29 145V86Q31 56 64 34Q97 56 99 86V145Z" strokeWidth=".6" />
        <path d="M61 62H67V82H83V88H67V128H61V88H45V82H61Z" strokeWidth="1.100" />
        <path d="M64 62V56M45 85H39M83 85H89M64 128V134" strokeWidth=".9" />
        <circle cx="64" cy="85" r="13" strokeWidth=".6" />
        <path d="M24 200H104V270H24ZM29 205H99V265H29Z" strokeWidth="1" />
        <path d="M64 210Q86 222 86 235T64 260Q42 248 42 235T64 210ZM64 210V260M42 235H86" strokeWidth=".7" />
        <path d="M64 223Q72 229 72 235T64 247Q56 241 56 235T64 223Z" strokeWidth=".7" />
        {/* Strap hinges */}
        {[166, 283].map((y) => (
          <path key={y} d={`M0 ${y - 3}H58Q66 ${y - 3} 72 ${y - 9}M0 ${y + 3}H58Q66 ${y + 3} 72 ${y + 9}M60 ${y}H84l5-3.500 5 3.500-5 3.500-5-3.500`} strokeWidth="1" />
        ))}
        {/* The ring handle */}
        <circle cx="103" cy="178" r="8.500" strokeWidth="1.800" />
        <circle cx="103" cy="169" r="3" fill={GOLD} strokeWidth="1" />
      </g>
    </g>
  </svg>
);

/** Closed church doors in the arch. They swing inwards, into the light, when the film behind them starts. */
export default function Doors() {
  return (
    <div className="doors">
      <svg width="0" height="0" className="defs">
        <linearGradient id="oak">
          <stop stopColor="#1d130c" />
          <stop offset=".5" stopColor="#3a2515" />
          <stop offset="1" stopColor="#2a1a0f" />
        </linearGradient>
      </svg>
      <Leaf side="left" />
      <Leaf side="right" />
    </div>
  );
}
