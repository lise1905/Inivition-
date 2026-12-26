import { useEffect, useRef, useState } from 'react';
import { events, rests } from '../content';

const DAY = 86400;

/** Each gem travels once around its ring: a month, a day, an hour and a minute. */
const units = [
  { name: 'days', of: (s: number) => Math.floor(s / DAY), turn: (s: number) => s / (30 * DAY) },
  { name: 'hours', of: (s: number) => Math.floor(s / 3600) % 24, turn: (s: number) => s / DAY },
  { name: 'minutes', of: (s: number) => Math.floor(s / 60) % 60, turn: (s: number) => s / 3600 },
  { name: 'seconds', of: (s: number) => s % 60, turn: (s: number) => s / 60 },
];

/** The diamond on a ring. It always takes the short way round, so choosing the other date never sends it spinning. */
function Gem({ turn }: { turn: number }) {
  const gem = useRef<SVGGElement>(null);
  const angle = useRef(0);
  useEffect(() => {
    angle.current += (((turn * -360 - angle.current) % 360) + 540) % 360 - 180;
    gem.current!.style.transform = `rotate(${angle.current}deg)`;
  }, [turn]);
  return (
    <g className="ring-gem" ref={gem}>
      <use href="#gem" transform="translate(60 9)" />
    </g>
  );
}

export default function Countdown() {
  // The clock starts in the browser, so the prebuilt page never shows a stale time.
  const [now, setNow] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    let timer = 0;
    // Ticks on each full second, so none is skipped or shown twice.
    const tick = () => {
      const time = Date.now();
      setNow(time);
      timer = window.setTimeout(tick, 1005 - (time % 1000));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  const index = picked ?? (now !== null && now >= Date.parse(events[0].start) ? 1 : 0);
  const event = events[index];
  const left = now === null ? null : Math.max(0, Math.ceil((Date.parse(event.start) - now) / 1000));

  return (
    <section className="countdown" aria-labelledby="countdown-title" data-rest={rests.countdown}>
      <h2 id="countdown-title">{left === 0 ? `The ${event.name.toLowerCase()} is here` : `Until the ${event.name.toLowerCase()}`}</h2>
      <div className="countdown-switch" role="group" aria-label="Choose countdown">
        {events.map((option, i) => (
          <button key={option.id} aria-pressed={i === index} onClick={() => setPicked(i)}>
            {option.name}
          </button>
        ))}
      </div>
      <div className="countdown-rings" role="timer">
        {units.map((unit) => (
          <div className={`countdown-ring countdown-${unit.name}`} key={unit.name}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="51" className="ring-shadow" />
              <circle cx="60" cy="60" r="51" className="ring-band" />
              <circle cx="60" cy="60" r="53.5" className="ring-shine" />
              <Gem turn={left === null ? 0 : unit.turn(left)} />
            </svg>
            <span className="countdown-number">
              {left === null ? '–' : String(unit.of(left)).padStart(2, '0')}
            </span>
            <span className="countdown-unit">{unit.name}</span>
          </div>
        ))}
      </div>
      <p className="countdown-when">
        {event.weekday}, {event.day} {event.month}, {event.time}
        <br />
        {event.church}
      </p>
    </section>
  );
}
