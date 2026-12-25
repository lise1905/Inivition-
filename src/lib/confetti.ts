import { prefersReducedMotion } from '../hooks/useReducedMotion';

/** A short burst of gold paper from an element. The pieces remove themselves. */
export function celebrate(origin: Element) {
  if (prefersReducedMotion()) return;
  const { left, top, width, height } = origin.getBoundingClientRect();
  const burst = document.createElement('div');
  burst.className = 'confetti';
  burst.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement('i');
    piece.style.left = `${left + width / 2}px`;
    piece.style.top = `${top + height / 2}px`;
    piece.style.background = ['#E5B842', '#B88A2D', '#F7D774'][i % 3];
    burst.append(piece);
    const x = Math.random() * 400 - 200;
    const rise = 60 + Math.random() * 140;
    piece.animate(
      [
        { transform: 'translate(0,0)' },
        { transform: `translate(${x * 0.7}px,${-rise}px) rotate(210deg)`, offset: 0.4 },
        { transform: `translate(${x}px,65px) rotate(540deg)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 450, fill: 'forwards' },
    );
  }
  document.body.append(burst);
  setTimeout(() => burst.remove(), 1500);
}
