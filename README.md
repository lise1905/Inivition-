# Ligin & Lis

A mobile-friendly wedding invitation built with React: a scroll-driven dance, countdowns, an illustrated
story with a ring exchange and marriage animation, a photo guestbook, and two wedding games.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `dist`. Upload that folder to any web host. It works from any
address or sub-folder, but it does need a host: opening `dist/index.html` by double-clicking will not work.

## Change words, dates and photos

Everything guests read is in [src/content.ts](src/content.ts).

- **Photos:** put them in `public/photos`, then type the file name in `heroPhoto` or a chapter's `photo`.
  Until then the page shows the gold monogram and the chapter illustrations. Save photos about 1200 px
  tall so they load quickly.
- **Dates and places:** the countdown, event cards and calendar files all use the same entries.
- **Song:** replace `public/audio/a-thousand-years.mp3`, or change `song` to use another file name.
- **WhatsApp preview:** once the site is online, put its full address in `site.url` and build again. The
  picture guests see is `public/preview.jpg`.

## Turn on the shared guestbook

Until this is done, each wish is saved only in the browser of the guest who wrote it.

1. Create a project at https://console.firebase.google.com and register a Web app.
2. Create a Firestore database in production mode.
3. Paste [firestore.rules](firestore.rules) into Firestore Database > Rules and publish. For a database you
   already use, add only the `wishes` block.
4. Copy the web app config from Project settings > General into `firebaseConfig` in `src/content.ts`.
   Never paste a private key there.
5. Build, upload, and test from two phones.

Anyone with the link can post. To remove a wish, delete it in the Firebase console.

## Where things are

| Folder | What it holds |
|---|---|
| `src/sections` | One file for each part of the page |
| `src/art` | The drawings: couple, hands, rings, church, flowers, story pictures |
| `src/hooks/useScene.ts` | Connects scrolling to the animations |
| `scripts/prerender.mjs` | Puts the finished page into the HTML so it appears at once |
| `legacy` | The original single-file page and its screenshots |
