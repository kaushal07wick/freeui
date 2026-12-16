mountGhostboardMark(
  document.querySelector(".mark"),
  ({ cl, fill, circ, seg, stars }) =>
    (u, v, t) => {
      let d = stars(u, v, t, 14, 1);
      const p = ((t * 0.35) % 1.6) - 0.3,
        hx = -1 + p * 1.8,
        hy = -0.6 + p * 0.9,
        tx = hx - 0.9,
        ty = hy - 0.45;
      const along = cl(
        ((u - tx) * (hx - tx) + (v - ty) * (hy - ty)) /
          ((hx - tx) ** 2 + (hy - ty) ** 2),
      );
      return Math.max(
        d,
        fill(seg(u, v, tx, ty, hx, hy) - 0.13 * along, 0.08) *
          along *
          along *
          0.9,
        fill(circ(u, v, hx, hy, 0.1), 0.08),
      );
    },
);
