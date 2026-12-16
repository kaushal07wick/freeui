mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, circ }) =>
    (u, v, t) => {
      let d = 0,
        top = 9;
      for (let k = 0; k < 4; k++) {
        const w =
          -0.2 +
          k * 0.28 +
          0.1 * Math.sin(u * (3 + k) + t * (1.2 + k * 0.3) + k) +
          0.05 * Math.sin(u * 7 - t * 2);
        if (k === 0) top = w;
        if (v > w) d = Math.max(d, 0.15 + k * 0.12);
        d = Math.max(d, fill(Math.abs(v - w) - 0.012, 0.04) * (0.9 - k * 0.1));
      }
      return v < top
        ? Math.max(d, fill(circ(u, v, 0.55, -0.55, 0.22)) * 0.6)
        : d;
    },
);
