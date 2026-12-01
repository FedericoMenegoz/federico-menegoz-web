(() => {
  "use strict";
  function redirect() {
    const status = document.getElementById("redirect-status");
    try {
      const { latest } = window.AdventCalendar.getState(window.ADVENT_CONFIG);
      if (!latest) {
        status.textContent = "No sets yet. Check the calendar for updates.";
        return;
      }
      const fallback = document.getElementById("soundcloud-fallback");
      fallback.href = latest.url;
      fallback.hidden = false;
      status.textContent = `Opening ${latest.title} on SoundCloud. If it doesn't open, use the link below.`;
      // replace prevents a Back-button loop through this permanent URL.
      window.location.replace(latest.url);
    } catch {
      status.textContent = "Couldn't open the set. Reload this page or visit the calendar to try again.";
    }
  }
  redirect();
  // Re-evaluate the date if the browser restores this page from its back/forward cache.
  window.addEventListener("pageshow", event => { if (event.persisted) redirect(); });
})();
