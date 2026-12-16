mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, ell, seg }) =>
    (u, v, t) => {
      const bl = t % 4 < 0.15 ? 0.15 : 1;
      let d = fill(ell(u, v, 0, -0.4, 0.48, 0.45)) * 0.85;
      for (const sx of [-0.18, 0.18])
        if (Math.hypot(u - sx, (v + 0.4) / bl) < 0.08) d = 0;
      for (let i = 0; i < 8; i++) {
        const a = (i - 3.5) / 3.5;
        let px = a * 0.35,
          py = -0.08,
          md = 9;
        for (let s = 1; s <= 8; s++) {
          const q = s / 8,
            nx =
              a * 0.35 + a * q * 0.75 + 0.12 * Math.sin(q * 4 + t * 2 + i) * q,
            ny = -0.08 + q * 0.95;
          md = Math.min(md, seg(u, v, px, py, nx, ny) - 0.07 * (1 - q));
          px = nx;
          py = ny;
        }
        d = Math.max(d, fill(md) * 0.75);
      }
      return d;
    },
);
