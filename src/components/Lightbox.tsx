import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

export interface Photo {
  src: string;
  alt: string;
}
/** Opens the viewer at one of the photos. Guests can swipe to the others. */
export type OpenPhoto = (photos: Photo[], at?: number) => void;

export default function Lightbox({ photos, at, onClose }: { photos: Photo[]; at: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(at);
  const last = photos.length - 1;

  const go = (to: number, behavior: ScrollBehavior) =>
    strip.current!.scrollTo({ left: to * strip.current!.clientWidth, behavior });

  useEffect(() => {
    if (!photos.length) return;
    dialog.current!.showModal();
    setCurrent(at);
    go(at, 'instant');
  }, [photos, at]);

  const turn = (by: number) => {
    const to = current + by;
    if (to >= 0 && to <= last) go(to, prefersReducedMotion() ? 'instant' : 'smooth');
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by) return;
    event.preventDefault();
    turn(by);
  };
  // A tap beside the photo closes the viewer.
  const onClick = ({ target }: MouseEvent) => {
    if (target instanceof HTMLDivElement || target === dialog.current) dialog.current!.close();
  };

  return (
    <dialog className="lightbox" ref={dialog} aria-label="Photo" onClose={onClose} onClick={onClick} onKeyDown={onKeyDown}>
      <div
        className="lightbox-strip"
        ref={strip}
        onScroll={({ currentTarget: { scrollLeft, clientWidth } }) => setCurrent(Math.round(scrollLeft / clientWidth))}
      >
        {photos.map((photo) => (
          <div className="lightbox-photo" key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
      <button className="round-button lightbox-close" aria-label="Close photo" onClick={() => dialog.current!.close()}>
        ×
      </button>
      {last > 0 && (
        <nav className="lightbox-turn" aria-label="Photos">
          <button className="round-button" aria-label="Previous photo" aria-disabled={current === 0} onClick={() => turn(-1)}>
            ‹
          </button>
          <p role="status">
            {current + 1} of {photos.length}
          </p>
          <button className="round-button" aria-label="Next photo" aria-disabled={current === last} onClick={() => turn(1)}>
            ›
          </button>
        </nav>
      )}
    </dialog>
  );
}
