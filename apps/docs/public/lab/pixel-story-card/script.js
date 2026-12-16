(() => {
  const frames = [
    {
      heading: "Over the border.",
      detail: "Wakanda at sunrise. The royal city wakes.",
      rows: [
        "gggggggggggggggggggggggg",
        "gggggggggggggggggggggggg",
        "gggggggggggggggfffgggggg",
        "ggggggggggggggffffffgggg",
        "gggggggggggghkgfffffgggg",
        "ggggggggggjhkdkffffggggg",
        "gggggghhhkjjjjjkhgghkkhh",
        "gkkkjhjjjjjjjjjjdjjjjjjj",
        "jjjjjjkddjjdjjjjjjdjjjjj",
        "jjddjjjdjjjdjjjjjjdddddd",
        "eedeeeedjjjdjjdjddeeeeed",
        "eddddddddddddddeeedddddd",
        "ddddddddddddddddddddddde",
        "ddeeeeeeeeedddddddeeeeee",
        "eeeeeeeeeeeeeeeeeeeeeeee",
        "eeeeeeeeeeeeeeeeeeeeeeee",
      ],
    },
    {
      heading: "The convoy rolls out.",
      detail: "Optimus Prime takes the night road.",
      rows: [
        "ddddddjddddddddddddddddd",
        "djddjddddddddjddjkjddddd",
        "ddddjdddddddddddgffkdddd",
        "dddjddjddddddjjjklljdddd",
        "dddddddjdjdddddddddddjjj",
        "dddedddddddddeedjjjjdddd",
        "dddeddeedddddeeddddddeee",
        "eededdeedddjjdddceeddeee",
        "eeddillllllljdcdcceddeee",
        "eeddlllllllljdbbbbhcdeee",
        "eeedijjjkiiiddjjjjjjdeee",
        "ddddddddddjjdddddddddddd",
        "jjjjdjjjjdjjjjjjjdjjjjjj",
        "jdjddjdjdjjjjjjjjjddjdjd",
        "dddddddddjdddddddddddddd",
        "dddddddddddddddddddddddd",
      ],
    },
    {
      heading: "After dark on Paper Street.",
      detail: "Fight Club. One light burns in the upstairs window.",
      rows: [
        "jjjjjjjjjjjjjjjjjjjjjjjj",
        "jjjjjjjjjjjjjjjkkjjjjjjj",
        "jjjjjjjjjjjjjkffffkjjjjj",
        "jjjjjjjjjjjjjkffffljjjjj",
        "jjjjjjjdeddddjkllljjjjjj",
        "jjjjjjjejeeeedjjddjjjjjj",
        "jjjjjjddjededddddddjjjjj",
        "jjjjjjddddkejjdejjdjjjjj",
        "jjjjjdjkkjddjkkjdddjjjjj",
        "jjjjdjkkkkjjkkklkddjjjjj",
        "jjjjdjkkkkjkkekfkddjjjjj",
        "jjjjdddddddkkekkkddjjjjj",
        "ddddeeeeeeejjjjjjddddddd",
        "eeeeeeeeeeeedeeeeeeeeeee",
        "eeeeeeeeeeddeeeeeeeeeeee",
        "eeeeeeeeeedeeeeeeeeeeeee",
      ],
      motion: "bamboo",
    },
    {
      heading: "The Dhanbad line.",
      detail:
        "Gangs of Wasseypur. The first coal train slips past the rooftops.",
      rows: [
        "aaaaaaaaaaaaaaaaaaaaaaaa",
        "aaaagggggaaaaaaaaaaaaaaa",
        "aaaggffffgaaaaaaaaaaaaaa",
        "aaagfffffgaaaaaaaaaaaaaa",
        "aaagfffffgaaaaaaaaaaaaaa",
        "aaaagggggahbbhaaaaaaaaaa",
        "aaaaaaaabbbbbhhaaaaaaaaa",
        "aaaaaaachhhchhdaaaahaaaa",
        "hhhbbhbdbccdggdhbbccbbbb",
        "bbbbbdededdddddbdddddddd",
        "bbbbcddddddddddccddddddc",
        "bccccccccccccccccccccccc",
        "ccccccccccccccccbbbbbbbb",
        "bbbbbbbbbbbbbbbbbbbbbbbb",
        "bbbbbbbbbbbbbbbbbbbbbbbb",
        "bbbbbbbbbbbbbbbbbbbbbbbb",
      ],
      motion: "tide",
    },
    {
      heading: "A radio at dusk.",
      detail: "Wasseypur grows quiet as the rooftop radio plays.",
      rows: [
        "iiiiiiiiiiiiiiiiiiiiiiii",
        "iiiiliiiiiiiiiiiiiiiiiii",
        "iiigffliiiiiiiiiiiiiiiii",
        "iiigffgiiiiiiiiiiiiiiiii",
        "iiiilliiiiiiiiiiiiiiiiii",
        "iiiiiiiiiiiiiiiiiiiiiiii",
        "iiiiiiikjjjjjjjiiiiiiihh",
        "iihhiibcccccchhhhbbiihbb",
        "hhbbhbbdccccdhhghbbhhbbb",
        "bbbbbbbdccccjbcbbbbbbbbb",
        "bbbbbbbbbbbbbbbbbccccddd",
        "cccccjdddddddddddddddddd",
        "dddddddddddddddddddddddd",
        "dddddddddddddddddddddddd",
        "dddddddddddddddddddddddd",
        "dddddddddddddddddddddddd",
      ],
      motion: "lanterns",
    },
  ];
  document.querySelectorAll(".profile-board").forEach((board) => {
    const grid = board.querySelector(".board-grid");
    const heading = board.querySelector("[data-board-heading]");
    const detail = board.querySelector("[data-board-detail]");
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)");
    let frame = Math.min(
      frames.length - 1,
      Math.max(0, Number.parseInt(board.dataset.scene, 10) || 0),
    );
    let visible = false,
      started = false,
      hovered = false,
      focused = false,
      timer;

    function paint(animate) {
      grid
        .getAnimations({ subtree: true })
        .forEach((animation) => animation.cancel());
      const scene = frames[frame];
      const cols = scene.rows[0].length,
        rows = scene.rows.length;
      const colors = scene.rows.join("");
      grid.style.setProperty("--mosaic-cols", cols);
      grid.style.setProperty("--mosaic-rows", rows);
      grid.dataset.detailed = String(cols > 12);
      if (grid.children.length !== colors.length)
        grid.replaceChildren(
          ...Array.from({ length: colors.length }, () => {
            const tile = document.createElement("span");
            tile.className = "board-cell";
            return tile;
          }),
        );
      [...grid.children].forEach((tile, index) => {
        const col = index % cols,
          row = Math.floor(index / cols),
          ink = colors[index];
        tile.dataset.ink = ink;
        tile.dataset.glow = String(
          (scene.motion === "tide" && row >= 8 && "fgk".includes(ink)) ||
            (scene.motion === "lanterns" && row > 5 && "ag".includes(ink)),
        );
        tile.style.setProperty("--glow-delay", `${((col + row) % 5) * -0.4}s`);
        let from = "rotateY(-90deg) scale(.85)",
          delay = col * 22 + row * 24;
        if (scene.motion === "bamboo") {
          from = "rotateX(-80deg) translateY(8px)";
          delay = col * 13 + (rows - row - 1) * 8;
        }
        if (scene.motion === "tide") {
          from = "rotateX(-65deg) translateY(6px)";
          delay = Math.abs(col - (cols - 1) / 2) * 18 + row * 12;
        }
        if (scene.motion === "lanterns") {
          from = "translateY(10px) scale(.7)";
          delay = (col + rows - row - 1) * 11;
        }
        if (animate && !reduce.matches)
          tile.animate(
            [
              { transform: from, opacity: 0 },
              {
                transform: "rotateX(0) rotateY(0) translateY(0) scale(1)",
                opacity: 1,
              },
            ],
            {
              duration: 520,
              delay,
              easing: "cubic-bezier(.22,1,.36,1)",
              fill: "backwards",
            },
          );
      });
      heading.textContent = scene.heading;
      detail.textContent = scene.detail;
    }

    function schedule() {
      clearTimeout(timer);
      const running =
        visible && !document.hidden && !hovered && !focused && !reduce.matches;
      grid.dataset.running = String(running);
      if (running)
        timer = setTimeout(() => {
          frame = (frame + 1) % frames.length;
          paint(true);
          schedule();
        }, 2000);
    }

    board.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      frame =
        (frame + (event.key === "ArrowRight" ? 1 : -1) + frames.length) %
        frames.length;
      paint(true);
      schedule();
    });
    board.addEventListener("mouseenter", () => {
      hovered = true;
      schedule();
    });
    board.addEventListener("mouseleave", () => {
      hovered = false;
      schedule();
    });
    board.addEventListener("focus", () => {
      focused = true;
      schedule();
    });
    board.addEventListener("blur", () => {
      focused = false;
      schedule();
    });
    reduce.addEventListener("change", () => {
      if (reduce.matches) paint(false);
      schedule();
    });
    document.addEventListener("visibilitychange", schedule);
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !started) {
          paint(true);
          started = true;
        }
        schedule();
      },
      { threshold: 0.2 },
    );
    observer.observe(board);
    schedule();
  });
})();
