import type { ReactNode } from 'react';
import Church from '../art/Church';
import { events, type EventDetails } from '../content';

const RingsArt = () => (
  <g transform="translate(150 118)" fill="none">
    <circle r="105" fill="url(#aura)" />
    <circle cx="-26" cy="14" r="42" stroke="#7A5614" strokeWidth="13" />
    <circle cx="-26" cy="14" r="42" stroke="url(#gold)" strokeWidth="9.5" />
    <circle cx="30" cy="14" r="42" stroke="#7A5614" strokeWidth="13" />
    <circle cx="30" cy="14" r="42" stroke="url(#gold)" strokeWidth="9.5" />
    {/* Redraw one crossing so the first ring passes over the second. */}
    <path d="M10-8A42 42 0 0 1 15 24" stroke="#7A5614" strokeWidth="13" />
    <path d="M9.500-8.500A42 42 0 0 1 14.500 25" stroke="#EBC458" strokeWidth="9.500" />
    <g transform="translate(-26 -40) scale(2.100)">
      <path d="M-7-2L-4-7H4L7-2L0 7Z" fill="#fff" stroke="#8F6718" strokeWidth=".8" />
      <path d="M-7-2H7M-3-2L0 7L3-2L0-7Z" stroke="#B9C7CC" strokeWidth=".7" />
    </g>
    <use href="#glint" className="twinkle" transform="translate(66 -46) scale(1.500)" />
    <use href="#glint" className="twinkle twinkle-late" transform="translate(-84 -20)" />
  </g>
);

const ChurchArt = () => (
  <g>
    <circle cx="150" cy="130" r="125" fill="url(#aura)" />
    <g transform="translate(150 214) scale(.6)">
      <Church doorsOpen />
    </g>
  </g>
);

function EventPanel({ event, art }: { event: EventDetails; art: ReactNode }) {
  return (
    <article className="event" id={event.id}>
      <svg className="event-art" viewBox="0 0 300 220" aria-hidden="true">
        {art}
      </svg>
      <div className="event-body">
        <h3>{event.name}</h3>
        <time dateTime={event.start}>
          <strong>
            {event.weekday}, {event.day} {event.month}
          </strong>
          <span>{event.time}</span>
        </time>
        <address>{event.church}</address>
        <a className="button" href={event.map} target="_blank" rel="noopener noreferrer">
          Get directions
        </a>
        <a className="button button-quiet" href={`${event.id}.ics`} download={`${event.id}.ics`}>
          Add to calendar
        </a>
      </div>
    </article>
  );
}

export default function Celebrations() {
  return (
    <section className="events" id="events" aria-labelledby="events-title">
      <h2 id="events-title">Our celebrations</h2>
      <div className="events-doors">
        <EventPanel event={events[0]} art={<RingsArt />} />
        <EventPanel event={events[1]} art={<ChurchArt />} />
      </div>
    </section>
  );
}
