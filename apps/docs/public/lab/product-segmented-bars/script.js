const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rnd = (seed, i) => {
  const x = Math.sin(seed * 91.7 + i * 13.3) * 43758.5;
  return x - Math.floor(x);
};
const vary = (v, seed, i, amt = 0.35) =>
  seed ? v * (1 - amt + rnd(seed, i) * amt * 2) : v;
const C = {
  G: "var(--G)",
  P: "var(--P)",
  R: "var(--R)",
  Y: "var(--Y)",
  B: "var(--B)",
};

const pp = document.querySelector("#prod .pp");
const PR = [
  ["Gross", "Y", [14, 18], 46, (v) => "$" + (v / 1000).toFixed(3), 8450, 1],
  [
    "Seats",
    "R",
    [6, 8],
    37,
    (v) => Math.round(v).toLocaleString("en-US") + " seats",
    2250,
  ],
  ["Occupancy", "G", [20, 32], 48, (v) => "+" + v.toFixed(1) + "%", 56.7],
  ["Avg. ticket", "P", [16, 22], 74, (v) => "$" + Math.round(v) + " / seat", 57],
  [
    "Concessions",
    "B",
    [18],
    41,
    (v) => "+$" + Math.round(v).toLocaleString("en-US"),
    7580,
  ],
];
pp.innerHTML = PR.map(
  ([n, c, sm, , , , dark]) =>
    `<div class="pr" style="--c:${C[c]}"><span>${n}</span><div class="trk">${sm.map(() => `<i class="seg${c === "P" ? " str" : ""}"></i>`).join("")}<i class="seg main${c === "P" ? " str" : ""}"><b style="${dark ? "color:#3b2c00" : ""}"></b></i></div></div>`,
).join("");
function drawProd(seed) {
  [...pp.children].forEach((r, i) => {
    const [, , sm, w, fmt, val] = PR[i],
      segs = r.querySelectorAll(".seg");
    segs.forEach((s, k) => {
      setTimeout(
        () => {
          if (k < sm.length) s.style.width = sm[k] + "px";
          else s.style.width = Math.min(88, vary(w, seed, i, 0.3)) + "%";
        },
        reduce ? 0 : i * 90 + k * 60,
      );
    });
    const b = r.querySelector("b"),
      v = vary(val, seed, i, 0.3);
    b.textContent = fmt(v);
    setTimeout(() => r.classList.add("ready"), reduce ? 0 : 300);
  });
}

const period = document.querySelector(".period select");
period.addEventListener("change", () => drawProd(period.selectedIndex));
requestAnimationFrame(() => drawProd(0));
