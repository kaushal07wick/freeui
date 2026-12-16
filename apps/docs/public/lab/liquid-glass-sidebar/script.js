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
}
setTheme(matchMedia("(prefers-color-scheme: dark)").matches);
theme.addEventListener("click", () => setTheme(select.value !== "dark"));
select.addEventListener("change", () => setTheme(select.value === "dark"));
