import { purgeCache } from '@netlify/cache';
import type { FormSubmittedEvent } from '@netlify/functions';
import { LIST_TAG, photoStore, wishStore, type StoredWish } from '../wish-store.ts';

const LARGEST_PHOTO = 8 * 1024 * 1024;

/** The same wish always gets the same id, so one that is sent or delivered twice appears once. */
async function idOf(name: string, message: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${name}\n${message}`));
  return [...new Uint8Array(hash).slice(0, 10)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Copies the photo from Netlify Forms. A wish without its photo is better than no wish, so this never fails. */
async function keepPhoto(id: string, field: unknown) {
  if (!field) return false;
  try {
    // Netlify does not document how it hands over an uploaded file, only that it contains a link.
    const link = (typeof field === 'string' ? field : JSON.stringify(field)).match(/https:\/\/[^\s"'\\]+/)?.[0];
    if (!link) throw new Error('no link to the photo');
    const response = await fetch(link, { signal: AbortSignal.timeout(8_000) });
    if (!response.ok) throw new Error(`the photo answered ${response.status}`);
    const photo = await response.arrayBuffer();
    const [a, b, c] = new Uint8Array(photo);
    // The page only ever sends JPEGs. Anything else did not come from it.
    if (a !== 0xff || b !== 0xd8 || c !== 0xff || photo.byteLength > LARGEST_PHOTO) throw new Error('not a JPEG under 8 MB');
    await photoStore().set(id, photo);
    return true;
  } catch (error) {
    console.error(`Wish ${id} is shown without its photo:`, error);
    return false;
  }
}

export default {
  /** Runs for every wish that passed Netlify's spam filter. Only wishes the guest chose to share go on the page. */
  async formSubmitted({ data }: FormSubmittedEvent) {
    const name = data.name?.trim().slice(0, 80);
    // Forms turn every line break into two characters; the page uses one.
    const message = data.message?.replace(/\r\n/g, '\n').trim().slice(0, 1000);
    if (data.wall !== 'yes' || !name || !message) return;
    const id = await idOf(name, message);
    const wish: StoredWish = { name, message, at: new Date().toISOString(), hasPhoto: await keepPhoto(id, data.photo) };
    await wishStore().setJSON(id, wish, { onlyIfNew: true });
    // If this fails, the wish only appears a few seconds later.
    await purgeCache({ tags: [LIST_TAG] }).catch((error) => console.error('The old list of wishes was not cleared:', error));
  },
};
