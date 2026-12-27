import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { blessingStarters, couple, rests } from '../content';
import { celebrate } from '../lib/confetti';
import { earlierWishes, keepEarlierWishes, sendWish, type Wish } from '../lib/guestbook';
import { shrinkPhoto } from '../lib/photo';

const both = `${couple.groom} and ${couple.bride}`;

export default function Guestbook() {
  const button = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState('');
  const [earlier, setEarlier] = useState<Wish[]>([]);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => setEarlier(earlierWishes()), []);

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

  const deliver = async (sending: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setStatus('Sending your wish…');
    try {
      await sending();
      setStatus(`Your wish has reached ${both}. Thank you!`);
      if (button.current) celebrate(button.current);
    } catch {
      setStatus('Your wish was not sent. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    const wish: Wish = { name: name.trim(), message: message.trim(), photo };
    if (!wish.name || !wish.message) {
      setStatus('Add both your name and a message.');
      return;
    }
    deliver(async () => {
      await sendWish(wish);
      setMessage('');
      setPhoto('');
    });
  };

  const sendEarlier = () =>
    deliver(async () => {
      // One at a time, so a lost connection never sends the same wish twice.
      for (let left = earlier; left.length; ) {
        await sendWish(left[0]);
        left = left.slice(1);
        keepEarlierWishes(left);
        setEarlier(left);
      }
    });

  return (
    <section className="guestbook" id="guestbook" aria-labelledby="guestbook-title" data-rest={rests.guestbook}>
      <h2 id="guestbook-title">Wishes and blessings</h2>
      <p className="guestbook-lead">
        Leave a few words for {both}. Only the two of them will see your name, message and photo.
      </p>
      {earlier.length > 0 && (
        <div className="wish-earlier">
          <p>You wrote this here before, but it has not reached them yet:</p>
          {earlier.map((wish, i) => (
            <blockquote key={i}>{wish.message}</blockquote>
          ))}
          <button className="button button-quiet" type="button" disabled={busy} onClick={sendEarlier}>
            Send it now
          </button>
        </div>
      )}
      <form className="wish-form" method="post" onSubmit={send}>
        <input type="hidden" name="form-name" value="wishes" />
        <label>
          Your name
          <input value={name} onChange={(e) => setName(e.target.value)} name="name" autoComplete="name" required maxLength={80} />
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
            <button type="button" disabled={busy} onClick={() => setPhoto('')}>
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
        <button className="button" type="submit" ref={button} disabled={busy}>
          Send your wish
        </button>
        <p className="wish-status" role="status">
          {status}
        </p>
      </form>
    </section>
  );
}
