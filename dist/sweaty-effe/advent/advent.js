(() => {
  "use strict";

  let config = window.ADVENT_CONFIG;
  const grid = document.getElementById("calendar-grid");
  const dailyURL = new URL("./today/", window.location.href).href;
  let renderedDate;
  let renderedConfig;
  let refreshing = false;
  let visibleDays = new Map();

  function render() {
    try {
      const { getState, countSets } = window.AdventCalendar;
      const { today, days, released, latest } = getState(config);
      const revision = JSON.stringify(config);
      if (today === renderedDate && revision === renderedConfig) return;
      document.getElementById("today-pending").hidden = !days.some(day => day.date === today && !day.url);
      const play = document.getElementById("play-latest");
      if (latest) {
        play.href = dailyURL;
        play.removeAttribute("aria-disabled");
        play.textContent = "Play latest set";
      } else {
        play.removeAttribute("href");
        play.setAttribute("aria-disabled", "true");
        play.textContent = "No sets yet";
      }
      document.getElementById("release-count").textContent = `${countSets(released)} / ${countSets(days)} sets available`;
      const fragment = document.createDocumentFragment();
      visibleDays = new Map(days.filter(day => day.date <= today && day.url).map(day => [day.date, day]));
      days.forEach(day => {
        const available = day.date <= today && day.url;
        const hasTracklist = available && day.tracks.length > 0 && window.AdventTracklist?.supported;
        const locked = day.date > today;
        const item = document.createElement("li");
        if (day.ribbon) item.dataset.ribbon = day.ribbon;
        const door = document.createElement(available ? "a" : "div");
        door.className = "door";
        door.dataset.state = available ? "released" : locked ? "locked" : "pending";
        if (day.date === today) { door.dataset.today = "true"; door.setAttribute("aria-current", "date"); }
        if (available) door.href = day.url;
        if (hasTracklist) {
          door.dataset.date = day.date;
          door.setAttribute("aria-haspopup", "dialog");
          door.setAttribute("aria-controls", "tracklist-dialog");
        }
        const status = hasTracklist ? "tracklist" : available ? "play" : locked ? "—" : "soon";
        door.setAttribute("aria-label", `${day.label}${day.ribbon ? ", " + day.title : ""}${day.date === today ? ", today" : ""}: ${hasTracklist ? "open tracklist" : available ? "play set on SoundCloud" : locked ? "locked" : "awaiting upload"}`);
        const top = document.createElement("div");
        top.className = "door-top";
        const date = document.createElement("time");
        date.dateTime = day.date;
        date.textContent = day.label;
        top.append(date);
        const bottom = document.createElement("div");
        bottom.className = "door-bottom";
        const label = document.createElement("span");
        label.textContent = available && day.ribbon ? "22–24" : status;
        const symbol = document.createElement("span");
        symbol.className = "door-symbol";
        symbol.setAttribute("aria-hidden", "true");
        symbol.textContent = hasTracklist ? "+" : available ? "▶" : "";
        bottom.append(label, symbol);
        door.append(top);
        if (!locked && day.image) {
          const frame = document.createElement("div");
          frame.className = "door-artwork-frame";
          const artwork = document.createElement("img");
          artwork.className = "door-artwork";
          artwork.src = day.image;
          artwork.alt = day.imageAlt;
          artwork.loading = "lazy";
          artwork.decoding = "async";
          door.classList.add("door-with-artwork");
          artwork.addEventListener("error", () => {
            frame.remove();
            door.classList.remove("door-with-artwork");
          }, { once: true });
          frame.append(artwork);
          door.append(frame);
        }
        door.append(bottom);
        item.append(door);
        if (!locked && day.illustration) {
          const credit = document.createElement("a");
          credit.className = "door-credit";
          credit.href = day.illustration.url;
          credit.target = "_blank";
          credit.rel = "noopener noreferrer";
          credit.title = `Illustration by ${day.illustration.handle} on Instagram`;
          credit.setAttribute("aria-label", credit.title);
          credit.textContent = "✎";
          item.append(credit);
        }
        fragment.append(item);
      });
      grid.replaceChildren(fragment);
      window.AdventFilters?.update(released);
      renderedDate = today;
      renderedConfig = revision;
      document.getElementById("calendar-error").hidden = true;
    } catch {
      document.getElementById("calendar-error").textContent = "The calendar couldn't load. Please reload to try again.";
      document.getElementById("calendar-error").hidden = false;
    }
  }

  grid.addEventListener("click", event => {
    const selected = event.target.closest("a.door");
    if (!selected) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    const day = visibleDays.get(selected.dataset.date);
    if (day && window.AdventTracklist.open(day)) event.preventDefault();
    grid.querySelectorAll("[data-selected]").forEach(door => delete door.dataset.selected);
    selected.dataset.selected = "true";
  });

  const copy = document.getElementById("copy-link");
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(dailyURL);
      document.getElementById("copy-status").textContent = "Daily link copied.";
    } catch {
      document.getElementById("manual-copy").hidden = false;
      const input = document.getElementById("daily-link");
      input.value = dailyURL;
      input.focus();
      input.select();
      document.getElementById("copy-status").textContent = "Select and copy the link below.";
    }
  });

  function update() {
    if (document.hidden) return;
    // Keep date changes working even when the network is unavailable.
    render();
    if (refreshing) return;
    refreshing = true;
    const script = document.createElement("script");
    const source = new URL("./sets.js", window.location.href);
    source.searchParams.set("refresh", Date.now());
    script.src = source.href;
    const cleanup = () => { script.remove(); refreshing = false; };
    script.addEventListener("load", () => {
      cleanup();
      config = window.ADVENT_CONFIG;
      render();
    }, { once: true });
    script.addEventListener("error", cleanup, { once: true });
    document.head.append(script);
  }

  // Reload set data as well as the date: newly uploaded mixes appear in open tabs.
  update();
  setInterval(update, 30000);
  document.addEventListener("visibilitychange", update);
  window.addEventListener("pageshow", update);
})();
