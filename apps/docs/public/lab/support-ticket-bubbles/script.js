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
const later = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));
const C = {
  G: "var(--G)",
  P: "var(--P)",
  R: "var(--R)",
  Y: "var(--Y)",
  B: "var(--B)",
};

const sup = document.getElementById("sup"),
  bub = sup.querySelector(".bub"),
  tiles = sup.querySelector(".tiles");
const statuses = [
  ["Y", 549, 140, 134, 72, "Incoming", 102, 62],
  ["G", 187, 229, 92, 47, "Answered", 272, 42],
  ["B", 72, 217, 176, 33, "Relaying", 265, 212],
  ["R", 163, 95, 206, 49, "Logged", 48, 166, 1],
  ["P", 89, 164, 225, 31, "On hold", 201, 262, 1],
];
bub.innerHTML =
  statuses
    .map(
      ([c, , x, y, r, label, , , w], i) =>
        `<div class="bb${w ? " w" : ""}${c === "P" ? " str" : ""}" data-status="${label}" style="--c:${C[c]};left:${x - r}px;top:${y - r - 20}px;width:${r * 2}px;height:${r * 2}px;font-size:${Math.max(18, r * 0.5)}px;transition-delay:${reduce ? 0 : 0.15 + i * 0.09}s"><span style="--d:${2.4 + i * 0.45}s">0</span></div>`,
    )
    .join("") +
  statuses
    .map(
      ([c, , , , , l, lx, ly], i) =>
        `<div class="lb" style="--c:${C[c]};left:${lx}px;top:${ly - 20}px;transition-delay:${reduce ? 0 : 0.6 + i * 0.07}s">${l}</div>`,
    )
    .join("");
tiles.innerHTML = statuses
  .map(
    ([color, , , , , label]) =>
      `<div class="tl" tabindex="0" data-status="${label}" style="--c:${C[color]}"><small>${label}</small><b><span>0</span> (<span>0</span>%)</b><s><i class="${color === "P" ? "str" : ""}"></i></s></div>`,
  )
  .join("");

const bubbles = bub.querySelectorAll(".bb");
function drawSup(seed) {
  const values = statuses.map(([, initial], index) =>
    Math.round(vary(initial, seed, index, 0.25)),
  );
  const total = values.reduce((sum, value) => sum + value, 0);
  values.forEach((value, index) => {
    const share = (value / total) * 100;
    const tile = tiles.children[index];
    const [amount, percentage] = tile.querySelectorAll("span");
    count(bubbles[index].querySelector("span"), value, Math.round, 1100);
    count(amount, value, Math.round);
    count(percentage, share, (n) => n.toFixed(1));
    tile.querySelector("i").style.width = share + "%";
  });
  later(() => bub.classList.add("ready"));
}
function highlight(target) {
  const status = target?.closest("[data-status]")?.dataset.status;
  bub.classList.toggle("dim", Boolean(status));
  sup
    .querySelectorAll("[data-status]")
    .forEach((el) => el.classList.toggle("hot", el.dataset.status === status));
}
sup.addEventListener("pointerover", (event) => highlight(event.target));
sup.addEventListener("pointerleave", () => highlight(document.activeElement));
sup.addEventListener("focusin", (event) => highlight(event.target));
sup.addEventListener("focusout", (event) => highlight(event.relatedTarget));

const period = document.querySelector(".period select");
period.addEventListener("change", () => drawSup(period.selectedIndex));
requestAnimationFrame(() => drawSup(0));
