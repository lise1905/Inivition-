import { useRef, type RefObject } from 'react';
import Church from '../art/Church';
import { Bride, brideReach, Groom, groomReach, JoinedArms, placeFigures } from '../art/Couple';
import Scene, { showBeat } from '../components/Scene';
import { chapters, marriageBeats } from '../content';
import { fade, halfStage, pose, useParts } from '../hooks/useParts';
import { useScene } from '../hooks/useScene';
import { beat, lerp, window4 } from '../lib/math';

const PETALS = 44;
const GROUND = 474;
const DOOR_MIDDLE = 50;

const bays = [-1, 1].flatMap((side) => [0, 1, 2, 3, 4].map((n) => ({ side, x: 210 + side * (210 + n * 128) })));

/** The nave: a glowing apse with the cross, altar candles, and arched windows running to both sides. */
const Interior = () => (
  <>
    <rect x="-900" y="-300" width="2220" height="730" fill="#241A12" />
    {bays.map(({ x }) => (
      <g key={x}>
        <path d={`M${x - 34} 330V190a34 34 0 0 1 68 0V330Z`} fill="#8A5A1C" stroke="#B88A2D" strokeWidth="3" />
        <path d={`M${x - 24} 322V192a24 24 0 0 1 48 0V322Z`} fill="#E5B842" opacity=".75" />
        <path d={`M${x} 168V322M${x - 24} 232H${x + 24}M${x - 24} 278H${x + 24}`} stroke="#6B4322" strokeWidth="2.500" />
        <path d={`M${x} 178l9 14-9 14-9-14Z`} fill="#FFF1B8" />
      </g>
    ))}
    {bays.map(({ x, side }) => (
      <g key={x} fill="#3A2A1C" stroke="#8F6718">
        <path d={`M${x - side * 64 - 9} 430V96h18V430Z`} />
        <path d={`M${x - side * 64 - 15} 96h30v-12h-30Z`} />
      </g>
    ))}
    <path d="M62 430V176a148 148 0 0 1 296 0V430Z" fill="#4B3216" stroke="#B88A2D" strokeWidth="5" />
    <path d="M76 430V178a134 134 0 0 1 268 0V430Z" fill="#6A4719" />
    <circle cx="210" cy="150" r="200" fill="url(#aura)" />
    <g data-part="holyRays" fill="#F7D774">
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5})`} d={i % 2 ? 'M-4-34L0-150L4-34Z' : 'M-3-34L0-104L3-34Z'} />
      ))}
    </g>
    <circle cx="210" cy="146" r="60" fill="url(#burst)" />
    <path d="M203 92H217V128H246V142H217V214H203V142H174V128H203Z" fill="url(#gold)" stroke="#6E4D10" strokeWidth="1.500" />
    <path d="M112 372H308V430H112Z" fill="#FAF6F0" />
    <path d="M104 364H316V376H104Z" fill="#E5B842" stroke="#8F6718" />
    <path d="M112 376H308V390Q294 398 280 390T252 390T224 390T196 390T168 390T140 390T112 390Z" fill="#F1E3C4" stroke="#CDBB98" />
    {[124, 144, 164, 256, 276, 296].map((x, i) => (
      <g key={x} transform={`translate(${x} 364)`}>
        <rect x="-3.500" y={-34 - (i % 3) * 5} width="7" height={34 + (i % 3) * 5} fill="#FAF6F0" />
        <g transform={`translate(0 ${-37 - (i % 3) * 5}) scale(.62)`}>
          <use className="flame" style={{ animationDelay: `${-i * 0.41}s` }} href="#flame" />
        </g>
      </g>
    ))}
    <rect x="-900" y="430" width="2220" height="500" fill="#1A120C" />
    <path d="M-900 430H1320" stroke="#B88A2D" />
    <path d="M150 430H270L420 930H0Z" fill="#7A2B1E" />
    <path d="M156 430L18 930M264 430L402 930" stroke="#E5B842" strokeWidth="3" fill="none" />
    <ellipse cx="210" cy={GROUND + 4} rx="190" ry="15" fill="#000" opacity=".28" />
  </>
);

const Bell = ({ part }: { part: string }) => (
  <g data-part={part}>
    <path d="M0-400V0" stroke="#B88A2D" strokeWidth="2.500" />
    <path d="M-34 60Q-23 48-23 26Q-23 0 0 0Q23 0 23 26Q23 48 34 60Z" fill="url(#gold)" stroke="#6E4D10" strokeWidth="1.500" />
    <path d="M-30 52H30" stroke="#8F6718" strokeWidth="2.500" />
    <circle cy="65" r="6.500" fill="#8F6718" />
    <path d="M0 0Q-26-26-30-6Q-22 6 0 0Q26-26 30-6Q22 6 0 0" fill="#FAF6F0" stroke="#CDBB98" />
  </g>
);

export default function Marriage({ track }: { track: RefObject<HTMLElement | null> }) {
  const stage = useRef<HTMLDivElement>(null);
  const parts = useParts(stage);

  useScene(track, (p, t) => {
    showBeat(stage.current!, p < 0.26 ? 0 : p < 0.47 ? 1 : p < 0.78 ? 2 : 3);

    // Outside: the bells ring, the doors open, and we walk in through the light.
    const opened = beat(p, 0.03, 0.14);
    const enter = beat(p, 0.13, 0.31);
    if (enter < 1) {
      const zoom = 1.12 * 8 ** enter;
      const doorY = lerp(GROUND - DOOR_MIDDLE * 1.12, 290, enter);
      pose(parts('outside'), `translate(210 ${doorY}) scale(${zoom}) translate(0 ${DOOR_MIDDLE})`);
      pose(parts('leftDoor'), `translate(-32 0) scale(${1 - opened * 0.86} 1)`);
      pose(parts('rightDoor'), `translate(32 0) scale(${1 - opened * 0.86} 1)`);
      parts('doorLight').style.opacity = String(0.35 + opened * 0.65);
      const ring = Math.sin(t * 3.4) * 16;
      pose(parts('leftBell'), `translate(0 -198) rotate(${ring})`);
      pose(parts('rightBell'), `translate(0 -198) rotate(${-ring})`);
    }
    fade(parts('outside'), 1 - beat(p, 0.23, 0.3));
    fade(parts('night'), 1 - beat(p, 0.2, 0.28));
    const inside = beat(p, 0.19, 0.27);
    fade(parts('inside'), inside);
    if (inside === 0) return;
    pose(parts('nave'), `translate(210 300) scale(${lerp(0.82, 1, beat(p, 0.19, 0.36))}) translate(-210 -300)`);
    pose(parts('holyRays'), `translate(210 146) rotate(${t * 2.5})`);

    // They walk in from either side and meet.
    const walk = beat(p, 0.27, 0.45);
    const from = halfStage(stage.current!, 420, 500) + 150;
    const step = walk < 1 ? Math.round(from / 55) * walk * Math.PI : 0;
    const bob = Math.abs(Math.sin(step)) * 5;
    const breath = Math.sin(t * 1.5);
    const near = beat(p, 0.56, 0.62) - beat(p, 0.74, 0.8) * 0.25;
    const bride = { x: lerp(210 - from, 146, walk) + near * 10, y: GROUND - bob - breath * 0.6, width: 1, size: 0.98 };
    const groom = { x: lerp(210 + from, 272, walk) - near * 14, y: GROUND - bob + breath * 0.6, width: 1, size: 0.98 };
    placeFigures(parts, bride, groom);
    pose(parts('stride'), `rotate(${Math.sin(step) * 11} 0 -153)`);
    pose(parts('skirt'), `skewX(${Math.sin(step) * 3 + breath * 1.2 - (1 - walk) * walk * 14})`);

    // The minnu: shown close, then lowered to her neck by his hands.
    const shown = beat(p, 0.45, 0.53);
    const worn = beat(p, 0.58, 0.69);
    const neck = { x: bride.x + 1, y: bride.y - 211 * bride.size };
    const minnu = { x: lerp(210, neck.x, worn), y: lerp(236, neck.y, worn) };
    const size = lerp(2.5 * shown, 0.42, worn);
    pose(parts('minnu'), `translate(${minnu.x} ${minnu.y}) rotate(${Math.sin(t * 1.3) * 4 * (1 - worn)}) scale(${size})`);
    fade(parts('minnu'), shown);
    fade(parts('thread'), 1 - beat(p, 0.6, 0.67));
    const halo = shown * (1 - worn);
    pose(parts('minnuGlow'), `translate(${minnu.x} ${minnu.y + 44 * (1 - worn)}) scale(${0.3 + halo * 0.9})`);
    fade(parts('minnuGlow'), Math.max(halo, window4(p, 0.66, 0.7, 0.72, 0.79)));

    // His hands carry it to her neck, then find hers.
    const carry = beat(p, 0.54, 0.6);
    const joined = beat(p, 0.74, 0.82);
    const resting = { x: groom.x - 46, y: groom.y - 132 };
    const atNeck = { x: neck.x + 12, y: neck.y - 15 };
    const together = { x: (bride.x + groom.x) / 2 - 1, y: GROUND - 156 + breath };
    const hold = { x: lerp(minnu.x + 26, atNeck.x, worn), y: lerp(minnu.y + 6, atNeck.y, worn) };
    const his = {
      x: lerp(lerp(resting.x, hold.x, carry), together.x, joined),
      y: lerp(lerp(resting.y, hold.y, carry), together.y, joined),
    };
    groomReach(parts, groom, his, carry * (1 - joined) * 0.9);
    const hers = { x: bride.x + 40, y: bride.y - 138 };
    brideReach(parts, bride, { x: lerp(hers.x, together.x, joined), y: lerp(hers.y, together.y, joined) }, 0);
    const bow = window4(p, 0.58, 0.64, 0.72, 0.78);
    pose(parts('brideHead'), `rotate(${bow * 9 + joined * 6 + breath} 0 -237)`);
    pose(parts('groomHead'), `rotate(${-bow * 6 - joined * 6 - breath} 0 -246)`);

    // Bells and petals for the blessing.
    const joy = beat(p, 0.8, 0.9);
    const swing = Math.sin(t * 3.1) * 17 * joy;
    pose(parts('bellOne'), `translate(66 ${lerp(-520, 26, joy)}) rotate(${swing})`);
    pose(parts('bellTwo'), `translate(354 ${lerp(-520, 26, joy)}) rotate(${-swing})`);
    fade(parts('petals'), joy);
    parts('holyRays').style.opacity = String(0.22 + joy * 0.38);
    if (joy === 0) return;
    const petals = parts('petals').children;
    for (let i = 0; i < PETALS; i++) {
      const u = (i * 0.618 + p * 0.9 + t * (0.07 + (i % 5) * 0.012)) % 1;
      const x = -140 + ((i * 197) % 700) + Math.sin(i + u * 7) * 24;
      pose(petals[i], `translate(${x} ${-70 + u * 600}) rotate(${u * 420 + i * 40}) scale(${0.7 + (i % 4) * 0.2} ${0.5 + 0.5 * Math.cos(u * 14 + i)})`);
    }
  });

  return (
    <Scene name="marriage" chapter={chapters[4]} beats={marriageBeats} track={track} stage={stage}>
      <svg
        className="scene-art"
        viewBox="0 0 420 500"
        role="img"
        aria-label="Church doors open, the couple meet at the altar, he ties the minnu around her neck, and bells ring as petals fall"
      >
        <g data-part="inside">
          <g data-part="nave">
            <Interior />
          </g>
          <Bell part="bellOne" />
          <Bell part="bellTwo" />
          <g strokeLinecap="round" strokeLinejoin="round">
            <Groom />
            <Bride bouquet />
          </g>
          <JoinedArms />
          <circle data-part="minnuGlow" r="150" fill="url(#burst)" />
          <g data-part="minnu">
            <g data-part="thread" fill="none">
              <path d="M-26-42Q-31-66-30-96M26-42Q31-66 30-96" stroke="#8F6718" strokeWidth="4.500" />
              <path d="M-26-42Q-31-66-30-96M26-42Q31-66 30-96" stroke="#F7D774" strokeWidth="2.800" strokeDasharray="4 1.500" />
            </g>
            <path d="M-26-42Q-20-10 0 0Q20-10 26-42" fill="none" stroke="#8F6718" strokeWidth="4.500" />
            <path d="M-26-42Q-20-10 0 0Q20-10 26-42" fill="none" stroke="#F7D774" strokeWidth="2.800" strokeDasharray="4 1.500" />
            <circle r="4" fill="none" stroke="#E5B842" strokeWidth="2.500" />
            <path d="M0 4C9-3 23 3 19 18C16 29 7 34 0 44C-7 34-16 29-19 18C-23 3-9-3 0 4Z" fill="url(#gold)" stroke="#6E4D10" strokeWidth="1.500" />
            {[[0, 11], [0, 17], [0, 23], [0, 29], [0, 35], [-7, 17], [7, 17]].map(([x, y]) => (
              <circle key={`${x},${y}`} cx={x} cy={y} r="2.500" fill="#FFF6D6" stroke="#8F6718" strokeWidth=".8" />
            ))}
          </g>
          <g data-part="petals">
            {Array.from({ length: PETALS }, (_, i) => (
              <use key={i} href="#petalFall" fill={['#FAF6F0', '#F7D774', '#E5B842'][i % 3]} />
            ))}
          </g>
        </g>
        <g data-part="night">
          {Array.from({ length: 44 }, (_, i) => (
            <circle key={i} className={i % 5 ? '' : 'twinkle'} cx={-420 + ((i * 283) % 1260)} cy={-90 + ((i * 71) % 330)} r={0.8 + (i % 3) * 0.5} fill="#FFF1B8" />
          ))}
          <path d={`M-900 ${GROUND + 8}H1320V930H-900Z`} fill="#120D09" />
        </g>
        <g data-part="outside">
          <Church />
        </g>
      </svg>
    </Scene>
  );
}
