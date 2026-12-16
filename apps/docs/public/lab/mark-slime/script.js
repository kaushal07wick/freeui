mountGhostboardMark(document.querySelector(".mark"), ({ cl }) => (u, v, t) => {
  let f = 0;
  for (let i = 0; i < 4; i++)
    f +=
      0.09 /
      ((u - 0.55 * Math.sin(t * (0.5 + i * 0.17) + i * 2)) ** 2 +
        (v - 0.45 * Math.cos(t * (0.4 + i * 0.13) + i)) ** 2 +
        0.01);
  return cl((f - 1) * 1.2) + (f > 0.6 && f < 1 ? 0.25 : 0);
});
