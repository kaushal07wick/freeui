const groups = document.querySelectorAll(".reel-footer-directory details");
if (groups.length) {
  const desktop = matchMedia("(min-width: 701px)");
  const layout = () =>
    groups.forEach((group) => {
      group.open = desktop.matches;
    });
  desktop.addEventListener("change", layout);
  layout();
}
