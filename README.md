# Federico Menegoz

Personal website.

Techno Advent lives in `dist/sweaty-effe/advent/`. Released days with a `tracks`
array in `sets.js` open an animated, scrollable tracklist with a SoundCloud
listening link and a Bandcamp purchase link for each track. Close with Esc, the
close button or the backdrop. Reduced-motion preferences disable animations.
The modal header shows a cropped thumbnail of the selected day's artwork;
missing or unavailable artwork is hidden automatically.
Days without a tracklist continue to link directly to their set.
The footer's “today’s set is coming soon... maybe” message appears only when
the current calendar day in Europe/Rome has no valid set URL. It stays hidden
when today's set is available and outside the advent dates, and updates over
midnight in a tab left open.

December 1 and 2 use the ten-track order from `1-playlist.txt` and
`2-playlist.txt` in the local PioneerDJ `SweatyEffe/Avvento` recordings folder.
Bandcamp links point to the artist or label's individual track pages. Display
titles and artist credits were cleaned up against those pages; the second CUE
file confirms that the playlist's “Fly Boy” is “Fly Boi (CAIVA Remix)”.
December 3 uses the eleven-track order from `3-playlist.txt`, with artist/label
Bandcamp links; “Scary but cute” links to its release, `Honey are you here?`.

To add another tracklist, add `tracks: [{ artist: "…", title: "…", bandcamp:
"https://label.bandcamp.com/track/…" }]` to that day's set. The Rome release-date
gate applies to the dialog too. Publish the contents of `dist/` as usual.
