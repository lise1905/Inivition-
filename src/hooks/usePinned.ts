import { useEffect, useLayoutEffect, useState, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * True while every chapter in this part of the story fits on one screen, so the page can rest on it.
 * Very short screens, large text and reduced motion get a plain scrolling layout, and nothing is cut off.
 */
export function usePinned(track: RefObject<HTMLElement | null>) {
  const [pinned, setPinned] = useState(true);
  const reduced = useReducedMotion();
  useBrowserLayoutEffect(() => {
    const part = track.current!;
    const measure = () => {
      const now = part.classList.contains('pinned');
      part.classList.add('pinned');
      const fits = [...part.querySelectorAll('.chapter')].every((page) => page.scrollHeight <= page.clientHeight + 1);
      part.classList.toggle('pinned', now);
      setPinned(fits);
    };
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [track]);
  return pinned && !reduced;
}
