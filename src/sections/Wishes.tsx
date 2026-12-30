import { useCallback, useEffect, useRef, useState } from 'react';
import type { OpenPhoto } from '../components/Lightbox';
import { couple, rests } from '../content';
import { sharedWishes, type SharedWish, type Wish } from '../lib/guestbook';
import Guestbook from './Guestbook';

const AT_ONCE = 6;
const same = (a: Wish, b: Wish) => a.name === b.name && a.message === b.message;

/** The form for a wish, and below it the wishes that guests chose to share. */
export default function Wishes({ openPhoto }: { openPhoto: OpenPhoto }) {
  const wall = useRef<HTMLElement>(null);
  const [wishes, setWishes] = useState<SharedWish[]>([]);
  // A guest sees their own wish at once, although the others need a moment.
  const [own, setOwn] = useState<SharedWish[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [shown, setShown] = useState(AT_ONCE);

  const load = useCallback(async () => {
    setState('loading');
    try {
      setWishes(await sharedWishes());
      setState('ready');
    } catch {
      setState('failed');
    }
  }, []);

  // Fetched only when a guest comes close, so it never slows the first screen.
  useEffect(() => {
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        load();
      },
      { rootMargin: '1500px' },
    );
    near.observe(wall.current!);
    return () => near.disconnect();
  }, [load]);

  const addOwn = ({ name, message, photo }: Wish) =>
    setOwn((before) => [{ id: `own-${before.length}`, name, message, photo: photo || undefined }, ...before]);

  const all = [...own.filter((wish) => !wishes.some((other) => same(wish, other))), ...wishes];

  return (
    <>
      <Guestbook onShared={addOwn} />
      <section className="wishes" id="wishes" ref={wall} aria-labelledby="wishes-title" data-rest={rests.wishes}>
        <h2 id="wishes-title">From our guests</h2>
        {all.length > 0 && (
          <ul className="wish-list">
            {all.slice(0, shown).map(({ id, name, message, photo }) => (
              <li className="wish" key={id}>
                {photo && (
                  <button
                    className="photo-button"
                    type="button"
                    onClick={() => openPhoto([{ src: photo, alt: `Photo from ${name}` }])}
                  >
                    <img src={photo} alt={`Photo from ${name}`} loading="lazy" decoding="async" />
                  </button>
                )}
                <p className="wish-words">{message}</p>
                <p className="wish-name">{name}</p>
              </li>
            ))}
          </ul>
        )}
        {all.length > shown && (
          <button className="button button-quiet" type="button" onClick={() => setShown(shown + 2 * AT_ONCE)}>
            Show more wishes
          </button>
        )}
        <div className="wishes-note" role="status">
          {state === 'loading' && !all.length && <p>Loading the wishes…</p>}
          {state === 'ready' && !all.length && (
            <p>
              No wishes here yet. <a href="#guestbook">Write the first one</a> for {couple.groom} and {couple.bride}.
            </p>
          )}
          {state === 'failed' && <p>The wishes could not be loaded.</p>}
        </div>
        {state === 'failed' && (
          <button className="button button-quiet" type="button" onClick={load}>
            Try again
          </button>
        )}
      </section>
    </>
  );
}
