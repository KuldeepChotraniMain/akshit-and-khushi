# Akshit & Khushi

A SvelteKit invitation with a Node server and a private SQLite guest register. Use Node 24 or newer and npm.

## Local use

Run `npm ci` on a new machine, then `npm run dev`. For the production build run `npm run build` followed by `npm start`. The production server defaults to http://127.0.0.1:3000.

## Wedding details

Edit [src/lib/wedding.ts](src/lib/wedding.ts) for names, family, palette, venue, event schedule, attire and gallery. Dates are consecutive days in the same month. The countdown and schedule use Indian Standard Time. The calendar download has one all-day entry per day with individual times in its description. No end times were supplied. Both days use the same venue. The location section links to the Google listing and directions, and the calendar includes the street address.

The dress selector starts with the first scheduled function. Each event’s `art` number selects the corresponding entry in `attire` and the matching outfit in `static/attire`. The palettes are suggestions.

The soundtrack in `static/music/mangal-rang.mp3` starts at 0:43 of the supplied recording. Tapping the doors starts playback unless the guest has already paused it. The track loops from that same cue while the invitation is open.

To add approved photographs, run `npm run photos -- "/path/to/photo.jpg"` with one or more local paths. This produces WebP portraits and thumbnails without overwriting existing files. Copy the printed entries into the photos list in wedding.ts and add descriptive alt text. The first portrait is featured. With no photos, the invitation shows the monogram.

After changing names or dates, run `npm run share` to regenerate the social preview using local Chrome. Rebuild to publish configuration or asset changes.

## Responses and deployment

Use a Node host with persistent writable storage. Set HOST and PORT for the host, ORIGIN to the exact public HTTPS origin without a trailing slash, and RSVP_DB_PATH to an absolute path on a private persistent volume outside static and build. The default database is data/rsvps.sqlite. The application creates the database on the first successful POST. Back up this file and restrict access to the hosts.

Run `npm run responses` privately on the server with the same RSVP_DB_PATH to view submissions as JSON. Each successful reply is a new record. Declines have zero guests. The site provides no public guest-list endpoint. WhatsApp shares the current site origin, so use the public domain when sharing with guests.

## Checks

Run `npm run check`, `npm run build`, then `npm test`. Playwright uses installed Chrome on localhost with an isolated SQLite database under test-results. The tests exercise the opening sequence, motion preferences, mobile and desktop layouts, rendered door frames, music playback, outfit selection, gallery controls, venue links, sealed note, event times, calendar, form validation, failed submissions and both attendance choices.


## Vercel

The Vercel build uses adapter-vercel and writes the Build Output API bundle to .vercel/output. vercel.json selects the SvelteKit preset and this output directory. The local build continues to use adapter-node.

Connect a private Vercel Blob store to this project in Storage before collecting RSVPs. Make its BLOB_READ_WRITE_TOKEN available to the Production and Preview environments, then redeploy. Each reply is saved as a private JSON file under rsvps/ with a unique name. No success confirmation is shown if storage fails. View or download replies privately through the store dashboard. The local responses command only reads local SQLite submissions.

If the project dashboard has old overrides, select SvelteKit, use npm run build, and disable the Output Directory override that says public. Never point it at static, which contains assets without the server routes.
