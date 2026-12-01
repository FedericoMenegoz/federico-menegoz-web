(() => {
  "use strict";

  const header = document.querySelector(".topbar");
  const name = header?.querySelector(".wordmark");
  const scene = header?.querySelector(".header-scene");
  if (!name || !scene || typeof requestAnimationFrame !== "function") return;

  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const part = selector => scene.querySelector(selector);
  const deer = part(".reindeer");
  const santa = part(".santa");
  const deerBody = part(".reindeer-body");
  const head = part(".reindeer-head");
  const deerEye = part(".reindeer-eye");
  const laugh = part(".reindeer-laugh");
  const laughFace = part(".reindeer-laugh-face");
  const tail = part(".reindeer-tail");
  const santaBody = part(".santa-body");
  const arm = part(".santa-arm");
  const eyebrow = part(".santa-eyebrow");
  const anger = part(".santa-anger");
  const shout = part(".santa-shout");
  const fist = part(".santa-fist");
  const grass = part(".scene-grass");
  const deerLegs = [
    [part(".reindeer-leg-back-far"), 42, 42, .5, 1],
    [part(".reindeer-leg-front-far"), 62, 42, 0, -1],
    [part(".reindeer-leg-back"), 36, 41, 0, 1],
    [part(".reindeer-leg-front"), 68, 41, .5, -1]
  ];
  const santaLegs = [
    [part(".santa-leg-far"), 25, 48, .5, 1],
    [part(".santa-leg-near"), 34, 49, 0, 1]
  ];
  const letters = Array.from(name.textContent, character => {
    const span = document.createElement("span");
    span.className = "wordmark-letter";
    span.textContent = character;
    span.setAttribute("aria-hidden", "true");
    return span;
  });
  name.replaceChildren(...letters);

  const duration = 32;
  const collectStart = 5.5;
  const collectStep = .45;
  const repaired = collectStart + (letters.length - 1) * collectStep + .5;
  const notice = repaired + 1.25;
  const santaRun = notice + 2.1;
  const deerRun = santaRun + .32;
  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (a, b, amount) => a + (b - a) * amount;
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const between = (t, a, b) => clamp((t - a) / (b - a));
  // Continuous acceleration: both characters follow the same spatial model.
  const distance = (t, speed, acceleration) => {
    const time = Math.max(0, t);
    return speed * (time - acceleration * (1 - Math.exp(-time / acceleration)));
  };
  const transform = (element, x = 0, y = 0, angle = 0) => {
    element.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg)`;
  };
  let geometry;
  let frame;
  let resizeFrame;
  let elapsed = 0;
  let previousTime;
  let focused = false;
  let idle = false;

  // A planted foot travels backwards relative to the body; the swinging foot
  // lifts and returns. Two bones bend at the knee instead of rotating a stiff leg.
  function legPose([path, hipX, hipY, offset, bend], phase, stride, lift, ground, bone) {
    const cycle = ((phase + offset) % 1 + 1) % 1;
    const stance = .58;
    const swing = clamp((cycle - stance) / (1 - stance));
    const footX = hipX + (cycle < stance
      ? mix(stride, -stride, cycle / stance)
      : mix(-stride, stride, smooth(swing)));
    const footY = ground - (cycle < stance ? 0 : Math.sin(swing * Math.PI) * lift);
    const dx = footX - hipX;
    const dy = footY - hipY;
    const length = Math.max(.01, Math.hypot(dx, dy));
    const reach = Math.min(length, bone * 2 - .01);
    const endX = hipX + dx * reach / length;
    const endY = hipY + dy * reach / length;
    const kneeOffset = Math.sqrt(Math.max(0, bone * bone - reach * reach / 4));
    const kneeX = (hipX + endX) / 2 + bend * dy / length * kneeOffset;
    const kneeY = (hipY + endY) / 2 - bend * dx / length * kneeOffset;
    path.setAttribute("d", `M${hipX} ${hipY} L${kneeX.toFixed(2)} ${kneeY.toFixed(2)} L${endX.toFixed(2)} ${endY.toFixed(2)} l4 0`);
  }

  function render(t) {
    if (t > 19 && idle) return;
    idle = t > 19;
    const {
      width, origin, start, graze, travel, speed, letterX, lastSanta,
      santaScale, deerScale, repairEndX, laughX, shoutX
    } = geometry;
    let deerX = mix(start, graze, between(t, 1, 4.2));
    let santaX = -64;
    let walkAmount = 0;
    let repairPulse = 0;

    letters.forEach((letter, index) => {
      const hit = 1 + letterX[index] / travel * 3.2;
      const repair = collectStart + index * collectStep;
      const fall = 19 + index % 3 * 3;
      const shift = (index % 2 ? 1 : -1) * (3 + index % 3);
      const tilt = (index % 2 ? -1 : 1) * (18 + index % 4 * 8);
      let amount = 0;
      if (t >= hit && t < repair) {
        const falling = between(t, hit, hit + .3);
        amount = falling * falling;
        if (falling === 1 && t < hit + .65) amount -= Math.sin(between(t, hit + .3, hit + .65) * Math.PI) * .17;
      } else if (t >= repair) amount = 1 - smooth(between(t, repair, repair + .42));
      transform(letter, shift * amount, fall * amount, tilt * amount);
    });

    // Repair first, then walk clear of the restored name before getting angry.
    for (let index = 0; index < letters.length; index++) {
      const repair = collectStart + index * collectStep;
      const target = origin + letterX[index] - 43 * santaScale;
      const previousX = index ? origin + letterX[index - 1] - 43 * santaScale : -64;
      const moveStart = index ? repair - .14 : 4.5;
      if (t >= moveStart) {
        santaX = mix(previousX, target, smooth(between(t, moveStart, repair)));
        walkAmount = t < repair ? 1 : 0;
        repairPulse = t >= repair && t < repair + .42
          ? Math.sin(between(t, repair, repair + .42) * Math.PI) : 0;
      }
    }
    if (t >= repaired) {
      santaX = mix(repairEndX, lastSanta, smooth(between(t, repaired, notice - .15)));
      walkAmount = t < notice - .15 ? 1 : 0;
    }

    const angerAmount = smooth(between(t, notice, notice + .35));
    const startle = smooth(between(t, santaRun - .45, santaRun - .15));
    const lookBack = smooth(between(t, 8.65, 8.9)) *
      (1 - smooth(between(t, deerRun - .22, deerRun - .08)));
    const firstGraze = smooth(between(t, 4.25, 4.65)) * (1 - smooth(between(t, 5.75, 6.1)));
    const secondGraze = smooth(between(t, 6.65, 7.05)) * (1 - smooth(between(t, 8.35, 8.75)));
    const grazing = Math.max(firstGraze, secondGraze);
    const laughing = smooth(between(t, 8.9, 9.1)) * (1 - smooth(between(t, 10.9, 11.15)));
    const chew = Math.sin(t * 7) * 3 * grazing;
    const deerRunning = t >= deerRun;
    const santaRunning = t >= santaRun;
    const deerWalking = t >= 1 && t < 4.2;
    const deerDistance = distance(t - deerRun, speed * 1.06, .12);
    const santaDistance = distance(t - santaRun, speed * 1.03, .32);
    if (santaRunning) santaX = lastSanta + santaDistance;
    if (deerRunning) deerX = graze + deerDistance;

    // Strides follow travelled distance, including acceleration.
    const deerPhase = deerRunning ? deerDistance / (26 * (104 / 112) * deerScale / .58)
      : (deerX - start) / (16 * (104 / 112) * deerScale / .58);
    const santaPhase = santaRunning ? santaDistance / (22 * santaScale / .58)
      : (santaX + 64) / (10 * santaScale / .58);
    const angryTime = t - notice;
    const stomp = t >= notice && t < santaRun ? angerAmount * (
      Math.pow(Math.sin(between(angryTime, .32, .76) * Math.PI), 2) +
      Math.pow(Math.sin(between(angryTime, .94, 1.38) * Math.PI), 2)
    ) : 0;
    const angerShake = Math.sin(angryTime * 18) * stomp * 1.2;
    const deerBounce = deerRunning ? -Math.pow(Math.sin(deerPhase * Math.PI * 2), 2) * 6
      : deerWalking ? -Math.abs(Math.sin(deerPhase * Math.PI * 2)) * 1.6 : 0;
    const santaBounce = santaRunning ? -Math.abs(Math.sin(santaPhase * Math.PI * 2)) * 4
      : -Math.abs(stomp) * 1.5;
    const fade = (x, size) => clamp((width + size * .1 - x) / (size * .85));
    transform(deer, deerX, deerBounce, deerRunning ? -2 : 0);
    deer.style.opacity = String(between(t, .7, 1) * fade(deerX, 104 * deerScale));
    transform(santa, santaX + (santaRunning ? 0 : angerShake), santaBounce);
    santa.style.opacity = String(between(t, 4.5, 4.9) * fade(santaX, 64 * santaScale));

    transform(deerBody, 0, -Math.abs(Math.sin(t * 18)) * 2.5 * laughing, Math.sin(t * 18) * laughing);
    transform(head, 0, 0, grazing * 70 + chew - lookBack * 8 - startle * (deerRunning ? 5 : 12));
    head.style.transform += ` scaleX(${(1 - lookBack * 2).toFixed(2)})`;
    deerEye.style.opacity = String(1 - laughing);
    laugh.style.opacity = String(laughing);
    transform(laugh, laughX, -Math.abs(Math.sin(t * 12)) * laughing);
    laughFace.style.opacity = String(laughing);
    transform(tail, 0, 0, Math.sin(t * (deerRunning ? 18 : 4)) * (deerRunning ? 14 : 5));
    transform(santaBody, 0, 0, santaRunning ? 11 : repairPulse * 9 - angerAmount * 7);
    transform(arm, 0, 0, santaRunning ? -55 + Math.sin(santaPhase * Math.PI * 2) * 36
      : -repairPulse * 68 - angerAmount * (116 + Math.sin(angryTime * 8) * 8));
    transform(eyebrow, 0, 0, angerAmount * 32);
    anger.style.opacity = String(angerAmount);
    fist.style.opacity = String(angerAmount);
    shout.style.opacity = String(angerAmount * (1 - smooth(between(t, santaRun - .1, santaRun + .15))));
    transform(shout, shoutX, -stomp * 2);
    transform(grass, graze + 80 * deerScale, 0);
    grass.style.opacity = String(grazing * .7);

    deerLegs.forEach((leg, index) => {
      const runningLeg = deerRunning ? [leg[0], leg[1], leg[2], index < 2 ? .18 + index * .12 : .65 + (index - 2) * .12, leg[4]] : leg;
      legPose(runningLeg, deerWalking || deerRunning ? deerPhase : .1,
        deerRunning ? 13 : deerWalking ? 8 : 0, deerRunning ? 12 : deerWalking ? 7 : 0, 62, 13);
    });
    santaLegs.forEach((leg, index) => {
      const walking = walkAmount && t < santaRun;
      legPose(leg, santaRunning || walking ? santaPhase : .1,
        santaRunning ? 11 : walking ? 5 : 0,
        santaRunning ? 9 : walking ? 5 : 0, 65 - (index ? stomp * 9 : 0), 10.5);
    });
  }

  function reset() {
    letters.forEach(letter => { letter.style.transform = ""; });
    [deer, santa, grass, laugh, laughFace, anger, shout, fist].forEach(element => { element.style.opacity = "0"; });
  }

  function tick(now) {
    if (document.hidden || focused || preference.matches) return;
    if (previousTime !== undefined) elapsed += (now - previousTime) / 1000;
    previousTime = now;
    render(elapsed % duration);
    frame = requestAnimationFrame(tick);
  }

  function build() {
    cancelAnimationFrame(frame);
    reset();
    previousTime = undefined;
    elapsed = 0;
    idle = false;
    if (preference.matches || focused) return;
    const bounds = header.getBoundingClientRect();
    const nameBounds = name.getBoundingClientRect();
    const origin = nameBounds.left - bounds.left;
    const deerWidth = bounds.width < 340 ? 94 : 104;
    const santaWidth = bounds.width < 340 ? 56 : 64;
    const deerScale = deerWidth / 104;
    const santaScale = santaWidth / 64;
    deer.style.width = `${deerWidth}px`;
    deer.style.height = `${64 * deerScale}px`;
    santa.style.width = `${santaWidth}px`;
    santa.style.height = `${72 * santaScale}px`;
    const start = origin - 97 / 112 * deerWidth;
    const graze = Math.min(origin + nameBounds.width + Math.max(100, bounds.width * .25), bounds.width - deerWidth - 8);
    const lastSanta = origin + nameBounds.width + 14;
    const captionX = (element, center) => {
      const captionWidth = element.getBoundingClientRect().width;
      return Math.max(4, Math.min(center - captionWidth / 2, bounds.width - captionWidth - 4));
    };
    const letterX = letters.map(letter => {
      const rect = letter.getBoundingClientRect();
      return rect.left + rect.width / 2 - nameBounds.left;
    });
    geometry = {
      width: bounds.width, origin, start, graze, travel: graze - start,
      speed: Math.min(150, Math.max(105, (bounds.width - graze + 120) / 3)),
      lastSanta,
      laughX: captionX(laugh, graze + deerWidth / 2),
      shoutX: captionX(shout, lastSanta + santaWidth / 2),
      repairEndX: origin + letterX.at(-1) - 43 * santaScale,
      letterX, deerScale, santaScale
    };
    render(0);
    if (!document.hidden) frame = requestAnimationFrame(tick);
  }

  preference.addEventListener("change", build);
  window.addEventListener("resize", () => {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(build);
  });
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(frame);
    previousTime = undefined;
    if (!document.hidden && !focused && !preference.matches) frame = requestAnimationFrame(tick);
  });
  name.addEventListener("focus", () => { focused = true; cancelAnimationFrame(frame); reset(); });
  name.addEventListener("blur", () => { focused = false; build(); });
  build();
})();
