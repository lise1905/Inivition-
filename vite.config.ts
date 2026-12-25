import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { couple, events, site, type EventDetails } from './src/content.ts';

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
const escapeIcs = (text: string) => text.replace(/[\\;,]/g, '\\$&');
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function calendarFile(event: EventDetails) {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ligin and Lis//Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-2027@ligin-lis`,
    `DTSTAMP:${stamp(event.start)}`,
    `DTSTART:${stamp(event.start)}`,
    `SUMMARY:${escapeIcs(`${couple.groom} & ${couple.bride}: ${event.name}`)}`,
    `LOCATION:${escapeIcs(event.church)}`,
    `URL:${event.map}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(event.name)} tomorrow`,
    'TRIGGER:-P1D',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

/** Writes the calendar files and link-preview tags from content.ts, so each fact is typed only once. */
function invitation(): Plugin {
  const files = new Map(events.map((event) => [`${event.id}.ics`, calendarFile(event)]));
  return {
    name: 'invitation',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files.get((req.url ?? '').split('?')[0].slice(1));
        if (!file) return next();
        res.setHeader('content-type', 'text/calendar; charset=utf-8');
        res.end(file);
      });
    },
    generateBundle(options) {
      if (options.dir?.endsWith('.prerender')) return;
      for (const [fileName, source] of files) this.emitFile({ type: 'asset', fileName, source });
    },
    transformIndexHtml(html) {
      const meta = (key: string, name: string, content: string) =>
        `<meta ${key}="${name}" content="${escapeHtml(content)}">`;
      const base = site.url.replace(/\/?$/, '/');
      const tags = [
        `<title>${escapeHtml(site.title)}</title>`,
        meta('name', 'description', site.description),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:title', site.title),
        meta('property', 'og:description', site.description),
        ...(site.url
          ? [
              meta('property', 'og:url', base),
              meta('property', 'og:image', `${base}preview.jpg`),
              meta('name', 'twitter:card', 'summary_large_image'),
            ]
          : []),
      ];
      return html.replace('<!--invitation-meta-->', tags.join('\n    '));
    },
  };
}

export default defineConfig({
  // Relative paths let the same build work on any host or sub-folder.
  base: './',
  plugins: [react(), invitation()],
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
