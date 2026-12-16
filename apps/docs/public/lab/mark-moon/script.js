mountGhostboardMark(
  document.querySelector(".mark"),
  ({ circ, stars }) =>
    (u, v, t) => {
      let d = stars(u, v, t, 16, 7);
      if (circ(u, v, 0, 0, 0.68) < 0) {
        let k = circ(u, v, 1.5 * Math.cos(t * 0.45), 0, 0.68) < 0 ? 0.08 : 0.85;
        if (
          k > 0.5 &&
          (circ(u, v, -0.2, -0.15, 0.14) < 0 ||
            circ(u, v, 0.22, 0.25, 0.1) < 0 ||
            circ(u, v, 0.1, -0.35, 0.07) < 0)
        )
          k = 0.55;
        d = k;
      }
      return d;
    },
);
