(() => {
  const component = document.querySelector(".grain-sign-in");
  const form = component.querySelector("form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    form.querySelector('[type="password"]').value = "";
    form.querySelector('[role="status"]').textContent = "Demo complete.";
  });
  form.querySelector("button").disabled = false;

  const host = component.querySelector(".grain-canvas");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let shader;
  async function draw() {
    if (motion.matches || !window.FreeUIGrainShader) return;
    const { ShaderMount, grainGradientFragmentShader, getShaderNoiseTexture, getShaderColorFromString,
      GrainGradientShapes, ShaderFitOptions } = FreeUIGrainShader;
    const texture = getShaderNoiseTexture();
    try {
      await texture.decode();
      if (motion.matches || shader) return;
      const colors = ["#ffffff", "#fc7819", "#fc7819", "#ffffff"];
      shader = new ShaderMount(host, grainGradientFragmentShader, {
        u_colorBack: [0, 0, 0, 0], u_colors: colors.map(getShaderColorFromString), u_colorsCount: colors.length,
        u_softness: .5, u_intensity: .5, u_noise: .25, u_shape: GrainGradientShapes.corners, u_noiseTexture: texture,
        u_fit: ShaderFitOptions.contain, u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0,
        u_originX: .5, u_originY: .5, u_worldWidth: 0, u_worldHeight: 0,
      }, undefined, 1, 2854.5);
    } catch {
      // An unavailable WebGL context leaves the still artwork behind the form.
      host.replaceChildren();
    }
  }
  motion.addEventListener("change", () => {
    if (shader) shader.setSpeed(motion.matches ? 0 : 1);
    else draw();
  });
  draw();
})();
