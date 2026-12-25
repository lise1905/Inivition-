import { useCallback, useEffect, useRef, useState } from 'react';
import Sprig from '../art/Sprig';
import Still from '../components/Still';
import { couple, heroPhoto } from '../content';
import { useFilm } from '../hooks/useFilm';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { useScene } from '../hooks/useScene';
import { glideTo } from '../lib/glide';
import { beat, lerp } from '../lib/math';
import { media } from '../lib/media';
import Hero from './Hero';

/** Milliseconds the couple dance after a tap before the invitation opens, and how long to wait for a slow film. */
const DANCE = 6200;
const PATIENCE = 2400;

/** An arch outline: half as wide as `half`, with its round top centred on (x, y). */
const arch = (x: number, y: number, half: number) =>
  `M${x - half} ${y + half * 1.5}V${y}A${half} ${half} 0 0 1 ${x + half} ${y}V${y + half * 1.5}Z`;

/** Where the portrait stands in the opening, and how far it has to travel to its place in the invitation. */
interface Journey {
  width: number;
  height: number;
  x: number;
  y: number;
  size: number;
  dx: number;
  dy: number;
  scale: number;
}

/**
 * The first screen and the invitation behind it. One portrait serves both: it hangs in the opening,
 * then travels to its place while the dark around it parts in the shape of the same arch.
 */
export default function Opening() {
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
    const box = portrait.current!;
    const moved = box.style.transform;
    box.style.transform = 'none';
    const home = floor.current!.getBoundingClientRect();
    const from = box.getBoundingClientRect();
    const to = slot.current!.getBoundingClientRect();
    box.style.transform = moved;
    journey.current = {
      width: home.width,
      height: home.height,
      x: from.left - home.left,
      y: from.top - home.top,
      size: from.width,
      dx: to.left - from.left,
      dy: to.top - from.top,
      scale: to.width / from.width,
    };
  }, []);

  useEffect(() => {
    // Late fonts and turned phones move the portrait's place, so every part of the invitation is watched.
    const resized = new ResizeObserver(measure);
    resized.observe(floor.current!);
    for (const part of slot.current!.parentElement!.children) resized.observe(part);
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

  useScene(track, (p) => {
    // Guests who prefer less motion get the opening and the invitation as two still pages.
    if (prefersReducedMotion()) return;
    if (!journey.current) measure();
    const place = journey.current!;
    const stage = floor.current!;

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
    const scale = lerp(1, place.scale, travel);
    const x = place.dx * travel;
    const y = place.dy * travel;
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
  });

  const enter = useCallback((milliseconds: number) => {
    const opening = prefersReducedMotion() ? floor.current! : track.current!;
    const end = opening.offsetHeight - (prefersReducedMotion() ? 0 : window.innerHeight);
    if (prefersReducedMotion()) window.scrollTo({ top: end, behavior: 'instant' });
    else if (window.scrollY < end) glideTo(end, milliseconds);
  }, []);

  // After a tap the couple dance for a moment, then the invitation opens by itself.
  useEffect(() => {
    if (!opened) return;
    const timer = setTimeout(
      () => {
        if (window.scrollY < window.innerHeight * 0.1) enter(2800);
      },
      film.live ? DANCE : PATIENCE,
    );
    return () => clearTimeout(timer);
  }, [opened, film.live, enter]);

  // The tap itself also starts the song: see useSong.
  const tap = () => {
    if (opened || prefersReducedMotion()) return enter(2000);
    setOpened(true);
    visited.current = true;
    film.play();
  };

  return (
    <div className="prologue">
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
            {opened ? 'See the invitation' : 'Open with music'}
          </button>
        </section>
        <Hero slot={slot} />
      </div>
      <div className="prologue-travel" />
      <div className="prologue-track" ref={track} />
    </div>
  );
}
