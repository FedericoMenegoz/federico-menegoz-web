(() => {
  "use strict";

  const dialog = document.getElementById("tracklist-dialog");
  const panel = dialog.querySelector(".tracklist-panel");
  const backdrop = dialog.querySelector(".tracklist-backdrop");
  const scroll = dialog.querySelector(".tracklist-scroll");
  const artwork = document.getElementById("tracklist-artwork");
  const image = document.getElementById("tracklist-image");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const supported = typeof dialog.showModal === "function";
  let animations = [];
  let closing = false;
  let transition = 0;
  let backdropPressed = false;

  function stopAnimations() {
    transition++;
    animations.forEach(animation => animation.cancel());
    animations = [];
  }

  function finishClose() {
    stopAnimations();
    dialog.close();
    closing = false;
  }

  function open(day) {
    if (!supported || !day.url) return false;
    if (dialog.open) return true;
    stopAnimations();
    closing = false;
    document.getElementById("tracklist-title").textContent = day.title;
    document.getElementById("tracklist-date").textContent = `${day.label} / Techno Advent`;
    document.getElementById("tracklist-count").textContent = `${day.tracks.length} tracks`;
    document.getElementById("tracklist-description").textContent = day.tracks.length
      ? "Dig the tracks. Support the artists." : "The tracklist will be added soon.";
    dialog.querySelector(".tracklist-footer").hidden = !day.tracks.length;
    document.getElementById("tracklist-play").href = day.url;
    artwork.hidden = !day.image;
    image.alt = day.imageAlt || `${day.title} artwork`;
    if (day.image) image.src = day.image;
    else image.removeAttribute("src");
    const fragment = document.createDocumentFragment();
    if (!day.tracks.length) {
      const pending = document.createElement("li");
      pending.className = "tracklist-empty";
      pending.textContent = "Coming soon";
      fragment.append(pending);
    }
    day.tracks.forEach((track, index) => {
      const item = document.createElement("li");
      const row = document.createElement(track.bandcamp ? "a" : "div");
      row.className = "tracklist-row";
      if (track.bandcamp) {
        row.href = track.bandcamp;
        row.target = "_blank";
        row.rel = "noopener noreferrer";
        row.setAttribute("aria-label", `${track.artist} — ${track.title}. Buy on Bandcamp (opens in a new tab)`);
      }
      const number = document.createElement("span");
      number.className = "tracklist-number";
      number.setAttribute("aria-hidden", "true");
      number.textContent = String(index + 1).padStart(2, "0");
      const info = document.createElement("span");
      info.className = "tracklist-info";
      const artist = document.createElement("span");
      artist.className = "tracklist-artist";
      artist.textContent = track.artist;
      const title = document.createElement("span");
      title.className = "tracklist-track-title";
      title.textContent = track.title;
      info.append(artist, title);
      const buy = document.createElement("span");
      buy.className = "tracklist-buy";
      buy.setAttribute("aria-hidden", "true");
      buy.textContent = track.bandcamp ? "Buy ↗" : "—";
      row.append(number, info, buy);
      item.append(row);
      fragment.append(item);
    });
    document.getElementById("tracklist-tracks").replaceChildren(fragment);
    dialog.showModal();
    scroll.scrollTop = 0;
    if (!motion.matches && typeof panel.animate === "function") {
      animations = [
        backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" }),
        panel.animate([
          { opacity: 0, transform: "translateY(24px) scale(.975)" },
          { opacity: 1, transform: "translateY(0) scale(1)" }
        ], { duration: 520, easing: "cubic-bezier(.16, 1, .3, 1)" })
      ];
    }
    return true;
  }

  function close() {
    if (!dialog.open || closing) return;
    closing = true;
    if (motion.matches || typeof panel.animate !== "function") {
      finishClose();
      return;
    }
    // Snapshot an interrupted entrance so a quick dismissal never jumps.
    const currentPanel = getComputedStyle(panel);
    const start = { opacity: currentPanel.opacity, transform: currentPanel.transform };
    const backdropOpacity = getComputedStyle(backdrop).opacity;
    stopAnimations();
    const id = transition;
    animations = [
      backdrop.animate([{ opacity: backdropOpacity }, { opacity: 0 }], { duration: 240, fill: "forwards" }),
      panel.animate([start, { opacity: 0, transform: "translateY(16px) scale(.985)" }],
        { duration: 240, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" })
    ];
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (id === transition) finishClose();
    });
  }

  document.getElementById("tracklist-close").addEventListener("click", close);
  image.addEventListener("error", () => { artwork.hidden = true; });
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    close();
  });
  const isBackdrop = target => target === dialog || target === backdrop;
  dialog.addEventListener("pointerdown", event => { backdropPressed = isBackdrop(event.target); });
  dialog.addEventListener("click", event => {
    if (backdropPressed && isBackdrop(event.target)) close();
    backdropPressed = false;
  });
  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    if (closing) finishClose();
    else stopAnimations();
  });

  window.AdventTracklist = { supported, open };
})();
