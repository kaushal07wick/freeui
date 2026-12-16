(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const glyphs = {
    " ": [0, 0, 0, 0, 0, 0, 0],
    ":": [0, 4, 4, 0, 4, 4, 0],
    0: [14, 17, 19, 21, 25, 17, 14],
    1: [4, 12, 4, 4, 4, 4, 14],
    2: [14, 17, 1, 2, 4, 8, 31],
    3: [30, 1, 1, 14, 1, 1, 30],
    4: [2, 6, 10, 18, 31, 2, 2],
    5: [31, 16, 16, 30, 1, 1, 30],
    6: [14, 16, 16, 30, 17, 17, 14],
    7: [31, 1, 2, 4, 8, 8, 8],
    8: [14, 17, 17, 14, 17, 17, 14],
    9: [14, 17, 17, 15, 1, 1, 14],
    A: [14, 17, 17, 31, 17, 17, 17],
    B: [30, 17, 17, 30, 17, 17, 30],
    C: [14, 17, 16, 16, 16, 17, 14],
    G: [14, 17, 16, 23, 17, 17, 15],
    I: [14, 4, 4, 4, 4, 4, 14],
    M: [17, 27, 21, 21, 17, 17, 17],
    O: [14, 17, 17, 17, 17, 17, 14],
    P: [30, 17, 17, 30, 16, 16, 16],
    R: [30, 17, 17, 30, 20, 18, 17],
    D: [30,17,17,17,17,17,30],
    H: [17,17,17,31,17,17,17],
    K: [17,18,20,24,20,18,17],
    N: [17,25,25,21,19,19,17],
    S: [15,16,16,14,1,1,30],
    W: [17,17,17,21,21,21,10],
    T: [31, 4, 4, 4, 4, 4, 4],
  };
  const services = [
    [
      { time: "08:45", city: "ASGARD", platform: "5" },
      { time: "09:12", city: "WAKANDA", platform: "3" },
    ],
    [
      { time: "08:52", city: "WAKANDA", platform: "6" },
      { time: "09:20", city: "WANO", platform: "2" },
    ],
    [
      { time: "09:05", city: "WANO", platform: "4" },
      { time: "09:31", city: "ASGARD", platform: "1" },
    ],
  ];
  let boardIndex = 0;
  const flaps = [];
  for (let row = 0; row < 2; row++) {
    const line = document.createElement("div");
    line.className = "departure-row";
    line.setAttribute("aria-hidden", "true");
    const cells = [];
    for (let i = 0; i < 15; i++) {
      const cell = document.createElement("span");
      if (i === 5 || i === 13) {
        line.append(cell);
        continue;
      }
      cell.className = `flap${i === 14 ? " platform" : ""}`;
      const canvas = document.createElement("canvas");
      canvas.width = 60;
      canvas.height = 84;
      cell.append(canvas);
      line.append(cell);
      cells.push({
        context: canvas.getContext("2d"), platform: i === 14,
        dots: new Float32Array(35), letter: " ",
      });
    }
    byId("departure-board").append(line);
    flaps.push(cells);
  }
  const board = byId("departure-board");
  const nextButton = byId("next-trains");
  const layouts = new Map(Object.entries(glyphs).map(([letter, rows]) => [
    letter,
    Float32Array.from({ length: 35 }, (_, i) => (rows[Math.floor(i / 5)] >> (4 - i % 5)) & 1),
  ]));
  const dotBed = new Path2D();
  const lamps = Array.from({ length: 35 }, (_, i) => {
    const x = 7 + (i % 5) * 11.5;
    const y = 7 + Math.floor(i / 5) * 11.5;
    dotBed.moveTo(x + 2.7, y);
    dotBed.arc(x, y, 2.7, 0, Math.PI * 2);
    const lamp = new Path2D();
    lamp.arc(x, y, 3.8, 0, Math.PI * 2);
    return lamp;
  });
  function paint(flap) {
    const ctx = flap.context;
    ctx.clearRect(0, 0, 60, 84);
    ctx.fillStyle = flap.platform ? "#ffffff15" : "#15191009";
    ctx.fill(dotBed);
    ctx.fillStyle = flap.platform ? "#f4f4e9" : "#171a14";
    flap.dots.forEach((intensity, i) => {
      if (intensity === 0) return;
      ctx.globalAlpha = intensity;
      ctx.fill(lamps[i]);
    });
    ctx.globalAlpha = 1;
  }
  flaps.flat().forEach(paint);

  // The lamps stay in place as the two glyphs scroll through seven rows.
  // The eighth row is the space between the outgoing and incoming letters.
  function roll(transition, progress) {
    const position = 8 * (1 - Math.cos(Math.PI * progress)) / 2;
    const step = Math.floor(position);
    const fade = position - step;
    const { flap, previous, next } = transition;
    const lampAt = index => index < 35 ? previous[index] : index < 40 ? 0 : next[index - 40] ?? 0;
    for (let i = 0; i < 35; i++) {
      const rowIndex = i + 5 * step;
      const intensity = lampAt(rowIndex);
      flap.dots[i] = intensity + (lampAt(rowIndex + 5) - intensity) * fade;
    }
  }

  let transitions = [];
  let animationFrame = 0;
  const travelTime = 350;
  function animate(now) {
    transitions = transitions.filter(transition => {
      const progress = (now - transition.start) / travelTime;
      if (progress < 0) return true;
      if (progress < 1) roll(transition, progress);
      else transition.flap.dots.set(transition.next);
      paint(transition.flap);
      return progress < 1;
    });
    if (transitions.length) animationFrame = requestAnimationFrame(animate);
  }
  function settle() {
    cancelAnimationFrame(animationFrame);
    transitions.forEach(({ flap, next }) => {
      flap.dots.set(next);
      paint(flap);
    });
    transitions = [];
  }

  let initialized = false;
  let departureChanged = 0;
  function showSchedule(manual = false) {
    initialized = true;
    const now = performance.now();
    departureChanged = now;
    const routes = services[boardIndex % services.length];
    cancelAnimationFrame(animationFrame);
    const unsettled = new Set(transitions.map(({ flap }) => flap));
    transitions = [];
    routes.forEach((route, row) => {
      const letters = route.time + route.city.padEnd(7, " ") + route.platform;
      flaps[row].forEach((flap, i) => {
        const letter = letters[i];
        if (flap.letter === letter && !unsettled.has(flap)) return;
        flap.letter = letter;
        const next = layouts.get(letter) ?? layouts.get(" ");
        if (reduce.matches || document.hidden) {
          flap.dots.set(next);
          paint(flap);
        } else {
          transitions.push({ flap, previous: flap.dots.slice(), next, start: now + row * 55 + i * 22 });
        }
      });
    });
    if (transitions.length) animationFrame = requestAnimationFrame(animate);
    const summary = routes.map(r => `${r.time}, ${r.city}, platform ${r.platform}`).join(". ");
    board.setAttribute("aria-label", summary);
    if (manual) byId("departure-announcement").textContent = summary;
    byId("next-station").textContent =
      `Next: ${routes[1].city[0] + routes[1].city.slice(1).toLowerCase()} · boarding in 19 min`;
  }
  function advance(manual) {
    boardIndex = (boardIndex + 1) % services.length;
    showSchedule(manual);
  }
  nextButton.addEventListener("click", () => advance(true));

  let interval;
  let onScreen = false;
  function tick() {
    nextButton.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    if (!reduce.matches && performance.now() - departureChanged >= 9000) advance(false);
  }
  function updateActivity() {
    clearInterval(interval);
    if (document.hidden || !onScreen) {
      settle();
      return;
    }
    if (!initialized) showSchedule();
    tick();
    interval = setInterval(tick, 1000);
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateActivity();
  }).observe(document.querySelector(".widget"));
  reduce.addEventListener("change", () => {
    if (reduce.matches) settle();
    departureChanged = performance.now();
  });
  document.addEventListener("visibilitychange", updateActivity);
  window.addEventListener("pageshow", updateActivity);
  window.addEventListener("pagehide", () => { clearInterval(interval); settle(); });
})();
