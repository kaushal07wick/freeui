const root = document.querySelector("#root");
const openPalette = root.querySelector('[data-on="openPal"]');
const palette = root.querySelector(".palette");
const text = root.querySelector('[data-t="typed"]');
const result = root.querySelector('[data-if="newBlock"]');
const selection = root.querySelector(".sel");
const command = "deploy staging";
function showPalette(open) {
  root.classList.toggle("pal", open);
  palette.inert = !open;
  openPalette.setAttribute("aria-expanded", String(open));
}
function togglePalette() {
  showPalette(!root.classList.contains("pal"));
  root.classList.toggle("show", root.classList.contains("pal"));
  text.textContent = "";
}
openPalette.addEventListener("click", togglePalette);
window.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    togglePalette();
  } else if (event.key === "Escape" && root.classList.contains("pal")) {
    showPalette(false);
    openPalette.focus();
  }
});
showPalette(false);
result.hidden = true;
let elapsed = 0;
let last = performance.now();
animateSequence(() => {
  const now = performance.now();
  elapsed = (elapsed + Math.min(now - last, 120)) % 6200;
  last = now;
  const typed = Math.max(0, Math.floor((elapsed - 1200) / 65));
  showPalette(elapsed >= 900 && elapsed < 3300);
  text.textContent = command.slice(0, typed);
  root.classList.toggle("show", typed > 5);
  selection.style.transform = elapsed < 2500 ? "translateY(48px)" : "none";
  result.hidden = elapsed < 3300;
}, 65);

// Hand the demo to the visitor after their first interaction.
function animateSequence(advance, delay) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  let manual = false;
  function sync() {
    clearInterval(timer);
    if (!manual && !motion.matches && !document.hidden)
      timer = setInterval(advance, delay);
  }
  function stop() {
    manual = true;
    sync();
  }
  root.addEventListener("click", stop, { once: true });
  window.addEventListener("keydown", stop, { once: true });
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  sync();
}
