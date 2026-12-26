import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type RefObject } from 'react';
import type { OpenPhoto } from '../components/Lightbox';
import { blessingStarters, couple, rests } from '../content';
import { celebrate } from '../lib/confetti';
import { isPublic, openGuestbook, type Guestbook as Book, type Wish } from '../lib/guestbook';
import { isSafePhoto, shrinkPhoto } from '../lib/photo';

const PAGE = 9;

/** Connects as the guest comes near, then keeps the newest wishes up to date. */
function useWishes(section: RefObject<HTMLElement | null>) {
  const [book, setBook] = useState<Book | null>(null);
  const [failed, setFailed] = useState(false);
  const [count, setCount] = useState(PAGE);
  const [wishes, setWishes] = useState<Wish[] | null>(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        openGuestbook().then(setBook, () => setFailed(true));
      },
      { rootMargin: '900px' },
    );
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, [section]);

  useEffect(() => {
    if (!book) return;
    try {
      return book.watch(
        count,
        (next, hasMore) => {
          setWishes(next);
          setMore(hasMore);
        },
        () => setFailed(true),
      );
    } catch {
      setFailed(true);
    }
  }, [book, count]);

  return { book: failed ? null : book, failed, wishes, more, showMore: () => setCount((n) => n + PAGE) };
}

export default function Guestbook({ openPhoto }: { openPhoto: OpenPhoto }) {
  const section = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { book, failed, wishes, more, showMore } = useWishes(section);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  const pickPhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setStatus('Preparing your photo…');
    try {
      setPhoto(await shrinkPhoto(file));
      setStatus('');
    } catch {
      setStatus('This photo could not be read. Try a JPEG or PNG under 25 MB.');
    } finally {
      setBusy(false);
    }
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!book || busy) return;
    const wish: Wish = { name: name.trim(), message: message.trim() };
    if (!wish.name || !wish.message) {
      setStatus('Add both your name and a message.');
      return;
    }
    if (photo) wish.photo = photo;
    setBusy(true);
    setStatus('Sharing your wish…');
    try {
      await book.save(wish);
      setMessage('');
      setPhoto('');
      setStatus(isPublic ? 'Your wish is shared. Thank you!' : 'Your wish is saved in this browser.');
      if (button.current) celebrate(button.current);
    } catch (error) {
      setStatus(
        error instanceof DOMException && error.name === 'QuotaExceededError'
          ? 'This browser’s storage is full. Remove the photo and try again.'
          : 'Your wish was not shared. Check your connection and try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="guestbook" id="guestbook" ref={section} aria-labelledby="guestbook-title">
      <div className="guestbook-write" data-rest={rests.guestbook}>
        <h2 id="guestbook-title">Wishes and blessings</h2>
        <p className="guestbook-lead">
          Leave a few words for {couple.groom} and {couple.bride}.{' '}
          {isPublic
            ? 'Everyone who opens this invitation can see your name, message and photo.'
            : 'Preview: wishes are saved only in this browser.'}
        </p>
        <form className="wish-form" onSubmit={send}>
          <label>
            Your name
            <input value={name} onChange={(e) => setName(e.target.value)} name="guest" autoComplete="name" required maxLength={80} />
          </label>
          <div className="starters" role="group" aria-label="Start with a ready-made blessing">
            {blessingStarters.map((starter) => (
              <button type="button" key={starter.label} onClick={() => setMessage(starter.text)}>
                {starter.label}
              </button>
            ))}
          </div>
          <label>
            Your message
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} name="message" rows={5} required maxLength={1000} />
          </label>
          {photo ? (
            <div className="wish-attached">
              <img src={photo} alt="Your photo" />
              <button type="button" onClick={() => setPhoto('')}>
                Remove photo
              </button>
            </div>
          ) : (
            <div className="photo-pickers">
              <label>
                Take a selfie
                <input type="file" accept="image/*" capture="user" disabled={busy} onChange={pickPhoto} />
              </label>
              <label>
                Add a photo
                <input type="file" accept="image/*" disabled={busy} onChange={pickPhoto} />
              </label>
            </div>
          )}
          <button className="button" type="submit" ref={button} disabled={!book || busy}>
            Share your wish
          </button>
          <p className="wish-status" role="status">
            {failed ? 'The guestbook could not open. Check your connection and reload the page.' : status}
          </p>
        </form>
      </div>
      <div className="wall" aria-label="Wishes from guests" data-rest={wishes?.length ? rests.guestbook : undefined}>
        {wishes?.length === 0 && <p className="wall-empty">No wishes yet. Yours can be the first.</p>}
        {wishes?.map((wish, i) => (
          <article className="wish" key={`${wish.name}-${wish.message}-${wishes.length - i}`}>
            {isSafePhoto(wish.photo) && (
              <button
                className="photo-button"
                aria-label={`Enlarge photo from ${wish.name}`}
                onClick={() => openPhoto({ src: wish.photo!, alt: `Photo from ${wish.name}` })}
              >
                <img src={wish.photo} alt="" loading="lazy" decoding="async" />
              </button>
            )}
            <p>{wish.message}</p>
            <h3>{wish.name}</h3>
          </article>
        ))}
        {more && (
          <button className="button button-quiet" onClick={showMore}>
            Show more wishes
          </button>
        )}
      </div>
    </section>
  );
}
