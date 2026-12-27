import { couple, type EventDetails } from '../content.ts';

/** A moment the way calendars write it, e.g. 20270125T060000Z. */
export const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');

export const calendarTitle = (event: EventDetails) => `${couple.groom} & ${couple.bride}: ${event.name}`;

/** Opens Google Calendar with the event filled in. It has no end time, because the invitation gives none. */
export function googleCalendarLink(event: EventDetails) {
  const start = stamp(event.start);
  const fields = {
    action: 'TEMPLATE',
    text: calendarTitle(event),
    dates: `${start}/${start}`,
    location: event.church,
    details: `Directions: ${event.map}`,
  };
  const query = Object.entries(fields).map(([key, value]) => `${key}=${encodeURIComponent(value)}`);
  return `https://calendar.google.com/calendar/render?${query.join('&')}`;
}
