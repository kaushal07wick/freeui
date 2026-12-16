mountGhostboardMark(
  document.querySelector(".mark"),
  ({ cl, fill }) =>
    (u, v, t) => {
      const r = Math.hypot(u, v),
        a = Math.atan2(v, u);
      return cl(
        cl(1.05 - r) *
          (0.5 + 0.5 * Math.sin(a * 3 + Math.log(r + 0.05) * 6 - t * 2.5)) +
          fill(r - 0.06),
      );
    },
);
