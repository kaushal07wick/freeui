mountGhostboardMark(
  document.querySelector(".mark"),
  ({ cl, fill, hash }) =>
    (u, v, t) => {
      const r = Math.hypot(u, v),
        a = Math.atan2(v, u),
        sw = (t * 1.3) % (2 * Math.PI),
        inside = r < 0.9 ? 1 : 0;
      let d = 0;
      for (const rr of [0.3, 0.6, 0.9])
        d = Math.max(d, fill(Math.abs(r - rr) - 0.01, 0.03) * 0.45);
      d = Math.max(
        d,
        fill(Math.abs(u) - 0.005, 0.03) * 0.25 * inside,
        fill(Math.abs(v) - 0.005, 0.03) * 0.25 * inside,
      );
      d = Math.max(
        d,
        cl(1 - ((((sw - a) % 6.283) + 6.283) % 6.283) / 1.6) * 0.75 * inside,
      );
      for (let i = 0; i < 4; i++) {
        const ba = hash(i, 9) * 6.283,
          br = 0.25 + hash(i, 10) * 0.6;
        if (Math.hypot(u - br * Math.cos(ba), v - br * Math.sin(ba)) < 0.06)
          d = Math.max(d, cl(1 - ((((sw - ba) % 6.283) + 6.283) % 6.283) / 4));
      }
      return d;
    },
);
