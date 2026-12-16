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
      { time: "09:20", city: "DHANBAD", platform: "2" },
    ],
    [
      { time: "09:05", city: "DHANBAD", platform: "4" },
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
      cells.push({ cell, canvas, platform: i === 14 });
    }
    byId("departure-board").append(line);
    flaps.push(cells);
  }
  function paintGlyph(canvas, letter, platform) {
    const c = canvas.getContext("2d"),
      rows = glyphs[letter] || glyphs[" "];
    c.clearRect(0, 0, 60, 84);
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 5; x++) {
        const lit = (rows[y] >> (4 - x)) & 1;
        c.fillStyle = lit
          ? platform
            ? "#f4f4e9"
            : "#171a14"
          : platform
            ? "#ffffff15"
            : "#15191009";
        c.beginPath();
        c.arc(7 + x * 11.5, 7 + y * 11.5, lit ? 3.8 : 2.7, 0, Math.PI * 2);
        c.fill();
      }
  }
  function setDepartures(animate = true) {
    const routes = services[boardIndex % services.length];
    routes.forEach((route, row) => {
      const letters = route.time + route.city.padEnd(7, " ") + route.platform;
      flaps[row].forEach(({ cell, canvas, platform }, i) => {
        paintGlyph(canvas, letters[i], platform);
        cell.classList.remove("flipping");
        cell.style.setProperty("--delay", `${i * 19 + row * 55}ms`);
      });
    });
    if (animate && !reduce.matches) {
      void byId("departure-board").offsetWidth;
      flaps.flat().forEach(({ cell }) => cell.classList.add("flipping"));
    }
    byId("departure-board").setAttribute(
      "aria-label",
      routes
        .map((r) => `${r.time}, ${r.city}, platform ${r.platform}`)
        .join(". "),
    );
    byId("next-station").textContent =
      `Next: ${routes[1].city[0] + routes[1].city.slice(1).toLowerCase()} · boarding in 19 min`;
  }
  byId("next-trains").addEventListener("click", () => {
    boardIndex++;
    setDepartures();
  });
  setDepartures(false);

  let departureChanged = performance.now();

  let interval;
  let onScreen = true;
  function updateActivity() {
    clearInterval(interval);
    const visible = onScreen && !document.hidden;
    document.body.classList.toggle("is-asleep", !visible);
    if (visible) {
      tick();
      interval = setInterval(tick, 1000);
    }
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateActivity();
  }).observe(document.querySelector(".widget"));
  document.addEventListener("visibilitychange", updateActivity);
  window.addEventListener("pageshow", updateActivity);
  window.addEventListener("pagehide", () => clearInterval(interval));
  function tick() {
    byId("next-trains").textContent = new Date().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
    if (!reduce.matches && performance.now() - departureChanged >= 9000) {
      departureChanged = performance.now();
      boardIndex++;
      setDepartures();
    }
  }
  updateActivity();
})();
