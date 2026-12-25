import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Beat } from '../content';
import { useFilm } from '../hooks/useFilm';
import Still from './Still';

interface Props {
  name: string;
  /** What the film shows, for guests who cannot see it. */
  label: string;
  beats: Beat[];
  /** The drawing that waits in the frame until the film is ready. */
  children: ReactNode;
}

/** Milliseconds a guest has with the drawing before it comes to life. */
const GLANCE = 900;

const icons = {
  play: 'M7 3L21 12 7 21Z',
  pause: 'M5 4h5v16H5zM14 4h5v16h-5z',
  again: 'M12 5V1L6 6l6 5V7a5.500 5.500 0 1 1-5.500 5.500H4.300A7.700 7.700 0 1 0 12 5Z',
};

/** A silent film in a church arch. It plays while it is on screen and starts afresh on every visit. */
export default function Film({ name, label, beats, children }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const { state, live, screen, load, play, rewind } = useFilm(name);
  const [second, setSecond] = useState(0);
  const still = state === 'still';

  useEffect(() => {
    if (still) return;
    let timer = 0;
    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: '150% 0px' });
    const onScreen = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.intersectionRatio >= 0.6) timer = window.setTimeout(play, GLANCE);
        else if (!entry.isIntersecting) {
          rewind();
          setSecond(0);
        }
      },
      { threshold: [0, 0.6] },
    );
    near.observe(frame.current!);
    onScreen.observe(frame.current!);
    return () => {
      clearTimeout(timer);
      near.disconnect();
      onScreen.disconnect();
    };
  }, [still, load, play, rewind]);

  const line = (still ? beats.at(-1) : beats.findLast((beat) => beat.at <= second))?.line;
  const icon = state === 'playing' ? 'pause' : state === 'ended' ? 'again' : 'play';
  const action = { pause: 'Pause film', again: 'Play film again', play: 'Play film' }[icon];

  return (
    <figure className={`picture film ${live ? 'film-live' : ''}`}>
      <div className="arch-frame" ref={frame} role="img" aria-label={label}>
        {still ? (
          <Still name={name} alt="" />
        ) : (
          <video {...screen} onTimeUpdate={(event) => setSecond(event.currentTarget.currentTime)} />
        )}
        {children}
      </div>
      <figcaption>
        <span key={line} className="film-line">
          {line}
        </span>
        {!still && (
          <button className="film-button" aria-label={action} title={action} onClick={() => (state === 'playing' ? screen.ref.current?.pause() : play())}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={icons[icon]} />
            </svg>
          </button>
        )}
      </figcaption>
    </figure>
  );
}
