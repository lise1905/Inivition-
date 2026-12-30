# Ligin & Lis

A mobile-friendly wedding invitation built with React. Gold line drawings come to life as photographs and short
silent films: the couple's dance, the ring exchange, and the marriage behind opening church doors. It also has
countdowns, a guestbook and two wedding games.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `dist`. Upload that folder to any web host. It works from any
address or sub-folder, but it does need a host: opening `dist/index.html` by double-clicking will not work.

## Change words, dates and photos

Everything guests read is in [src/content.ts](src/content.ts).

- **Your own photos:** put them in `public/photos`, then type the file name in `heroPhoto` or a chapter's `photo`.
  They take the place of the film's last picture and the chapter pictures. Save them about 1200 px tall so they
  load quickly.
- **Photo gallery:** the ten photos are in `public/images`. To swap one, save the new photo under the same name, about
  1200 x 1800 px. `gallery` in `src/content.ts` sets their order. The first and the last are shown large.
- **Parents, brothers and sisters:** `families`. Each family appears below its name when the two names move apart.
  Fill in `siblings` with a line such as `Brother of Anna and Mathew`; while it is empty, nothing shows.
- **Dates and places:** the countdown, event cards and "Add to calendar" all use the same entries. That button opens
  Calendar on an iPhone or iPad, and Google Calendar everywhere else.
- **Song:** replace `public/audio/a-thousand-years.mp3`, or change `song` to use another file name.
- **WhatsApp preview:** once the site is online, put its full address in `site.url` and build again. The
  picture guests see is `public/preview.jpg`.

## Auto scroll

"Open with auto scroll" on the first screen starts the song and then moves the page by itself. It rests at every
part, lets both films play to their end, and stops at the wedding games. Any touch, mouse wheel or key pauses it,
and the button in the top corner carries on from wherever the guest is. It needs that first tap, because phones
only allow a song after a touch.

- **Faster or slower:** `rests` in `src/content.ts` holds the seconds it rests at each part.
- **A new part of the page:** give its element `data-rest={seconds}`, and the auto scroll will stop there too. The
  last element with `data-rest` is where it ends.

## Films and photographs

They are in `public/media`. None of them slows the first screen: each one is fetched only when its place on the
page is close, and a gold drawing stands in until it arrives. Guests who save data, prefer less motion or have a
very slow connection see a photograph instead of each film.

| File | Where it shows |
|---|---|
| `dance.mp4` | Opening and invitation |
| `rings.mp4`, `marriage.mp4` | Chapters four and five |
| `chapter-1`, `chapter-2`, `chapter-3` | Chapters one to three |
| `betrothal`, `wedding` | The two celebration panels |

- **Replace a photograph:** save it twice under the same name, as `.avif` and `.webp`.
- **Replace a film:** save a silent 864 x 1080 H.264 MP4 under the same name, ideally below 2 MB, and its last
  picture as `.avif` and `.webp`. `dance.svg` and `rings.svg` trace the first picture of their films, so they need
  redrawing too.
- **Lines under a film:** `ringBeats` and `marriageBeats` in `src/content.ts` hold each line and the second at
  which it appears.

The ring film, the wedding film (a cartoon) and all the pictures were made with AI in Google Flow. The opening dance
film is made from your own clip, `couple-first-dance-portrait.mp4`.

## Guests' wishes

Every wish and photo goes to Netlify Forms, where only the two of you can read them. If the guest leaves "Show my name,
message and photo on this page for everyone" ticked, the wish also appears under "From our guests", about a minute after it
passes Netlify's spam filter. This works only on Netlify.

1. In Netlify, open the site, go to **Forms** and choose **Enable form detection**. This is needed once.
2. Publish the site again. Netlify finds the form while publishing, so the order matters.
3. Send a test wish from a phone. It appears under **Forms > wishes**.

- **Save them all to a file:** open **Forms > wishes** and choose **Download as CSV**. Photos are links in that file.
- **A wish seems to be missing:** look under **Spam submissions** too, and mark it as verified.
- **A new field in the form:** add it to the hidden form in `index.html` as well, or Netlify will not keep it.

- **Take a wish off the page:** open `/api/wishes` on the site, copy the `id` of the wish into `netlify/hidden-wishes.ts` and
  publish again. Deleting it in Netlify Forms does not take it off the page.
- **A wish is private or older than this part of the page:** it is only in Netlify Forms, and never on the page.

Until form detection is on, and always on your own computer, guests see "Your wish was not sent".

## Where things are

| Folder | What it holds |
|---|---|
| `src/sections` | One file for each part of the page |
| `src/components/Film.tsx` | A film in a church arch, with its lines and its button |
| `src/art` | The drawings: church doors, flowers, story pictures, small shapes |
| `src/hooks/useScene.ts` | Connects scrolling to the opening and the story |
| `src/lib/tour.ts` | The auto scroll: where it stops and how it moves |
| `netlify/functions` | Puts shared wishes on the page and hands them to guests |
| `public/media` | Films, photographs and the two large drawings |
| `scripts/prerender.mjs` | Puts the finished page into the HTML so it appears at once |
| `legacy` | The original single-file page and its screenshots |
