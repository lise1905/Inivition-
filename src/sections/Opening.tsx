import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import Sprig from '../art/Sprig';
import Still from '../components/Still';
import { couple, heroPhoto, rests } from '../content';
import { useFilm } from '../hooks/useFilm';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { useScene } from '../hooks/useScene';
import { beat, clamp, lerp } from '../lib/math';
import { media } from '../lib/media';
import Hero from './Hero';

/** How far guests scroll, in screens: first to open the invitation, then to move the names apart and read below them. */
const OPENING = 1.7;
const PARTING = 1.1;

/** Seconds the couple dance after a tap before the invitation opens, and how long to wait for a slow film. */
const DANCE = 6.2;
const PATIENCE = 2.4;

/** An arch outline: half as wide as `half`, with its round top centred on (x, y). */
const arch = (x: number, y: number, half: number) =>
  `M${x - half} ${y + half * 1.5}V${y}A${half} ${half} 0 0 1 ${x + half} ${y}V${y + half * 1.5}Z`;

/** Where the portrait stands in the opening, and how far everything has to travel. */
interface Journey {
  width: number;
  height: number;
  x: number;
  y: number;
  size: number;
  /** The portrait's way to its place in the invitation: with the names together, and with the names apart. */
  together: { x: number; y: number; scale: number };
  apart: { x: number; y: number; scale: number };
  /** How far the words and dates stand from their last place while the names are together. */
  parts: { part: HTMLElement; x: number; y: number }[];
}

/**
 * The first screen and the invitation behind it. One portrait serves both: it hangs in the opening,
 * then travels to its place while the dark around it parts in the shape of the same arch.
 * After that the two names move apart, and their families appear below them.
 *
 * `onOpen` starts the auto scroll. With `true` it lets the couple dance first.
 */
export default function Opening({ onOpen }: { onOpen: (dance: boolean) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const floor = useRef<HTMLElement>(null);
  const curtain = useRef<SVGPathElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const journey = useRef<Journey>(null);
  /** The film has been started on this visit to the opening, and the guest has gone on to the invitation. */
  const visited = useRef(false);
  const finished = useRef(false);
  const [opened, setOpened] = useState(false);
  const [arrived, setArrived] = useState(false);
  const film = useFilm('dance');
  const still = film.state === 'still' || film.state === 'blocked';

  const measure = useCallback(() => {
    if (prefersReducedMotion()) return;
    const page = slot.current!.parentElement!;
    const parts = [...page.querySelectorAll<HTMLElement>('.moves')];
    // A family goes wherever its name goes.
    const guides = parts.map(({ dataset }, i) => (dataset.below ? document.getElementById(dataset.below)! : parts[i]));
    // Nothing may be on its way while it is measured.
    const moving = [portrait.current!, ...parts].map((part) => ({ part, transform: part.style.transform }));
    moving.forEach(({ part }) => (part.style.transform = 'none'));

    const home = floor.current!.getBoundingClientRect();
    const from = portrait.current!.getBoundingClientRect();
    const look = () => {
      const to = slot.current!.getBoundingClientRect();
      return {
        portrait: { x: to.left - from.left, y: to.top - from.top, scale: to.width / from.width },
        // Everything is centred, and a line of words may be wider in one look than in the other.
        parts: guides.map((guide) => {
          const { left, width, top } = guide.getBoundingClientRect();
          return { x: left + width / 2, y: top };
        }),
      };
    };
    // The picture gives up the height that the families need, so the invitation still fits on one screen.
    page.style.setProperty('--less', '0px');
    const over = page.offsetHeight - parseFloat(getComputedStyle(page).minHeight);
    page.style.setProperty('--less', `${Math.max(0, over)}px`);
    const apart = look();
    page.classList.remove('hero-apart');
    const together = look();
    page.classList.add('hero-apart');

    moving.forEach(({ part, transform }) => (part.style.transform = transform));
    // Words are only crisp on whole pixels.
    const whole = (n: number) => Math.round(n * devicePixelRatio) / devicePixelRatio;
    journey.current = {
      width: home.width,
      height: home.height,
      x: from.left - home.left,
      y: from.top - home.top,
      size: from.width,
      together: together.portrait,
      apart: apart.portrait,
      parts: parts.map((part, i) => ({
        part,
        x: whole(together.parts[i].x - apart.parts[i].x),
        y: whole(together.parts[i].y - apart.parts[i].y),
      })),
    };
  }, []);

  useEffect(() => {
    // Late fonts and turned phones move the portrait's place, so every part of the invitation is watched.
    const resized = new ResizeObserver(measure);
    resized.observe(floor.current!);
    for (const part of slot.current!.parentElement!.children) if (part !== slot.current) resized.observe(part);
    return () => resized.disconnect();
  }, [measure]);

  // The film waits until the page itself has finished loading.
  useEffect(() => {
    let timer = 0;
    const soon = () => (timer = window.setTimeout(film.load, 400));
    if (document.readyState === 'complete') soon();
    else window.addEventListener('load', soon, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', soon);
    };
  }, [film.load]);

  useScene(track, (progress) => {
    // Guests who prefer less motion get the opening and the invitation as two still pages.
    if (prefersReducedMotion()) return;
    if (!journey.current) measure();
    const place = journey.current!;
    const stage = floor.current!;
    const page = slot.current!.parentElement!;
    const scrolled = progress * (OPENING + PARTING);
    const p = clamp(scrolled / OPENING);

    if (p > 0.02 && !visited.current) {
      visited.current = true;
      film.play();
    } else if (p === 0 && finished.current) {
      // Back at the top: the drawing returns, ready to be opened again.
      visited.current = finished.current = false;
      setOpened(false);
      film.rewind();
    }
    if (p > 0.9) finished.current = true;
    if (p > 0.9 !== arrived) setArrived(p > 0.9);

    stage.style.setProperty('--words', String(1 - beat(p, 0.16, 0.4)));
    stage.inert = p > 0.4;

    const travel = beat(p, 0.32, 0.94);
    const apart = beat((scrolled - OPENING) / PARTING, 0.08, 0.7);
    const scale = lerp(lerp(1, place.together.scale, travel), place.apart.scale, apart);
    const x = lerp(place.together.x * travel, place.apart.x, apart);
    const y = lerp(place.together.y * travel, place.apart.y, apart);
    portrait.current!.style.transform = travel ? `translate(${x}px, ${y}px) scale(${scale})` : '';

    // The dark parts around the portrait, and widens until the whole invitation shows.
    const open = beat(p, 0.4, 1);
    const half = (place.size * scale) / 2;
    const cx = place.x + x + half;
    const cy = place.y + y + half;
    const cover = Math.max(Math.hypot(place.width / 2, cy), (place.height - cy) / 1.5) + 12;
    const wall = `M-9-9H${place.width + 9}V${place.height + 9}H-9Z`;
    curtain.current!.setAttribute('d', open ? wall + arch(cx, cy, lerp(half * 0.98, cover, open)) : wall);
    curtain.current!.style.visibility = open === 1 ? 'hidden' : '';
    page.style.opacity = open ? '1' : '';
    // Taps on the dark parts must not reach the links of the invitation below.
    page.style.pointerEvents = open === 1 ? '' : 'none';

    // The names move apart, everything else makes room, and the families appear in between.
    const back = 1 - apart;
    for (const step of place.parts)
      step.part.style.transform = back ? `translate(${step.x * back}px, ${step.y * back}px)` : '';
    page.style.setProperty('--apart', String(apart));
  });

  // The first tap also starts the song: see useSong. A second one skips the rest of the dance.
  const tap = () => {
    const dance = !opened && !prefersReducedMotion();
    onOpen(dance);
    if (!dance) return;
    setOpened(true);
    visited.current = true;
    film.play();
  };

  // Where the auto scroll rests: at the opening, at the invitation, and once the names are apart.
  const stops = [
    { at: 0, seconds: film.live ? DANCE : PATIENCE },
    { at: OPENING, seconds: rests.invitation },
    { at: OPENING + PARTING * 0.8, seconds: rests.families },
  ];

  return (
    <div className="prologue" style={{ '--screens': OPENING + PARTING } as CSSProperties}>
      <div className="prologue-stage">
        <section className="opening" ref={floor} aria-label="Welcome">
          <svg className="opening-curtain" aria-hidden="true">
            <path ref={curtain} d="M-9-9H9999V9999H-9Z" fillRule="evenodd" />
          </svg>
          <p className="opening-words opening-invite">You’re invited</p>
          <h2 className="opening-words opening-names script">
            <span>{couple.groom}</span>{' '}
            <span>
              <b>&amp;</b> {couple.bride}
            </span>
          </h2>
          <div
            className={`portrait ${film.live ? 'film-live' : ''} ${arrived ? 'portrait-arrived' : ''}`}
            ref={portrait}
          >
            <div className="arch-frame" role="img" aria-label="A bride and groom walk towards each other in front of a church, and dance">
              {still ? <Still name="dance" alt="" /> : <video {...film.screen} />}
              <img className="drawing" src={media('dance.svg')} alt="" fetchPriority="high" />
              {heroPhoto && <img className="hero-photo" src={`photos/${heroPhoto}`} alt="" loading="lazy" />}
            </div>
            <Sprig className="sprig-left" />
            <Sprig className="sprig-right" />
          </div>
          <button className="opening-words button button-outline" onClick={tap}>
            {opened ? 'See the invitation' : 'Open with auto scroll'}
          </button>
        </section>
        <Hero slot={slot} />
      </div>
      <div className="prologue-travel" />
      <div className="prologue-track" ref={track} />
      {stops.map(({ at, seconds }) => (
        <div key={at} className="prologue-stop" data-rest={seconds} style={{ '--at': at } as CSSProperties} />
      ))}
    </div>
  );
}
