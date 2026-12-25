import { useRef } from 'react';
import { Bride, Groom, JoinedArms, joinHands, placeFigures } from '../art/Couple';
import { pose, useParts } from '../hooks/useParts';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { useScene } from '../hooks/useScene';
import { beat, clamp, ease } from '../lib/math';
import { couple } from '../content';

const SPARKS = 26;

/** A church arch, centred on the screen, as a hole cut out of the stage. */
function archWindow(w: number, h: number, open: number) {
  const half = open * Math.hypot(w, h) * 0.75;
  const cx = w / 2;
  const cy = h * 0.42;
  const foot = cy + half * 1.5;
  return `path(evenodd, "M0 0H${w}V${h}H0Z M${cx - half} ${foot}V${cy}A${half} ${half} 0 0 1 ${cx + half} ${cy}V${foot}Z")`;
}

export default function Opening({ onArrive }: { onArrive: () => void }) {
  const track = useRef<HTMLElement>(null);
  const floor = useRef<HTMLDivElement>(null);
  const parts = useParts(floor);
  const arrived = useRef(false);

  useScene(
    track,
    (p, t) => {
      const stage = floor.current!;
      const gone = p > 0.999;
      stage.inert = gone;
      stage.style.visibility = gone ? 'hidden' : '';
      if (p > 0.86 && !arrived.current) {
        arrived.current = true;
        onArrive();
      }
      if (gone) return;

      // The couple bow out, then the arch behind them widens into the invitation.
      const leaving = beat(p, 0.74, 0.84);
      const open = ease((p - 0.8) / 0.2);
      stage.style.clipPath = open > 0 ? archWindow(stage.clientWidth, stage.clientHeight, open) : '';
      parts('scene').style.opacity = String(1 - leaving);

      const approach = beat(p, 0, 0.26);
      const turn = beat(p, 0.26, 0.64) * Math.PI * 2;
      const finish = beat(p, 0.6, 0.72);
      const depth = Math.sin(turn);
      const facing = Math.cos(turn);
      const breath = Math.sin(t * 1.65);
      const sway = Math.sin(p * 6 * Math.PI) * (1 - finish) + breath * 0.58;
      const radius = 82 - 37 * approach + 20 * finish;
      const center = 210 + 9 * sway;
      const lift = Math.abs(depth) * 10 + breath * breath * 2.6;
      // They look narrowest when one passes directly behind the other.
      const width = (0.46 + 0.54 * Math.abs(facing)) * (facing < 0 ? -1 : 1);
      const bride = { x: center - radius * facing, y: 365 + 12 * depth - lift, width, size: 1 + depth * 0.072 };
      const groom = { x: center + radius * facing, y: 365 - 12 * depth - lift, width, size: 1 - depth * 0.072 };
      placeFigures(parts, bride, groom);
      const pair = parts('pair');
      const front = parts(depth >= 0 ? 'bride' : 'groom');
      if (front !== pair.lastElementChild) pair.append(front);

      const lean = 9 * (1 - finish) * facing;
      pose(parts('brideHead'), `rotate(${lean + sway * 4} 0 -237)`);
      pose(parts('groomHead'), `rotate(${-lean + sway * 4} 0 -246)`);
      pose(parts('stride'), `rotate(${8 * depth + 3 * sway} 0 -153)`);
      const flutter = 2.7 * Math.sin(t * 1.65 - 0.7);
      pose(
        parts('skirt'),
        `skewX(${-depth * 10 + sway * 3 + flutter}) translate(${-30 * depth + 9 * sway + 3 * flutter} 0)`,
      );
      // Hands go up before they pass, so an arm never crosses a face.
      const raise = ease(Math.sin(turn / 2) * 1.7);
      joinHands(
        parts,
        bride,
        groom,
        { x: center + 33 * depth ** 5, y: 158 - 40 * approach - 84 * raise + 86 * finish },
        raise,
        facing,
      );
      parts('halo').style.opacity = String(0.66 + 0.22 * approach + 0.12 * breath);
      const sparks = parts('sparks').children;
      for (let i = 0; i < SPARKS; i++) {
        const u = (i * 0.618 + p * 1.48 + t * (0.045 + (i % 4) * 0.009)) % 1;
        const x = 24 + ((i * 137) % 368) + 16 * Math.sin(i + u * 6 + t * 0.4);
        const spark = sparks[i] as SVGElement;
        pose(spark, `translate(${x} ${393 - u * 371}) rotate(${u * 210 + i * 31}) scale(${0.35 + (i % 5) * 0.13})`);
        spark.style.opacity = String(clamp(Math.sin(u * Math.PI) * (0.38 + 0.62 * raise)));
      }
    },
    0.66,
  );

  // The tap itself also starts the song: see useSong.
  const open = () =>
    window.scrollTo({
      top: track.current!.offsetHeight - (prefersReducedMotion() ? 0 : window.innerHeight),
      behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });

  return (
    <section className="opening" ref={track} aria-label="Welcome">
      <div className="opening-floor" ref={floor}>
        <p className="opening-invite">You’re invited</p>
        <h2 className="script opening-names">
          {couple.groom} <span>&amp;</span> {couple.bride}
        </h2>
        <svg
          className="opening-duet"
          viewBox="0 0 420 414"
          role="img"
          aria-label="A bride in a flowing white gown and a groom in a gold-trimmed suit dance together"
        >
          <g data-part="scene">
            <ellipse data-part="halo" cx="210" cy="209" rx="220" ry="210" fill="url(#aura)" />
            <g stroke="#B88A2D" fill="none" strokeWidth=".9">
              <path d="M52 336V177a158 158 0 0 1 316 0v159M43 302V177A167 167 0 0 1 177 13M377 302V177A167 167 0 0 0 243 13" />
              <ellipse cx="210" cy="370" rx="163" ry="19" opacity=".58" />
              <ellipse cx="210" cy="370" rx="124" ry="11" opacity=".4" />
            </g>
            <use href="#glint" transform="translate(210 19) scale(1.7)" />
            <use href="#glint" transform="translate(52 266)" />
            <use href="#glint" transform="translate(368 217)" />
            <g data-part="sparks">
              {Array.from({ length: SPARKS }, (_, i) => (
                <use key={i} href={i % 3 ? '#glint' : '#rose'} opacity="0" />
              ))}
            </g>
            <g data-part="pair" strokeLinecap="round" strokeLinejoin="round">
              <Groom />
              <Bride />
            </g>
            <JoinedArms />
          </g>
        </svg>
        <button className="button button-outline" onClick={open}>
          Open with music
        </button>
      </div>
    </section>
  );
}
