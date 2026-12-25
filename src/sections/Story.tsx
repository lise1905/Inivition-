import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import StoryArt from '../art/StoryArt';
import { chapters } from '../content';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { sceneProgress, useScene } from '../hooks/useScene';
import type { OpenPhoto } from '../components/Lightbox';
import Marriage from './Marriage';
import RingExchange from './RingExchange';

const early = chapters.slice(0, 3);
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function EarlyChapters({ track, openPhoto }: { track: RefObject<HTMLDivElement | null>; openPhoto: OpenPhoto }) {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(true);

  // Very short screens and large text fall back to a plain stacked layout, so nothing is cut off.
  useBrowserLayoutEffect(() => {
    const measure = () => {
      const pages = [...stage.current!.querySelectorAll<HTMLElement>('.chapter')];
      const tallest = Math.max(...pages.map((page) => page.scrollHeight));
      setPinned(tallest <= window.innerHeight - 150);
    };
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useScene(track, (p) => setActive(Math.min(early.length - 1, Math.floor(p * early.length))), 0);

  return (
    <div className={`chapters ${pinned ? 'chapters-pinned' : ''}`} ref={track}>
      <div className="chapters-stage" ref={stage}>
        {early.map((chapter, i) => (
          <article
            key={chapter.title}
            className={`chapter ${i === active || !pinned ? 'chapter-open' : ''}`}
            inert={pinned && i !== active}
          >
            <div className="arch-frame">
              {chapter.photo ? (
                <button
                  className="photo-button"
                  aria-label={`Enlarge photo: ${chapter.title}`}
                  onClick={() => openPhoto({ src: `photos/${chapter.photo}`, alt: chapter.title })}
                >
                  <img loading="lazy" decoding="async" src={`photos/${chapter.photo}`} alt={chapter.title} />
                </button>
              ) : (
                <StoryArt index={i} />
              )}
            </div>
            <div className="chapter-words">
              <p className="chapter-number">
                {chapter.number}: {chapter.label}
              </p>
              <h3 className="script">{chapter.title}</h3>
              <p>{chapter.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/** Stays at the foot of the screen through all five chapters. */
function Timeline({ tracks }: { tracks: RefObject<HTMLElement | null>[] }) {
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let queued = false;
    const paint = () => {
      queued = false;
      const [first, rings, marriage] = tracks.map((track) => sceneProgress(track.current!));
      const position = first * early.length + rings + marriage;
      const active = Math.min(chapters.length - 1, Math.floor(position));
      nav.current!.querySelectorAll('button').forEach((step, i) => {
        step.style.setProperty('--fill', String(Math.min(1, Math.max(0, position - i))));
        if (i === active) step.setAttribute('aria-current', 'step');
        else step.removeAttribute('aria-current');
      });
    };
    const queue = () => {
      if (!queued) requestAnimationFrame(paint);
      queued = true;
    };
    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [tracks]);

  const go = (index: number) => {
    const inFirst = index < early.length;
    const track = tracks[inFirst ? 0 : index - early.length + 1].current!;
    const { top, height } = track.getBoundingClientRect();
    const share = inFirst ? (index + 0.4) / early.length : 0.02;
    window.scrollTo({
      top: window.scrollY + top + (height - window.innerHeight) * share,
      behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });
  };

  return (
    <nav className="timeline" ref={nav} aria-label="Story chapters">
      {chapters.map((chapter, i) => (
        <button key={chapter.title} onClick={() => go(i)}>
          {chapter.label}
        </button>
      ))}
    </nav>
  );
}

export default function Story({ openPhoto }: { openPhoto: OpenPhoto }) {
  const first = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLElement>(null);
  const marriage = useRef<HTMLElement>(null);
  const [tracks] = useState(() => [first, rings, marriage]);
  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <h2 id="story-title">Our story</h2>
      <EarlyChapters track={first} openPhoto={openPhoto} />
      <RingExchange track={rings} />
      <Marriage track={marriage} />
      <Timeline tracks={tracks} />
    </section>
  );
}
