const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const rnd = (seed, i) => {
  const x = Math.sin(seed * 91.7 + i * 13.3) * 43758.5;
  return x - Math.floor(x);
};
const vary = (v, seed, i, amt = 0.35) =>
  seed ? v * (1 - amt + rnd(seed, i) * amt * 2) : v;
function count(el, to, fmt, dur = 1000) {
  const from = +el.dataset.v || 0,
    t0 = performance.now();
  el.dataset.v = to;
  const f = (n) => {
    const p = reduce ? 1 : Math.min(1, (n - t0) / dur);
    el.textContent = fmt(from + (to - from) * ease(p));
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
const C = {
  G: "var(--G)",
  P: "var(--P)",
  R: "var(--R)",
  Y: "var(--Y)",
  B: "var(--B)",
};

const conv = document.getElementById("conv"),
  cbars = conv.querySelector(".cbars"),
  kp = conv.querySelector(".kp"),
  stg = [...conv.querySelectorAll(".stg span")];
const CB = [
    ["G", 3.0],
    ["P", 8.2],
    ["R", 3.6],
    ["Y", 4.8],
  ],
  KP = [
    [2.2, 1],
    [4.6, 1],
    [6.5, 0],
  ];
cbars.innerHTML = CB.map(
  ([c], i) =>
    `<div class="cb" tabindex="0" role="img" style="--c:${C[c]}" data-i="${i}"><em>0%</em><i class="gloss${c === "P" ? " str" : ""}"></i></div>`,
).join("");
kp.innerHTML = KP.map(
  ([, u]) =>
    `<div class="${u ? "ku" : "kd"}"><small>$</small><span>0</span>%</div>`,
).join("");
const fmtC = (v) => v.toFixed(1).replace(".", ",");
function drawConv(seed) {
  const vals = CB.map(([, v], i) => +vary(v, seed, i).toFixed(1)),
    mx = Math.max(...vals, 8.2);
  [...cbars.children].forEach((b, i) => {
    b.setAttribute("aria-label", `${stg[i].textContent}: ${fmtC(vals[i])}%`);
    b.querySelector("i").style.height = (vals[i] / mx) * 168 + "px";
    count(
      b.querySelector("em"),
      vals[i],
      (v) => v.toFixed(1).replace(".", ",") + "%",
    );
  });
  [...kp.children].forEach((d, i) => {
    const v = +vary(KP[i][0], seed, i + 7).toFixed(1);
    d.className = (seed ? rnd(seed, i + 3) > 0.35 : KP[i][1]) ? "ku" : "kd";
    count(d.querySelector("span"), v, fmtC);
  });
}
function highlightStage(bar) {
  stg.forEach((stage, i) => stage.classList.toggle("on", Boolean(bar && +bar.dataset.i === i)));
}
cbars.addEventListener("pointerover", e => highlightStage(e.target.closest(".cb")));
cbars.addEventListener("pointerleave", () => highlightStage(cbars.querySelector(".cb:focus")));
cbars.addEventListener("focusin", e => highlightStage(e.target.closest(".cb")));
cbars.addEventListener("focusout", () => highlightStage(null));

const period = document.querySelector(".period select");
period.addEventListener("change", () => drawConv(period.selectedIndex));
requestAnimationFrame(() => drawConv(0));
