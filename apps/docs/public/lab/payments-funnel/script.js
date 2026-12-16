const D = [
  ["Film listings viewed", 65.2],
  ["Showtimes chosen", 54.8],
  ["Seats selected", 48.6],
  ["Tickets reserved", 38.3],
  ["Tickets scanned", 32.9],
];
const H = 426,
  Y70 = 62,
  K = 5.4,
  G = 96,
  R = 32,
  NS = "http://www.w3.org/2000/svg";
const $ = (s) => document.getElementById(s);
const svg = $("svg"),
  plot = $("plot"),
  hl = $("hl"),
  tip = $("tip"),
  heads = $("heads"),
  glow = $("glow"),
  inp = $("inp"),
  card = $("card");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let pinned = 2,
  active = 2,
  hovering = false,
  mx = 0,
  pct = false,
  W = 0,
  colW = 0;
let tipX = 0,
  tipY = 0,
  firstTip = true;
const cur = D.map(() => 0),
  tweens = [];
const mk = (t, a, p) => {
  const e = document.createElementNS(NS, t);
  for (const k in a) e.setAttribute(k, a[k]);
  if (p) p.appendChild(e);
  return e;
};
const yv = (v) => Y70 + (70 - v) * K;
const fmt = (v) => v.toFixed(1) + "k";

svg.innerHTML = `<defs>
<pattern id="st" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="var(--gap)"/><rect width="5.6" height="9" fill="#2c48ec"/>${reduce ? "" : '<animate attributeName="x" values="0;9" dur="2.6s" repeatCount="indefinite"/>'}</pattern>
<linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".92"/><stop offset=".75" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
<mask id="fade" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#fg)"/></mask>
<linearGradient id="sol" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#3f63ff"/><stop offset=".45" stop-color="#2238f2"/><stop offset="1" stop-color="#2a14c2"/></linearGradient>
<radialGradient id="sheen" cx=".25" cy="0" r="1"><stop offset="0" stop-color="#9fb6ff" stop-opacity=".55"/><stop offset=".5" stop-color="#5d7bff" stop-opacity=".12"/><stop offset="1" stop-color="#1a10a0" stop-opacity="0"/></radialGradient>
<linearGradient id="con" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f93f2" stop-opacity=".62"/><stop offset=".55" stop-color="#a9b7f7" stop-opacity=".3"/><stop offset="1" stop-color="#c9d3fb" stop-opacity=".04"/></linearGradient>
<linearGradient id="conS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3fd8" stop-opacity=".18"/><stop offset="1" stop-color="#2a3fd8" stop-opacity="0"/></linearGradient>
<linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ea6ff"/><stop offset="1" stop-color="#2f4cf0"/></linearGradient>
<filter id="hs" x="-50%" y="-100%" width="200%" height="300%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#2b47f0" flood-opacity=".35"/></filter>
<filter id="bg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>`;
const gDiv = mk("g", {}, svg),
  gLab = mk("g", {}, svg),
  gCon = mk("g", {}, svg),
  gBar = mk("g", {}, svg),
  gHan = mk("g", {}, svg);
const divs = [...Array(6)].map(() =>
  mk("line", { stroke: "var(--line)", "stroke-width": 1 }, gDiv),
);
[70, 60, 50, 40, 30].forEach((v) => {
  const t = mk("text", { class: "ylab", x: 38, y: yv(v) + 4.5 }, gLab);
  t.textContent = v + "k";
});
const cons = [...Array(4)].map(() => {
  const g = mk("g", {}, gCon);
  return [
    mk("path", { fill: "url(#con)" }, g),
    mk("path", { fill: "url(#conS)" }, g),
  ];
});
const bars = D.map((d, i) => {
  const g = mk("g", { class: "bar" }, gBar);
  const glowR = mk(
    "rect",
    { fill: "#3550ff", opacity: 0, filter: "url(#bg)", class: "solid" },
    g,
  );
  const stripe = mk(
    "rect",
    { fill: "url(#st)", mask: "url(#fade)", class: "stripe" },
    g,
  );
  const solid = mk(
    "rect",
    { fill: "url(#sol)", class: "solid", opacity: 0 },
    g,
  );
  const sheen = mk(
    "rect",
    { fill: "url(#sheen)", class: "solid", opacity: 0 },
    g,
  );
  const cap = mk(
    "rect",
    { fill: "#2238e0", height: 1.5, class: "cap", opacity: 0.55 },
    g,
  );
  const h = mk(
    "rect",
    {
      class: "handle",
      width: 30,
      height: 7,
      rx: 3.5,
      fill: "url(#hg)",
      filter: "url(#hs)",
      opacity: 0,
    },
    gHan,
  );
  const hh = mk(
    "rect",
    {
      class: "handle",
      width: 20,
      height: 1.4,
      rx: 0.7,
      fill: "#fff",
      opacity: 0,
    },
    gHan,
  );
  return { glowR, stripe, solid, sheen, cap, h, hh };
});
heads.innerHTML = D.map(
  (d) => `<div class="hd"><span>${d[0]}</span><b>0.0k</b></div>`,
).join("");
const hds = [...heads.children];

function tipHTML(i) {
  const v = D[i][1],
    p = i ? D[i - 1][1] : v;
  const c = Math.round((v / p) * 100);
  return `<span><b>${fmt(v)}</b> reservations</span><i></i><span>Conversion: <b>${c}%</b></span><i></i><span>Drop-off: <b>${c === 100 ? "0" : "-" + (100 - c)}%</b></span>`;
}

const low = (s) => s.split(" ")[0].toLowerCase();
function setPrompt(i, pop) {
  const lead = i
    ? `I want to know what caused the drop-off from ${low(D[i - 1][0])} to `
    : `I want to know what drove `;
  inp.innerHTML = "";
  inp.append(document.createTextNode(lead));
  const c = document.createElement("span");
  c.className = "chip" + (pop ? " pop" : "");
  c.contentEditable = "false";
  c.textContent = "/" + D[i][0].toLowerCase();
  const k = document.createElement("span");
  k.className = "caret";
  k.contentEditable = "false";
  inp.append(c, document.createTextNode(" "), k);
}

function setActive(i) {
  scheduleDraw();
  if (i === active && hl.style.opacity === "1") return;
  active = i;
  hds.forEach((h, j) => h.classList.toggle("on", j === i));
  bars.forEach((b, j) => {
    const on = j === i;
    b.solid.setAttribute("opacity", on ? 1 : 0);
    b.sheen.setAttribute("opacity", on ? 1 : 0);
    b.glowR.setAttribute("opacity", on ? 0.35 : 0);
    b.stripe.setAttribute("opacity", on ? 0 : 1);
    b.cap.setAttribute("opacity", on ? 0 : 0.55);
  });
  tip.innerHTML = tipHTML(i);
  hl.style.opacity = 1;
}

function tween(i, to, delay, dur) {
  tweens.push({ i, from: cur[i], to, t0: performance.now() + delay, dur });
}
function intro() {
  scheduleDraw();
  tweens.length = 0;
  D.forEach((d, i) => {
    cur[i] = 0;
    tween(i, d[1], reduce ? 0 : 160 + i * 110, reduce ? 1 : 1050);
  });
}
const ease = (t) => 1 - Math.pow(1 - t, 4);

let pendingFrame = 0;
function scheduleDraw() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(draw);
}
function draw(now) {
  pendingFrame = 0;
  for (let n = tweens.length - 1; n >= 0; n--) {
    const w = tweens[n],
      p = Math.min(1, Math.max(0, (now - w.t0) / w.dur));
    cur[w.i] = w.from + (w.to - w.from) * ease(p);
    if (p >= 1) tweens.splice(n, 1);
  }
  W = svg.clientWidth;
  colW = (W - G - R) / 5;
  divs.forEach((l, i) => {
    const x = Math.round(G + i * colW) + 0.5;
    l.setAttribute("x1", x);
    l.setAttribute("x2", x);
    l.setAttribute("y1", 0);
    l.setAttribute("y2", H);
  });
  const geo = D.map((d, i) => {
    const x0 = G + i * colW,
      x1 = i < 4 ? x0 + colW - 25 : x0 + colW,
      y = Math.min(H, yv(cur[i]));
    return { x0, x1, y };
  });
  geo.forEach((g, i) => {
    const b = bars[i],
      w = g.x1 - g.x0,
      h = H - g.y;
    for (const r of [b.stripe, b.solid, b.sheen]) {
      r.setAttribute("x", g.x0);
      r.setAttribute("y", g.y);
      r.setAttribute("width", w);
      r.setAttribute("height", Math.max(0, h));
    }
    b.glowR.setAttribute("x", g.x0 + 12);
    b.glowR.setAttribute("y", g.y + 18);
    b.glowR.setAttribute("width", Math.max(0, w - 24));
    b.glowR.setAttribute("height", Math.max(0, h - 18));
    b.cap.setAttribute("x", g.x0);
    b.cap.setAttribute("y", g.y);
    b.cap.setAttribute("width", w);
    const cx = (g.x0 + g.x1) / 2,
      prog = Math.max(0, Math.min(1, (cur[i] / D[i][1] - 0.9) / 0.1)),
      hy = g.y - 17 - (1 - prog) * 10;
    const ho = i === active ? 0 : prog;
    b.h.setAttribute("x", cx - 15);
    b.h.setAttribute("y", hy);
    b.h.setAttribute("opacity", ho);
    b.hh.setAttribute("x", cx - 10);
    b.hh.setAttribute("y", hy + 1.3);
    b.hh.setAttribute("opacity", ho * 0.7);
    hds[i].querySelector("b").textContent = pct
      ? Math.round((cur[i] / D[0][1]) * 100) + "%"
      : fmt(cur[i]);
  });
  cons.forEach(([p, s], i) => {
    const a = geo[i],
      b = geo[i + 1];
    const d = `M${a.x1 - 0.5},${a.y}L${b.x0 + 0.5},${b.y}L${b.x0 + 0.5},${H}L${a.x1 - 0.5},${H}Z`;
    p.setAttribute("d", d);
    s.setAttribute("d", d);
  });
  hl.style.width = colW + "px";
  hl.style.transform = `translateX(${G + active * colW}px)`;
  glow.style.left = G + (active + 0.5) * colW - 14 + "px";
  // tooltip
  const g = geo[active],
    tw = tip.offsetWidth,
    th = tip.offsetHeight;
  let tx = hovering ? mx + 8 : g.x0 + colW * 0.36,
    ty = g.y - 34 - th / 2;
  tx = Math.max(8, Math.min(W - tw - 8, tx));
  if (firstTip) {
    tipX = tx;
    tipY = ty;
    firstTip = false;
  }
  const k = reduce ? 1 : 0.18;
  tipX += (tx - tipX) * k;
  tipY += (ty - tipY) * k;
  tip.style.transform = `translate(${tipX}px,${tipY}px)`;
  tip.style.opacity = cur[active] > D[active][1] * 0.97 ? 1 : 0;
  if (tweens.length || Math.abs(tx - tipX) > 0.05 || Math.abs(ty - tipY) > 0.05)
    scheduleDraw();
}

const colAt = (x) => Math.max(0, Math.min(4, Math.floor((x - G) / colW)));
plot.addEventListener("pointermove", (e) => {
  const r = plot.getBoundingClientRect(),
    x = e.clientX - r.left;
  if (x < G || x > W - R) {
    leave();
    return;
  }
  hovering = true;
  mx = x;
  setActive(colAt(x));
});
const leave = () => {
  if (!hovering) return;
  hovering = false;
  setActive(pinned);
};
plot.addEventListener("pointerleave", leave);
plot.addEventListener("click", (e) => {
  const r = plot.getBoundingClientRect(),
    x = e.clientX - r.left;
  if (x < G) return;
  const i = colAt(x);
  if (i !== pinned) {
    pinned = i;
    setPrompt(i, true);
  }
  setActive(i);
});
plot.addEventListener("keydown", (e) => {
  let i = pinned;
  if (e.key === "ArrowRight") i = Math.min(4, i + 1);
  else if (e.key === "ArrowLeft") i = Math.max(0, i - 1);
  else return;
  e.preventDefault();
  pinned = i;
  hovering = false;
  setActive(i);
  setPrompt(i, true);
});

// menu
const menu = $("menu"),
  more = $("more");
function setMenu(open) {
  menu.hidden = !open;
  menu.classList.toggle("open", open);
  more.setAttribute("aria-expanded", String(open));
}
more.addEventListener("click", () => setMenu(menu.hidden));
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
menu.addEventListener("click", (e) => {
  const a = e.target.closest("button")?.dataset.a;
  if (!a) return;
  if (a === "replay") intro();
  if (a === "pct") {
    pct = !pct;
    scheduleDraw();
    $("pctS").textContent = pct ? "On" : "Off";
  }
  if (a === "reset") {
    pinned = 2;
    setActive(2);
    setPrompt(2, true);
  }
  setMenu(false);
  more.focus();
});

// panel
const panel = $("panel"),
  chev = $("chev"),
  q = $("q");
chev.addEventListener("click", () => {
  const c = panel.classList.toggle("closed");
  panel.querySelector(".iw").inert = c;
  chev.setAttribute("aria-expanded", !c);
  chev.setAttribute("aria-label", c ? "Expand prompt" : "Collapse prompt");
});
let qT;
inp.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  e.preventDefault();
  const i = pinned,
    v = D[i][1],
    p = i ? D[i - 1][1] : v;
  q.textContent = i
    ? `Exploring ${D[i - 1][0].split(" ")[0]} → ${D[i][0].split(" ")[0]}: −${(p - v).toFixed(1)}k reservations (−${100 - Math.round((v / p) * 100)}%)…`
    : `Exploring ${D[0][0].toLowerCase()}: ${fmt(v)} started this period…`;
  q.classList.add("busy");
  clearTimeout(qT);
  qT = setTimeout(() => {
    q.classList.remove("busy");
    q.textContent = "What would you like to explore next?";
  }, 2600);
});

setActive(2);
setPrompt(2, false);
intro();
new ResizeObserver(scheduleDraw).observe(svg);
