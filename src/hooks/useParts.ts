import { useCallback, useRef, type RefObject } from 'react';

export type Parts = (name: string) => SVGElement;

/** Looks up elements marked data-part="name" once, then keeps them for every later frame. */
export function useParts(root: RefObject<Element | null>): Parts {
  const cache = useRef(new Map<string, SVGElement>());
  return useCallback(
    (name) => {
      const known = cache.current.get(name);
      if (known?.isConnected) return known;
      const found = root.current?.querySelector<SVGElement>(`[data-part="${name}"]`);
      if (!found) throw new Error(`Missing scene part: ${name}`);
      cache.current.set(name, found);
      return found;
    },
    [root],
  );
}

/**
 * Distance from the middle of the drawing to the far edge of the stage, in the drawing's own units.
 * Anything placed further out than this is off screen, however wide the window is.
 */
export function halfStage(stage: HTMLElement, viewWidth: number, viewHeight: number) {
  const art = stage.querySelector('.scene-art')!.getBoundingClientRect();
  const scale = Math.min(art.width / viewWidth, art.height / viewHeight);
  const middle = art.left + art.width / 2;
  return Math.max(middle, stage.clientWidth - middle) / Math.max(scale, 0.01);
}

export const pose = (el: Element, transform: string) => el.setAttribute('transform', transform);
export const fade = (el: SVGElement, opacity: number) => {
  el.style.opacity = opacity.toFixed(3);
  // Fully faded layers are skipped by the browser instead of being painted invisibly.
  el.style.visibility = opacity < 0.004 ? 'hidden' : 'visible';
};
