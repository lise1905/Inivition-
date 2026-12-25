import type { ReactNode, Ref, RefObject } from 'react';
import type { Chapter } from '../content';

interface Props {
  name: string;
  chapter: Chapter;
  /** Short lines shown one at a time while the scene plays. */
  beats: string[];
  track: RefObject<HTMLElement | null>;
  stage: Ref<HTMLDivElement>;
  children: ReactNode;
}

/** A tall section whose screen-high stage stays put while scrolling plays the animation. */
export default function Scene({ name, chapter, beats, track, stage, children }: Props) {
  return (
    <article className={`scene scene-${name}`} ref={track} aria-labelledby={`${name}-title`}>
      <div className="scene-stage" ref={stage}>
        <header className="scene-head">
          <p className="chapter-number">
            {chapter.number}: {chapter.label}
          </p>
          <h3 className="script" id={`${name}-title`}>
            {chapter.title}
          </h3>
        </header>
        {children}
        <div className="scene-captions">
          {beats.map((line) => (
            <p key={line} className="scene-beat">
              {line}
            </p>
          ))}
          <p className="scene-beat scene-text">{chapter.text}</p>
        </div>
      </div>
    </article>
  );
}

/** Shows caption `index` and hides the others. */
export function showBeat(stage: HTMLElement, index: number) {
  if (stage.dataset.beat === String(index)) return;
  stage.dataset.beat = String(index);
  stage.querySelectorAll('.scene-beat').forEach((line, i) => line.classList.toggle('scene-beat-on', i === index));
}
