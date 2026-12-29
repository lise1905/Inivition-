import { useEffect, useRef, useState, type RefObject } from 'react';
import Doors from '../art/Doors';
import StoryArt, { StoryLight } from '../art/StoryArt';
import type { OpenPhoto } from '../components/Lightbox';
import Scene, { ChapterWords } from '../components/Scene';
import Still from '../components/Still';
import { chapters, marriageBeats, rests, ringBeats } from '../content';
import { usePinned } from '../hooks/usePinned';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { sceneProgress, useScene } from '../hooks/useScene';
import { media } from '../lib/media';

const early = chapters.slice(0, 3);

function EarlyChapters({ track, openPhoto }: { track: RefObject<HTMLDivElement | null>; openPhoto: OpenPhoto }) {
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const pinned = usePinned(track);

  useScene(track, (p) => setActive(Math.min(early.length - 1, Math.floor(p * early.length))), 0);

  // Pictures begin to draw themselves once they are properly in view, and start again on the next visit.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: '0px 0px -45%' });
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, [track]);

  return (
    <div className={`chapters ${pinned ? 'pinned' : ''}`} ref={track} data-rest={pinned ? rests.chapter * early.length : undefined}>
      <div className="chapters-stage">
        {early.map((chapter, i) => {
          const open = !pinned || i === active;
          return (
            <article
              key={chapter.title}
              className={`chapter ${open ? 'chapter-open' : ''} ${open && onScreen ? 'chapter-awake' : ''}`}
              inert={!open}
              data-rest={pinned ? undefined : rests.chapter}
            >
              <div className="picture">
                <div className="arch-frame">
                  {chapter.photo ? (
                    <button
                      className="photo-button"
                      aria-label={`Enlarge photo: ${chapter.title}`}
                      onClick={() => openPhoto([{ src: `photos/${chapter.photo}`, alt: chapter.title }])}
                    >
                      <img loading="lazy" decoding="async" src={`photos/${chapter.photo}`} alt={chapter.title} />
                    </button>
                  ) : (
                    <>
                      <Still name={`chapter-${i + 1}`} alt="" />
                      <StoryLight index={i} />
                      <StoryArt index={i} />
                    </>
                  )}
                </div>
              </div>
              <ChapterWords chapter={chapter} />
            </article>
          );
        })}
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
    const behavior = prefersReducedMotion() ? 'instant' : 'smooth';
    if (!track.classList.contains('pinned')) {
      track.querySelectorAll('.chapter')[inFirst ? index : 0].scrollIntoView({ behavior });
      return;
    }
    const { top, height } = track.getBoundingClientRect();
    const share = inFirst ? (index + 0.4) / early.length : 0.02;
    window.scrollTo({ top: window.scrollY + top + (height - window.innerHeight) * share, behavior });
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
      <h2 id="story-title" data-rest={rests.heading}>
        Our story
      </h2>
      <EarlyChapters track={first} openPhoto={openPhoto} />
      <Scene
        name="rings"
        chapter={chapters[3]}
        beats={ringBeats}
        track={rings}
        label="Two gold rings lie side by side, hers engraved Ligin and his engraved Lis. He places hers on her hand, she places his on his, and their hands come to rest together"
      >
        <img className="drawing" src={media('rings.svg')} alt="" loading="lazy" />
      </Scene>
      <Scene
        name="marriage"
        chapter={chapters[4]}
        beats={marriageBeats}
        track={marriage}
        label="A cartoon film. Church doors open onto the altar. He lifts the minnu, ties it around her neck, and they rest their foreheads together"
      >
        <Doors />
      </Scene>
      <Timeline tracks={tracks} />
    </section>
  );
}
