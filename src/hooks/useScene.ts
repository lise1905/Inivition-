import { useEffect, useRef, type RefObject } from 'react';
import { clamp } from '../lib/math';
import { useReducedMotion } from './useReducedMotion';

/** p: progress through the scene, 0 to 1. t: seconds, for idle movement. */
export type Draw = (p: number, t: number) => void;

/** How far a tall section has travelled past its pinned, screen-high stage. */
export function sceneProgress(section: HTMLElement) {
  const { top, height } = section.getBoundingClientRect();
  return clamp(-top / Math.max(1, height - window.innerHeight));
}

/**
 * Runs a scroll-driven scene. Frames are drawn only while the section is on screen, and React
 * never re-renders during the animation: `draw` writes straight to the SVG.
 */
export function useScene(section: RefObject<HTMLElement | null>, draw: Draw, restingPoint = 1) {
  const reduced = useReducedMotion();
  const latest = useRef(draw);
  useEffect(() => {
    latest.current = draw;
  });

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (reduced) {
      latest.current(restingPoint, 0);
      return;
    }
    let frame = 0;
    let shown = sceneProgress(el);
    let before = 0;
    const step = (now: number) => {
      const goal = sceneProgress(el);
      const elapsed = Math.min(0.1, (now - before) / 1000);
      before = now;
      // Glide towards the scroll position so a mouse wheel's jumps look smooth.
      shown += (goal - shown) * (1 - Math.exp(-elapsed * 14));
      if (Math.abs(goal - shown) < 0.0004) shown = goal;
      latest.current(shown, now / 1000);
      frame = requestAnimationFrame(step);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !frame) {
        before = performance.now();
        frame = requestAnimationFrame(step);
      } else if (!entry.isIntersecting) {
        stop();
        shown = sceneProgress(el);
        latest.current(shown, 0);
      }
    });
    observer.observe(el);
    latest.current(shown, 0);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [section, reduced, restingPoint]);
}
