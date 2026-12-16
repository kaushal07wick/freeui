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
  function createTimer(seconds = 180) {
    let remaining = seconds,
      deadline = null;
    return {
      remaining(now) {
        return deadline === null
          ? remaining
          : Math.max(0, (deadline - now) / 1000);
      },
      running() {
        return deadline !== null;
      },
      start(now) {
        if (deadline === null) {
          if (remaining <= 0) remaining = seconds;
          deadline = now + remaining * 1000;
        }
      },
      pause(now) {
        remaining = this.remaining(now);
        deadline = null;
      },
      set(value) {
        seconds = remaining = Math.max(
          15,
          Math.min(600, Math.round(value / 15) * 15),
        );
        deadline = null;
      },
      finish(now) {
        if (deadline !== null && now >= deadline) {
          remaining = 0;
          deadline = null;
          return true;
        }
        return false;
      },
    };
  }

  function teaDemo(elapsed) {
    const phase = (elapsed / 1000) % 12;
    const teaSeconds =
      phase < 1.4
        ? 180 + 120 * (1 - (1 - phase / 1.4) ** 3)
        : phase < 8
          ? 300 * (1 - (phase - 1.4) / 6.6)
          : phase < 9.5
            ? 0
            : 180;
    return { teaSeconds, teaReady: phase >= 8 && phase < 9.5 };
  }
  const svgNS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, text) {
    const node = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const sceneStart = performance.now();
  const timer = createTimer(180),
    teaDots = [];
  let teaAuto = !reduce.matches;
  for (let i = 0; i < 61; i++) {
    const a = ((-135 + (i / 60) * 270) * Math.PI) / 180;
    const dot = svg("circle", {
      cx: 120 + Math.sin(a) * 91,
      cy: 120 - Math.cos(a) * 91,
      r: 2.35,
      fill: "#dddeda",
    });
    byId("tea-scale").append(dot);
    teaDots.push(dot);
  }
  for (let i = 0; i <= 5; i++) {
    const a = ((-135 + (i / 5) * 270) * Math.PI) / 180;
    byId("tea-scale").append(
      svg(
        "text",
        {
          x: 120 + Math.sin(a) * 72,
          y: 124 - Math.cos(a) * 72,
          "text-anchor": "middle",
        },
        String(i * 2),
      ),
    );
  }
  function updateTea() {
    const now = performance.now(),
      demo = teaDemo(now - sceneStart);
    if (!teaAuto && timer.finish(now)) {
      byId("tea-status").textContent = "Tea is ready.";
      document.querySelector(".tea").dataset.ready = "true";
    }
    const seconds = teaAuto ? demo.teaSeconds : timer.remaining(now),
      running = teaAuto || timer.running();
    if (teaAuto)
      document.querySelector(".tea").dataset.ready = String(demo.teaReady);
    byId("tea-time").textContent = formatDuration(seconds);
    byId("tea-time").setAttribute(
      "aria-label",
      running ? "Pause tea timer" : "Start tea timer",
    );
    byId("tea-start").textContent =
      seconds === 0
        ? "Tea is ready · reset"
        : running
          ? "Pause timer"
          : "Start timer";
    byId("tea-wheel").style.setProperty(
      "--angle",
      `${-135 + (seconds / 600) * 270}deg`,
    );
    byId("tea-wheel").setAttribute(
      "aria-valuenow",
      String(Math.round(seconds)),
    );
    byId("tea-wheel").setAttribute(
      "aria-valuetext",
      `${Math.floor(seconds / 60)} minutes ${Math.ceil(seconds % 60)} seconds`,
    );
    teaDots.forEach((dot, i) =>
      dot.setAttribute(
        "fill",
        i <= (seconds / 600) * 60 ? "#f87856" : "#dddeda",
      ),
    );
  }
  function toggleTea() {
    document.querySelector(".tea").dataset.ready = "false";
    if (teaAuto) {
      timer.set(teaDemo(performance.now() - sceneStart).teaSeconds);
      teaAuto = false;
    } else if (timer.running()) timer.pause(performance.now());
    else timer.start(performance.now());
    byId("tea-status").textContent = timer.running()
      ? "Tea timer started."
      : "Tea timer paused.";
    updateTea();
  }
  bindRotaryControl(byId("tea-wheel"), {
    min: 15,
    max: 600,
    step: 15,
    value: () =>
      teaAuto
        ? teaDemo(performance.now() - sceneStart).teaSeconds
        : timer.remaining(performance.now()),
    change: (value) => {
      teaAuto = false;
      timer.set(value);
      document.querySelector(".tea").dataset.ready = "false";
      updateTea();
    },
  });
  byId("tea-time").addEventListener("click", toggleTea);
  byId("tea-start").addEventListener("click", toggleTea);
  updateTea();

  let interval;
  let onScreen = true;
  function updateActivity() {
    clearInterval(interval);
    const visible = onScreen && !document.hidden;
    document.body.classList.toggle("is-asleep", !visible);
    if (visible) {
      updateTea();
      interval = setInterval(updateTea, 120);
    }
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    updateActivity();
  }).observe(document.querySelector(".widget"));
  document.addEventListener("visibilitychange", updateActivity);
  window.addEventListener("pageshow", updateActivity);
  window.addEventListener("pagehide", () => clearInterval(interval));
  updateActivity();

  reduce.addEventListener("change", () => {
    if (reduce.matches && teaAuto) {
      teaAuto = false;
      timer.set(180);
      updateTea();
    }
  });
})();
