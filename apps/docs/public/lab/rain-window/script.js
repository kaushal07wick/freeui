(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const rain = byId("rain"),
    rc = rain.getContext("2d"),
    weather = document.querySelector(".weather");
  let raining = true,
    wind = 0,
    rainWidth = 280,
    rainHeight = 270;
  const drops = Array.from({ length: 27 }, (_, i) => ({
    x: ((i * 97) % 101) / 101,
    y: ((i * 47) % 103) / 103,
    speed: 14 + (i % 5) * 11,
    r: 1.2 + (i % 5) * 0.5,
  }));
  function sizeRain() {
    const r = weather.getBoundingClientRect();
    rainWidth = r.width;
    rainHeight = r.height;
    rain.width = Math.round(r.width * 1.5);
    rain.height = Math.round(r.height * 1.5);
    rc.setTransform(1.5, 0, 0, 1.5, 0, 0);
    drawRain(performance.now());
  }
  function drawRain(time) {
    if (!rainWidth || !rainHeight) return;
    rc.clearRect(0, 0, rainWidth, rainHeight);
    for (let y = 8; y < rainHeight; y += 15)
      for (let x = 8; x < rainWidth; x += 15) {
        const n = (Math.sin(x * 0.31 + y * 0.72) + 1) / 2;
        rc.fillStyle = `rgba(164,169,166,${raining ? 0.15 + n * 0.18 : 0.07})`;
        rc.beginPath();
        rc.arc(x, y, 1 + n * 1.7, 0, Math.PI * 2);
        rc.fill();
      }
    if (!raining) return;
    drops.forEach((drop, i) => {
      const y =
          ((drop.y * rainHeight + time * 0.001 * drop.speed) %
            (rainHeight + 35)) -
          17,
        x =
          (drop.x * rainWidth +
            wind * Math.sin(time * 0.0005 + i) +
            rainWidth) %
          rainWidth;
      rc.strokeStyle = i % 7 === 0 ? "#f87856" : "#a1aba469";
      rc.lineWidth = i % 7 === 0 ? 0.8 : 0.5;
      if (i % 7 === 0) {
        rc.fillStyle = "#f87856";
        rc.beginPath();
        rc.arc(x, y, drop.r + 1.4, 0, Math.PI * 2);
        rc.fill();
      } else {
        rc.beginPath();
        rc.ellipse(x, y, drop.r, drop.r * 1.65, 0, 0, Math.PI * 2);
        rc.stroke();
        rc.fillStyle = "#ffffffb0";
        rc.beginPath();
        rc.arc(x - 0.5, y - drop.r * 0.5, 0.7, 0, Math.PI * 2);
        rc.fill();
        rc.beginPath();
        rc.moveTo(x, y - 5);
        rc.lineTo(x - wind * 0.05, y - 12 - drop.speed * 0.3);
        rc.stroke();
      }
    });
  }
  byId("weather-toggle").addEventListener("click", () => {
    raining = !raining;
    weather.dataset.rain = String(raining);
    byId("weather-toggle").setAttribute("aria-pressed", String(raining));
    byId("weather-toggle").setAttribute(
      "aria-label",
      `${raining ? "Rain" : "Clear weather"} is on. Switch weather`,
    );
    byId("degrees").textContent = raining ? "6" : "12";
    byId("weather-summary").textContent = raining
      ? "Rain until 14:00"
      : "Clear skies this afternoon";
    byId("weather-range").textContent = raining
      ? "H 8° · L 2°"
      : "H 14° · L 7°";
    sync();
  });
  weather.addEventListener(
    "pointermove",
    (event) => {
      wind =
        (event.clientX - weather.getBoundingClientRect().left - rainWidth / 2) *
        0.1;
    },
    { passive: true },
  );
  weather.addEventListener("pointerleave", () => (wind = 0));
  if (typeof ResizeObserver === "function")
    new ResizeObserver(sizeRain).observe(weather);
  else window.addEventListener("resize", sizeRain, { passive: true });
  sizeRain();

  let onScreen = true;
  let frame = 0;
  let lastFrame = 0;
  function draw(now) {
    if (now - lastFrame >= 1000 / 30) {
      lastFrame = now;
      drawRain(now);
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);

    if (document.hidden || !onScreen) return;
    if (raining && !reduce.matches) frame = requestAnimationFrame(draw);
    else {
      drawRain(0);
    }
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  }).observe(document.querySelector(".widget"));
  document.addEventListener("visibilitychange", sync);
  reduce.addEventListener("change", sync);
  window.addEventListener("pagehide", () => cancelAnimationFrame(frame));
  window.addEventListener("pageshow", sync);
  sync();
})();
