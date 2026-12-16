const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ease = (t) => 1 - Math.pow(1 - t, 3);
function count(el, to, fmt, dur = 1100, pre = "") {
  const t0 = performance.now();
  const f = (n) => {
    const p = reduce ? 1 : Math.min(1, (n - t0) / dur);
    el.textContent = pre + fmt(to * ease(p));
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
const comma = (v) => Math.round(v).toLocaleString("en-US");

const c = {
  total: 106000,
  delta: 34002,
  start: 2,
  peakWord: "Peak",
  fmt: (v) => Math.round(v / 1000) + "k",
  day: (v) => (v / 1000).toFixed(1) + "k",
  vals: [3, 2.6, 3.2, 5.4, 3.6, 7.8, 5.6, 13, 8.2, 5.2, 7.6, 3.1, 5.4, 2.8, 3],
};
const card = document.querySelector(".kpi");
const box = card.querySelector(".dots"),
  pill = box.querySelector(".pill");
let cols = [],
  peak = 0,
  act = 0,
  vals = [];
function build() {
  const sum = c.vals.reduce((a, b) => a + b, 0);
  vals = c.vals.map((v) => (v / sum) * c.total);
  const mx = Math.max(...vals);
  peak = vals.indexOf(mx);
  box.classList.remove("ready");
  box.querySelectorAll(".col").forEach((n) => n.remove());
  cols = vals.map((v, i) => {
    const col = document.createElement("div");
    col.className = "col";
    const n = Math.max(1, Math.round((v / mx) * 5));
    for (let k = 0; k < n; k++) {
      const d = document.createElement("i");
      d.className = "dot";
      d.style.transitionDelay = reduce
        ? "0s"
        : i * 0.035 + k * 0.06 + 0.25 + "s";
      col.appendChild(d);
    }
    col.addEventListener("pointerenter", () => set(i));
    box.appendChild(col);
    return col;
  });
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      box.classList.add("ready");
      setTimeout(
        () =>
          cols.forEach((col) =>
            col
              .querySelectorAll(".dot")
              .forEach((d) => (d.style.transitionDelay = "0s")),
          ),
        1400,
      );
    }),
  );
  count(card.querySelector(".big"), c.total, c.fmt);
  count(card.querySelector(".vs b"), c.delta, comma, 1100, "+");
  set(peak);
}
function set(i) {
  act = i;
  cols.forEach((col, j) => col.classList.toggle("on", j === i));
  const day = DAYS[(c.start + i) % 7];
  pill.innerHTML =
    i === peak
      ? `${c.peakWord}: <b>${day}</b>`
      : `${day}: <b>${c.day(vals[i])}</b>`;
  requestAnimationFrame(() => {
    const col = cols[i],
      br = box.getBoundingClientRect(),
      r = col.getBoundingClientRect();
    pill.style.left = r.left - br.left + r.width / 2 + "px";
    pill.style.top = r.top - br.top - 8 + "px";
  });
}
box.addEventListener("pointerleave", () => set(peak));
box.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") set(Math.min(cols.length - 1, act + 1));
  else if (e.key === "ArrowLeft") set(Math.max(0, act - 1));
  else return;
  e.preventDefault();
});
new ResizeObserver(() => set(act)).observe(box);

build();
const more = document.querySelector(".more");
const menu = document.querySelector(".menu");
function setMenu(open) {
  menu.hidden = !open;
  menu.classList.toggle("open", open);
  more.setAttribute("aria-expanded", String(open));
}
more.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (event) => {
  const action = event.target.closest("button")?.dataset.a;
  if (!action) return;
  if (action === "shuffle") {
    c.vals = c.vals.map((v) => Math.max(1.5, v * (0.6 + Math.random() * 0.8)));
    c.total = Math.round(c.total * (0.85 + Math.random() * 0.3));
    c.delta = Math.round(c.delta * (0.7 + Math.random() * 0.6));
  }
  build();
  setMenu(false);
  more.focus();
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !more.contains(event.target))
    setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    more.focus();
  }
});
setMenu(false);
