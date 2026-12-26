import type { ReactNode, RefObject } from 'react';
import { rests, type Beat, type Chapter } from '../content';
import { usePinned } from '../hooks/usePinned';
import Film from './Film';

export function ChapterWords({ chapter, id }: { chapter: Chapter; id?: string }) {
  return (
    <div className="chapter-words">
      <p className="chapter-number">
        {chapter.number}: {chapter.label}
      </p>
      <h3 className="script" id={id}>
        {chapter.title}
      </h3>
      <p>{chapter.text}</p>
    </div>
  );
}

interface Props {
  name: 'rings' | 'marriage';
  chapter: Chapter;
  label: string;
  beats: Beat[];
  track: RefObject<HTMLElement | null>;
  children: ReactNode;
}

/** A chapter told by a film. The page rests on it for a moment while the guest scrolls past. */
export default function Scene({ name, chapter, label, beats, track, children }: Props) {
  const pinned = usePinned(track);
  return (
    <article className={`scene ${pinned ? 'pinned' : ''}`} ref={track} aria-labelledby={`${name}-title`} data-rest={rests.chapter}>
      <div className="chapters-stage">
        <div className="chapter chapter-open">
          <Film name={name} label={label} beats={beats}>
            {children}
          </Film>
          <ChapterWords chapter={chapter} id={`${name}-title`} />
        </div>
      </div>
    </article>
  );
}
