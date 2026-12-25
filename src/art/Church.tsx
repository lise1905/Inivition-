/**
 * A whitewashed Kerala church with twin bell towers. Drawn around (0, 0) at the foot of the door,
 * about 300 wide and 330 tall. The doors, light and bells are named parts so scenes can move them.
 */
export const DOOR = { width: 64, height: 104 };

const windowPath = 'M-9 0V-24a9 9 0 0 1 18 0V0Z';

function Tower({ side }: { side: 'left' | 'right' }) {
  return (
    <g transform={side === 'left' ? 'translate(-114 0)' : 'translate(114 0)'}>
      <rect x="-28" y="-214" width="56" height="206" fill="url(#plaster)" />
      <path d="M-31-214H31V-208H-31ZM-31-150H31V-145H-31ZM-31-84H31V-79H-31Z" fill="#B88A2D" />
      <path d="M-15-158V-186a15 15 0 0 1 30 0V-158Z" fill="#2B2219" />
      <g data-part={`${side}Bell`} transform="translate(0 -198)">
        <path d="M0 0V6M-9 27Q-6 23-6 15a6 7 0 0 1 12 0Q6 23 9 27Z" fill="#E5B842" stroke="#8F6718" />
        <circle cy="29" r="2.6" fill="#8F6718" />
      </g>
      <use href="#churchWindow" transform="translate(0 -100)" />
      <use href="#churchWindow" transform="translate(0 -32)" />
      <path d="M-30-214Q-27-240 0-258Q27-240 30-214Z" fill="#B0672F" stroke="#7F4417" />
      <path d="M0-258V-280M-7-272H7" stroke="#E5B842" strokeWidth="3" fill="none" />
    </g>
  );
}

export default function Church({ doorsOpen = false }: { doorsOpen?: boolean }) {
  const half = DOOR.width / 2;
  const arch = `V-${DOOR.height - half}a${half} ${half} 0 0 1`;
  return (
    <g>
      <defs>
        <g id="churchWindow">
          <path d={windowPath} fill="#E5B842" stroke="#B88A2D" strokeWidth="2.5" />
          <path d="M0 0V-33M-9-14H9" stroke="#8F6718" />
        </g>
      </defs>
      <Tower side="left" />
      <Tower side="right" />
      <rect x="-86" y="-172" width="172" height="164" fill="url(#plaster)" />
      <path
        d="M-92-172Q-70-177-64-208Q-34-214 0-268Q34-214 64-208Q70-177 92-172Z"
        fill="url(#plaster)"
        stroke="#B88A2D"
        strokeWidth="3"
      />
      <path d="M-90-172H90V-166H-90Z M-90-120H90V-115H-90Z" fill="#B88A2D" />
      <path d="M0-268V-304M-12-291H12" stroke="#E5B842" strokeWidth="5" />
      <g transform="translate(0 -196)">
        <circle r="20" fill="#E5B842" stroke="#B88A2D" strokeWidth="4" />
        <path d="M0-20V20M-20 0H20M-14-14L14 14M14-14L-14 14" stroke="#8F6718" strokeWidth="1.5" />
        <circle r="6" fill="#FFF1B8" stroke="#8F6718" />
      </g>
      <g fill="#E5B842" stroke="#B88A2D" strokeWidth="2">
        <path d="M-68-8V-112H-60V-8Z M60-8V-112H68V-8Z M-46-8V-112H-39V-8Z M39-8V-112H46V-8Z" opacity=".55" />
      </g>
      <use href="#churchWindow" transform="translate(-50 -130)" />
      <use href="#churchWindow" transform="translate(50 -130)" />
      <path d={`M-${half + 5} 0V-${DOOR.height - half}a${half + 5} ${half + 5} 0 0 1 ${DOOR.width + 10} 0V0Z`} fill="#B88A2D" />
      <path data-part="doorLight" d={`M-${half} 0${arch} ${DOOR.width} 0V0Z`} fill="#FFE9A8" />
      <g stroke="#2A1B10" strokeWidth="1.2" fill="#6B4322">
        <g data-part="leftDoor" transform={`translate(-${half} 0) scale(${doorsOpen ? 0.2 : 1} 1)`}>
          <path d={`M0 0V-${DOOR.height - half}A${half} ${half} 0 0 1 ${half}-${DOOR.height}V0Z`} />
          <path d="M6-10H26V-40H6ZM6-48H26V-76H6Z" fill="none" stroke="#C9964B" />
          <circle cx="26" cy="-44" r="2" fill="#F7D774" stroke="none" />
        </g>
        <g data-part="rightDoor" transform={`translate(${half} 0) scale(${doorsOpen ? 0.2 : 1} 1)`}>
          <path d={`M0 0V-${DOOR.height - half}A${half} ${half} 0 0 0-${half}-${DOOR.height}V0Z`} />
          <path d="M-6-10H-26V-40H-6ZM-6-48H-26V-76H-6Z" fill="none" stroke="#C9964B" />
          <circle cx="-26" cy="-44" r="2" fill="#F7D774" stroke="none" />
        </g>
      </g>
      <path d="M-150-8H150V0H-150ZM-160 0H160V8H-160Z" fill="#CDBB98" />
      <path d="M-150-8H150M-160 0H160M-170 8H170" stroke="#8F6718" />
    </g>
  );
}
