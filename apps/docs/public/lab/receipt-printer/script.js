(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const sceneStart = performance.now();
  const barcode = byId("barcode").getContext("2d");
  for (let x = 0; x < 34; x++)
    for (let y = 0; y < 5; y++)
      if ((x * 7 + y * 11) % 5 !== 0) {
        barcode.fillStyle = "#171a14";
        barcode.beginPath();
        barcode.arc(5 + x * 10.5, 8 + y * 12, 4, 0, Math.PI * 2);
        barcode.fill();
      }
  let printTimeout = 0,
    printCount = 41,
    receiptAuto = true,
    lastReceiptCycle = -1;
  function printReceipt(initial = false) {
    clearTimeout(printTimeout);
    const receipt = byId("receipt"),
      printer = document.querySelector(".printer");
    receipt.style.transition = "none";
    receipt.style.transform = "";
    receipt.style.opacity = "";
    receipt.classList.remove("is-torn");
    receipt.classList.add("is-retracted");
    void receipt.offsetHeight;
    receipt.style.transition = "";
    const now = new Date();
    byId("receipt-date").textContent =
      `${now.toLocaleDateString("en-GB").replaceAll("/", ".")} · ${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} · #${String(initial ? printCount : ++printCount).padStart(4, "0")}`;
    byId("print-receipt").disabled = true;
    byId("tear-receipt").disabled = true;
    byId("print-receipt").querySelector("span").textContent = "Printing";
    printer.dataset.printing = "true";
    byId("print-status").textContent = "Printing bakery receipt.";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => receipt.classList.remove("is-retracted")),
    );
    printTimeout = setTimeout(
      () => {
        printer.dataset.printing = "false";
        byId("print-receipt").disabled = false;
        byId("tear-receipt").disabled = false;
        byId("print-receipt").querySelector("span").textContent = "Print again";
        byId("print-status").textContent =
          "Receipt ready. Total eighteen dollars and forty cents.";
      },
      reduce.matches ? 0 : 1600,
    );
  }
  byId("print-receipt").addEventListener("click", () => {
    receiptAuto = false;
    cancelAnimationFrame(frame);
    printReceipt();
  });
  byId("tear-receipt").addEventListener("click", () => {
    receiptAuto = false;
    cancelAnimationFrame(frame);
    byId("receipt").style.transform = "";
    byId("receipt").style.opacity = "";
    byId("receipt").style.transition = "";
    byId("receipt").classList.add("is-torn");
    byId("tear-receipt").disabled = true;
    byId("print-receipt").querySelector("span").textContent = "Print";
    byId("print-status").textContent = "Receipt torn off.";
  });
  function animateReceipt(demo) {
    if (!receiptAuto) return;
    const receipt = byId("receipt"),
      phase = demo.phase,
      feeding = phase >= 0.7 && phase < 3.3,
      ready = phase >= 3.3 && phase < 9;
    if (demo.cycle !== lastReceiptCycle) {
      lastReceiptCycle = demo.cycle;
      byId("receipt-date").textContent =
        `${new Date().toLocaleDateString("en-GB").replaceAll("/", ".")} · 07:42 · #${String(41 + demo.cycle).padStart(4, "0")}`;
    }
    receipt.style.transition = "none";
    if (phase < 0.7 || phase >= 10.4) {
      receipt.style.transform = "translateY(-105%)";
      receipt.style.opacity = "1";
    } else if (feeding) {
      const p = (phase - 0.7) / 2.6;
      receipt.style.transform = `translateY(${-105 * (1 - p) ** 3}%)`;
      receipt.style.opacity = "1";
    } else if (ready) {
      receipt.style.transform = "none";
      receipt.style.opacity = "1";
    } else {
      const p = (phase - 9) / 1.4;
      receipt.style.transform = `translateY(${p * p * 360}px) rotate(${p * 9}deg)`;
      receipt.style.opacity = String(1 - p);
    }
    document.querySelector(".printer").dataset.printing = String(feeding);
    byId("print-receipt").disabled = feeding;
    byId("tear-receipt").disabled = !ready;
    byId("print-receipt").querySelector("span").textContent = feeding
      ? "Printing"
      : "Print";
  }

  let onScreen = true;
  let frame = 0;
  let lastFrame = 0;
  function draw(now) {
    if (now - lastFrame >= 1000 / 30) {
      lastFrame = now;
      const time = (now - sceneStart) / 1000;
      animateReceipt({ phase: time % 12, cycle: Math.floor(time / 12) });
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);

    if (document.hidden || !onScreen) return;
    if (receiptAuto && !reduce.matches) frame = requestAnimationFrame(draw);
    else {
      animateReceipt({ phase: 4, cycle: 0 });
    }
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  }).observe(document.querySelector(".widget"));
  document.addEventListener("visibilitychange", sync);
  reduce.addEventListener("change", sync);
  window.addEventListener("pagehide", () => cancelAnimationFrame(frame));
  window.addEventListener("pageshow", sync);
  sync();
})();
