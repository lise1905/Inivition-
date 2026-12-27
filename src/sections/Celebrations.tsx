import Still from '../components/Still';
import { events, rests, type EventDetails } from '../content';
import { useAppleTouch } from '../hooks/useAppleTouch';
import { googleCalendarLink } from '../lib/calendar';

/**
 * iPhones and iPads open the calendar file straight in their own Calendar. Everywhere else a file would only land
 * among the downloads, so those guests get Google Calendar. A `download` attribute would stop the iPhone too.
 */
function CalendarButton({ event }: { event: EventDetails }) {
  const link = useAppleTouch()
    ? { href: `${event.id}.ics` }
    : { href: googleCalendarLink(event), target: '_blank', rel: 'noopener noreferrer' };
  return (
    <a className="button button-quiet" {...link}>
      Add to calendar
    </a>
  );
}

function EventPanel({ event }: { event: EventDetails }) {
  return (
    <article className="event" id={event.id} data-rest={rests.event}>
      <div className="event-art">
        <Still name={event.id} alt="" />
      </div>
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
        <CalendarButton event={event} />
      </div>
    </article>
  );
}

export default function Celebrations() {
  return (
    <section className="events" id="events" aria-labelledby="events-title">
      <h2 id="events-title" data-rest={rests.heading}>
        Our celebrations
      </h2>
      <div className="events-doors">
        {events.map((event) => (
          <EventPanel key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
