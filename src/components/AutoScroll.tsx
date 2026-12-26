import type { TourState } from '../hooks/useTour';

interface Props {
  state: TourState;
  onPause: () => void;
  onContinue: () => void;
}

/** Shown while the auto scroll is under way, so guests can stop it and carry on. */
export default function AutoScroll({ state, onPause, onContinue }: Props) {
  if (state === 'off') return null;
  const running = state === 'running';
  return (
    <button className="auto-scroll" data-running={running} onClick={running ? onPause : onContinue}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={running ? 'M4 3h6v18H4zM14 3h6v18h-6z' : 'M9 2h6v10h6L12 22 3 12h6z'} />
      </svg>
      {running ? 'Pause' : 'Continue'}
      <span className="read-aloud"> auto scroll</span>
    </button>
  );
}
