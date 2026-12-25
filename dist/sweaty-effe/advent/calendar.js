(() => {
  "use strict";

  function soundcloudURL(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password &&
        ["soundcloud.com", "www.soundcloud.com", "on.soundcloud.com"].includes(url.hostname)
        ? url.href : null;
    } catch { return null; }
  }

  function dateInZone(now, timeZone) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone, year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(now);
    const value = type => parts.find(part => part.type === type).value;
    return `${value("year")}-${value("month")}-${value("day")}`;
  }

  function bandcampURL(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password &&
        url.hostname.endsWith(".bandcamp.com") && /^\/(track|album)\/[^/]+\/?$/.test(url.pathname)
        ? url.href : null;
    } catch { return null; }
  }

  function getDays(config) {
    const result = [];
    const date = new Date(`${config.startDate}T00:00:00Z`);
    const end = new Date(`${config.endDate}T00:00:00Z`);
    if (!Number.isFinite(date.getTime()) || !Number.isFinite(end.getTime()) ||
      end < date || (end - date) / 86400000 > 365) throw new Error("Invalid calendar dates");
    while (date <= end) {
      const key = date.toISOString().slice(0, 10);
      const set = config.sets[key];
      const illustrator = set?.illustrationInstagram || "";
      result.push({
        ribbon: set?.ribbon, date: key, number: result.length + 1,
        label: date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" }),
        illustration: /^[a-z0-9._]{1,30}$/i.test(illustrator)
          ? { handle: `@${illustrator}`, url: `https://www.instagram.com/${illustrator}/` } : null,
        tags: Array.isArray(set?.tags) ? set.tags : [],
        image: set?.image?.trim() || "", imageAlt: set?.imageAlt?.trim() || "",
        url: soundcloudURL(set?.url), title: set?.title?.trim() || `Transmission ${String(result.length + 1).padStart(2, "0")}`,
        tracks: Array.isArray(set?.tracks) ? set.tracks
          .filter(track => typeof track?.title === "string" && track.title.trim() && typeof track.artist === "string")
          .map(track => ({ title: track.title.trim(), artist: track.artist.trim(), bandcamp: bandcampURL(track.bandcamp) })) : []
      });
      date.setUTCDate(date.getUTCDate() + 1);
    }
    return result;
  }

  function getState(config, now = new Date()) {
    const today = dateInZone(now, config.timeZone);
    const days = getDays(config);
    const released = days.filter(day => day.date <= today && day.url);
    return { today, days, released, latest: released.at(-1) || null };
  }

  function countSets(days) {
    return new Set(days.map(day => day.ribbon ? day.title : day.date)).size;
  }

  window.AdventCalendar = { countSets, soundcloudURL, bandcampURL, dateInZone, getDays, getState };
})();
