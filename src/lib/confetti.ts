import { prefersReducedMotion } from '../hooks/useReducedMotion';

const PIECES = 44;
const between = (low: number, high: number) => low + Math.random() * (high - low);

/** A short burst of gold paper from an element: thrown up, then fluttering down. The pieces remove themselves. */
export function celebrate(origin: Element) {
  if (prefersReducedMotion()) return;
  const { left, top, width, height } = origin.getBoundingClientRect();
  const burst = document.createElement('div');
  burst.className = 'confetti';
  burst.setAttribute('aria-hidden', 'true');
  const landed = Array.from({ length: PIECES }, (_, i) => {
    const piece = document.createElement('i');
    piece.style.left = `${left + width / 2}px`;
    piece.style.top = `${top + height / 2}px`;
    piece.style.background = ['#E5B842', '#B88A2D', '#F7D774'][i % 3];
    burst.append(piece);
    const x = between(-190, 190);
    const rise = between(90, 230);
    const fall = between(60, 200);
    const spin = between(-1, 1);
    const at = (across: number, down: number, turns: number) =>
      `translate(${across}px, ${down}px) rotate(${turns * spin * 200}deg) rotateX(${turns * 330}deg)`;
    return piece.animate(
      [
        { transform: at(0, 0, 0), easing: 'cubic-bezier(.12, .7, .35, 1)' },
        { transform: at(x * 0.75, -rise, 1), opacity: 1, offset: 0.36, easing: 'cubic-bezier(.45, 0, .75, .6)' },
        { transform: at(x * 0.95, fall * 0.55, 2.4), opacity: 1, offset: 0.8, easing: 'linear' },
        { transform: at(x, fall, 3), opacity: 0 },
      ],
      { duration: between(1500, 2300), fill: 'forwards' },
    ).finished;
  });
  document.body.append(burst);
  Promise.allSettled(landed).then(() => burst.remove());
}
