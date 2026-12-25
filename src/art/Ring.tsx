import type { Parts } from '../hooks/useParts';

export interface RingPose {
  x: number;
  y: number;
  /** Radius of the ring seen face-on. */
  size: number;
  /** 1 faces the viewer, 0 is edge-on. Edge-on is how a ring looks when worn. */
  open: number;
  /** Tilt in degrees. */
  tilt?: number;
  /** -1 or 1: which side of an edge-on ring faces the viewer. */
  side?: number;
}

const THICKNESS = 0.3;

/** The half of a ring that passes behind a finger. */
export const RingBack = ({ id }: { id: string }) => (
  <g data-part={`${id}Back`} fill="none">
    <path data-part={`${id}BackEdge`} stroke="#6E4D10" />
    <path data-part={`${id}BackFill`} stroke="#A87C26" />
  </g>
);

/** The half that passes in front, with its stone if it has one. */
export const RingFront = ({ id, stone = false }: { id: string; stone?: boolean }) => (
  <g data-part={`${id}Front`} fill="none">
    <path data-part={`${id}FrontEdge`} stroke="#7A5614" />
    <path data-part={`${id}FrontFill`} stroke="#E5B842" />
    <path data-part={`${id}Shine`} stroke="#FFF6D6" strokeLinecap="round" />
    {stone && (
      <g data-part={`${id}Stone`}>
        <path d="M-7-2L-4-7H4L7-2L0 7Z" fill="#fff" stroke="#8F6718" strokeWidth=".8" />
        <path d="M-7-2H7M-3-2L0 7L3-2L0-7Z" fill="none" stroke="#B9C7CC" strokeWidth=".7" />
      </g>
    )}
  </g>
);

export function drawRing(parts: Parts, id: string, ring: RingPose, stone = false) {
  const { x, y, size, open, tilt = 0, side = 1 } = ring;
  const rx = size * (0.26 + 0.74 * open);
  const band = size * THICKNESS;
  const place = `translate(${x} ${y}) rotate(${tilt})`;
  const top = `M0 ${-size}`;
  const near = `${top} A${rx} ${size} 0 0 ${side > 0 ? 1 : 0} 0 ${size}`;
  const far = `${top} A${rx} ${size} 0 0 ${side > 0 ? 0 : 1} 0 ${size}`;
  for (const half of ['Back', 'Front'] as const) {
    parts(`${id}${half}`).setAttribute('transform', place);
    const d = half === 'Back' ? far : near;
    parts(`${id}${half}Edge`).setAttribute('d', d);
    parts(`${id}${half}Edge`).setAttribute('stroke-width', String(band));
    parts(`${id}${half}Fill`).setAttribute('d', d);
    parts(`${id}${half}Fill`).setAttribute('stroke-width', String(band * 0.72));
  }
  // Face-on, both halves catch the same light. Side-on, the far half falls into shadow.
  parts(`${id}BackFill`).style.stroke = `color-mix(in srgb, #E5B842 ${Math.round(open * 100)}%, #9A701F)`;
  parts(`${id}BackEdge`).style.stroke = `color-mix(in srgb, #7A5614 ${Math.round(open * 100)}%, #5E410C)`;
  const from = -1.05;
  const to = -0.1;
  const at = (angle: number, shrink: number) =>
    `${side * Math.cos(angle) * (rx - shrink)} ${Math.sin(angle) * (size - shrink)}`;
  const shine = parts(`${id}Shine`);
  shine.setAttribute('d', `M${at(from, 0)} A${rx} ${size} 0 0 ${side > 0 ? 1 : 0} ${at(to, 0)}`);
  shine.setAttribute('stroke-width', String(band * 0.2));
  if (stone) {
    // The stone sits on top of a floating ring and faces the viewer once worn.
    const angle = -(Math.PI / 2) * open;
    const scale = size / 17;
    parts(`${id}Stone`).setAttribute(
      'transform',
      `translate(${side * Math.cos(angle) * rx} ${Math.sin(angle) * size}) translate(0 ${-6 * scale * open}) scale(${scale})`,
    );
  }
}
