import type { Config, Context } from '@netlify/functions';
import { hiddenWishes } from '../hidden-wishes.ts';
import { photoStore } from '../wish-store.ts';

export default async (_request: Request, { params: { id } }: Context) => {
  const photo = hiddenWishes.includes(id) ? null : await photoStore().get(id, { type: 'arrayBuffer' });
  if (!photo) return new Response('Not found', { status: 404 });
  return new Response(photo, {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=3600',
      'Netlify-CDN-Cache-Control': 'public, durable, max-age=31536000',
    },
  });
};

export const config: Config = { path: '/api/wishes/:id/photo', method: 'GET' };
