import { useCallback, useEffect, useRef, useState } from 'react';
import { filmsWelcome, media } from '../lib/media';
import { useReducedMotion } from './useReducedMotion';

/**
 * waiting: the drawing is showing. blocked: this phone wants a tap before it plays a film.
 * still: a photograph takes the film's place, by the guest's own settings or because the film failed.
 */
export type FilmState = 'waiting' | 'playing' | 'paused' | 'ended' | 'blocked' | 'still';

/** Silent films saved as public/media/<name>.mp4, with a photograph of the same name to stand in. */
export function useFilm(name: string) {
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<FilmState>('waiting');
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !filmsWelcome()) setState('still');
  }, [reduced]);

  const load = useCallback(() => {
    const film = video.current;
    if (!film || film.src) return;
    // Phones only start a film by themselves when it is marked silent before it loads.
    film.defaultMuted = true;
    film.muted = true;
    film.preload = 'auto';
    film.src = media(`${name}.mp4`);
  }, [name]);

  const play = useCallback(() => {
    load();
    video.current?.play().catch((error: DOMException) => {
      if (error.name === 'NotAllowedError') setState('blocked');
    });
  }, [load]);

  const rewind = useCallback(() => {
    const film = video.current;
    if (!film?.src) return;
    film.pause();
    film.currentTime = 0;
    setState((now) => (now === 'still' ? now : 'waiting'));
  }, []);

  return {
    state,
    load,
    play,
    rewind,
    /** True once real film is on screen, so the drawing can leave. */
    live: state === 'playing' || state === 'paused' || state === 'ended',
    screen: {
      ref: video,
      playsInline: true,
      disablePictureInPicture: true,
      preload: 'none',
      tabIndex: -1,
      'aria-hidden': true,
      onPlaying: () => setState('playing'),
      onPause: () => setState((now) => (now === 'playing' ? 'paused' : now)),
      onEnded: () => setState('ended'),
      onError: () => setState('still'),
    },
  } as const;
}
