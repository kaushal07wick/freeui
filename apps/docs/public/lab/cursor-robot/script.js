const canvas = document.querySelector(".robot canvas");
const poster = document.querySelector(".robot img");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let application;
let loading = false;

async function syncMotion() {
  if (!motion.matches && !application && !loading) {
    loading = true;
    let scene;
    try {
      const { Application } = await import(new URL(canvas.dataset.runtime, document.baseURI).href);
      const wasm = canvas.dataset.wasm;
      // Spline appends /process.wasm. A fragment keeps that suffix outside the embedded bytes.
      const wasmPath = wasm.startsWith("data:") ? wasm + "#" : new URL(".", new URL(wasm, document.baseURI)).href;
      scene = new Application(canvas, { wasmPath });
      await scene.load(canvas.dataset.scene);
      application = scene;
    } catch (error) {
      scene?.dispose();
      console.warn("The robot is showing its still image.", error);
    } finally {
      loading = false;
    }
  }
  const live = Boolean(application) && !motion.matches;
  canvas.hidden = !live;
  poster.hidden = live;
  if (live) application.play();
  else application?.stop();
}

canvas.addEventListener("keydown", event => {
  const direction = { ArrowLeft: [0.15, 0.5], ArrowRight: [0.85, 0.5], ArrowUp: [0.5, 0.15], ArrowDown: [0.5, 0.85], Home: [0.5, 0.5] }[event.key];
  if (!direction) return;
  event.preventDefault();
  const bounds = canvas.getBoundingClientRect();
  canvas.dispatchEvent(new PointerEvent("pointermove", {
    bubbles: true, pointerType: "mouse",
    clientX: bounds.left + direction[0] * bounds.width,
    clientY: bounds.top + direction[1] * bounds.height,
  }));
});

motion.addEventListener("change", syncMotion);
window.addEventListener("pagehide", event => { if (!event.persisted) application?.dispose(); });
syncMotion();
