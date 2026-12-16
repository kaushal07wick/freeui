mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, ell, seg, poly }) =>
    (u, v, t) => {
      const tw = t % 3.4 < 0.25 ? 0.12 : 0;
      const sd = Math.min(
        ell(u, v, 0, 0.1, 0.62, 0.52),
        poly(u, v, [
          [-0.55, -0.05],
          [-0.5 - tw, -0.7],
          [-0.15, -0.32],
        ]),
        poly(u, v, [
          [0.55, -0.05],
          [0.5, -0.7],
          [0.15, -0.32],
        ]),
      );
      let d = Math.max(fill(sd) * 0.5, fill(Math.abs(sd) - 0.02) * 0.95);
      const bl = t % 4.1 < 0.15 ? 0.1 : 1;
      for (const sx of [-0.25, 0.25])
        if (ell(u, v, sx, 0.02, 0.11, 0.13 * bl) < 0)
          d = Math.abs(u - sx - 0.04 * Math.sin(t)) < 0.025 ? 0.05 : 1;
      if (
        poly(u, v, [
          [-0.06, 0.22],
          [0.06, 0.22],
          [0, 0.29],
        ]) < 0
      )
        d = 1;
      for (const s of [-1, 1])
        for (const k of [-0.05, 0.05])
          d = Math.max(
            d,
            fill(seg(u, v, s * 0.2, 0.3, s * 0.85, 0.3 + k * 3) - 0.008, 0.03) *
              0.7,
          );
      return d;
    },
);
