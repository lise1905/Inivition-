import type { RefObject } from 'react';
import { couple, events, invitation, type EventDetails } from '../content';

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

/** The invitation itself. `slot` keeps the space where the portrait from the opening comes to rest. */
export default function Hero({ slot }: { slot: RefObject<HTMLDivElement | null> }) {
  return (
    <header className="hero">
      <div className="hero-slot" ref={slot} />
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
