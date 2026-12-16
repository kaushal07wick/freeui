const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const T = [
  {
    n: "Picture edit",
    p: 87,
    c: 205,
    c1: "#ff4a8f",
    c2: "#f5216e",
    x: 5.6,
    w: 36.6,
    top: 230,
    fill: 0.78,
    ic: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M4 4.5h8M4 8h8M4 11.5h5"/></svg>',
    r: "8px",
  },
  {
    n: "Sound mix",
    p: 36,
    c: 106,
    c1: "#3d74ff",
    c2: "#1f55f2",
    x: 25.3,
    w: 32.2,
    top: 360,
    fill: 0.46,
    ic: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 2.5l3 3-7.5 7.5H3v-3z"/><path d="M9 4l3 3"/></svg>',
    r: "50%",
  },
  {
    n: "Color grade",
    p: 78,
    c: 168,
    c1: "#2bcc5a",
    c2: "#14ac3e",
    x: 57.5,
    w: 37,
    top: 306,
    fill: 0.64,
    ic: "AB",
    r: "50%",
  },
];
const tp = document.getElementById("tp"),
  lgd = document.getElementById("lgd"),
  ttp = document.getElementById("ttp"),
  avg = document.getElementById("avg"),
  avgL = document.getElementById("avgL");
const ease = (t) => 1 - Math.pow(1 - t, 3);
function count(el, to, suf, dur = 1000) {
  const from = +el.dataset.v || 0,
    t0 = performance.now();
  el.dataset.v = to;
  const f = (n) => {
    const p = reduce ? 1 : Math.max(0, Math.min(1, (n - t0) / dur));
    el.textContent = Math.round(from + (to - from) * ease(p)) + suf;
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
lgd.innerHTML = T.map(
  (t, i) =>
    `<div class="li" tabindex="0" data-i="${i}" style="--c:${t.c2}"><p><span class="ic" style="border-radius:${t.r}">${t.ic}</span>${t.n}</p><b>0%</b></div>`,
).join("");
tp.insertAdjacentHTML(
  "beforeend",
  T.map(
    (t, i) =>
      `<div class="blk" data-i="${i}" style="--c1:${t.c1};--c2:${t.c2};left:${t.x}%;width:${t.w}%;top:${t.top}px;z-index:${i + 1};transition-delay:${reduce ? 0 : 0.15 + i * 0.12}s"><em>0</em><div class="in"></div></div>`,
  ).join(""),
);
const blks = [...tp.querySelectorAll(".blk")],
  lis = [...lgd.children];
function intro() {
  tp.classList.remove("ready");
  blks.forEach((b) => (b.querySelector(".in").style.height = "0"));
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      tp.classList.add("ready");
      blks.forEach((b, i) => {
        const h = b.offsetHeight - 30 - 38 - 8;
        setTimeout(
          () => {
            b.querySelector(".in").style.height = h * T[i].fill + "px";
            b.style.transitionDelay = "0s";
          },
          reduce ? 0 : 700 + i * 120,
        );
        count(b.querySelector("em"), T[i].c, "", 1200);
      });
      lis.forEach((l, i) => count(l.querySelector("b"), T[i].p, "%", 1100));
      count(avg, 70, "%", 1200);
    }),
  );
}
function highlightTask(i) {
  const on = i != null;
  tp.classList.toggle("f", on);
  lgd.classList.toggle("f", on);
  blks.forEach((b, j) => b.classList.toggle("on", j === i));
  lis.forEach((l, j) => l.classList.toggle("on", j === i));
  if (on) {
    const t = T[i],
      b = blks[i];
    count(avg, t.p, "%", 450);
    avgL.textContent = t.n + " progress";
    ttp.textContent = `${t.n} · ${t.c} tasks · ${t.p}%`;
    ttp.style.left = b.offsetLeft + b.offsetWidth / 2 + "px";
    ttp.style.top = t.top + 62 + "px";
    ttp.classList.add("show");
  } else {
    count(avg, 70, "%", 450);
    avgL.textContent = "Average cut progress";
    ttp.classList.remove("show");
  }
}
tp.addEventListener("pointerover", (e) => {
  const el = e.target.closest(".blk,.li");
  highlightTask(el ? +el.dataset.i : null);
});
tp.addEventListener("pointerleave", () => highlightTask(null));
lgd.addEventListener("focusin", (e) =>
  highlightTask(Number(e.target.closest(".li").dataset.i)),
);
lgd.addEventListener("focusout", () => highlightTask(null));
tp.addEventListener("dblclick", intro);
tp.querySelector(".replay").addEventListener("click", intro);
intro();
