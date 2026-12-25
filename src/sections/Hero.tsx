import Sprig from '../art/Sprig';
import { couple, events, heroPhoto, invitation, type EventDetails } from '../content';

function DatePanel({ event }: { event: EventDetails }) {
  return (
    <a className={`hero-date hero-date-${event.id}`} href={`#${event.id}`}>
      <span className="hero-date-name">{event.name}</span>
      <span className="hero-date-day">{event.day}</span>
      <span>{event.month}</span>
      <span className="hero-date-time">
        {event.weekday}, {event.time}
      </span>
    </a>
  );
}

export default function Hero({ arrived }: { arrived: boolean }) {
  return (
    <header className={`hero ${arrived ? 'hero-arrived' : ''}`}>
      <div className="hero-portrait">
        <div className="arch-frame">
          {heroPhoto ? (
            <img src={`photos/${heroPhoto}`} alt={`${couple.groom} and ${couple.bride}`} fetchPriority="high" />
          ) : (
            <svg viewBox="0 0 240 300" aria-hidden="true">
              <rect width="240" height="300" fill="#1A1612" />
              <circle cx="120" cy="150" r="150" fill="url(#aura)" />
              <g fill="none" stroke="#B88A2D">
                <path d="M22 300V120a98 98 0 0 1 196 0V300" />
                <path d="M32 300V122a88 88 0 0 1 176 0V300" strokeDasharray="1 5" strokeWidth="2.4" strokeLinecap="round" />
              </g>
              <path d="M120 48V84M108 60H132" stroke="#E5B842" strokeWidth="4" strokeLinecap="round" />
              <text className="hero-monogram" x="120" y="192" textAnchor="middle">
                L<tspan className="hero-monogram-and" dx="4" dy="-6">&amp;</tspan>
                <tspan dx="6" dy="6">L</tspan>
              </text>
              <g transform="translate(120 236)">
                <use href="#bloom" transform="scale(.8)" />
                <use href="#bloom" transform="translate(-30 6) scale(.5)" />
                <use href="#bloom" transform="translate(30 6) scale(.5)" />
              </g>
            </svg>
          )}
        </div>
        <Sprig className="sprig-left" />
        <Sprig className="sprig-right" />
      </div>
      <div className="hero-words">
        <p className="hero-save">Save the date</p>
        <h1>
          {couple.groom} &amp; {couple.bride}
        </h1>
        <p className="hero-intro">{invitation}</p>
      </div>
      {events.map((event) => (
        <DatePanel key={event.id} event={event} />
      ))}
    </header>
  );
}
