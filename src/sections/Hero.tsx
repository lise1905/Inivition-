import type { RefObject } from 'react';
import { couple, events, families, invitation, type EventDetails, type Family } from '../content';

function DatePanel({ event }: { event: EventDetails }) {
  return (
    <a className={`hero-date hero-date-${event.id} moves`} href={`#${event.id}`}>
      <span className="hero-date-name">{event.name}</span>
      <span className="hero-date-day">{event.day}</span>
      <span>{event.month}</span>
      <span className="hero-date-time">
        {event.weekday}, {event.time}
      </span>
    </a>
  );
}

/** `below` is the id of the name it belongs to: the two always move together. */
function FamilyWords({ family, below }: { family: Family; below: string }) {
  return (
    <p className="hero-family moves" data-below={below}>
      <span className="hero-child">
        <span className="read-aloud">{family.name} is the </span>
        {family.child}
      </span>{' '}
      <span>{family.father}</span> <span>and {family.mother}</span>
      {family.siblings && <span className="hero-siblings"> {family.siblings}</span>}
    </p>
  );
}

/**
 * The invitation itself, in two looks. First the names stand together. The next scroll moves them apart and
 * makes room for the families below. The page is laid out in its second look: Opening draws the way there.
 * `slot` keeps the space where the portrait from the opening comes to rest.
 */
export default function Hero({ slot }: { slot: RefObject<HTMLDivElement | null> }) {
  return (
    <header className="hero hero-apart">
      <div className="hero-slot" ref={slot} />
      <div className="hero-words">
        <p className="hero-save moves">Save the date</p>
        <h1>
          <span className="moves" id="groom">
            {couple.groom}
          </span>{' '}
          <span className="moves">&amp;</span>{' '}
          <span className="moves" id="bride">
            {couple.bride}
          </span>
        </h1>
        <FamilyWords family={families.groom} below="groom" />
        <FamilyWords family={families.bride} below="bride" />
        <p className="hero-intro moves">{invitation}</p>
      </div>
      {events.map((event) => (
        <DatePanel key={event.id} event={event} />
      ))}
    </header>
  );
}
