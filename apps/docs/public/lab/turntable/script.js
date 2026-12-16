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
  function dialValue(x, y, min, max) {
    let angle = (Math.atan2(x, -y) * 180) / Math.PI;
    angle = Math.max(-135, Math.min(135, angle));
    return min + ((angle + 135) / 270) * (max - min);
  }
  function bindRotaryControl(element, { min, max, step, value, change }) {
    let pointer = null;
    function update(event) {
      const r = element.getBoundingClientRect();
      change(
        dialValue(
          event.clientX - r.left - r.width / 2,
          event.clientY - r.top - r.height / 2,
          min,
          max,
        ),
      );
    }
    element.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      pointer = event.pointerId;
      element.setPointerCapture(pointer);
      element.focus({ preventScroll: true });
      event.preventDefault();
      update(event);
    });
    element.addEventListener("pointermove", (event) => {
      if (event.pointerId === pointer) update(event);
    });
    const end = (event) => {
      if (event.pointerId === pointer) pointer = null;
    };
    element.addEventListener("pointerup", end);
    element.addEventListener("pointercancel", end);
    element.addEventListener("lostpointercapture", () => (pointer = null));
    element.addEventListener("keydown", (event) => {
      let next = value();
      if (event.key === "ArrowRight" || event.key === "ArrowUp") next += step;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown")
        next -= step;
      else if (event.key === "Home") next = min;
      else if (event.key === "End") next = max;
      else return;
      event.preventDefault();
      change(Math.max(min, Math.min(max, next)));
    });
  }
  // A single painted disc rotates beneath a stationary light reflection.
  const vinyl = byId("vinyl-dots"),
    vx = vinyl.getContext("2d");
  for (let ring = 0; ring < 23; ring++) {
    const radius = 79 + ring * 7.5,
      count = Math.round(radius * 0.67);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + ring * 0.13,
        light = (Math.sin(angle * 2 + ring * 0.03) + 1) / 2;
      vx.fillStyle = `rgba(15,18,14,${0.2 + light * 0.8})`;
      vx.beginPath();
      vx.arc(
        260 + Math.cos(angle) * radius,
        260 + Math.sin(angle) * radius,
        2.5 + ring * 0.012,
        0,
        Math.PI * 2,
      );
      vx.fill();
    }
  }
  const sceneStart = performance.now();
  let musicPlaying = true,
    speed = 33,
    volume = 35,
    recordStart = sceneStart,
    recordElapsed = 0;
  function setRecordPlaying(playing) {
    const now = performance.now();
    if (musicPlaying && !playing) recordElapsed += (now - recordStart) / 1000;
    if (!musicPlaying && playing) recordStart = now;
    musicPlaying = playing;
    document.querySelector(".turntable").dataset.playing = String(playing);
    byId("record-toggle").setAttribute("aria-pressed", String(playing));
    byId("record-toggle").setAttribute(
      "aria-label",
      playing ? "Pause turntable animation" : "Play turntable animation",
    );
  }
  byId("record-toggle").addEventListener("click", () =>
    setRecordPlaying(!musicPlaying),
  );
  setRecordPlaying(true);
  byId("record-speed").addEventListener("click", () => {
    speed = speed === 33 ? 45 : 33;
    byId("record-speed").textContent = String(speed);
    byId("record-speed").setAttribute(
      "aria-label",
      `Turntable speed: ${speed} RPM. Switch to ${speed === 33 ? 45 : 33} RPM`,
    );
    document.querySelector(".platter").style.animationDuration =
      `${(5 * 33) / speed}s`;
  });
  function setVolume(next) {
    volume = Math.round(next);
    byId("volume-pot").style.setProperty(
      "--angle",
      `${-135 + volume * 2.7}deg`,
    );
    byId("volume-pot").setAttribute("aria-valuenow", String(volume));
  }
  bindRotaryControl(byId("volume-pot"), {
    min: 0,
    max: 100,
    step: 5,
    value: () => volume,
    change: setVolume,
  });
  setVolume(volume);

  let interval;
  let onScreen = true;
  function updateActivity() {
    clearInterval(interval);
    const visible = onScreen && !document.hidden;
    document.body.classList.toggle("is-asleep", !visible);
    if (visible) {
      tick();
      interval = setInterval(tick, 250);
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
    if (musicPlaying)
      byId("record-description").textContent =
        `Analog session · ${formatDuration(134 - ((recordElapsed + (performance.now() - recordStart) / 1000) % 134))}`;
  }
  updateActivity();
})();
