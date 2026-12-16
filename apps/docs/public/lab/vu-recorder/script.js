(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  function formatDuration(seconds, hours = false) {
    const value = Math.max(0, Math.ceil(seconds));
    const m = Math.floor(value / 60),
      s = String(value % 60).padStart(2, "0");
    return hours
      ? `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}:${s}`
      : `${m}:${s}`;
  }
  const svgNS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, text) {
    const node = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  const sceneStart = performance.now();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  for (let i = 0; i < 53; i++) {
    const angle = ((-55 + (i / 52) * 110) * Math.PI) / 180,
      radius = 165;
    byId("vu-ticks").append(
      svg("circle", {
        cx: 200 + Math.sin(angle) * radius,
        cy: 250 - Math.cos(angle) * radius,
        r: i % 5 === 0 ? 1.75 : 1.4,
        fill: i > 42 ? "#e7977d" : "#333a2a",
      }),
    );
  }
  ["−20", "−10", "−7", "−5", "−3", "−2", "−1", "0", "+1", "+2", "+3"].forEach(
    (label, i) => {
      const a = ((-55 + (i / 10) * 110) * Math.PI) / 180;
      byId("vu-ticks").append(
        svg(
          "text",
          {
            x: 200 + Math.sin(a) * 186,
            y: 254 - Math.cos(a) * 186,
            "text-anchor": "middle",
            style: i > 7 ? "fill:#ce8b71" : "",
          },
          label,
        ),
      );
    },
  );
  let recorderPlaying = true,
    recordingStart = sceneStart,
    recordingElapsed = 772,
    needle = -51;
  const recorderButton = byId("recorder-toggle"),
    recorderCard = document.querySelector(".recorder");
  function setRecorderPlaying(playing) {
    const now = performance.now();
    if (recorderPlaying && !playing)
      recordingElapsed += (now - recordingStart) / 1000;
    if (!recorderPlaying && playing) recordingStart = now;
    recorderPlaying = playing;
    recorderCard.dataset.recording = String(playing);
    recorderButton.setAttribute("aria-pressed", String(playing));
    recorderButton.setAttribute(
      "aria-label",
      playing ? "Pause recorder animation" : "Play recorder animation",
    );
    byId("rec-state").querySelector("span").textContent = playing
      ? "REC"
      : "PAUSED";
  }
  recorderButton.addEventListener("click", () =>
    setRecorderPlaying(!recorderPlaying),
  );
  byId("recorder-reset").addEventListener("click", () => {
    recordingElapsed = 772;
    recordingStart = performance.now();
    setRecorderPlaying(true);
  });
  setRecorderPlaying(true);
  byId("recorder-title").textContent = formatDuration(recordingElapsed, true);
  function updateMeter() {
    const target = recorderPlaying
      ? playbackLevel((performance.now() - sceneStart) / 1000)
      : -51;
    needle = reduce.matches ? target : needle + (target - needle) * 0.18;
    byId("vu-needle").style.transform = `rotate(${needle.toFixed(2)}deg)`;
  }

  function playbackLevel(seconds) {
    const amplitude = Math.abs(
      Math.sin(seconds * 5.1) * 0.6 +
        Math.sin(seconds * 13.7) * 0.25 +
        Math.sin(seconds * 2.3) * 0.15,
    );
    return -45 + 95 * amplitude * (0.55 + 0.45 * Math.sin(seconds * 0.8) ** 2);
  }
  function renderTime() {
    byId("recorder-title").textContent = formatDuration(
      Math.floor(
        recordingElapsed +
          (recorderPlaying ? (performance.now() - recordingStart) / 1000 : 0),
      ),
      true,
    );
  }

  let onScreen = true;
  let frame = 0;
  let lastFrame = 0;
  function draw(now) {
    if (now - lastFrame >= 1000 / 30) {
      lastFrame = now;
      updateMeter();
      renderTime();
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    document.body.classList.toggle("is-asleep", document.hidden || !onScreen);
    if (document.hidden || !onScreen) return;
    if (!reduce.matches) frame = requestAnimationFrame(draw);
    else {
      renderTime();
      byId("vu-needle").style.transform = "rotate(-45deg)";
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

  setInterval(() => {
    if (reduce.matches && onScreen && !document.hidden) renderTime();
  }, 500);
})();
