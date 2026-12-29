import type { OpenPhoto } from '../components/Lightbox';
import { couple, gallery, rests } from '../content';
import '../styles/prewedding.css';

const photos = gallery.map(({ file, alt }) => ({ src: `images/${file}`, alt }));

export default function PreWeddingGallery({ openPhoto }: { openPhoto: OpenPhoto }) {
  return (
    <section className="prewedding" id="prewedding" aria-labelledby="prewedding-title" data-rest={rests.preWedding}>
      <p className="script">
        {couple.groom} &amp; {couple.bride}
      </p>
      <h2 id="prewedding-title">Just the Beginning</h2>
      <p>Open any photo to see it full size.</p>
      <div className="gallery">
        {photos.map((photo, i) => (
          <button className="photo-button" type="button" key={photo.src} onClick={() => openPhoto(photos, i)}>
            <img src={photo.src} alt={photo.alt} width={1200} height={1800} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    </section>
  );
}
