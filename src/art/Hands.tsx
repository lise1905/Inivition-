/**
 * Hands for the ring exchange. Both are drawn reaching right; mirror the group for the other person.
 * OpenHand waits with its fingers extended. PinchHand holds a ring at (0, 0) between finger and thumb.
 */
export type Who = 'bride' | 'groom';

const looks = {
  bride: { skin: '#e3ac86', line: '#a86f4c', nail: '#F2C9B4', slim: 0.92 },
  groom: { skin: '#cc9067', line: '#8a5636', nail: '#E2B493', slim: 1.06 },
};

/** The ring finger as a curve: a ring travels along it from beyond the tip to the base. */
const RING_FINGER = [[-10, 6], [44, -2], [94, 14]] as const;

export function alongRingFinger(t: number) {
  const [a, b, c] = RING_FINGER;
  const u = 1 - t;
  const at = (i: 0 | 1) => u * u * a[i] + 2 * u * t * b[i] + t * t * c[i];
  const slope = (i: 0 | 1) => u * (b[i] - a[i]) + t * (c[i] - b[i]);
  return { x: at(0), y: at(1), angle: (Math.atan2(slope(1), slope(0)) * 180) / Math.PI };
}

function Finger({ d, width, who }: { d: string; width: number; who: Who }) {
  const { skin, line, slim } = looks[who];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={line} strokeWidth={width * slim + 2.4} />
      <path d={d} stroke={skin} strokeWidth={width * slim} />
    </g>
  );
}

function Nail({ x, y, turn, who }: { x: number; y: number; turn: number; who: Who }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${turn})`}
      d="M-7-5.500Q6-7 8 0Q6 7-7 5.500Q-9 0-7-5.500"
      fill={looks[who].nail}
      stroke={looks[who].line}
      strokeWidth=".8"
    />
  );
}

/** Sleeves run far past the edge of the drawing so they still reach the side of a wide screen. */
function Sleeve({ who }: { who: Who }) {
  if (who === 'groom') {
    return (
      <g>
        <path d="M-1100-46H-168V44H-1100Z" fill="#2B241D" />
        <path d="M-1100-46H-168V44H-1100" fill="none" stroke="#B88A2D" strokeWidth="1.500" />
        <path d="M-1100 20Q-400 10-168 24" fill="none" stroke="#1A1612" strokeWidth="5" opacity=".6" />
        <path d="M-172-40H-146Q-141 0-146 38H-172Z" fill="#FAF6F0" stroke="#C9B997" />
        <circle cx="-158" cy="20" r="5.500" fill="url(#gold)" stroke="#7A5614" />
      </g>
    );
  }
  return (
    <g>
      <path d="M-1100-38Q-400-46-176-38V34Q-400 44-1100 36Z" fill="#F6EEDF" />
      <path d="M-1100-38Q-400-46-176-38M-1100 36Q-400 44-176 34" fill="none" stroke="#CDBB98" strokeWidth="1.500" />
      <path d="M-176-40q14 5 4 12q14 4 3 12q13 5 2 13q13 5 1 13q12 6-1 12q9 7-9 14Z" fill="#F6EEDF" stroke="#CDBB98" />
      <path d="M-560-20Q-380-34-190-20M-560 0Q-380-12-190 0M-560 20Q-380 12-190 18" fill="none" stroke="#E5B842" strokeWidth="3" strokeDasharray="1 11" strokeLinecap="round" />
    </g>
  );
}

const Bangles = () => (
  <g fill="none">
    {[-148, -139, -130].map((x, i) => (
      <g key={x}>
        <path d={`M${x} ${-31 + i}Q${x + 11} 0 ${x} ${27 - i}`} stroke="#7A5614" strokeWidth="6" />
        <path d={`M${x} ${-31 + i}Q${x + 11} 0 ${x} ${27 - i}`} stroke={i === 1 ? '#F7D774' : '#E5B842'} strokeWidth="4" />
      </g>
    ))}
  </g>
);

export function OpenHand({ who }: { who: Who }) {
  const { skin, line } = looks[who];
  return (
    <g>
      <Finger who={who} width={24} d="M-104-26Q-70-66-22-74" />
      <Nail who={who} x={-24} y={-75} turn={-10} />
      <Finger who={who} width={21} d="M-26 30Q18 30 60 48" />
      <Finger who={who} width={22.5} d="M-10 6Q44-2 94 14" />
      <Finger who={who} width={23.5} d="M-10-18Q50-32 106-18" />
      <Finger who={who} width={22.500} d="M-20-42Q34-60 84-52" />
      <path
        d="M-200-28C-160-30-132-32-108-42C-80-56-44-60-18-53Q-2-34 0-10Q2 22-22 40C-50 50-92 42-122 32Q-160 22-200 24Z"
        fill={skin}
      />
      <path
        d="M-200-28C-160-30-132-32-108-42M-60-55Q-34-58-18-53M-22 41C-50 50-92 42-122 32Q-160 22-200 24"
        fill="none"
        stroke={line}
        strokeWidth="1.300"
      />
      <g fill="none" stroke={line} strokeWidth="1.100" opacity=".6" strokeLinecap="round">
        <path d="M-16-46q5 4 4 9M-6-22q6 4 5 9M-6 2q6 4 5 9M-22 26q5 4 4 8" />
        <path d="M36-61q4 6 3 12M50-31q5 6 4 12M42-6q4 6 3 11M22 28q3 5 2 9" />
      </g>
      <Nail who={who} x={86} y={-52} turn={6} />
      <Nail who={who} x={108} y={-17} turn={12} />
      <Nail who={who} x={96} y={14.500} turn={16} />
      <Nail who={who} x={61} y={48.500} turn={22} />
      <Sleeve who={who} />
      {who === 'bride' && <Bangles />}
    </g>
  );
}

export function PinchHand({ who }: { who: Who }) {
  const { skin, line } = looks[who];
  return (
    <g>
      <Finger who={who} width={20} d="M-104 6Q-66-6-58 30Q-62 44-76 42" />
      <Finger who={who} width={21.500} d="M-98-12Q-50-34-38 14Q-40 32-54 34" />
      <Finger who={who} width={22} d="M-94-28Q-40-60-22-8" />
      <path
        d="M-230-24C-190-26-160-36-132-48C-112-56-88-54-80-40Q-74-20-80 6Q-88 38-116 42C-150 44-190 28-230 28Z"
        fill={skin}
      />
      <path
        d="M-230-24C-190-26-160-36-132-48C-112-56-96-54-88-50M-116 42C-150 44-190 28-230 28"
        fill="none"
        stroke={line}
        strokeWidth="1.300"
      />
      <Finger who={who} width={23.500} d="M-126 26Q-84 54-46 40Q-20 32-4 24" />
      <Nail who={who} x={-8} y={27} turn={-20} />
      <Finger who={who} width={22} d="M-96-38Q-50-78-22-54Q-8-42-3-25" />
      <Nail who={who} x={-6} y={-31} turn={66} />
      <path d="M-104-46Q-92-50-84-40" fill="none" stroke={skin} strokeWidth="16" strokeLinecap="round" />
      <g transform="translate(-30 0)">
        <Sleeve who={who} />
        {who === 'bride' && <Bangles />}
      </g>
    </g>
  );
}
