mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, ell, seg }) =>
    (u, v, t) => {
      const f = 0.35 + 0.65 * Math.abs(Math.cos(t * 5));
      let d = 0;
      for (const s of [-1, 1]) {
        const x = (u * s) / f,
          w = Math.min(
            ell(x, v, 0.42, -0.2, 0.42, 0.35),
            ell(x, v, 0.32, 0.28, 0.28, 0.25),
          );
        if (w < 0)
          d = Math.max(
            d,
            0.4 +
              0.45 * fill(Math.abs(ell(x, v, 0.45, -0.2, 0.15, 0.12)) - 0.02),
          );
        d = Math.max(
          d,
          fill(Math.abs(w) - 0.02) * 0.9,
          fill(seg(u * s, v, 0.03, -0.42, 0.25, -0.85) - 0.015) * 0.8,
        );
      }
      return Math.max(d, fill(ell(u, v, 0, 0, 0.07, 0.45)));
    },
);
