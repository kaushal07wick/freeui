const root = document.documentElement;
const btn = document.getElementById("toggle");
const sidebar = document.getElementById("sidebar");

function setOpen(open) {
  root.classList.toggle("is-closed", !open);
  btn.setAttribute("aria-expanded", String(open));
  sidebar.inert = !open; // no tabbing into a hidden sidebar
  try {
    localStorage.setItem("freeui:liquid-edge:sidebar", open ? "1" : "0");
  } catch (e) {}
}

btn.addEventListener("click", () =>
  setOpen(root.classList.contains("is-closed")),
);

// ⌘B / Ctrl+B
window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
    e.preventDefault();
    setOpen(root.classList.contains("is-closed"));
  }
});

// restore last state without animating on load
let saved = "1";
try {
  saved = localStorage.getItem("freeui:liquid-edge:sidebar") ?? "1";
} catch (e) {}
root.style.setProperty("--dur-open", "0s");
setOpen(saved === "1");
requestAnimationFrame(() =>
  requestAnimationFrame(() => root.style.removeProperty("--dur-open")),
);

// ───── background preview (not part of the app) ─────
const backgrounds = document.querySelectorAll("template[data-tone]");
const stage = document.getElementById("stage");
function fit() {
  const k = Math.max(innerWidth / 1280, innerHeight / 800);
  stage.style.transform = "translate(-50%,-50%) scale(" + k + ")";
}
addEventListener("resize", fit);
fit();
function setBg(i) {
  const backdrop = backgrounds[i];
  stage.replaceChildren(
    ...(backdrop ? [backdrop.content.cloneNode(true)] : []),
  );
  root.classList.toggle("theme-light", backdrop?.dataset.tone === "light");
  document
    .querySelectorAll(".picker [data-bg]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(+b.dataset.bg === i)),
    );
  try {
    localStorage.setItem("freeui:liquid-edge:wallpaper", i);
  } catch (e) {}
}
document
  .querySelectorAll(".picker [data-bg]")
  .forEach((b) => b.addEventListener("click", () => setBg(+b.dataset.bg)));
const frost = document.getElementById("frost");
document.getElementById("frostIn").addEventListener("input", (e) => {
  const f = e.target.value / 100;
  frost.style.backdropFilter = frost.style.webkitBackdropFilter =
    "blur(" +
    Math.round(f * 26) +
    "px) saturate(" +
    Math.round(100 + f * 40) +
    "%)";
  frost.style.background = "rgba(8,8,16," + (f * 0.55).toFixed(2) + ")";
});
let startBg = -1;
try {
  startBg = +(localStorage.getItem("freeui:liquid-edge:wallpaper") ?? -1);
} catch (e) {}
setBg(
  Number.isInteger(startBg) && startBg >= -1 && startBg < backgrounds.length
    ? startBg
    : -1,
);
