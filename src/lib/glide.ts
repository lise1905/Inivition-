import { clamp, lerp } from './math';

const interruptions = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;

/** Scrolls slowly and evenly to a place on the page. Any touch, wheel or key hands control straight back. */
export function glideTo(top: number, milliseconds: number) {
  const from = window.scrollY;
  const start = performance.now();
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    interruptions.forEach((type) => window.removeEventListener(type, stop));
  };
  const step = (now: number) => {
    const t = clamp((now - start) / milliseconds);
    // Slow at both ends, so the page never lurches.
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    window.scrollTo({ top: lerp(from, top, eased), behavior: 'instant' });
    if (t < 1) frame = requestAnimationFrame(step);
    else stop();
  };
  interruptions.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  frame = requestAnimationFrame(step);
  return stop;
}
