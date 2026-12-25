import { useEffect, useRef } from 'react';

export interface Photo {
  src: string;
  alt: string;
}
export type OpenPhoto = (photo: Photo) => void;

export default function Lightbox({ photo, onClose }: { photo: Photo | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (photo) dialog.current?.showModal();
  }, [photo]);
  return (
    <dialog
      className="lightbox"
      ref={dialog}
      aria-label="Photo"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      {photo && <img src={photo.src} alt={photo.alt} />}
      <button className="round-button lightbox-close" aria-label="Close photo" onClick={() => dialog.current?.close()}>
        ×
      </button>
    </dialog>
  );
}
