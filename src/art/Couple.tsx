import { pose, type Parts } from '../hooks/useParts';
import { lerp } from '../lib/math';

/** The original vector couple. Scenes pose the two figures and their arms through data-part names. */
export function Groom() {
  return (
    <g data-part="groom" transform="translate(268 366)">
      <g fill="url(#tux)" stroke="#B88A2D" strokeWidth=".8">
        <path data-part="stride" d="M-28-166L-23-7H-3L5-154Z M-23-10Q-45-3-35 0H-2L-4-12Z" />
        <path d="M-3-160L14-7H35L29-165Z M14-12L14 0H49Q51-6 34-10Z" />
        <path d="M27-228Q44-232 45-203L51-156L42-133L28-138L32-168Z" />
        <path d="M-32-226L-9-238H12L35-226L29-176L36-135L6-131L0-148L-6-131L-35-135L-29-177Z" />
      </g>
      <path fill="#bc805b" d="M-10-257H11V-229H-10Z M36-136L45-134Q44-112 35-119Z" />
      <path fill="#E5B842" d="M-18-231L0-161L19-231Z" />
      <path fill="#FAF6F0" d="M-16-234L0-195L16-234L9-239L0-231L-10-239Z" />
      <path fill="#1A1612" d="M-9-234L9-226V-234L-9-226Z" />
      <path
        d="M-15-236L-26-215L-18-215L-23-207L0-166L23-207L18-215L26-215L15-236L0-172Z"
        fill="#241e19"
        stroke="#E5B842"
      />
      <path d="M20-195L25-205L31-196Z" fill="#F7D774" />
      <circle cy="-157" r="2" fill="#E5B842" />
      <g data-part="groomHead">
        <path fill="#d49a70" d="M-21-275Q-21-298 1-297Q26-296 20-268L16-253Q1-232-16-253Z" />
        <path
          fill="#201713"
          d="M-20-262L-24-281Q-30-302-9-302Q15-314 23-290L20-263L13-285Q-4-278-16-285Z"
        />
        <path d="M-18-266Q-8-243 6-251L18-265L15-251Q0-233-15-251Z" fill="#38261d" />
        <path d="M-13-270q4 3 7 0M5-270q4 3 7 0" fill="none" stroke="#352E28" strokeWidth="1.5" />
      </g>
    </g>
  );
}

export function Bride({ bouquet = false }: { bouquet?: boolean }) {
  return (
    <g data-part="bride" transform="translate(146 366)">
      <path d="M-17-270Q-55-251-57-181T-116-78Q-80-68-27-106L17-254Z" fill="#FAF6F0" opacity=".48" />
      <path d="M-25-211Q-37-179-52-155L-79-135" fill="none" stroke="#dba17a" strokeWidth="12" />
      {bouquet && (
        <g transform="translate(-84 -126)">
          <path d="M0 0Q-14 22-8 44M0 0Q2 24 6 40M0 0Q14 18 20 32" fill="none" stroke="#8A8B45" strokeWidth="3" />
          <use href="#bloom" transform="translate(-12 4) scale(.6)" />
          <use href="#bloom" transform="translate(11 5) scale(.6)" />
          <use href="#bloom" transform="translate(-1 17) scale(.72)" />
          <use href="#bloom" transform="translate(0 -7) scale(.55)" />
        </g>
      )}
      <g data-part="skirt">
        <path
          fill="url(#silk)"
          d="M-20-173Q-52-147-68-85Q-77-39-130-12Q-48 23 80-6Q46-41 40-98Q37-144 20-173Z"
        />
        <path
          fill="#ba9b69"
          opacity=".25"
          d="M-12-167Q-28-40-92-11Q-51-50-43-78Z M4-151Q4-54 40-5L26-5Q7-50 4-151"
        />
        <path d="M-115-11Q-49 11 66-7" stroke="#B88A2D" fill="none" />
      </g>
      <path fill="#dba17a" d="M-9-244H9V-228L27-219L17-187H-17L-27-219L-9-228Z" />
      <path fill="url(#silk)" d="M-32-225Q-14-212 0-204Q16-219 32-225L29-207L20-172H-20L-29-207Z" />
      <path d="M-20-173Q0-168 20-173" stroke="#E5B842" strokeWidth="4" fill="none" />
      <path d="M-13-228Q0-208 13-228" stroke="white" strokeDasharray="1 3" strokeWidth="2" fill="none" />
      <g data-part="brideHead">
        <circle cx="-13" cy="-280" r="16" fill="#302019" />
        <ellipse cy="-259" rx="23" ry="29" fill="#302019" />
        <path d="M-19-263Q-6-267 1-278Q6-265 19-262Q14-232 0-234Q-15-234-19-263" fill="#e3ac86" />
        <path
          d="M-12-255q3 3 7 0M5-255q3 3 7 0M-3-244q3 2 6 0"
          fill="none"
          stroke="#573424"
          strokeWidth="1.4"
        />
        <path d="M-24-263Q-12-284 9-284" fill="none" stroke="#F7D774" strokeWidth="4" strokeDasharray="1 5" />
        <circle cx="-19" cy="-245" r="2.5" fill="#fff" />
      </g>
    </g>
  );
}

export function JoinedArms() {
  return (
    <g strokeLinecap="round" fill="none">
      <path data-part="sleeve" stroke="#352E28" strokeWidth="17" />
      <path data-part="cuff" stroke="#F7D774" strokeWidth="12" />
      <path data-part="arm" stroke="#e3ac86" strokeWidth="11" />
      <circle data-part="groomHand" r="6.500" fill="#bc805b" />
    </g>
  );
}

export interface Figure {
  x: number;
  y: number;
  /** Negative mirrors the figure. Values near zero show it side-on. */
  width: number;
  size: number;
}

export function placeFigures(parts: Parts, bride: Figure, groom: Figure) {
  for (const [name, f] of [['bride', bride], ['groom', groom]] as const) {
    pose(parts(name), `translate(${f.x} ${f.y}) scale(${f.width * f.size} ${f.size})`);
  }
}

interface Point {
  x: number;
  y: number;
}

/** Draws his front arm from the shoulder to `hand`. `raise` lifts the elbow, 0 to 1. */
export function groomReach(parts: Parts, groom: Figure, hand: Point, raise: number) {
  const x = groom.x - 29 * groom.width * groom.size;
  const y = groom.y - 216 * groom.size;
  const wrist = lerp(hand.x, x, 0.18);
  parts('sleeve').setAttribute(
    'd',
    `M${x} ${y} Q${lerp(x, hand.x, 0.34)} ${y + 44 - 42 * raise} ${wrist} ${hand.y + 8}`,
  );
  parts('cuff').setAttribute('d', `M${wrist} ${hand.y + 8} L${lerp(hand.x, wrist, 0.35)} ${hand.y + 3}`);
  pose(parts('groomHand'), `translate(${hand.x} ${hand.y})`);
}

/** Draws her front arm from the shoulder to `hand`. `facing` bends the elbow away from her body. */
export function brideReach(parts: Parts, bride: Figure, hand: Point, raise: number, facing = 1) {
  const x = bride.x + 24 * bride.width * bride.size;
  parts('arm').setAttribute(
    'd',
    `M${x} ${bride.y - 211 * bride.size} Q${x + 8 * facing} ${bride.y - 165 * bride.size - 47 * raise} ${hand.x} ${hand.y}`,
  );
}

export function joinHands(parts: Parts, bride: Figure, groom: Figure, hand: Point, raise: number, facing = 1) {
  groomReach(parts, groom, hand, raise);
  brideReach(parts, bride, hand, raise, facing);
}
