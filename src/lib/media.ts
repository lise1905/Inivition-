/**
 * Films and photographs live in public/media. Nothing here is part of the first load: a file is only
 * asked for when its place on the page is close, and the gold drawings stand in until it arrives.
 */
export const media = (file: string) => `media/${file}`;

interface Connection {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Guests who save data, or are on a very slow connection, see a photograph instead of each film.
 * Browsers only guess that speed and are sometimes wrong, so a page that answered within a second counts for more.
 */
export function filmsWelcome() {
  const link = (navigator as Navigator & { connection?: Connection }).connection;
  if (link?.saveData) return false;
  if (!link?.effectiveType?.includes('2g')) return true;
  const [page] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  return page.responseStart - page.requestStart < 1000;
}
