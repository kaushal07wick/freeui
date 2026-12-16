const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (t) => 1 - Math.pow(1 - t, 3);
let R = [
  28, 28, 27, 31, 31, 36, 36, 44, 44, 40, 40, 42, 42, 48, 49, 49, 47, 40, 40,
  30, 34, 34, 32, 32,
];
const rsvg = document.getElementById("rsvg"),
  rfig = document.getElementById("rfig"),
  rpill = document.getElementById("rpill");
let rAct = 12,
  mX = null,
  mY = null,
  reveal = 0,
  rT0 = 0;
const MAX = 60;
let pendingFrame = 0;
function scheduleDraw() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(rDraw);
}
function rIntro() {
  scheduleDraw();
  rT0 = performance.now();
  reveal = 0;
}
function rDraw(now) {
  pendingFrame = 0;
  reveal = reduce ? 1 : Math.max(0, Math.min(1, (now - rT0) / 1400));
  const W = rfig.clientWidth,
    H = rfig.clientHeight,
    n = R.length,
    sw = W / n,
    y = (v) =>
      H - (v / MAX) * H * (0.35 + 0.65 * ease(Math.min(1, reveal * 1.4)));
  let bars = "";
  const step = Math.max(4, W / 70);
  for (let x = step / 2; x < W; x += step) {
    const i = Math.min(n - 1, Math.floor(x / sw)),
      on = i === rAct;
    bars += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${y(R[i]).toFixed(1)}" y2="${H}" stroke="url(#${on ? "rgA" : "rg"})" stroke-width="${on ? 2.2 : 1.6}"/>`;
  }
  let d = `M0,${y(R[0])}`;
  R.forEach((v, i) => {
    if (i) d += `V${y(v).toFixed(1)}`;
    d += `H${((i + 1) * sw).toFixed(1)}`;
  });
  const tx = (rAct + 0.5) * sw,
    ty = y(R[rAct]);
  if (mX === null) {
    mX = tx;
    mY = ty;
  }
  mX += (tx - mX) * (reduce ? 1 : 0.2);
  mY += (ty - mY) * (reduce ? 1 : 0.2);
  rsvg.innerHTML = `<defs><linearGradient id="rg" gradientUnits="userSpaceOnUse" x1="0" y1="${H * 0.25}" x2="0" y2="${H}"><stop offset="0" stop-color="#f06aa0" stop-opacity=".42"/><stop offset="1" stop-color="#f7a8c8" stop-opacity=".04"/></linearGradient><linearGradient id="rgA" gradientUnits="userSpaceOnUse" x1="0" y1="${H * 0.25}" x2="0" y2="${H}"><stop offset="0" stop-color="#e6247a" stop-opacity=".8"/><stop offset="1" stop-color="#e6247a" stop-opacity=".06"/></linearGradient><clipPath id="rc"><rect width="${W * ease(reveal)}" height="${H + 20}" y="-20"/></clipPath><filter id="dg"><feDropShadow dx="0" dy="1" stdDeviation="2" flood-color="#e6247a" flood-opacity=".5"/></filter></defs>
 <g clip-path="url(#rc)">${bars}<path d="${d}" fill="none" stroke="#e6247a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>
 <line x1="${mX}" x2="${mX}" y1="${mY}" y2="${H}" stroke="#e6247a" stroke-width="1" stroke-dasharray="2 3" opacity="${reveal > 0.95 ? 0.5 : 0}"/>
 <circle cx="${mX}" cy="${mY - 9}" r="4" fill="#e6247a" stroke="var(--card)" stroke-width="2" filter="url(#dg)" opacity="${reveal > 0.95 ? 1 : 0}"/>`;
  rpill.style.transition = "opacity .3s";
  rpill.style.left = Math.max(30, Math.min(W - 30, mX)) + "px";
  rpill.style.top = mY - 18 + "px";
  rpill.style.opacity = reveal > 0.95 ? 1 : 0;
  if (reveal < 1 || Math.abs(tx - mX) > 0.05 || Math.abs(ty - mY) > 0.05)
    scheduleDraw();
}
function rSet(i) {
  scheduleDraw();
  rAct = Math.max(0, Math.min(R.length - 1, i));
  rpill.innerHTML = `<b>${R[rAct]}%</b>`;
}
rfig.addEventListener("pointermove", (e) => {
  const r = rfig.getBoundingClientRect();
  rSet(Math.floor((e.clientX - r.left) / (r.width / R.length)));
});
rfig.addEventListener("pointerleave", () => rSet(12));
rfig.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") rSet(rAct + 1);
  else if (e.key === "ArrowLeft") rSet(rAct - 1);
  else return;
  e.preventDefault();
});
rSet(12);
rIntro();
new ResizeObserver(scheduleDraw).observe(rfig);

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
  if (action === "shuffle")
    R = R.map((v) =>
      Math.max(18, Math.min(56, Math.round(v + (Math.random() - 0.5) * 12))),
    );
  rSet(12);
  rIntro();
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
