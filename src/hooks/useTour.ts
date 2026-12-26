import { useCallback, useEffect, useRef, useState } from 'react';
import { isOver, tour } from '../lib/tour';

export type TourState = 'off' | 'running' | 'paused';

const gestures = ['pointerdown', 'touchmove', 'wheel', 'keydown'];

/** The auto scroll. Any touch, wheel or key pauses it on the spot, and it carries on from wherever the guest is. */
export function useTour() {
  const [state, setState] = useState<TourState>('off');
  const run = useRef<AbortController>(null);

  const start = useCallback((fromFirst: boolean) => {
    run.current?.abort();
    const { signal } = (run.current = new AbortController());
    setState('running');
    tour(signal, fromFirst).then(() => setState('off'));
  }, []);

  const pause = useCallback(() => {
    run.current?.abort();
    setState('paused');
  }, []);

  useEffect(() => {
    if (state !== 'running') return;
    const takeOver = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('.auto-scroll, .music')) return;
      // While the couple dance on the first screen, impatient taps change nothing.
      if (event.type === 'pointerdown' && window.scrollY < 8) return;
      pause();
    };
    gestures.forEach((type) => window.addEventListener(type, takeOver, { passive: true }));
    return () => gestures.forEach((type) => window.removeEventListener(type, takeOver));
  }, [state, pause]);

  // Phones go dark after half a minute without a touch, long before the auto scroll is over.
  useEffect(() => {
    if (state !== 'running') return;
    let over = false;
    let lock: WakeLockSentinel | undefined;
    const stayAwake = async () => {
      if (document.visibilityState !== 'visible') return;
      lock = await navigator.wakeLock?.request('screen').catch(() => undefined);
      if (over) lock?.release();
    };
    stayAwake();
    document.addEventListener('visibilitychange', stayAwake);
    return () => {
      over = true;
      lock?.release();
      document.removeEventListener('visibilitychange', stayAwake);
    };
  }, [state]);

  // Guests who scroll to the end by themselves have nothing left to continue.
  useEffect(() => {
    if (state !== 'paused') return;
    const check = () => isOver() && setState('off');
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [state]);

  return { state, start, pause };
}
