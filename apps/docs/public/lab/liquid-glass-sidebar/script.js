const buttons = document.querySelectorAll("[data-view]");
const cards = document.querySelectorAll("[data-views]");
const heading = document.querySelector("#view-name");
const settings = document.querySelector(".settings");
for (const button of buttons) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    for (const item of buttons) item.removeAttribute("aria-current");
    button.setAttribute("aria-current", "page");
    heading.textContent = view;
    for (const card of cards)
      card.hidden = !card.dataset.views.split(" ").includes(view);
    settings.hidden = view !== "Settings";
  });
}
const theme = document.querySelector(".theme");
const select = settings.querySelector("select");
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  select.value = document.documentElement.dataset.theme;
  select.parentElement.dataset.value = select.value;
}
setTheme(matchMedia("(prefers-color-scheme: dark)").matches);
theme.addEventListener("click", () => setTheme(select.value !== "dark"));
select.addEventListener("change", () => setTheme(select.value === "dark"));

// Match the image behind the pane; the red and green channels bend its rounded rim.
const rail = document.querySelector(".sidebar");
const lens = rail.querySelector(".lens");
const wallpaper = document.querySelector(".wallpaper");
const backdrop = lens.querySelector("image");
const normal = lens.querySelector("feImage");
backdrop.setAttribute("href", wallpaper.src);

function fitGlass() {
  const pane = rail.getBoundingClientRect();
  const scene = wallpaper.getBoundingClientRect();
  if (!pane.width || !pane.height) return;
  backdrop.setAttribute("x", scene.left - pane.left);
  backdrop.setAttribute("y", scene.top - pane.top);
  backdrop.setAttribute("width", scene.width);
  backdrop.setAttribute("height", scene.height);

  const map = document.createElement("canvas");
  map.width = Math.ceil(pane.width / 2);
  map.height = Math.ceil(pane.height / 2);
  const ctx = map.getContext("2d");
  if (!ctx) return;
  const pixels = ctx.createImageData(map.width, map.height);
  const radius = parseFloat(getComputedStyle(rail).borderTopLeftRadius) / 2;
  const rim = radius * 0.8;
  for (let y = 0; y < map.height; y++) {
    for (let x = 0; x < map.width; x++) {
      const dx = x - Math.max(radius, Math.min(map.width - radius, x));
      const dy = y - Math.max(radius, Math.min(map.height - radius, y));
      const distance = Math.hypot(dx, dy);
      const bend = Math.min(1, Math.max(0, (distance - radius + rim) / rim)) ** 2;
      const offset = (y * map.width + x) * 4;
      pixels.data[offset] = 128 + 127 * bend * dx / (distance || 1);
      pixels.data[offset + 1] = 128 + 127 * bend * dy / (distance || 1);
      pixels.data[offset + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  normal.setAttribute("href", map.toDataURL());
  lens.setAttribute("data-ready", "");
}

const glassSize = new ResizeObserver(fitGlass);
glassSize.observe(rail);
glassSize.observe(wallpaper);
