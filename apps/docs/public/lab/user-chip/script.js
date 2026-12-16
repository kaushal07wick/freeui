const themeButton = document.querySelector(".theme-switch");
themeButton.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
});

const controls = document.querySelectorAll(".header-actions [aria-controls]");
function showPanel(active) {
  for (const control of controls) {
    const open = control === active;
    control.setAttribute("aria-expanded", String(open));
    document.getElementById(control.getAttribute("aria-controls")).hidden =
      !open;
  }
}
for (const control of controls) {
  control.addEventListener("click", () => {
    const open = control.getAttribute("aria-expanded") !== "true";
    showPanel(open ? control : null);
    if (open) control.querySelector(".dot")?.setAttribute("hidden", "");
  });
}
document.addEventListener("click", (event) => {
  if (!event.target.closest(".well")) showPanel(null);
});
document.addEventListener("keydown", (event) => {
  const active = document.querySelector(
    '.header-actions [aria-expanded="true"]',
  );
  if (event.key === "Escape" && active) {
    showPanel(null);
    active.focus();
  }
});
