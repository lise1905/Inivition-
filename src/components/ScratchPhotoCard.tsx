import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import type { OpenPhoto, Photo } from './Lightbox';

interface Props {
  photo: Photo;
  number: number;
  revealed: boolean;
  onReveal: () => void;
  openPhoto: OpenPhoto;
}

// Fixed backing dimensions keep scratches intact when the grid changes width.
const width = 400;
const height = 500;

function paintFoil(ctx: CanvasRenderingContext2D, number: number) {
  ctx.globalCompositeOperation = 'source-over';
  const gold = ctx.createLinearGradient(0, 0, width, height);
  gold.addColorStop(0, '#b88a2d');
  gold.addColorStop(.24, '#f7d774');
  gold.addColorStop(.46, '#fff0c7');
  gold.addColorStop(.73, '#e5b842');
  gold.addColorStop(1, '#b88a2d');
  ctx.fillStyle = gold;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#7a56147a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(200, 200, 174, Math.PI, Math.PI * 2);
  ctx.lineTo(374, 474);
  ctx.lineTo(26, 474);
  ctx.closePath();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#352e28';
  ctx.font = '36px Georgia, serif';
  ctx.fillText('✦', 200, 150);
  ctx.font = 'italic 49px Georgia, serif';
  ctx.fillText('Scratch', 200, 237);
  ctx.fillText('to reveal', 200, 290);
  ctx.font = '30px Georgia, serif';
  ctx.fillText(String(number).padStart(2, '0'), 200, 410);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.strokeStyle = '#000';
  ctx.lineCap = 'round';
  ctx.lineWidth = 82;
}

function cleared(ctx: CanvasRenderingContext2D) {
  const pixels = ctx.getImageData(0, 0, width, height).data;
  let erased = 0;
  let samples = 0;
  for (let y = 5; y < height; y += 10) {
    for (let x = 5; x < width; x += 10) {
      if (pixels[(y * width + x) * 4 + 3] < 128) erased++;
      samples++;
    }
  }
  return erased / samples >= .45;
}

export default function ScratchPhotoCard({ photo, number, revealed, onReveal, openPhoto }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const stroke = useRef<{ id: number; x: number; y: number } | null>(null);
  const lastCheck = useRef(0);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    // A prerendered image can fail before React attaches its error handler.
    if (image.current?.complete && !image.current.naturalWidth) setMissing(true);
  }, [photo.src]);

  useEffect(() => {
    stroke.current = null;
    if (revealed) return;
    const ctx = canvas.current?.getContext('2d', { willReadFrequently: true });
    if (ctx) paintFoil(ctx, number);
  }, [number, revealed]);

  const scratch = useCallback((event: PointerEvent<HTMLCanvasElement>) => {
    const surface = event.currentTarget;
    const ctx = surface.getContext('2d');
    if (!ctx || revealed || stroke.current?.id !== event.pointerId) return;
    const rect = surface.getBoundingClientRect();
    // Fast touch strokes may arrive as several samples in one pointer event.
    const points = event.nativeEvent.getCoalescedEvents?.() ?? [];
    ctx.beginPath();
    ctx.moveTo(stroke.current.x, stroke.current.y);
    for (const point of points.length ? points : [event.nativeEvent]) {
      const x = (point.clientX - rect.left) * width / rect.width;
      const y = (point.clientY - rect.top) * height / rect.height;
      ctx.lineTo(x, y);
      stroke.current = { id: event.pointerId, x, y };
    }
    ctx.lineJoin = 'round';
    ctx.stroke();
    // Limit canvas readbacks during a drag, then always sample on release.
    if (event.type === 'pointerup' || event.timeStamp - lastCheck.current >= 80) {
      lastCheck.current = event.timeStamp;
      if (cleared(ctx)) onReveal();
    }
  }, [revealed, onReveal]);

  return (
    <div className="scratch-card" data-revealed={revealed}>
      {missing ? (
        <div className="scratch-placeholder">
          <span className="script">L &amp; L</span>
          Photo {String(number).padStart(2, '0')}
        </div>
      ) : (
        <button type="button" className="photo-button" disabled={!revealed} onClick={() => openPhoto(photo)}>
          <img ref={image} src={photo.src} alt={photo.alt} loading="lazy" onError={() => setMissing(true)} />
        </button>
      )}
      <canvas
        ref={canvas}
        width={width}
        height={height}
        role="button"
        aria-label={`Reveal photo ${number}`}
        aria-hidden={revealed}
        tabIndex={revealed ? -1 : 0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onReveal();
          }
        }}
        onClick={(event) => { if (event.detail === 0) onReveal(); }}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0 || revealed) return;
          const surface = event.currentTarget;
          surface.setPointerCapture(event.pointerId);
          const rect = surface.getBoundingClientRect();
          stroke.current = {
            id: event.pointerId,
            x: (event.clientX - rect.left) * width / rect.width,
            y: (event.clientY - rect.top) * height / rect.height,
          };
          scratch(event);
        }}
        onPointerMove={scratch}
        onPointerUp={(event) => {
          scratch(event);
          if (stroke.current?.id === event.pointerId) stroke.current = null;
        }}
        onLostPointerCapture={(event) => {
          if (stroke.current?.id === event.pointerId) stroke.current = null;
        }}
      />
    </div>
  );
}
