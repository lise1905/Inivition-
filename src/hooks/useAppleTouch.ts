import { useSyncExternalStore } from 'react';

// An iPad calls itself a Mac, but no Mac has a touch screen.
const isAppleTouch = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

const never = () => () => {};

/** True on iPhones and iPads. */
export const useAppleTouch = () => useSyncExternalStore(never, isAppleTouch, () => false);
