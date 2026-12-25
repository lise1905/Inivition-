import { useEffect, useRef, useState } from 'react';
import { media } from '../lib/media';

interface Props {
  /** File name in public/media, without its ending. Each picture is saved as both .avif and .webp. */
  name: string;
  alt: string;
  className?: string;
}

/** A photograph that loads only when it is close, and fades in once it is ready to be shown whole. */
export default function Still({ name, alt, className = '' }: Props) {
  const image = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  // The browser may finish loading before React takes over the ready-made page.
  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth) setReady(true);
  }, []);
  return (
    <picture className={`still ${ready ? 'still-ready' : ''} ${className}`}>
      <source srcSet={media(`${name}.avif`)} type="image/avif" />
      <img ref={image} src={media(`${name}.webp`)} alt={alt} loading="lazy" decoding="async" onLoad={() => setReady(true)} />
    </picture>
  );
}
