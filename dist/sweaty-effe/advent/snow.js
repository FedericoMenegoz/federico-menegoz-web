(() => {
  "use strict";

  const canvas = document.getElementById("snow");
  const context = canvas.getContext("2d");
  if (!context) return;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width, height, flakes, frame;
  let previousTime = 0;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    flakes = Array.from({ length: Math.min(40, Math.round(width / 28)) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      size: .6 + Math.random() * 1.5, speed: 10 + Math.random() * 26, drift: -4 + Math.random() * 8
    }));
    restart();
  }

  function draw(time) {
    const elapsed = previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
    previousTime = time;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(238, 238, 238, .3)";
    flakes.forEach(flake => {
      if (!preference.matches) {
        flake.y += flake.speed * elapsed;
        flake.x += flake.drift * elapsed;
        if (flake.y > height + 3) { flake.y = -3; flake.x = Math.random() * width; }
        if (flake.x < -3) flake.x = width + 3;
        if (flake.x > width + 3) flake.x = -3;
      }
      context.fillRect(flake.x, flake.y, flake.size, flake.size);
    });
    if (!document.hidden && !preference.matches) frame = requestAnimationFrame(draw);
  }

  function restart() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    if (!document.hidden) draw(performance.now());
  }

  window.addEventListener("resize", resize);
  preference.addEventListener("change", restart);
  document.addEventListener("visibilitychange", restart);
  resize();
})();
