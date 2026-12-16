mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, circ, ell, poly }) =>
    (u, v, t) => {
      const body = Math.min(
        ell(u, v, 0, 0.1, 0.7, 0.8),
        poly(u, v, [
          [-0.6, -0.45],
          [-0.55, -0.9],
          [-0.25, -0.6],
        ]),
        poly(u, v, [
          [0.6, -0.45],
          [0.55, -0.9],
          [0.25, -0.6],
        ]),
      );
      let d = Math.max(fill(body) * 0.3, fill(Math.abs(body) - 0.02) * 0.9);
      const bl = t % 3.7 < 0.18,
        look = 0.06 * Math.sin(t * 0.7);
      for (const sx of [-0.28, 0.28]) {
        const e = circ(u, v, sx, -0.25, 0.24);
        if (e < 0)
          d = bl
            ? Math.abs(v + 0.25) < 0.03
              ? 1
              : 0.2
            : circ(u, v, sx + look, -0.25, 0.1) < 0
              ? 1
              : 0.15;
        d = Math.max(d, fill(Math.abs(e) - 0.02) * 0.9);
      }
      if (
        poly(u, v, [
          [-0.07, -0.05],
          [0.07, -0.05],
          [0, 0.12],
        ]) < 0
      )
        d = 1;
      for (let k = 0; k < 3; k++)
        if (
          Math.abs(v - 0.3 - k * 0.15 - Math.abs(u) * 0.3) < 0.02 &&
          Math.abs(u) < 0.3
        )
          d = 0.8;
      return d;
    },
);
