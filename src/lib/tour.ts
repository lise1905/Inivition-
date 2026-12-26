import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { clamp, ease, lerp } from './math';

/**
 * The auto scroll. It rests at every element with `data-rest="seconds"`, in the order of the page, and
 * ends at the last one. The seconds are in content.ts.
 */

/** Room above a place, so the pause button does not cover its title, and room below the end of a tall one. */
const ABOVE = 56;
const BELOW = 24;
/** Pixels of a place that may stay out of sight. Less than a line and a half is not worth another stop. */
const SPARE = 44;
/** Seconds after which it no longer waits for a film. */
const PATIENCE = 25;
/** A pinned place is left just before its end, where the next chapter would light up. */
const PINNED = 0.98;

const findPlaces = () => [...document.querySelectorAll<HTMLElement>('[data-rest]')].filter((place) => place.offsetHeight);
const rest = (place: HTMLElement) => Number(place.dataset.rest);
const isPinned = (place: HTMLElement) => place.classList.contains('pinned');
const scrollTo = (top: number) => window.scrollTo({ top, behavior: 'instant' });

/**
 * The scroll positions that show the beginning and the end of a place. They are the same if it fits on the screen.
 * A place stands in the middle if it can. With `scroll-snap-align: start` it keeps its `scroll-margin-top` instead.
 */
function view(place: HTMLElement): [start: number, end: number] {
  const { top, bottom } = place.getBoundingClientRect();
  const style = getComputedStyle(place);
  const first = window.scrollY + top + parseFloat(style.paddingTop);
  const last = window.scrollY + bottom - parseFloat(style.paddingBottom) - window.innerHeight;
  if (isPinned(place)) return [first, last];
  const above = style.scrollSnapAlign === 'start' ? parseFloat(style.scrollMarginTop) : Math.max(ABOVE, (first - last) / 2);
  const start = first - above;
  return [start, last - start > SPARE ? last + BELOW : start];
}

/**
 * Calls `step` on every frame with the seconds since the last one, until it returns true.
 * Time in the background does not count, and a cancelled auto scroll simply never goes on.
 */
function everyFrame(signal: AbortSignal, step: (elapsed: number) => boolean) {
  return new Promise<void>((done) => {
    let before = 0;
    const frame = (now: number) => {
      if (signal.aborted) return;
      const elapsed = before && Math.min(0.1, (now - before) / 1000);
      before = now;
      if (step(elapsed)) done();
      else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}

/** Moves on slowly at both ends. The goal is asked for on every frame, because a page can still grow. */
async function glide(signal: AbortSignal, goal: () => number) {
  if (prefersReducedMotion()) return scrollTo(goal());
  const from = window.scrollY;
  const seconds = Math.min(4, 1.4 + (0.9 * Math.abs(goal() - from)) / window.innerHeight);
  let share = 0;
  await everyFrame(signal, (elapsed) => {
    share = Math.min(1, share + elapsed / seconds);
    scrollTo(lerp(from, goal(), ease(share)));
    return share === 1;
  });
}

/** The film of a place, while it is playing. */
function playing(place: HTMLElement) {
  const film = place.querySelector('video');
  return film && !film.paused && !film.ended ? film : null;
}

function wait(signal: AbortSignal, place: HTMLElement) {
  let seconds = 0;
  return everyFrame(signal, (elapsed) => {
    seconds += elapsed;
    return seconds >= rest(place) && (seconds > PATIENCE || !playing(place));
  });
}

/** A pinned place stands still while its story moves on, at the pace of its film if one is playing. */
function follow(signal: AbortSignal, place: HTMLElement) {
  const [start, end] = view(place);
  let share = clamp((window.scrollY - start) / ((end - start) * PINNED));
  let seconds = 0;
  return everyFrame(signal, (elapsed) => {
    seconds += elapsed;
    const film = seconds > PATIENCE ? null : playing(place);
    share = Math.min(1, share + elapsed / (film?.duration || rest(place)));
    const [from, to] = view(place);
    scrollTo(lerp(from, to, share * PINNED));
    return share === 1 && !film;
  });
}

/** Looked up at every step, because the wishes of other guests arrive on the way. */
const nextPlace = (place: HTMLElement) =>
  findPlaces().find((other) => place.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING);

/** Moves to a place and rests there until everything in it has been seen. */
async function show(signal: AbortSignal, place: HTMLElement) {
  if (window.scrollY < view(place)[0] - 1) await glide(signal, () => view(place)[0]);
  if (!nextPlace(place)) return;
  if (isPinned(place)) return follow(signal, place);
  await wait(signal, place);
  // What does not fit on one screen is shown in even steps of less than a screen.
  for (let left; (left = view(place)[1] - window.scrollY) > 8; ) {
    const goal = window.scrollY + left / Math.ceil(left / (window.innerHeight * 0.8));
    await glide(signal, () => goal);
    await wait(signal, place);
  }
}

/** Shows every place from the first one, or from where the guest is now, to the last. */
export async function tour(signal: AbortSignal, fromFirst: boolean) {
  const places = findPlaces();
  let place = fromFirst ? places[0] : places.find((place) => view(place)[1] > window.scrollY + 8);
  while (place) {
    await show(signal, place);
    place = nextPlace(place);
  }
}

/** True once the place where the auto scroll ends fills half of the screen. */
export function isOver() {
  const last = findPlaces().at(-1);
  return !last || window.scrollY > view(last)[0] - window.innerHeight / 2;
}
