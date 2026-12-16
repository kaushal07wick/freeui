const gridButton = document.querySelector(
  '[aria-controls="footer-print-grid"]',
);
if (gridButton) {
  const grid = document.getElementById("footer-print-grid");
  gridButton.addEventListener("click", () => {
    grid.hidden = !grid.hidden;
    gridButton.textContent = grid.hidden ? "Show grid" : "Hide grid";
    gridButton.setAttribute("aria-expanded", String(!grid.hidden));
  });
  gridButton.setAttribute("aria-expanded", String(!grid.hidden));
}
