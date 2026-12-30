import { getStore } from '@netlify/blobs';

/** A wish as it is kept for the page. */
export interface StoredWish {
  name: string;
  message: string;
  /** When it arrived, as an ISO date. */
  at: string;
  hasPhoto: boolean;
}

export const wishStore = () => getStore('wishes');
export const photoStore = () => getStore('wish-photos');
