const root = document.querySelector("#root");
const buttons = [...root.querySelectorAll("[data-on]")];
const spaces = [
  {
    name: "Home",
    session: "zsh",
    accent: "#FF8A6A",
    command: "git pull --rebase",
    output: "Successfully rebased and updated refs/heads/main.",
  },
  {
    name: "Work",
    session: "api-server",
    accent: "#6AA8FF",
    command: "go test ./...",
    output: "ok   acme/api/handlers   0.412s",
  },
  {
    name: "Lab",
    session: "shader-play",
    accent: "#5EE6A8",
    command: "cargo run --release",
    output: "Finished release [optimized] · listening on :7070",
  },
];
let active = 0;
function select(index) {
  active = index;
  const space = spaces[index];
  root.className = "app sp" + index;
  for (const [name, text] of Object.entries({
    spaceName: space.name,
    sessionName: space.session,
    cmd: space.command,
    out: space.output,
  })) {
    root.querySelector('[data-t="' + name + '"]').textContent = text;
  }
  for (const el of root.querySelectorAll('[data-s="color=accent"]'))
    el.style.color = space.accent;
  buttons.forEach((button, i) =>
    button.setAttribute("aria-pressed", String(i === index)),
  );
}
buttons.forEach((button, i) =>
  button.addEventListener("click", () => select(i)),
);
select(0);
animateSequence(() => select((active + 1) % spaces.length), 3000);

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
