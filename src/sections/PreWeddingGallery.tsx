import { useState } from 'react';
import type { OpenPhoto, Photo } from '../components/Lightbox';
import ScratchPhotoCard from '../components/ScratchPhotoCard';
import { rests } from '../content';
import '../styles/prewedding.css';

// Vite's relative base also supports hosting the invitation in a subfolder.
const photos: Photo[] = Array.from({ length: 10 }, (_, index) => ({
  src: `${import.meta.env.BASE_URL}images/prewedding-${index + 1}.jpg`,
  alt: `Ligin and Lis before the wedding, photo ${index + 1}`,
}));

export default function PreWeddingGallery({ openPhoto }: { openPhoto: OpenPhoto }) {
  const [revealed, setRevealed] = useState<string[]>([]);
  const all = revealed.length === photos.length;

  return (
    <section className="prewedding" id="prewedding" aria-labelledby="prewedding-title" data-rest={rests.preWedding}>
      <p className="script">Ligin &amp; Lis</p>
      <h2 id="prewedding-title">Just the Beginning</h2>
      <p>Brush away the gold to uncover each moment.</p>
      <div className="scratch-grid">
        {photos.map((photo, index) => (
          <ScratchPhotoCard
            key={photo.src}
            photo={photo}
            number={index + 1}
            revealed={revealed.includes(photo.src)}
            onReveal={() => setRevealed((seen) => seen.includes(photo.src) ? seen : [...seen, photo.src])}
            openPhoto={openPhoto}
          />
        ))}
      </div>
      <button className="button" type="button" onClick={() => setRevealed(all ? [] : photos.map(({ src }) => src))}>
        {all ? 'Cover again' : 'Reveal All'}
      </button>
      <p className="scratch-status" role="status">{revealed.length} of {photos.length} revealed</p>
    </section>
  );
}
