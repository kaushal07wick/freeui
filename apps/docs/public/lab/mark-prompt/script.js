mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, hash, seg }) =>
    (u, v, t) => {
      const cx = -0.75 + 1.3 * (0.5 - 0.5 * Math.cos(t * 0.6));
      let d = Math.max(
        fill(seg(u, v, -1.05, -0.15, -0.9, 0) - 0.03),
        fill(seg(u, v, -0.9, 0, -1.05, 0.15) - 0.03),
      );
      if (u > -0.75 && u < cx && Math.abs(v) < 0.16)
        d = 0.25 + 0.3 * hash(Math.floor(u * 12), Math.floor(v * 6));
      if (t % 1 < 0.55 && u > cx && u < cx + 0.18 && Math.abs(v) < 0.22) d = 1;
      return d;
    },
);
