# Federico Menegoz

Personal website.

The site is the buildless `dist/` folder. Publish that folder to the existing
Cloudflare Pages project.

## Techno Advent

- Calendar: `/sweaty-effe/advent/`, also linked from Music.
- Permanent daily link: `/sweaty-effe/advent/today/`. Share this once; it redirects
  in the browser to the latest released SoundCloud set.
- Dates: November 30–December 24, 2026, inclusive (25 sets), using Europe/Rome.

To add a set, edit its entry in `dist/sweaty-effe/advent/sets.js` and publish
`dist/` again. For example, replace the empty December 2 entry with:

```js
"2026-12-02": { url: "https://soundcloud.com/YOUR-PROFILE/YOUR-SET", title: "Transmission 03" },
```

Use a full HTTPS `soundcloud.com` or `on.soundcloud.com` link. Titles are optional.
The two supplied November 30 and December 1 links are already configured.
Future-dated sets stay locked until midnight in Rome. If today's upload isn't
ready, the daily link keeps opening the last released set. After December 24,
it keeps opening the final released set; the archive stays playable.

Everything remains static: no API, server function, account or dependency is
needed. Calendar dates follow the visitor's device clock in the Rome timezone.
Scheduled links are public in the data file, so add them only when ready to
share; the calendar lock is a visual release schedule, not access control.
Cloudflare's `dist/_headers` prevents stale calendar/redirect files. Other hosts
need equivalent cache settings. With JavaScript disabled, the calendar includes
direct links to the first two sets; the automatic daily redirect needs JavaScript.

Preview from the repository root:

```sh
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000/sweaty-effe/advent/`. The page also supports local
file opening. The header, title, controls and footer stay fixed; only the
calendar scrolls, fading at its top and bottom edges. Desktop title and playback
controls share a row; mobile keeps them stacked. The only text below the calendar
is “today’s set is coming soon... maybe”. Set lengths are approximate (~30 min).

In the header, a line-art reindeer knocks down the name's letters
and stops farther away to graze twice, raising its head in between and laughing.
The laughter caption sits above the character in a separate layer. Santa
restores the letters, steps clear of the name, raises his fist and stamps twice
under a “GRRR!” caption before chasing it
off to the right. Figures have articulated legs and share one clock;
both fade at the right edge during the chase. The sequence repeats every 32
seconds with a quiet interval. It pauses in background tabs and leaves
the name still when keyboard-focused. Snow and the scene respect reduced-motion
preferences; without JavaScript the name remains a normal link.
