import { useRef, type RefObject } from 'react';
import { alongRingFinger, OpenHand, PinchHand } from '../art/Hands';
import { drawRing, RingBack, RingFront, type RingPose } from '../art/Ring';
import Scene, { showBeat } from '../components/Scene';
import { chapters, couple, ringBeats } from '../content';
import { fade, halfStage, pose, useParts, type Parts } from '../hooks/useParts';
import { useScene } from '../hooks/useScene';
import { beat, lerp, window4 } from '../lib/math';

const WIDTH = 420;
const HAND = { x: 152, y: 236 };
const WORN = 0.27;
const BEFORE_TIP = 1.4;

interface Exchange {
  /** Every hand and ring is posed as if seen from her side; his turn is the mirror image. */
  mirror: boolean;
  ring: 'hers' | 'his';
  open: string;
  pinch: string;
  /**
   * When the hands arrive, the ring is taken, it slides on, and the giver lets go. The first pair of
   * hands is gone before the second arrives, so nobody is ever seen with two.
   */
  at: { enter: number; take: number; tip: number; worn: number; release: number };
}

const exchanges: Exchange[] = [
  { mirror: false, ring: 'hers', open: 'brideOpen', pinch: 'groomPinch', at: { enter: 0.16, take: 0.25, tip: 0.3, worn: 0.4, release: 0.47 } },
  { mirror: true, ring: 'his', open: 'groomOpen', pinch: 'bridePinch', at: { enter: 0.55, take: 0.63, tip: 0.68, worn: 0.77, release: 0.83 } },
];

function drawExchange(parts: Parts, p: number, t: number, half: number, turn: Exchange) {
  const { at, mirror } = turn;
  const flip = (x: number) => (mirror ? WIDTH - x : x);
  const facing = mirror ? -1 : 1;

  // Rings leave the box together, then wait in the air until a hand takes them.
  const rise = beat(p, 0.05, 0.16);
  const wait = mirror ? beat(p, 0.18, 0.28) : 0;
  const taken = beat(p, at.enter + 0.03, at.take);
  const hover = Math.sin(t * 1.5 + (mirror ? 1.4 : 0)) * 5 * (1 - taken);
  const slide = lerp(BEFORE_TIP, WORN, beat(p, at.tip, at.worn));
  const finger = alongRingFinger(slide);

  // Hands: the receiver settles in place; in the last beat both return and rest together.
  const arrive = beat(p, at.enter, at.take);
  const leave = mirror ? 0 : beat(p, 0.47, 0.55);
  const together = beat(p, 0.83, 0.93);
  const back = mirror ? 1 : together;
  const offstage = -(half + 70) * (1 - arrive + leave * (1 - back));
  const handX = HAND.x + offstage + together * (mirror ? -18 : -8);
  const handY = HAND.y + (1 - arrive) * 40 + together * (mirror ? 54 : -14);
  const tilt = together * (mirror ? -5 : 7) + Math.sin(t * 1.1) * 0.7;
  const radians = (tilt * Math.PI) / 180;
  const onHand = {
    x: handX + finger.x * Math.cos(radians) - finger.y * Math.sin(radians),
    y: handY + finger.x * Math.sin(radians) + finger.y * Math.cos(radians),
  };

  const carried = beat(p, at.take, at.tip);
  const floatAt = {
    x: 210 + (mirror ? 1 : -1) * lerp(16, 48, rise) * (mirror ? -1 : 1),
    y: lerp(292, 176, rise) + hover - wait * 88,
  };
  const pickup = { x: 292, y: 200 };
  const x = lerp(lerp(floatAt.x, pickup.x, taken), onHand.x, carried);
  const y = lerp(lerp(floatAt.y, pickup.y, taken), onHand.y, carried);
  const spin = Math.abs(Math.cos(t * 0.9 + (mirror ? 0.9 : 0))) * 0.72 + 0.28;
  const ring: RingPose = {
    x: flip(x),
    y,
    size: lerp(lerp(lerp(17, 36, rise), 27, wait), 15.2, taken),
    open: spin * (1 - taken),
    tilt: facing * (finger.angle * carried + tilt * carried),
    side: facing,
  };
  drawRing(parts, turn.ring, ring, !mirror);
  fade(parts(`${turn.ring}Front`), beat(p, 0.02, 0.07));
  fade(parts(`${turn.ring}Back`), beat(p, 0.02, 0.07));

  pose(parts(turn.open), `translate(${flip(handX)} ${handY}) scale(${facing} 1) rotate(${tilt})`);

  // The giver's hand holds the ring until it is on, then draws back.
  const letGo = beat(p, at.worn + 0.015, at.release);
  const reach = 1 - beat(p, at.enter, at.take - 0.02);
  const pinchX = x + (reach + letGo) * (half + 70);
  const pinchY = y + reach * 60 - letGo * 24;
  pose(parts(turn.pinch), `translate(${flip(pinchX)} ${pinchY}) scale(${-facing} 1) rotate(${-finger.angle * carried * 0.5})`);
  const away = p < at.enter || p > at.release + 0.01;
  parts(turn.pinch).style.visibility = away ? 'hidden' : 'visible';
  parts(turn.open).style.visibility = p < at.enter ? 'hidden' : 'visible';

  const flash = window4(p, at.worn - 0.02, at.worn + 0.02, at.worn + 0.03, at.release + 0.03);
  pose(parts(`${turn.ring}Flash`), `translate(${ring.x} ${ring.y}) rotate(${p * 500}) scale(${0.2 + flash * 4})`);
  fade(parts(`${turn.ring}Flash`), flash);
}

export default function RingExchange({ track }: { track: RefObject<HTMLElement | null> }) {
  const stage = useRef<HTMLDivElement>(null);
  const parts = useParts(stage);

  useScene(track, (p, t) => {
    showBeat(stage.current!, p < 0.2 ? 0 : p < 0.54 ? 1 : p < 0.85 ? 2 : 3);
    const half = halfStage(stage.current!, 356, 390);

    // The lid lifts off the front of the box, then stands open behind it.
    pose(parts('lidClosed'), `translate(0 -42) scale(1 ${1 - beat(p, 0.005, 0.04)})`);
    pose(parts('lid'), `translate(0 -42) scale(1 ${beat(p, 0.035, 0.075)})`);
    const boxGone = beat(p, 0.15, 0.22);
    pose(parts('box'), `translate(210 ${330 + boxGone * 70}) scale(1.15)`);
    fade(parts('box'), 1 - boxGone);

    for (const turn of exchanges) drawExchange(parts, p, t, half, turn);

    const joined = beat(p, 0.88, 0.98);
    fade(parts('union'), joined);
    pose(parts('union'), `translate(210 ${104 - joined * 14 + Math.sin(t * 1.2) * 3}) scale(${0.5 + joined * 0.42})`);
    fade(parts('glow'), 0.35 + 0.4 * beat(p, 0.02, 0.12) * (1 - boxGone) + joined * 0.5);
    pose(parts('rays'), `translate(210 90) rotate(${t * 4}) scale(${0.3 + joined * 0.45})`);
    fade(parts('rays'), joined * 0.55);
  });

  return (
    <Scene name="rings" chapter={chapters[3]} beats={ringBeats} track={track} stage={stage}>
      <svg
        className="scene-art"
        viewBox="32 10 356 390"
        role="img"
        aria-label="He slides a ring onto her finger, she slides a ring onto his, and their hands rest together"
      >
        <circle data-part="glow" cx="210" cy="210" r="250" fill="url(#aura)" />
        <g data-part="rays" fill="#F7D774">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} transform={`rotate(${(i * 360) / 14})`} d="M-3-58L0-190L3-58Z" />
          ))}
        </g>
        <g data-part="union" fill="none">
          <circle cx="-22" r="34" stroke="#6E4D10" strokeWidth="11" />
          <circle cx="-22" r="34" stroke="url(#gold)" strokeWidth="8" />
          <circle cx="22" r="34" stroke="#6E4D10" strokeWidth="11" />
          <circle cx="22" r="34" stroke="url(#gold)" strokeWidth="8" />
          <path d="M4.500-21.500A34 34 0 0 1 11.500 6" stroke="#6E4D10" strokeWidth="11" />
          <path d="M3.500-22.500A34 34 0 0 1 11.200 8" stroke="#E9C254" strokeWidth="8" />
        </g>
        <g data-part="box">
          <g data-part="lid">
            <path d="M-72 0V-62Q-72-78-56-78H56Q72-78 72-62V0Z" fill="#4A3020" stroke="#B88A2D" strokeWidth="2" />
            <path d="M-60-4V-58Q-60-67-51-67H51Q60-67 60-58V-4Z" fill="#F1E3C4" stroke="#CDBB98" />
          </g>
          <path d="M-72-42H72V30Q72 44 58 44H-58Q-72 44-72 30Z" fill="#3A2518" stroke="#B88A2D" strokeWidth="2" />
          <path d="M-62-42H62V-30Q0-16-62-30Z" fill="#FAF6F0" />
          <path d="M-62 34H62" stroke="#B88A2D" strokeDasharray="1 5" strokeWidth="2.200" strokeLinecap="round" />
          <text className="box-monogram" y="19" textAnchor="middle">
            {couple.groom[0]} &amp; {couple.bride[0]}
          </text>
          <path data-part="lidClosed" d="M-75-4H75V26Q0 40-75 26Z" fill="#4A3020" stroke="#B88A2D" strokeWidth="2" />
        </g>
        <RingBack id="his" />
        <g data-part="groomOpen">
          <OpenHand who="groom" />
        </g>
        <RingFront id="his" />
        <g data-part="bridePinch">
          <PinchHand who="bride" />
        </g>
        <RingBack id="hers" />
        <g data-part="brideOpen">
          <OpenHand who="bride" />
        </g>
        <RingFront id="hers" stone />
        <g data-part="groomPinch">
          <PinchHand who="groom" />
        </g>
        <use data-part="hersFlash" href="#glint" />
        <use data-part="hisFlash" href="#glint" />
      </svg>
    </Scene>
  );
}
