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

  // Render only the small patch of water under the pointer, at screen resolution.
  const water = document.createElement("canvas");
  water.className = "tracklist-water";
  water.setAttribute("aria-hidden", "true");
  const reach = 128;
  const radius = 112;
  const size = radius * 2;
  const field = new Float32Array(size * size * 3);
  water.width = water.height = size;
  const ctx = water.getContext("2d", { willReadFrequently: true });
  const patch = ctx?.createImageData(size, size);
  const frame = artwork.querySelector(".door-artwork-frame");
  frame.append(water);
  const wake = [];
  const lifetime = 440;
  let pointer, tick;
  let canSample = true;

  function stopWater() {
    cancelAnimationFrame(tick);
    tick = pointer = null;
    wake.length = 0;
    water.hidden = true;
    artwork.removeAttribute("data-water");
  }

  function ripple(now) {
    tick = null;
    const age = Math.max(0, now - pointer.time);
    if (age >= lifetime) {
      water.hidden = true;
      wake.length = 0;
      return;
    }
    const box = frame.getBoundingClientRect();
    const art = image.getBoundingClientRect();
    // Center the patch on the recent path, including the space behind the tip.
    let left = pointer.x, right = pointer.x, top = pointer.y, bottom = pointer.y;
    const segments = [];
    let end = pointer, remaining = reach;
    for (let n = wake.length - 1; n >= 0 && remaining > 0; n--) {
      const point = wake[n];
      const dx = point.x - end.x, dy = point.y - end.y;
      const span = Math.hypot(dx, dy);
      if (!span) continue;
      segments.push({ a: point, b: end, dx, dy, span, length: reach - remaining });
      const t = Math.min(1, remaining / span);
      left = Math.min(left, end.x + dx * t);
      right = Math.max(right, end.x + dx * t);
      top = Math.min(top, end.y + dy * t);
      bottom = Math.max(bottom, end.y + dy * t);
      remaining -= span;
      end = point;
    }
    const x = (left + right) / 2 - radius, y = (top + bottom) / 2 - radius;
    const scale = box.width / frame.offsetWidth;
    if (!scale || !art.width || !image.naturalWidth) return stopWater();
    water.style.cssText = `left:${(x - box.left) / scale}px;top:${(y - box.top) / scale}px;width:${size / scale}px;height:${size / scale}px`;
    let source;
    if (canSample) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(image, art.left - x, art.top - y, art.width, art.height);
      try {
        source = ctx.getImageData(0, 0, size, size).data;
      } catch (error) {
        if (error.name !== "SecurityError") throw error;
        // File previews may forbid reading pixels. Keep the moving highlights.
        canSample = false;
      }
    }
    // Sample by distance, so the two sides of the wake follow bends in the path
    // without leaving separate rings at individual mouse events.
    field.fill(0);
    for (const { a, b, dx, dy, span, length } of segments) {
      const nx = -dy / span, ny = dx / span;
      const steps = Math.ceil(span / 3);
      const step = span / steps;
      for (let s = step / 2; s < span && length + s < reach; s += step) {
        const t = s / span;
        const elapsed = Math.max(0, now - (b.time + t * (a.time - b.time)));
        if (elapsed >= lifetime) break;
        const distance = length + s;
        const strength = (1 - elapsed / lifetime) * (1 - (distance / reach) ** 2) * step / 8;
        const spread = 1 + .11 * distance + .038 * elapsed;
        for (const side of [-1, 1]) {
          const cx = b.x + dx * t - x + side * nx * spread;
          const cy = b.y + dy * t - y + side * ny * spread;
          for (let j = Math.floor(cy) - 9; j <= cy + 9; j++) {
            for (let i = Math.floor(cx) - 9; i <= cx + 9; i++) {
              const u = i - cx, v = j - cy;
              const across = side * (u * nx + v * ny) / 3;
              const along = (u * ny - v * nx) / 5;
              const slope = strength * across * Math.exp(-across * across - along * along);
              const index = (j * size + i) * 3;
              field[index] += slope * side * nx;
              field[index + 1] += slope * side * ny;
              field[index + 2] += slope;
            }
          }
        }
      }
    }
    const pixels = patch.data;
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const index = j * size + i;
        const k = index * 4;
        pixels[k + 3] = 0;
        const u = field[index * 3], v = field[index * 3 + 1], light = field[index * 3 + 2];
        // Interpolate subpixel shifts so slow movements don't jump a whole pixel.
        const alpha = Math.min(1, 2 * (Math.abs(u) + Math.abs(v) + Math.abs(light)));
        if (!alpha) continue;
        const opacity = .85 * alpha;
        const glint = 36 * Math.tanh(2.5 * light);
        if (!source) {
          pixels[k] = pixels[k + 1] = pixels[k + 2] = glint > 0 ? 255 : 0;
          pixels[k + 3] = opacity * Math.abs(glint);
          continue;
        }
        const sx = i + 1.7 * Math.tanh(2 * u), sy = j + 1.7 * Math.tanh(2 * v);
        const fx = sx - Math.floor(sx), fy = sy - Math.floor(sy);
        const top = (Math.floor(sy) * size + Math.floor(sx)) * 4;
        const bottom = top + size * 4;
        for (let c = 0; c < 3; c++) {
          const a = source[top + c] * (1 - fx) + source[top + c + 4] * fx;
          const b = source[bottom + c] * (1 - fx) + source[bottom + c + 4] * fx;
          pixels[k + c] = a * (1 - fy) + b * fy + glint;
        }
        pixels[k + 3] = 255 * opacity;
      }
    }
    ctx.putImageData(patch, 0, 0);
    water.hidden = false;
    tick = requestAnimationFrame(ripple);
  }

  function moveWater(event) {
    if (!ctx || motion.matches || event.pointerType !== "mouse" || !zoomed()) return;
    const x = event.clientX, y = event.clientY, time = performance.now();
    if (!pointer) {
      artwork.setAttribute("data-water", "");
      pointer = { x, y, time };
      return;
    }
    const distance = Math.hypot(x - pointer.x, y - pointer.y);
    if (distance < 1) return;
    if (time - pointer.time > lifetime) wake.length = 0;
    wake.push({ x: pointer.x, y: pointer.y, time: Math.max(pointer.time, time - 40) });
    pointer = { x, y, time };
    while (wake.length > 64 || time - wake[0].time > lifetime) wake.shift();
    if (!tick) tick = requestAnimationFrame(ripple);
  }

  artwork.addEventListener("pointermove", moveWater);

  function setZoom(expanded) {
    if (!expanded) stopWater();
    if (expanded) {
      // Keep the preview inside the panel, including on short landscape screens.
      const scale = Math.min(
        (panel.clientWidth - 2 * artwork.offsetLeft) / artwork.offsetWidth,
        (panel.clientHeight - 2 * artwork.offsetTop) / artwork.offsetHeight
      );
      artwork.style.setProperty("--artwork-scale", Math.max(1, scale));
    }
    artwork.setAttribute("aria-expanded", String(expanded));
    artwork.setAttribute("aria-label", expanded ? "Shrink artwork" : "Enlarge artwork");
  }

  const zoomed = () => artwork.getAttribute("aria-expanded") === "true";
  artwork.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") {
      setZoom(true);
      moveWater(event);
    }
  });
  artwork.addEventListener("pointerleave", event => {
    if (event.pointerType === "mouse") setZoom(false);
  });
  artwork.addEventListener("click", () => setZoom(!zoomed()));
  artwork.addEventListener("blur", () => setZoom(false));
  panel.addEventListener("pointerdown", event => {
    if (zoomed() && !artwork.contains(event.target)) setZoom(false);
  });
  window.addEventListener("resize", () => {
    stopWater();
    if (zoomed()) setZoom(true);
  });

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
    const credit = document.getElementById("illustration-credit");
    credit.hidden = !day.illustration;
    if (day.illustration) {
      const profile = credit.querySelector("a");
      profile.href = day.illustration.url;
      profile.textContent = `${day.illustration.handle} ↗`;
    }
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
    setZoom(false);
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
  image.addEventListener("error", () => {
    setZoom(false);
    artwork.hidden = true;
  });
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    if (zoomed()) setZoom(false);
    else close();
  });
  const isBackdrop = target => target === dialog || target === backdrop;
  dialog.addEventListener("pointerdown", event => { backdropPressed = isBackdrop(event.target); });
  dialog.addEventListener("click", event => {
    if (backdropPressed && isBackdrop(event.target)) close();
    backdropPressed = false;
  });
  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    stopWater();
    if (closing) finishClose();
    else stopAnimations();
  });

  window.AdventTracklist = { supported, open };
})();
