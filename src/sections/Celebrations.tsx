import Still from '../components/Still';
import { events, rests, type EventDetails } from '../content';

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
