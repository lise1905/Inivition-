import type { Config } from '@netlify/functions';
import type { SharedWish } from '../../src/lib/guestbook.ts';
import { hiddenWishes } from '../hidden-wishes.ts';
import { LIST_TAG, wishStore, type StoredWish } from '../wish-store.ts';

/** Every wish on the page, newest first. */
export default async () => {
  const store = wishStore();
  const { blobs } = await store.list();
  const ids = blobs.map(({ key }) => key).filter((id) => !hiddenWishes.includes(id));
  const found = await Promise.all(ids.map(async (id) => ({ id, wish: (await store.get(id, { type: 'json' })) as StoredWish | null })));
  const wishes = found
    .flatMap(({ id, wish }) => (wish ? [{ id, ...wish }] : []))
    .sort((a, b) => b.at.localeCompare(a.at))
    .map(({ id, name, message, hasPhoto }): SharedWish => ({ id, name, message, photo: hasPhoto ? `/api/wishes/${id}/photo` : undefined }));
  return Response.json(wishes, {
    headers: {
      'Cache-Control': 'public, max-age=0, must-revalidate',
      // Many guests at once share one answer, until a new wish arrives or 15 seconds have passed.
      'Netlify-CDN-Cache-Control': 'public, durable, max-age=15',
      'Netlify-Cache-Tag': LIST_TAG,
    },
  });
};

export const config: Config = { path: '/api/wishes', method: 'GET' };
