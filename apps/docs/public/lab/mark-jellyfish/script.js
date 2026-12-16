mountGhostboardMark(
  document.querySelector(".mark"),
  ({ cl, fill, ell }) =>
    (u, v, t) => {
      const p = 1 + 0.07 * Math.sin(t * 2.2);
      let d = 0;
      if (v < -0.12)
        d =
          fill(ell(u, v, 0, -0.2, 0.78 * p, 0.62 / p)) *
          (0.45 + 0.55 * cl(-(v + 0.12) / 0.8));
      if (Math.abs(v + 0.14) < 0.06 && Math.abs(u) < 0.78 * p)
        d = Math.max(d, 0.8);
      for (let k = 0; k < 5; k++) {
        const s = v + 0.1;
        if (s > 0 && s < 1) {
          const x =
            (-0.5 + 0.25 * k) * p + 0.13 * Math.sin(s * 5 - t * 3 + k) * s;
          d = Math.max(d, fill(Math.abs(u - x) - 0.03) * (1 - s));
        }
      }
      return d;
    },
);
