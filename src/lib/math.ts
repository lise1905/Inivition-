export const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Smoothstep: eases in and out between 0 and 1. */
export const ease = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};

/** Eased progress of one beat inside a longer timeline: 0 before `from`, 1 after `to`. */
export const beat = (p: number, from: number, to: number) => ease((p - from) / (to - from));
