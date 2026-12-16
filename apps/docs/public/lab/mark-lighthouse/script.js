mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, poly }) =>
    (u, v, t) => {
      let d = 0;
      const c = Math.cos(t * 0.9),
        dx = u,
        ly = -0.45;
      if (
        Math.sign(dx) === Math.sign(c) &&
        Math.abs(v - ly) < 0.05 + 0.15 * Math.abs(dx) &&
        Math.abs(dx) < 1.3 * Math.abs(c)
      )
        d = (1 - Math.abs(dx) / 1.3) * Math.abs(c) * 0.7;
      const tw = poly(u, v, [
        [-0.12, -0.35],
        [0.12, -0.35],
        [0.22, 0.65],
        [-0.22, 0.65],
      ]);
      if (tw < 0) d = Math.floor((v + 0.35) * 5) % 2 ? 0.35 : 0.9;
      if (Math.abs(u) < 0.1 && v > -0.55 && v < -0.35) d = 1;
      if (
        poly(u, v, [
          [-0.16, -0.55],
          [0.16, -0.55],
          [0, -0.72],
        ]) < 0
      )
        d = 0.8;
      const sea = 0.65 + 0.04 * Math.sin(u * 6 + t * 2);
      if (v > sea) d = 0.2;
      d = Math.max(d, fill(Math.abs(v - sea) - 0.012, 0.04) * 0.7);
      return d;
    },
);
