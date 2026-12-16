(() => {
  const stage = document.querySelector(".catch-stage");
  const palm = stage.querySelector(".catch-palm");
  const device = stage.querySelector(".catch-device");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // A critical spring raises the palm. The device arrives later and overshoots.
  function spring(time, distance, frequency, damping) {
    if (time <= 0) return distance;
    const phase = frequency * time;
    if (damping === 1) return distance * Math.exp(-phase) * (1 + phase);
    const damped = Math.sqrt(1 - damping * damping);
    return distance * Math.exp(-damping * phase) *
      (Math.cos(damped * phase) + damping / damped * Math.sin(damped * phase));
  }

  function smooth(start, end, value) {
    const amount = Math.min(1, Math.max(0, (value - start) / (end - start)));
    return amount * amount * (3 - 2 * amount);
  }

  let elapsed = 0, lastFrame, frame = 0, visible = true;
  let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;

  function paint(time) {
    const drop = time - 0.32;
    const fall = spring(drop, -46, 3.4, 0.7);
    const pressure = Math.max(0, fall);
    const idle = smooth(2, 4, time);
    const phase = time * 1.1;
    const height = spring(time, 62, 4, 1) + pressure * 0.85 + Math.sin(phase - 0.45) * 0.32 * idle;
    const angle = spring(time, -5, 3.4, 1) + pressure * 0.14;
    const palmX = spring(time, -2, 4, 1) + pointerX * 0.25;
    const palmOpacity = smooth(0, 0.45, time);
    const dropX = spring(drop, 2, 3, 0.9) + pointerX * 0.7;
    const dropY = fall + Math.sin(phase) * 0.5 * idle;
    const pitch = spring(drop, 11, 2.7, 0.82) - pointerY * 2.4;
    const yaw = spring(drop, -8, 2.7, 0.82) + pointerX * 3.2;
    const roll = spring(drop, -5, 2.9, 0.78) + Math.sin(phase * 0.8) * 0.22 * idle;
    const scale = 1 + spring(drop, -0.09, 2.9, 0.86);

    palm.style.transform = `translate3d(${palmX}%, ${height}%, 0) rotate(${angle}deg)`;
    palm.style.opacity = palmOpacity;
    palm.style.setProperty("--shadow", Math.min(1, smooth(16, 0, -dropY) * palmOpacity * (1 - Math.sin(phase) * 0.08 * idle)));
    device.style.transform = `translate3d(${dropX}%, ${dropY}%, 0) perspective(1200px) rotateX(${pitch}deg) rotateY(${yaw}deg) rotateZ(${roll}deg) scale(${scale})`;
    device.style.opacity = smooth(0.32, 0.7, time);
  }

  function tick(now) {
    const dt = lastFrame === undefined ? 0 : (now - lastFrame) / 1000;
    lastFrame = now;
    elapsed += dt * 0.7;
    const follow = 1 - Math.exp(-Math.min(dt, 0.05) * 4.5);
    pointerX += (targetX - pointerX) * follow;
    pointerY += (targetY - pointerY) * follow;
    paint(elapsed);
    frame = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    cancelAnimationFrame(frame);
    lastFrame = undefined;
    if (reduced.matches) {
      targetX = pointerX = targetY = pointerY = 0;
      elapsed = 10;
      paint(elapsed);
    } else if (visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  stage.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || reduced.matches) return;
    const rect = stage.getBoundingClientRect();
    targetX = 2 * (event.clientX - rect.left) / rect.width - 1;
    targetY = 2 * (event.clientY - rect.top) / rect.height - 1;
  });
  stage.addEventListener("pointerleave", () => { targetX = targetY = 0; });
  stage.querySelector("[data-replay-control]").addEventListener("click", () => {
    elapsed = 0;
    syncPlayback();
  });
  reduced.addEventListener("change", syncPlayback);
  document.addEventListener("visibilitychange", syncPlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(stage);

  paint(0);
  syncPlayback();
})();
