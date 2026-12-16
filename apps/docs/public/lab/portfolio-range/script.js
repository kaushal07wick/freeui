const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const N = 156,
  MON = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
const TABS = [
  ["1D", "$128,4K", 0.4],
  ["1W", "$127,9K", 1.2],
  ["1M", "$126,1K", 3.8],
  ["3M", "$119,7K", -2.1],
  ["1Y", "$128,4K", 14.6],
  ["All", "$128,4K", 38.2],
];
const $ = (id) => document.getElementById(id);
const svg = $("svg"),
  fig = $("fig"),
  sl = $("sl"),
  selEl = $("sel"),
  h0 = $("h0"),
  h1 = $("h1"),
  t0 = $("t0"),
  t1 = $("t1"),
  th = $("th"),
  mo = $("mo");
const mi = (m) => (m / 11) * (N - 1);
let A = [],
  P = [],
  seed = 4,
  grow = 0,
  g0 = 0;
let sel = [mi(4), mi(7)],
  cur = [...sel],
  hover = -1,
  dirty = true;
function rnd(i) {
  const x = Math.sin(seed * 97.1 + i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
function gen() {
  A = [];
  P = [];
  let n = 0;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    n = n * 0.55 + (rnd(i) - 0.5) * 2.4;
    let a =
      8.2 +
      2.6 * Math.sin(t * 11 + seed) +
      1.6 * Math.sin(t * 29 + seed * 2) +
      t * 3.2 +
      n;
    let p =
      a + 4 + 3.2 * Math.abs(Math.sin(t * 17 + seed)) + rnd(i + 500) * 3.2;
    A.push(Math.max(3.5, a));
    P.push(Math.min(23.5, p));
  }
  if (seed === 4) {
    const s = Math.round(mi(4)),
      e = Math.round(mi(7));
    A[s] = 12.8;
    P[s] = 18.9;
    A[e] = 12.4;
    P[e] = 20.9;
  }
  g0 = performance.now();
  dirty = true;
}
const fmt = (v) => "$" + v.toFixed(1) + "K";
const day = (i) => {
  const d = new Date(2025, 0, 1 + Math.round((i / (N - 1)) * 364));
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};
mo.innerHTML = MON.map((m) => `<span>${m}</span>`).join("");
const mos = [...mo.children];

// tabs
const tabs = $("tabs");
tabs.innerHTML = TABS.map(
  ([k], i) => `<button aria-pressed="${i === 4}">${k}</button>`,
).join("");
function setTab(i) {
  [...tabs.children].forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  seed = i === 4 ? 4 : 11 + i * 7;
  gen();
  count($("big"), TABS[i][1]);
  const c = $("chg");
  c.textContent = Math.abs(TABS[i][2]) + "%";
  c.classList.toggle("dn", TABS[i][2] < 0);
}
tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) setTab([...tabs.children].indexOf(b));
});
function count(el, str) {
  const to = parseFloat(str.replace(/[$K]/g, "").replace(",", ".")),
    t0_ = performance.now();
  const f = (n) => {
    const p = reduce ? 1 : Math.min(1, (n - t0_) / 900),
      v = to * (1 - Math.pow(1 - p, 3));
    el.textContent = "$" + v.toFixed(1).replace(".", ",") + "K";
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

let W = 0,
  H = 0,
  TOP = 58;
const X = (i) => 6 + (i / (N - 1)) * (W - 12);
const iAt = (x) => Math.max(0, Math.min(N - 1, ((x - 6) / (W - 12)) * (N - 1)));
function draw(now) {
  W = fig.clientWidth;
  H = fig.clientHeight;
  grow = reduce ? 1 : Math.min(1, (now - g0) / 1100);
  const Y = (v, i) => {
    const k = Math.max(0, Math.min(1, grow * 1.6 - (i / N) * 0.6));
    const e = 1 - Math.pow(1 - k, 3);
    return H - (v / 24) * (H - TOP) * e;
  };
  const bw = Math.max(1.2, ((W - 12) / (N - 1)) * 0.42);
  const s = cur[0],
    e = cur[1],
    xs = X(s),
    xe = X(e);
  let area = `M${X(0)},${H}`;
  for (let i = 0; i < N; i++)
    area += `L${X(i).toFixed(1)},${Y(A[i], i).toFixed(1)}`;
  area += `L${X(N - 1)},${H}Z`;
  let potL = "",
    actL = "",
    org = "";
  for (let i = 0; i < N; i++) {
    const x = X(i).toFixed(1),
      ya = Y(A[i], i).toFixed(1),
      yp = Y(P[i], i).toFixed(1),
      inR = i >= s - 0.001 && i <= e + 0.001;
    if (!inR) potL += `M${x},${H}V${yp}`;
    else org += `M${x},${ya}V${yp}`;
    actL += `M${x},${H}V${ya}`;
  }
  const si = Math.round(s),
    ei = Math.round(e);
  const mk = (i) => {
    const x = X(i),
      yp = Y(P[i], i),
      ya = Y(A[i], i);
    return `<path d="M${x},${ya}V${yp}" stroke="#f07a2e" stroke-width="2.2"/><path d="M${x - 5},${yp - 8}h10l-5,7z" fill="#f07a2e" stroke="#f07a2e" stroke-width="1.5" stroke-linejoin="round"/>`;
  };
  let hv = "";
  if (hover >= 0) {
    const x = X(hover);
    hv = `<line x1="${x}" x2="${x}" y1="${TOP - 6}" y2="${H}" stroke="light-dark(#8a8f9a,#6b7180)" stroke-dasharray="3 4"/><circle cx="${x}" cy="${Y(P[hover], hover)}" r="4.5" fill="var(--card)" stroke="${hover >= s && hover <= e ? "#f07a2e" : "#8fb1f2"}" stroke-width="2"/><circle cx="${x}" cy="${Y(A[hover], hover)}" r="5" fill="var(--card)" stroke="#2f67f6" stroke-width="2.4"/>`;
  }
  svg.innerHTML = `<defs>
 <linearGradient id="la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ab6f4"/><stop offset="1" stop-color="#cfe0fa" stop-opacity=".9"/></linearGradient>
 <linearGradient id="da" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2556f2"/><stop offset=".6" stop-color="#3f74f6"/><stop offset="1" stop-color="#5f8ff8"/></linearGradient>
 <linearGradient id="og" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f26b1d"/><stop offset="1" stop-color="#f6a06a"/></linearGradient>
 <clipPath id="rc"><rect x="${xs}" y="0" width="${Math.max(0, xe - xs)}" height="${H}"/></clipPath>
 <clipPath id="oc"><rect x="0" y="0" width="${xs}" height="${H}"/><rect x="${xe}" y="0" width="${W - xe}" height="${H}"/></clipPath></defs>
 <path d="${potL}" stroke="light-dark(#d3def6,#2a3550)" stroke-width="${bw}" stroke-linecap="round"/>
 <g clip-path="url(#oc)"><path d="${area}" fill="url(#la)"/><path d="${actL}" stroke="light-dark(#6fa2ee,#4a7fe0)" stroke-opacity=".55" stroke-width="${bw}"/></g>
 <g clip-path="url(#rc)"><path d="${area}" fill="url(#da)"/><path d="${actL}" stroke="#fff" stroke-opacity=".12" stroke-width="${bw}"/></g>
 <path d="${org}" stroke="url(#og)" stroke-width="${bw}" stroke-linecap="round" opacity=".9"/>
 ${grow > 0.95 ? mk(si) + mk(ei) : ""}${hv}`;
  // edge tooltips
  const ready = grow > 0.95;
  [
    [t0, si],
    [t1, ei],
  ].forEach(([el, i]) => {
    el.innerHTML = `<span>Actual: <b>${fmt(A[i])}</b></span><span>Potential: <b>${fmt(P[i])}</b></span>`;
    el.style.opacity = ready && hover < 0 ? 1 : hover >= 0 ? 0.25 : 0;
  });
  const w0 = t0.offsetWidth,
    w1 = t1.offsetWidth;
  let c0 = xs,
    c1 = xe;
  c0 = Math.max(w0 / 2, Math.min(W - w0 / 2, c0));
  c1 = Math.max(w1 / 2, Math.min(W - w1 / 2, c1));
  const ov = c0 + w0 / 2 + 8 - (c1 - w1 / 2);
  if (ov > 0) {
    c0 -= ov / 2;
    c1 += ov / 2;
  }
  c0 = Math.max(w0 / 2, c0);
  c1 = Math.min(W - w1 / 2, c1);
  t0.style.transform = `translate(${c0 - w0 / 2}px,${Y(P[si], si) - 48}px)`;
  t1.style.transform = `translate(${c1 - w1 / 2}px,${Y(P[ei], ei) - 48}px)`;
  t0.style.translate = "0 0";
  t1.style.translate = "0 0";
  // slider
  selEl.style.left = (xs / W) * 100 + "%";
  selEl.style.width = ((xe - xs) / W) * 100 + "%";
  h0.style.left = (xs / W) * 100 + "%";
  h1.style.left = (xe / W) * 100 + "%";
  h0.setAttribute("aria-valuemin", "0");
  h0.setAttribute("aria-valuemax", String(ei - 4));
  h0.setAttribute("aria-valuenow", String(si));
  h1.setAttribute("aria-valuemin", String(si + 4));
  h1.setAttribute("aria-valuemax", String(N - 1));
  h1.setAttribute("aria-valuenow", String(ei));
  h0.setAttribute("aria-valuetext", day(si));
  h1.setAttribute("aria-valuetext", day(ei));
  mos.forEach((m, k) => {
    const x = X(mi(k));
    m.style.left = x + "px";
    m.classList.toggle("in", mi(k) >= s - 0.5 && mi(k) <= e + 0.5);
  });
}
function loop(now) {
  const k = reduce ? 1 : 0.22;
  let moving = false;
  for (let j = 0; j < 2; j++) {
    const d = sel[j] - cur[j];
    if (Math.abs(d) > 0.01) {
      cur[j] += d * k;
      moving = true;
    } else cur[j] = sel[j];
  }
  if (moving || dirty || now - g0 < 1300) {
    draw(now);
    dirty = false;
  }
  requestAnimationFrame(loop);
}
// tooltip on hover
function showHover(i, px) {
  hover = i;
  dirty = true;
  if (i < 0) {
    th.style.opacity = 0;
    return;
  }
  th.innerHTML = `<b>${day(i)}, 2025</b><span><i style="background:#2f67f6"></i>Actual <b>${fmt(A[i])}</b></span><span><i style="background:#f07a2e"></i>Potential <b>${fmt(P[i])}</b></span>`;
  const w = th.offsetWidth,
    x = Math.max(w / 2, Math.min(W - w / 2, px));
  th.style.left = x + "px";
  th.style.top = TOP - 8 + "px";
  th.style.opacity = 1;
}
// drag logic
let drag = null;
const rel = (e, el) => {
  const r = el.getBoundingClientRect();
  return e.clientX - r.left;
};
fig.addEventListener("pointermove", (e) => {
  const x = rel(e, fig);
  if (drag && drag.kind === "brush") {
    const i = iAt(x);
    const a = Math.min(drag.a, i),
      b = Math.max(drag.a, i);
    if (b - a >= 4) {
      sel = [a, b];
      cur = [...sel];
    }
    showHover(-1);
    dirty = true;
    return;
  }
  const i = Math.round(iAt(x));
  showHover(i, X(i));
});
fig.addEventListener("pointerleave", () => {
  if (!drag) showHover(-1);
});
fig.addEventListener("pointerdown", (e) => {
  fig.setPointerCapture(e.pointerId);
  drag = { kind: "brush", a: iAt(rel(e, fig)) };
});
fig.addEventListener("lostpointercapture", () => {
  drag = null;
});
function startSl(e, kind) {
  e.stopPropagation();
  sl.setPointerCapture(e.pointerId);
  const i = iAt(rel(e, sl));
  drag = { kind, off: i - sel[0], span: sel[1] - sel[0] };
  (kind === "h0" ? h0 : kind === "h1" ? h1 : selEl).classList.add("on");
}
h0.addEventListener("pointerdown", (e) => startSl(e, "h0"));
h1.addEventListener("pointerdown", (e) => startSl(e, "h1"));
selEl.addEventListener("pointerdown", (e) => startSl(e, "move"));
sl.addEventListener("pointerdown", (e) => {
  if (drag) return;
  const i = iAt(rel(e, sl)),
    sp = sel[1] - sel[0];
  let a = Math.max(0, Math.min(N - 1 - sp, i - sp / 2));
  sel = [a, a + sp];
  sl.setPointerCapture(e.pointerId);
  drag = { kind: "move", off: i - a, span: sp };
});
sl.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const i = iAt(rel(e, sl)),
    G = 4;
  if (drag.kind === "h0") sel = [Math.min(i, sel[1] - G), sel[1]];
  else if (drag.kind === "h1") sel = [sel[0], Math.max(i, sel[0] + G)];
  else if (drag.kind === "move") {
    let a = Math.max(0, Math.min(N - 1 - drag.span, i - drag.off));
    sel = [a, a + drag.span];
  }
  cur = [...sel];
  dirty = true;
});
sl.addEventListener("lostpointercapture", () => {
  drag = null;
  document.querySelectorAll(".hd.on").forEach((h) => h.classList.remove("on"));
  sel = sel.map((v) => Math.round(v));
});
[h0, h1].forEach((h, j) =>
  h.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const v = Math.round(sel[j] + d * (e.shiftKey ? 5 : 1));
    if (j === 0) sel = [Math.max(0, Math.min(v, sel[1] - 4)), sel[1]];
    else sel = [sel[0], Math.min(N - 1, Math.max(v, sel[0] + 4))];
  }),
);
fig.addEventListener("keydown", (e) => {
  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!d) return;
  e.preventDefault();
  const i = Math.max(
    0,
    Math.min(N - 1, (hover < 0 ? Math.round(sel[0]) : hover) + d),
  );
  showHover(i, X(i));
});
new ResizeObserver(() => (dirty = true)).observe(fig);
gen();
count($("big"), TABS[4][1]);
$("chg").textContent = "14.6%";
requestAnimationFrame(loop);
