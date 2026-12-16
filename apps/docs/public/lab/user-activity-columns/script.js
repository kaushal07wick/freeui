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

const act = document.getElementById("act"),
  ua = act.querySelector(".ua"),
  cols = act.querySelector(".cols"),
  tip = act.querySelector(".tipx"),
  lg = act.querySelector(".lg");
const UA = [
  ["Jan", "G", "Team", 9.6],
  ["Feb", "R", "Lead", 9.0],
  ["March", "P", "Loyal", 10.0],
  ["May", "Y", "Active", 8.4],
  ["Jun", "B", "Partner", 9.6],
];
const TOP = 24,
  ZERO = 214;
const yOf = (v) => TOP + (1 - v / 10) * (ZERO - TOP);
cols.insertAdjacentHTML(
  "beforeend",
  UA.map(
    ([m, c, s], i) =>
      `<div class="uc" tabindex="0" role="img" data-s="${s}" style="--c:${C[c]}"><i class="cap" style="bottom:calc(100% - 138px)"></i><i class="up gloss${c === "P" ? " str" : ""}"></i><i class="gh${c === "P" ? " str" : ""}"></i><em>${m}</em></div>`,
  ).join(""),
);
lg.innerHTML = [
  ["Loyal", "P"],
  ["Active", "Y"],
  ["Team", "G"],
  ["Partner", "B"],
  ["Lead", "R"],
]
  .map(
    ([l, c]) =>
      `<span data-s="${l}" style="--c:${C[c]}"><i class="${c === "P" ? "str" : ""}"></i>${l}</span>`,
  )
  .join("");
let uaVals = [];
function drawAct(seed) {
  uaVals = UA.map(([, , , v], i) =>
    Math.min(10.4, +vary(v, seed, i, 0.18).toFixed(1)),
  );
  [...cols.querySelectorAll(".uc")].forEach((u, i) => {
    u.setAttribute("aria-label", `${UA[i][0]} · ${UA[i][2]} · ${uaVals[i].toFixed(1)}k`);
    const h = 138 - yOf(uaVals[i]);
    setTimeout(
      () => {
        u.querySelector(".up").style.height = h + "px";
        const cp = u.querySelector(".cap");
        cp.style.bottom = `calc(100% - 138px + ${h + 7}px)`;
        cp.style.opacity = 1;
      },
      reduce ? 0 : 200 + i * 100,
    );
  });
}
function showColumn(u) {
  if (!u) {
    tip.classList.remove("show");
    return;
  }
  const i = [...cols.querySelectorAll(".uc")].indexOf(u);
  const r = u.getBoundingClientRect(),
    br = ua.getBoundingClientRect();
  tip.textContent = u.getAttribute("aria-label");
  tip.style.left = r.left - br.left + r.width / 2 + "px";
  tip.style.top = yOf(uaVals[i]) - 22 + "px";
  tip.classList.add("show");
}
cols.addEventListener("pointerover", e => showColumn(e.target.closest(".uc")));
cols.addEventListener("pointerleave", () => showColumn(cols.querySelector(".uc:focus")));
cols.addEventListener("focusin", e => showColumn(e.target.closest(".uc")));
cols.addEventListener("focusout", () => showColumn(null));
cols.addEventListener("keydown", e => {
  if (e.key === "Escape") showColumn(null);
});
lg.addEventListener("pointerover", (e) => {
  const s = e.target.closest("span");
  ua.classList.toggle("f", !!s);
  cols
    .querySelectorAll(".uc")
    .forEach((u) =>
      u.classList.toggle("hot", !!s && u.dataset.s === s.dataset.s),
    );
});
lg.addEventListener("pointerleave", () => ua.classList.remove("f"));

const period = document.querySelector(".period select");
period.addEventListener("change", () => drawAct(period.selectedIndex));
requestAnimationFrame(() => drawAct(0));
