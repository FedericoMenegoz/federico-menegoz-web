(() => {
  "use strict";

  const config = window.ADVENT_CONFIG;
  const grid = document.getElementById("calendar-grid");
  const dailyURL = new URL("./today/", window.location.href).href;
  let renderedDate;

  function render() {
    try {
      const { getState } = window.AdventCalendar;
      const { today, days, released, latest } = getState(config);
      if (today === renderedDate) return;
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
      document.getElementById("release-count").textContent = `${released.length} / ${days.length} available`;
      const fragment = document.createDocumentFragment();
      days.forEach(day => {
        const available = day.date <= today && day.url;
        const locked = day.date > today;
        const item = document.createElement("li");
        const door = document.createElement(available ? "a" : "div");
        door.className = "door";
        door.dataset.state = available ? "released" : locked ? "locked" : "pending";
        if (day.date === today) { door.dataset.today = "true"; door.setAttribute("aria-current", "date"); }
        if (available) door.href = day.url;
        const status = available ? "play" : locked ? "—" : "soon";
        const trackName = `F - #${day.number}`;
        door.setAttribute("aria-label", `${trackName}, ${day.label}${day.date === today ? ", today" : ""}: ${available ? "play set on SoundCloud" : locked ? "locked" : "awaiting upload"}`);
        const top = document.createElement("div");
        top.className = "door-top";
        const date = document.createElement("time");
        date.dateTime = day.date;
        date.textContent = day.label;
        top.append(date);
        const number = document.createElement("span");
        number.className = "door-number";
        const emoji = document.createElement("span");
        emoji.className = "door-emoji";
        emoji.setAttribute("aria-hidden", "true");
        emoji.textContent = available ? "💦" : "❄️";
        const track = document.createElement("span");
        track.className = "door-track";
        track.textContent = trackName;
        number.append(emoji, document.createTextNode(" "), track);
        const bottom = document.createElement("div");
        bottom.className = "door-bottom";
        const label = document.createElement("span");
        label.textContent = status;
        const symbol = document.createElement("span");
        symbol.className = "door-symbol";
        symbol.setAttribute("aria-hidden", "true");
        symbol.textContent = available ? "▶" : "";
        bottom.append(label, symbol);
        door.append(top, number, bottom);
        item.append(door);
        fragment.append(item);
      });
      grid.replaceChildren(fragment);
      renderedDate = today;
      document.getElementById("calendar-error").hidden = true;
    } catch {
      document.getElementById("calendar-error").textContent = "The calendar couldn't load. Please reload to try again.";
      document.getElementById("calendar-error").hidden = false;
    }
  }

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

  render();
  // A tab left open over midnight still unlocks the correct date in Rome.
  setInterval(() => { if (!document.hidden) render(); }, 30000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  window.addEventListener("pageshow", render);
})();
