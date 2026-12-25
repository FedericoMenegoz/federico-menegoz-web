(() => {
  "use strict";

  const palette = {
    genres: {
      Hardgroove: "#47e8ff", "Hypnotic Techno": "#6195ff", "Raw Techno": "#ef986e",
      House: "#ffc264", "Bass / Breaks": "#a596ff", Electronica: "#ff91be",
      Psytech: "#69f1b1", Trance: "#fa81ff"
    },
    vibes: {
      Sexy: "#ff426e", Dreamy: "#b9efff", Weird: "#e8dfc7", Euphoric: "#fff35a",
      Groovy: "#d5ff00", Dark: "#bd60f9", Driving: "#ff694f"
    }
  };
  const grid = document.getElementById("calendar-grid");
  const tabs = document.querySelector(".filter-tabs");
  const count = document.getElementById("release-count");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const buttons = new Map();
  const selected = new Set();
  let released = [];
  let total = "";

  function openGroup(id) {
    for (const tab of tabs.children) {
      const group = document.getElementById(tab.getAttribute("aria-controls"));
      const open = group.id === id;
      tab.setAttribute("aria-expanded", String(open));
      group.classList.toggle("open", open);
    }
  }

  for (const tab of tabs.children) {
    const id = tab.getAttribute("aria-controls");
    const group = document.getElementById(id);
    tab.addEventListener("click", () => openGroup(group.classList.contains("open") ? null : id));
    group.addEventListener("keydown", event => {
      if (event.key === "Escape" && group.classList.contains("open")) {
        openGroup(null);
        tab.focus();
      }
    });
    for (const [name, color] of Object.entries(palette[id])) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = name;
      button.style.setProperty("--ink", color);
      button.addEventListener("click", () => {
        if (selected.has(name)) selected.delete(name);
        else selected.add(name);
        paint();
        if (selected.has(name)) revealMatch();
      });
      group.append(button);
      buttons.set(name, { button, color, tab });
    }
  }

  function revealMatch() {
    const viewport = grid.parentElement.getBoundingClientRect();
    const results = [...grid.querySelectorAll(".filter-match")];
    const visible = results.some(item => {
      const rect = item.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      return center > viewport.top && center < viewport.bottom;
    });
    if (!visible) results[0]?.scrollIntoView({ block: "center", behavior: motion.matches ? "instant" : "smooth" });
  }

  function illuminate(item, colors) {
    const edge = document.createElement("span");
    edge.className = "filter-glow";
    edge.setAttribute("aria-hidden", "true");
    edge.style.color = colors[0];
    item.append(edge);
    if (colors.length < 2) return;
    if (motion.matches || !edge.animate) {
      // Keep every selected colour visible without cycling.
      colors.forEach((color, i) => {
        const part = i ? edge.cloneNode() : edge;
        part.style.color = color;
        part.style.clipPath = `inset(-8px ${100 - (i + 1) * 100 / colors.length}% -8px ${i * 100 / colors.length}%)`;
        if (i) item.append(part);
      });
      return;
    }
    const frames = [];
    colors.forEach((color, i) => {
      for (const t of [0, .48]) frames.push({ color, offset: (i + t) / colors.length, easing: "ease-in-out" });
    });
    frames.push({ color: colors[0], offset: 1 });
    edge.animate(frames, { duration: 2400 * colors.length, iterations: Infinity });
  }

  function paint() {
    const names = [...selected];
    const colors = names.map(name => buttons.get(name).color);
    const matches = released.filter(day => names.every(tag => day.tags.includes(tag)));
    const compatible = new Set(matches.flatMap(day => day.tags));
    tabs.querySelectorAll("i").forEach(dot => dot.remove());
    for (const [name, { button, tab, color }] of buttons) {
      const active = selected.has(name);
      button.setAttribute("aria-pressed", String(active));
      button.disabled = !compatible.has(name);
      if (active) {
        const dot = document.createElement("i");
        dot.style.setProperty("--ink", color);
        tab.append(dot);
      }
    }
    grid.querySelectorAll(".filter-glow").forEach(edge => edge.remove());
    grid.classList.toggle("filtering", !!names.length);
    const hits = new Set(matches.map(day => day.number - 1));
    Array.from(grid.children).forEach((item, index) => {
      const hit = !!names.length && hits.has(index);
      item.classList.toggle("filter-match", hit);
      if (hit && (!item.dataset.ribbon || item.dataset.ribbon === "start")) illuminate(item, colors);
    });
    const sets = window.AdventCalendar.countSets(matches);
    count.textContent = names.length ? sets + (sets === 1 ? " set" : " sets") : total;
  }

  motion.addEventListener("change", paint);
  window.AdventFilters = {
    update(days) {
      released = days;
      total = count.textContent;
      if (!days.some(day => [...selected].every(tag => day.tags.includes(tag)))) selected.clear();
      tabs.hidden = !days.some(day => day.tags.some(tag => buttons.has(tag)));
      paint();
    }
  };
})();
