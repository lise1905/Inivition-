import { getStore } from '@netlify/blobs';

/** A wish as it is kept for the page. */
export interface StoredWish {
  name: string;
  message: string;
  /** When it arrived, as an ISO date. */
  at: string;
  hasPhoto: boolean;
}

/** The name under which Netlify remembers the list of wishes, so a new wish can make it forget the old list. */
export const LIST_TAG = 'wishes';

// "Strong", because otherwise a new wish can stay out of the list for a minute.
export const wishStore = () => getStore({ name: 'wishes', consistency: 'strong' });
export const photoStore = () => getStore('wish-photos');
