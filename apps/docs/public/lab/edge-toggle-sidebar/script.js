const rail = document.querySelector(".rail");
const handle = rail.querySelector(".edge");
const links = [...rail.querySelectorAll("nav a")];

function setExpanded(expanded) {
  rail.dataset.expanded = String(expanded);
  handle.setAttribute("aria-expanded", String(expanded));
  handle.setAttribute("aria-label", expanded ? "Collapse sidebar" : "Expand sidebar");
}
setExpanded(!matchMedia("(max-width: 600px)").matches);

let drag;
let skipClick = false;
handle.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  skipClick = false;
  drag = { id: event.pointerId, x: event.clientX, open: rail.dataset.expanded === "true" };
  handle.setPointerCapture(event.pointerId);
  handle.dataset.dragging = "";
});
handle.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  const distance = event.clientX - drag.x;
  if (Math.abs(distance) < 16) return;
  skipClick = true;
  setExpanded(distance > 0);
});
function finish(event) {
  if (drag?.id !== event.pointerId) return;
  if (event.type !== "pointerup") {
    setExpanded(drag.open);
    skipClick = true;
  }
  drag = undefined;
  delete handle.dataset.dragging;
}
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) handle.addEventListener(type, finish);
handle.addEventListener("click", event => {
  if (!skipClick || event.detail === 0) setExpanded(rail.dataset.expanded !== "true");
  skipClick = false;
});

function showProgram() {
  const active = links.find(link => link.hash === location.hash) ?? links[0];
  for (const link of links) {
    if (link === active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.querySelector("#view-title").textContent = active === links[0] ? "Screening room" : active.textContent;
  for (const row of document.querySelectorAll(".reels li")) {
    row.hidden = active !== links[0] && active.hash !== "#" + row.dataset.view;
  }
}
addEventListener("hashchange", showProgram);
showProgram();
