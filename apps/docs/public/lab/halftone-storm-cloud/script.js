(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Sample points on the top and bottom of the original 1200 × 900 cloud.
  const crown = [[40,555],[140,460],[280,408],[405,310],[560,276],[674,181],[783,187],[875,315],[978,440],[1110,491],[1164,543]];
  const underside = [[85,565],[180,626],[307,607],[433,625],[581,611],[727,588],[860,599],[1000,571],[1122,558]];
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  function nearest(points, x) {
    return points.reduce((best, point) => Math.abs(point[0] - x) < Math.abs(best[0] - x) ? point : best);
  }

  function channel(start, end, steps, roughness) {
    let points = [start, end];
    for (let level = 0; level < steps; level++) {
      const next = [start];
      for (let index = 1; index < points.length; index++) {
        const [x, y] = points[index - 1];
        const [toX, toY] = points[index];
        const bend = (Math.random() - .5) * roughness;
        next.push([(x + toX) / 2 - (toY - y) * bend, (y + toY) / 2 + (toX - x) * bend], points[index]);
      }
      points = next;
    }
    return points;
  }

  function path(points) {
    return "M" + points.map(([x, y]) => Math.round(x) + "," + Math.round(y)).join(" L");
  }

  for (const cloud of document.querySelectorAll(".storm-cloud")) {
    const discharge = cloud.querySelector(".storm-discharge");
    const glow = cloud.querySelector(".storm-charge");
    let target = [720, 839];
    let timer;
    let entered = 0;
    let lastStrike = -Infinity;

    function aim(event) {
      const rect = cloud.getBoundingClientRect();
      target = [clamp((event.clientX - rect.left) / rect.width * 1200, 8, 1192),
                clamp((event.clientY - rect.top) / rect.height * 900, 8, 892)];
    }

    function strike(strength) {
      if (performance.now() - lastStrike < 800) return;
      lastStrike = performance.now();
      const [x, y] = target;
      const high = nearest(crown, x);
      const from = y < high[1] - 36 ? high : nearest(underside, x);
      // Inside the artwork the discharge travels out of its silhouette.
      const to = from === high || y > from[1] + 85 ? target : [clamp(x + (Math.random() - .5) * 160, 18, 1182), 803 + Math.random() * 80];
      const trunk = channel(from, to, 4, .51);
      const forks = [];
      for (let branch = 0; branch < 1 + Math.round(strength * 3); branch++) {
        const point = trunk[3 + branch * 3];
        const side = branch % 2 ? -1 : 1;
        const tip = [point[0] + side * (38 + Math.random() * 75), point[1] + Math.sign(to[1] - from[1]) * (33 + Math.random() * 63)];
        forks.push(path(channel(point, tip, 3, .55)));
      }
      const outline = path(trunk);
      cloud.querySelector(".storm-glow").setAttribute("d", outline);
      cloud.querySelector(".storm-channel").setAttribute("d", outline);
      cloud.querySelector(".storm-forks").setAttribute("d", forks.join(" "));
      cloud.style.setProperty("--source-x", from[0] / 12 + "%");
      cloud.style.setProperty("--source-y", from[1] / 9 + "%");
      if (reduced.matches) {
        discharge.animate([{ opacity: .76 }, { opacity: .76 }], 720);
      } else {
        discharge.animate([{ opacity: .98 }, { opacity: .85, offset: .26 }, { opacity: 0 }], { duration: 610, easing: "ease-out" });
        glow.animate([{ opacity: .85 }, { opacity: 0 }], { duration: 480, easing: "ease-out" });
      }
    }

    function stopHover() { clearTimeout(timer); }
    function hoverStrike() {
      if (document.hidden || reduced.matches || !cloud.matches(":hover")) return;
      const strength = Math.min((performance.now() - entered) / 3200, 1);
      strike(strength);
      timer = setTimeout(hoverStrike, 1650 - strength * 480);
    }
    cloud.addEventListener("pointerenter", event => {
      stopHover();
      if (event.pointerType === "touch" || reduced.matches) return;
      aim(event);
      entered = performance.now();
      timer = setTimeout(hoverStrike, 440);
    });
    cloud.addEventListener("pointermove", aim);
    cloud.addEventListener("pointerleave", stopHover);
    cloud.addEventListener("pointercancel", stopHover);
    cloud.addEventListener("click", event => {
      if (event.detail) aim(event);
      else target = [710, 843];
      strike(1);
    });
    reduced.addEventListener("change", stopHover);
    document.addEventListener("visibilitychange", () => { if (document.hidden) stopHover(); });
  }
})();
