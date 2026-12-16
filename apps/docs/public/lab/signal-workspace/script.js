const root = document.querySelector("#root");
const pill = root.querySelector(".pill");
const names = ["antimatter", "api-server", "docs"];
const rows = [...root.querySelectorAll("[data-on]")];
function select(active, alert = false, toast = false) {
  root.classList.toggle("alert", alert);
  root.classList.toggle("toast", toast);
  pill.style.transform = `translateY(${active * 84}px)`;
  root.querySelector('[data-t="activeName"]').textContent = names[active];
  rows.forEach((row, i) =>
    row.setAttribute("aria-pressed", String(i === active)),
  );
}
rows.forEach((row, i) => row.addEventListener("click", () => select(i)));
const sequence = [[0], [0, true, true], [0, true, true], [1, true], [1]];
let step = 0;
select(0);
animateSequence(() => {
  step = (step + 1) % sequence.length;
  select(...sequence[step]);
}, 1500);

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
