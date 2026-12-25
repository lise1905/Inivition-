/** One illustration for each of the first three chapters. They come alive while their chapter is open. */

const stars = Array.from({ length: 22 }, (_, i) => ({
  x: 14 + ((i * 97) % 214),
  y: 12 + ((i * 61) % 150),
  r: 0.7 + (i % 3) * 0.45,
}));

/** Two homes under one sky, with two lights finding the same star. */
const Whisper = () => (
  <>
    <rect width="240" height="300" fill="#1F1A2B" />
    <rect y="120" width="240" height="180" fill="url(#dusk)" />
    {stars.map((s, i) => (
      <circle key={i} className={i % 4 ? '' : 'twinkle'} cx={s.x} cy={s.y} r={s.r} fill="#FFF1B8" />
    ))}
    <circle cx="120" cy="84" r="70" fill="url(#aura)" />
    <g className="draw" fill="none" stroke="#F7D774" strokeWidth="1.8" strokeLinecap="round">
      <path pathLength={1} d="M42 236C20 170 66 150 74 122S96 92 116 86" />
      <path pathLength={1} d="M200 226C226 176 176 156 170 128S146 92 124 86" />
    </g>
    <g transform="translate(120 84)">
      <use className="star-born" href="#glint" transform="scale(3.200)" />
    </g>
    <path d="M0 250Q50 216 112 246T240 232V300H0Z" fill="#2B2219" />
    <path d="M0 274Q70 244 140 270T240 262V300H0Z" fill="#1A1612" />
    <g fill="#120E0B">
      <path d="M26 252V238L42 228L58 238V252Z M184 244V230L200 220L216 230V244Z" />
    </g>
    <path d="M38 240h8v8h-8ZM196 232h8v8h-8Z" fill="#F7D774" />
  </>
);

const Palm = ({ x, y, flip = 1, size = 1 }: { x: number; y: number; flip?: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${flip * size} ${size})`} fill="none" strokeLinecap="round">
    <path d="M0 0Q10-50 0-108" stroke="#7A5526" strokeWidth="6" />
    <g className="palm-crown" stroke="#6F7A35" strokeWidth="7">
      <path d="M0-108Q-22-134-50-114M0-108Q-34-114-44-84M0-108Q18-138 46-122M0-108Q34-114 46-84M0-108Q-4-138-18-150M0-108Q12-138 24-148" />
    </g>
    <path d="M-5-102h.1M5-101h.1" stroke="#8F5B1F" strokeWidth="9" />
  </g>
);

const House = ({ x, tone }: { x: number; tone: string }) => (
  <g transform={`translate(${x} 234) scale(.86)`}>
    <rect x="-38" y="-44" width="76" height="44" fill="#FAF6F0" />
    <path d="M-52-42L-32-72H32L52-42Z" fill={tone} />
    <path d="M-22-72L0-94L22-72Z" fill={tone} />
    <path d="M-46-50H46M-40-60H40" stroke="#7F4417" opacity=".5" />
    <path d="M-10 0V-28H10V0Z" fill="#6B4322" />
    <path d="M-31-30H-18V-14H-31ZM18-30H31V-14H18Z" fill="#E5B842" stroke="#8F6718" />
  </g>
);

/** Two family homes joined by a string of lamps, with the date hanging between them. */
const Families = () => (
  <>
    <rect width="240" height="300" fill="#F3D37B" />
    <circle cx="120" cy="150" r="62" fill="#FAE7AE" />
    <Palm x={22} y={236} size={1.15} />
    <Palm x={220} y={236} flip={-1} size={1.05} />
    <path d="M0 230Q120 214 240 230V300H0Z" fill="#8A8B45" />
    <House x={48} tone="#B0672F" />
    <House x={192} tone="#9A4F27" />
    <g className="draw">
      <path pathLength={1} d="M48 153Q120 199 192 153" fill="none" stroke="#7A5526" strokeWidth="1.600" />
    </g>
    <g className="lamps">
      {[
        [70, 165], [88, 172], [152, 172], [170, 165],
      ].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}q-7 8 0 15q7-7 0-15`} fill="#E07B2E" stroke="#8F4A14" strokeWidth=".8" />
      ))}
    </g>
    <g className="swing" style={{ transformOrigin: '120px 176px' }}>
      <path d="M120 176V184" stroke="#7A5526" strokeWidth="1.600" />
      <rect x="99" y="184" width="42" height="44" rx="4" fill="#FAF6F0" stroke="#B88A2D" />
      <path d="M99 188a4 4 0 0 1 4-4H137a4 4 0 0 1 4 4V197H99Z" fill="#8E2F22" />
      <text x="120" y="194" textAnchor="middle" fontSize="8.500" fill="#FAF6F0">May</text>
      <text x="120" y="220" textAnchor="middle" fontSize="22" fill="#1A1612">9</text>
    </g>
    <path d="M0 262Q120 236 240 262V300H0Z" fill="#6D7134" />
    <path d="M104 300Q110 262 118 240H122Q130 262 136 300Z" fill="#E8D3A2" />
  </>
);

const candles = [
  { x: 40, h: 54 }, { x: 72, h: 78 }, { x: 104, h: 62 }, { x: 138, h: 88 }, { x: 170, h: 66 }, { x: 202, h: 50 },
];
const beads = Array.from({ length: 27 }, (_, i) => {
  const angle = Math.PI * (0.62 + (i / 26) * 1.76);
  return { x: 120 + Math.cos(angle) * 62, y: 92 + Math.sin(angle) * 54, big: i % 6 === 1 };
});

/** A rosary above a row of prayer candles. */
const Prayer = () => (
  <>
    <rect width="240" height="300" fill="#2A1712" />
    <circle cx="120" cy="196" r="150" fill="url(#aura)" />
    <g>
      <path d="M97 137L120 156L143 137M120 156V170" fill="none" stroke="#B88A2D" />
      {beads.map((b, i) => (
        <circle key={i} className="bead" style={{ transitionDelay: `${i * 0.03}s` }} cx={b.x} cy={b.y} r={b.big ? 5 : 3.4} fill={b.big ? '#F7D774' : '#C98A3A'} stroke="#6E4D10" strokeWidth=".7" />
      ))}
      <circle cx="120" cy="156" r="5.500" fill="#F7D774" stroke="#6E4D10" />
      <path d="M120 168V200M110 178H130" stroke="#F7D774" strokeWidth="5" strokeLinecap="round" />
    </g>
    <rect y="276" width="240" height="24" fill="#5A3419" />
    <path d="M0 276H240" stroke="#B88A2D" strokeWidth="2" />
    {candles.map(({ x, h }, i) => (
      <g key={x} transform={`translate(${x} 276)`}>
        <rect x="-8" y={-h} width="16" height={h} rx="3" fill={i % 2 ? '#FAF6F0' : '#F1E3C4'} />
        <path d={`M-8 ${-h + 5}q4 9 5 1t5 4 6-5v-5h-16Z`} fill="#fff" />
        <g transform={`translate(0 ${-h - 4})`}>
          <circle cy="-8" r="26" fill="url(#aura)" />
          <use className="flame" style={{ animationDelay: `${-i * 0.37}s` }} href="#flame" />
        </g>
      </g>
    ))}
  </>
);

const pictures = [Whisper, Families, Prayer];

export default function StoryArt({ index }: { index: number }) {
  const Picture = pictures[index];
  return (
    <svg className="story-art" viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {index === 0 && (
        <defs>
          <linearGradient id="dusk" x2="0" y2="1">
            <stop stopColor="#1F1A2B" stopOpacity="0" />
            <stop offset="1" stopColor="#8A5A2B" />
          </linearGradient>
        </defs>
      )}
      <Picture />
    </svg>
  );
}
