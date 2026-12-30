export interface Wish {
  name: string;
  message: string;
  /** A small JPEG as a data address. */
  photo?: string;
  /** True if the guest lets everyone read it on the page. */
  shared?: boolean;
}

/** A wish on the page, as netlify/functions/wishes.mts sends it. */
export interface SharedWish {
  id: string;
  name: string;
  message: string;
  photo?: string;
}

/**
 * Hands a wish to Netlify Forms, where the couple can read it. If it is shared, netlify/functions also puts it on the page. The hidden form in index.html tells Netlify which
 * fields to expect, so a new field has to be added there too. Any answer but "OK" means the wish was not kept.
 */
export async function sendWish({ name, message, photo, shared }: Wish) {
  const body = new FormData();
  body.set('form-name', 'wishes');
  body.set('name', name);
  body.set('message', message);
  body.set('wall', shared ? 'yes' : 'no');
  if (photo) body.set('photo', await (await fetch(photo)).blob(), 'photo.jpg');
  const response = await fetch('/', { method: 'POST', body, signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`The wish was not accepted (${response.status})`);
}

/** The wishes everyone can read, newest first. */
export async function sharedWishes(): Promise<SharedWish[]> {
  const response = await fetch('/api/wishes', { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`The wishes did not arrive (${response.status})`);
  return response.json();
}

// Before the guestbook was connected, a wish stayed in the browser of the guest who wrote it.
const KEY = 'ligin-lis.wishes.v1';
const isWish = (wish: unknown): wish is Wish => {
  const { name, message } = (wish ?? {}) as Partial<Wish>;
  return typeof name === 'string' && typeof message === 'string';
};

/** Wishes this guest wrote back then, which never reached the couple. */
export function earlierWishes(): Wish[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter(isWish) : [];
  } catch {
    return [];
  }
}

export function keepEarlierWishes(wishes: Wish[]) {
  if (wishes.length) localStorage.setItem(KEY, JSON.stringify(wishes));
  else localStorage.removeItem(KEY);
}
