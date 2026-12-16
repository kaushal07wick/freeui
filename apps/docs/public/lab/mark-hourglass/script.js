mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, rot, poly }) =>
    (u, v, t) => {
      const ph = (t % 7) / 7,
        s = Math.min(1, ph / 0.88),
        [x, y] = rot(u, v, ph > 0.88 ? ((ph - 0.88) / 0.12) * Math.PI : 0);
      const top = poly(x, y, [
          [-0.5, -0.78],
          [0.5, -0.78],
          [0.06, -0.03],
          [-0.06, -0.03],
        ]),
        bot = poly(x, y, [
          [-0.5, 0.78],
          [0.5, 0.78],
          [0.06, 0.03],
          [-0.06, 0.03],
        ]);
      let d =
        Math.max(fill(Math.abs(top) - 0.015), fill(Math.abs(bot) - 0.015)) *
        0.8;
      if (top < 0 && y > -0.03 - (1 - s) * 0.72) d = 0.75;
      if (bot < 0 && y > 0.78 - 0.6 * s * (1 - Math.abs(x) * 1.1)) d = 0.75;
      if (s < 1 && Math.abs(x) < 0.02 && y > -0.03 && y < 0.78) d = 0.6;
      if (Math.abs(y) > 0.78 && Math.abs(y) < 0.88 && Math.abs(x) < 0.6) d = 1;
      return d;
    },
);
