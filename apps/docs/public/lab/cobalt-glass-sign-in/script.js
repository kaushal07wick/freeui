const fragmentSource = `precision highp float;
uniform sampler2D glass;
uniform vec2 resolution, cover, pointer;
uniform float time, pointerWeight;

vec2 flow(vec2 uv) {
  float dx = sin(uv.y * 5.5 + time * .9 + uv.x * 3.) * .014
           + sin(uv.y * 12. - time * 1.25 + uv.x * 6.) * .005
           + sin(uv.y * 2.2 - time * .45) * .01
           + (uv.y - .5) * sin(time * .38) * .03;
  float dy = sin(uv.x * 7. + time * .7) * .006
           + sin(uv.x * 15. - time * 1.1 + uv.y * 4.) * .002;
  vec2 delta = (uv - pointer) * vec2(resolution.x / resolution.y, 1.);
  float radius = length(delta);
  float ripple = exp(-radius * radius * 14.) * pointerWeight;
  dx += ripple * (sin(radius * 38. - time * 4.5) * .012 + delta.x * .06);
  dy += ripple * delta.y * .04;
  return uv + vec2(dx, dy) * mix(.15, 1., smoothstep(.12, .62, uv.x));
}

vec3 sampleGlass(vec2 uv) {
  return texture2D(glass, clamp((uv - .5) * cover * .955 + .5, .001, .999)).rgb;
}
float luminance(vec3 color) { return dot(color, vec3(.2, .35, .45)); }

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 bend = flow(uv);
  vec2 fringe = (bend - uv) * .1 + vec2(.0005, 0.);
  vec3 color = vec3(sampleGlass(bend + fringe).r, sampleGlass(bend).g, sampleGlass(bend - fringe).b);
  float edge = 7. / resolution.y;
  float gx = luminance(sampleGlass(bend + vec2(edge, 0.))) - luminance(sampleGlass(bend - vec2(edge, 0.)));
  float gy = luminance(sampleGlass(bend + vec2(0., edge))) - luminance(sampleGlass(bend - vec2(0., edge)));
  vec3 normal = normalize(vec3(-gx * 2.2, -gy * 2.2, 1.));
  float swivel = time * .42;
  vec3 light = normalize(vec3(cos(swivel) * .7 + (pointer.x - .5) * pointerWeight * .8, sin(swivel * .8) * .5 + .3, .75));
  float shine = pow(clamp(reflect(-light, normal).z, 0., 1.), 40.);
  float strength = smoothstep(.1, .6, uv.x);
  color += vec3(.3, .55, 1.) * shine * smoothstep(.2, .6, luminance(color)) * .45 * strength;
  float sweep = (bend.x * .7 + bend.y * .55 - mod(time * .07, 2.4) + .6) * 4.;
  color += color * exp(-sweep * sweep) * .3 * strength;
  gl_FragColor = vec4(color * (1. + .06 * sin(time * .5 + bend.y * 3.)), 1.);
}
`;
function animateGlass(image, panel) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const context = gl.getExtension("WEBGL_lose_context");
  const program = gl.createProgram();
  const attachShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  };
  attachShader(
    gl.VERTEX_SHADER,
    "attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}",
  );
  attachShader(gl.FRAGMENT_SHADER, fragmentSource);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    context?.loseContext();
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  } catch {
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    context?.loseContext();
    return;
  }
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const uniform = (name) => gl.getUniformLocation(program, name);
  const resolution = uniform("resolution"),
    cover = uniform("cover"),
    time = uniform("time");
  const pointer = uniform("pointer"),
    pointerWeight = uniform("pointerWeight");
  gl.uniform1i(uniform("glass"), 0);

  const resize = new ResizeObserver(() => {
    const scale = Math.min(
      window.devicePixelRatio,
      2,
      1600 / Math.max(panel.clientWidth, panel.clientHeight),
    );
    canvas.width = Math.max(1, Math.round(panel.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(panel.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    const ratio =
      canvas.width / canvas.height / (image.naturalWidth / image.naturalHeight);
    gl.uniform2f(cover, Math.min(1, ratio), Math.min(1, 1 / ratio));
  });
  resize.observe(panel);
  let x = 0.6,
    y = 0.5,
    weight = 0,
    targetX = x,
    targetY = y,
    targetWeight = 0;
  let elapsed = 8,
    last = 0,
    frame = 0,
    visible = false;
  const draw = (now) => {
    frame = requestAnimationFrame(draw);
    if (last && now - last < 1000 / 30 - 1) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    elapsed += dt;
    const ease = 1 - 0.94 ** (dt * 60);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    weight += (targetWeight - weight) * (1 - 0.96 ** (dt * 60));
    gl.uniform1f(time, elapsed);
    gl.uniform2f(pointer, x, y);
    gl.uniform1f(pointerWeight, weight);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!canvas.isConnected) image.after(canvas);
  };
  const updatePlayback = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !document.hidden && !gl.isContextLost())
      frame = requestAnimationFrame(draw);
  };
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  });
  intersection.observe(panel);
  const events = new AbortController();
  const options = { signal: events.signal };
  document.addEventListener("visibilitychange", updatePlayback, options);
  panel.addEventListener(
    "pointermove",
    (event) => {
      const rect = panel.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width;
      targetY = 1 - (event.clientY - rect.top) / rect.height;
      targetWeight = 1;
    },
    options,
  );
  panel.addEventListener(
    "pointerleave",
    () => {
      targetWeight = 0;
    },
    options,
  );
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      cancelAnimationFrame(frame);
      canvas.remove();
    },
    options,
  );
  return () => {
    events.abort();
    intersection.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    canvas.remove();
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    context?.loseContext();
  };
}

const image = document.querySelector(".glass img");
const panel = document.querySelector(".art");
const motion = matchMedia(
  "(prefers-reduced-motion: no-preference) and (forced-colors: none)",
);
let stop;
function start() {
  stop?.();
  stop =
    motion.matches && image.complete && image.naturalWidth
      ? animateGlass(image, panel)
      : undefined;
}
image.addEventListener("load", start);
motion.addEventListener("change", start);
window.addEventListener("pagehide", () => {
  stop?.();
  stop = undefined;
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) start();
});
start();

const password = document.getElementById("password");
const toggle = document.getElementById("show-password");
toggle.addEventListener("click", () => {
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  toggle.textContent = show ? "Hide" : "Show";
  toggle.setAttribute("aria-pressed", String(show));
  toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
});
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  password.value = "";
  document.querySelector("[role=status]").textContent =
    "Preview complete. No credentials were sent.";
});
