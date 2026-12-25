export const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Smoothstep: eases in and out between 0 and 1. */
export const ease = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};

/** Eased progress of one beat inside a longer timeline: 0 before `from`, 1 after `to`. */
export const beat = (p: number, from: number, to: number) => ease((p - from) / (to - from));

/** Rises to 1 between a and b, holds, then falls back to 0 between c and d. */
export const window4 = (p: number, a: number, b: number, c: number, d: number) =>
  beat(p, a, b) * (1 - beat(p, c, d));
