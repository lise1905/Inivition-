import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { song } from '../content';

/**
 * Browsers only allow sound after a tap, and some need the touch to finish first. So while the
 * opening is on screen we try on each gesture until the song plays or the guest uses the button.
 */
function useSong(audio: RefObject<HTMLAudioElement | null>) {
  const [playing, setPlaying] = useState(false);
  const [problem, setProblem] = useState(false);
  const settled = useRef(false);

  const play = useCallback(
    (asked: boolean) => {
      audio.current?.play().catch(() => {
        // A missing song never gets in the way of the invitation, so only say so when asked for it.
        if (asked) setProblem(true);
      });
    },
    [audio],
  );

  useEffect(() => {
    const onGesture = (event: Event) => {
      const inOpening = window.scrollY < window.innerHeight * 2;
      const onButton = event.target instanceof Element && event.target.closest('.music');
      if (!settled.current && inOpening && !onButton) play(false);
    };
    const gestures = ['pointerdown', 'touchend', 'click', 'keydown'];
    gestures.forEach((type) => document.addEventListener(type, onGesture, { passive: true }));
    return () => gestures.forEach((type) => document.removeEventListener(type, onGesture));
  }, [play]);

  useEffect(() => {
    if (!problem) return;
    const timer = setTimeout(() => setProblem(false), 4000);
    return () => clearTimeout(timer);
  }, [problem]);

  return {
    playing,
    problem,
    toggle: () => {
      settled.current = true;
      if (audio.current?.paused) play(true);
      else audio.current?.pause();
    },
    onPlaying: () => {
      settled.current = true;
      setPlaying(true);
      setProblem(false);
    },
    onPause: () => setPlaying(false),
  };
}

export default function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const { playing, problem, toggle, onPlaying, onPause } = useSong(audio);
  return (
    <div className="music">
      <audio ref={audio} src={song.src} loop preload="none" onPlaying={onPlaying} onPause={onPause} onError={onPause} />
      <p className="music-note" role="status">
        {problem && 'The song could not load. Check your connection and try again.'}
      </p>
      <button
        className="round-button"
        aria-label={`${playing ? 'Pause' : 'Play'} ${song.title}`}
        title={song.title}
        data-playing={playing}
        onClick={toggle}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M7 3L21 12 7 21Z'} />
        </svg>
      </button>
    </div>
  );
}
