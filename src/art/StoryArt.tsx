/**
 * The first three chapters, drawn in fine gold lines. Every line sits exactly on the matching
 * photograph in public/media, so the drawing can turn into the picture without anything moving.
 */

const GOLD = '#E5B842';
const glow = '#F7D774';

/** Lines that draw themselves while their chapter opens. `parts`: how many separate strokes `d` has. */
const Ink = ({ d, parts = 1, wait = 0, width = 0.9, opacity }: { d: string; parts?: number; wait?: number; width?: number; opacity?: number }) => (
  <path className="ink" d={d} pathLength={parts} strokeWidth={width} opacity={opacity} style={{ transitionDelay: `${wait}s` }} />
);

const n = (value: number) => +value.toFixed(1);

/** One palm leaf: a curved rib from (x0, y0) to (x1, y1), with leaflets that hang from it. */
function frond([x0, y0, cx, cy, x1, y1]: number[]) {
  let d = `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`;
  for (let i = 1; i < 8; i++) {
    const t = 0.16 + i * 0.105;
    const u = 1 - t;
    const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const angle = Math.atan2(u * (cy - y0) + t * (y1 - cy), u * (cx - x0) + t * (x1 - cx));
    const long = 11.5 * Math.sin(Math.PI * Math.min(1, t * 0.9)) + 2;
    for (const side of [0.72, -0.72]) {
      d += `M${n(x)} ${n(y)}l${n(Math.cos(angle + side) * long)} ${n(Math.sin(angle + side) * long + 1.6)}`;
    }
  }
  return d;
}

const Palm = ({ trunk, fronds, wait }: { trunk: string; fronds: number[][]; wait: number }) => (
  <>
    <Ink d={trunk} parts={2} wait={wait} />
    {fronds.map((leaf, i) => (
      <Ink key={i} d={frond(leaf)} parts={9} wait={wait + 0.25 + i * 0.05} width={0.55} />
    ))}
  </>
);

const stars = [
  [28, 32], [71, 17], [128, 22], [205, 55], [225, 83], [14, 12], [185, 27], [148, 50], [48, 60], [91, 45],
  [68, 88], [31, 111], [51, 139], [145, 121], [208, 134], [188, 106], [165, 149], [108, 144], [168, 78], [88, 116],
];

/** Two homes under one sky, with two lights finding the same star. */
const Whisper = () => (
  <>
    <circle cx="120" cy="84" r="80" fill="url(#aura)" stroke="none" />
    {stars.map(([x, y], i) => (
      <circle key={i} className={i % 3 ? undefined : 'twinkle'} cx={x} cy={y} r={0.8 + (i % 3) * 0.4} fill={glow} stroke="none" />
    ))}
    <Ink d="M0 206Q22 203 45 210T72 208Q86 209 100 216T136 227" wait={0.1} />
    <Ink d="M106 219Q122 215 140 219Q158 211 168 213T190 217Q214 210 240 206" wait={0.2} width={0.6} />
    <Ink d="M0 259Q44 264 88 257T172 248T240 251" wait={0.3} />
    <Ink d="M31 228.500H42L60 240.500H28L17 239.500Z M42 228.500L28 240.500 M34 241V251H54V241" parts={3} wait={0.35} />
    <Ink d="M200 219.500H210L223 232H213L183 231Z M203 220L213 232 M187.500 231.500V244H211V232" parts={3} wait={0.45} />
    <path className="lamplight" d="M41 242.500h3.800v5.500h-3.800ZM197 234h4.500v5.500h-4.500Z" fill={glow} />
    <Ink d="M39.600 228C20 170 66 150 74 122S96 92 116 86" wait={0.7} width={1.6} />
    <Ink d="M203.500 219C226 176 176 156 170 128S146 92 124 86" wait={0.7} width={1.6} />
    <g transform="translate(120 84)">
      <use className="star-born" href="#glint" transform="scale(2.600)" />
    </g>
  </>
);

const lanterns = [[70, 166], [88, 171.5], [151, 171.5], [169.5, 166]];

/** Two family homes joined by a string of lamps. */
const Families = () => (
  <>
    <circle cx="120" cy="168" r="62" fill="url(#aura)" stroke="none" />
    <Ink d="M106.500 177A16 16 0 1 1 133.500 177" wait={0.1} />
    <Palm
      trunk="M4.500 222Q14 190 15.500 160T21 126 M9 215Q17 184 18.500 158T24 130"
      fronds={[
        [22, 100, 20, 72, 13, 53], [25, 98, 29, 72, 39, 62], [28, 98, 40, 71, 59, 79], [30, 104, 62, 88, 78, 109],
        [33, 112, 62, 116, 73, 143], [33, 118, 50, 128, 58, 156], [24, 126, 25, 146, 25, 166], [18, 114, 5, 124, 0, 148],
        [20, 100, 12, 76, 0, 65],
      ]}
      wait={0.2}
    />
    <Palm
      trunk="M239 226Q232 190 230 172T220 134 M233 205Q228 178 225 160T217 138"
      fronds={[
        [220, 112, 222, 88, 229, 69], [219, 110, 217, 84, 204, 77], [215, 113, 206, 88, 187, 91], [211, 118, 186, 100, 170, 117],
        [209, 128, 180, 130, 172, 152], [211, 131, 198, 140, 191, 154], [219, 140, 218, 158, 216, 176], [224, 126, 237, 132, 240, 157],
        [222, 110, 228, 88, 240, 80],
      ]}
      wait={0.3}
    />
    <Ink d="M30 173L49 154L68 173 M35 173L49 159L63 173 M41 169H57" parts={3} wait={0.35} />
    <Ink d="M210 173L191.500 154L173 173 M205 173L191.500 159L178 173 M184 169H200" parts={3} wait={0.4} />
    <Ink d="M30 173.500L0 193.500 M0 197.500H92 M69 174.500L92 197.500 M53 158L104.500 203.500 M92 197.500L104.500 203.500L102 208L96 204" parts={5} wait={0.45} />
    <Ink d="M210 173.500L240 192 M148 197.500H240 M171 174.500L148 197.500 M187.500 158L135.500 203.500 M148 197.500L135.500 203.500L138 208L144 204" parts={5} wait={0.5} />
    <Ink d="M24 178H72M17 183H77M10 188H82M3 193H87M168 178H216M163 183H224M158 188H232M153 193H240" parts={8} wait={0.7} width={0.45} opacity={0.8} />
    <Ink d="M15.500 198V240H81V198M81 240L97 230V205M15.500 234.500H81L97 226.500" parts={3} wait={0.6} />
    <Ink d="M225 198V240H160V198M160 240L143.500 230V205M225 234.500H160L143.500 226.500" parts={3} wait={0.65} />
    <Ink d="M40 234V204.500H56.500V234M48.200 205V234M184 234V204.500H200V234M191.800 205V234" parts={6} wait={0.75} width={0.7} />
    <Ink d="M21 208H33V222.500H21ZM27 208V222.500M63 208H75V222.500H63ZM69 208V222.500M165 208H177V222.500H165ZM171 208V222.500M207 208H219V222.500H207ZM213 208V222.500" parts={8} wait={0.8} width={0.7} />
    <Ink d="M112 224Q98 238 92 256T78 300M126 224Q140 238 148 256T168 300" parts={2} wait={0.6} />
    <Ink d="M8 262l2-7M12 262l1-8M16 262l-2-6M40 276l2-7M44 276l1-8M48 276l-2-6M196 268l2-7M200 268l1-8M204 268l-2-6M224 284l2-7M228 284l1-8M232 284l-2-6" parts={12} wait={0.8} width={0.6} />
    <Ink d="M49 154Q120 198 191.500 154" wait={0.9} width={1.1} />
    <g className="lamplight" fill={glow} stroke={GOLD} strokeWidth=".5">
      {lanterns.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}v1.500M${x - 1.8} ${y + 3}a1.800 1.800 0 0 1 3.600 0L${x + 2.2} ${y + 9}h-4.400ZM${x - 2.6} ${y + 9.6}h5.200`} />
      ))}
      <path d="M120 176V190M116.500 191H123.500M113.500 193.500H126.500Q124 198 120 198T113.500 193.500Z" />
    </g>
  </>
);

const candles = [
  { x: 40, top: 223 }, { x: 72, top: 198.5 }, { x: 104, top: 215 }, { x: 138, top: 189 }, { x: 170, top: 211 }, { x: 202, top: 227 },
];
const beads = Array.from({ length: 27 }, (_, i) => {
  const angle = Math.PI * (0.62 + (i / 26) * 1.76);
  return { x: n(120 + Math.cos(angle) * 62), y: n(92 + Math.sin(angle) * 54), big: i % 6 === 1 };
});

/** A rosary above a row of prayer candles. */
const Prayer = () => (
  <>
    <circle cx="120" cy="200" r="150" fill="url(#aura)" stroke="none" />
    {beads.map((b, i) => (
      <circle
        key={i}
        className="bead"
        style={{ transitionDelay: `${n(0.1 + i * 0.03)}s` }}
        cx={b.x}
        cy={b.y}
        r={b.big ? 5 : 4}
        strokeWidth=".9"
        fill={b.big ? '#F7D77433' : 'none'}
      />
    ))}
    <Ink d="M101 145L115 152 M139 145L125 152 M125 155a5 5 0 1 0-10 0a5 5 0 1 0 10 0 M120 160V168" parts={4} wait={0.8} />
    <Ink d="M118 168H122V176.500H130V180H122V201H118V180H110V176.500H118Z" wait={0.9} />
    <Ink d="M0 270H240 M0 284H240 M0 293H240" parts={3} wait={0.1} width={0.7} />
    {candles.map(({ x, top }, i) => (
      <g key={x}>
        <Ink
          d={`M${x - 8} 276V${top + 1}q8 3 16 0V276Z M${x - 8} ${top + 1}q8-3.500 16 0 M${x + 5} ${top + 3}v${8 + ((i * 5) % 9)} M${x} ${top}v-4`}
          parts={4}
          wait={0.2 + i * 0.07}
        />
        <path
          className="lamplight"
          d={`M${x} ${top - 22}q4.500 11 2.400 16.500a2.500 2.500 0 0 1-4.800 0Q${x - 4.5} ${top - 11} ${x} ${top - 22}Z`}
          fill={glow}
        />
      </g>
    ))}
  </>
);

const pictures = [Whisper, Families, Prayer];

export default function StoryArt({ index }: { index: number }) {
  const Picture = pictures[index];
  return (
    <svg className="drawing" viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke={GOLD} strokeLinecap="round" strokeLinejoin="round">
      <Picture />
    </svg>
  );
}

/** Light that keeps moving once the photograph has arrived: the star, the lanterns and the candle flames. */
const lights = [
  [{ x: 120, y: 84, r: 34 }],
  [{ x: 70, y: 172, r: 12 }, { x: 88, y: 178, r: 12 }, { x: 151, y: 178, r: 12 }, { x: 169.5, y: 172, r: 12 }, { x: 120, y: 191, r: 12 }],
  candles.map(({ x, top }) => ({ x, y: top - 11, r: 24 })),
];

export function StoryLight({ index }: { index: number }) {
  return (
    <svg className="light" viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lights[index].map(({ x, y, r }, i) => (
        <circle key={x} className="flicker" style={{ animationDelay: `${n(-i * 0.73)}s`, transformOrigin: `${x}px ${y}px` }} cx={x} cy={y} r={r} fill="url(#burst)" />
      ))}
    </svg>
  );
}
