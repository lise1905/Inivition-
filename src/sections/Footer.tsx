import Sprig from '../art/Sprig';
import { couple, events } from '../content';

export default function Footer() {
  return (
    <footer className="footer">
      <Sprig className="sprig-left" />
      <Sprig className="sprig-right" />
      <p>With love and prayers,</p>
      <p className="script footer-names">
        {couple.groom} &amp; {couple.bride}
      </p>
      <p className="footer-dates">
        {events.map((event) => (
          <a key={event.id} href={`#${event.id}`}>
            {event.name}, {event.day} {event.month}
          </a>
        ))}
      </p>
    </footer>
  );
}
