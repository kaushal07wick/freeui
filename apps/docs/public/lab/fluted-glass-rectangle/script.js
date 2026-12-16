for (const host of document.querySelectorAll(".fluted-glass")) mountGlass(host);

function mountGlass(host) {
  const THREE = window.FreeUIFlutedGlassThree;
  if (!THREE) return;
  const canvas = host.querySelector("canvas");
  const poster = host.querySelector(".fluted-poster");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;
  host.dataset.renderer = "webgl";
  canvas.hidden = false;
  poster.hidden = true;

  const BG = 0xe8e9ed;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 16, 30);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new THREE.RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(
    28,
    host.clientWidth / Math.max(1, host.clientHeight),
    0.1,
    60,
  );
  function placeCam() {
    const a = host.clientWidth / Math.max(1, host.clientHeight);
    const d = a < 0.8 ? 22 : 15;
    camera.position.set(-d * 0.5, d * 0.8, d * 0.55);
    camera.lookAt(0.5, 0.1, 0.9);
    camera.aspect = a;
    camera.updateProjectionMatrix();
  }
  placeCam();

  /* ---------- floor with tile seams ---------- */
  const tile = document.createElement("canvas");
  tile.width = tile.height = 512;
  {
    const c = tile.getContext("2d");
    c.fillStyle = "#eceef2";
    c.fillRect(0, 0, 512, 512);
    const g = c.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, "rgba(255,255,255,.35)");
    g.addColorStop(1, "rgba(0,0,0,.025)");
    c.fillStyle = g;
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = "rgba(120,125,140,.32)";
    c.fillRect(0, 0, 512, 2);
    c.fillRect(0, 0, 2, 512);
    c.fillStyle = "rgba(255,255,255,.7)";
    c.fillRect(0, 2, 512, 1);
    c.fillRect(2, 0, 1, 512);
  }
  const tileTex = new THREE.CanvasTexture(tile);
  tileTex.colorSpace = THREE.SRGBColorSpace;
  tileTex.wrapS = tileTex.wrapT = THREE.RepeatWrapping;
  tileTex.repeat.set(9, 9);
  tileTex.anisotropy = 8;
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.85,
      metalness: 0,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  /* ---------- soft blue shadow, drawn in 2D and laid on the floor ---------- */
  const SH = 1024,
    EXT = 8; // canvas covers x,z in [-EXT,EXT]
  const shc = document.createElement("canvas");
  shc.width = shc.height = SH;
  const sx = shc.getContext("2d");
  const shTex = new THREE.CanvasTexture(shc);
  shTex.colorSpace = THREE.SRGBColorSpace;
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(EXT * 2, EXT * 2),
    new THREE.MeshBasicMaterial({
      map: shTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  scene.add(shadow);

  /* ---------- fluted normal map ---------- */
  function flutes(n) {
    const w = 1024,
      h = 8,
      cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const c = cv.getContext("2d");
    const img = c.createImageData(w, h);
    for (let x = 0; x < w; x++) {
      const t = ((x / w) * n) % 1;
      const nx = Math.sin((t - 0.5) * Math.PI) * 0.92;
      const nz = Math.sqrt(1 - nx * nx);
      for (let y = 0; y < h; y++) {
        const i = (y * w + x) * 4;
        img.data[i] = (nx * 0.5 + 0.5) * 255;
        img.data[i + 1] = 128;
        img.data[i + 2] = nz * 255;
        img.data[i + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  const side = flutes(96);
  const glass = (nm, ns) =>
    new THREE.MeshPhysicalMaterial({
      color: 0x8f9dff,
      transmission: 1,
      thickness: 2.6,
      ior: 1.45,
      roughness: 0.3,
      metalness: 0,
      attenuationColor: new THREE.Color(0x4c5cff),
      attenuationDistance: 7,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      normalMap: nm,
      normalScale: new THREE.Vector2(ns, ns),
      envMapIntensity: 1.1,
      specularIntensity: 1,
    });
  const mSide = glass(side, 0.42),
    mTop = glass(null, 0);
  mTop.normalMap = null;
  const floorClip = [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)];
  mSide.clippingPlanes = floorClip;
  mTop.clippingPlanes = floorClip;
  mTop.color = new THREE.Color(0x7b8bff);
  mTop.roughness = 0.4;
  mTop.attenuationDistance = 5;
  const SX = 4.6,
    SZ = 1.9,
    Hc = 1.15;
  const geo = new THREE.RoundedBoxGeometry(SX, Hc, SZ, 4, 0.07);
  // groups: +x,-x,+y,-y,+z,-z
  const mEnd = glass(flutes(40), 0.42);
  mEnd.clippingPlanes = floorClip;
  const cube = new THREE.Mesh(geo, [mEnd, mEnd, mTop, mSide, mSide, mSide]);
  cube.position.y = Hc / 2;
  const pivot = new THREE.Group();
  pivot.add(cube);
  scene.add(pivot);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc9cde0, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  scene.add(key);

  /* ---------- interaction state ---------- */
  const st = {
    ry: -0.32,
    tRy: -0.32,
    lift: 0,
    tLift: 0,
    spin: 0,
    tSpin: 0,
    lx: -1,
    tlx: -1,
    rise: motion.matches ? 1 : 0,
    riseT: motion.matches ? -9 : 0.25,
  };
  const ray = new THREE.Raycaster(),
    ndc = new THREE.Vector2();
  function spin() {
    st.tSpin += Math.PI / 2;
    schedule();
  }
  function replay() {
    st.rise = motion.matches ? 1 : 0;
    st.riseT = motion.matches ? -9 : 0;
    schedule();
  }
  canvas.addEventListener("pointermove", (e) => {
    const bounds = canvas.getBoundingClientRect();
    ndc.set(
      ((e.clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((e.clientY - bounds.top) / bounds.height) * 2,
    );
    st.tRy = -0.32 + ndc.x * 0.55;
    st.tlx = -1 + ndc.y * 0.35;
    ray.setFromCamera(ndc, camera);
    const over = ray.intersectObject(cube).length > 0;
    st.tLift = over ? 0.22 : 0;
    canvas.classList.toggle("hot", over);
    schedule();
  });
  canvas.addEventListener("pointerleave", () => {
    st.tRy = -0.32;
    st.tLift = 0;
    st.tlx = -1;
    canvas.classList.remove("hot");
    schedule();
  });
  canvas.addEventListener("click", () => {
    host.dataset.interacted = "";
    spin();
  });
  canvas.addEventListener("dblclick", replay);
  canvas.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      spin();
    }
    if (e.key.toLowerCase() === "r") replay();
  });
  motion.addEventListener("change", () => {
    if (motion.matches) replay();
    else schedule();
  });

  /* ---------- shadow projection ---------- */
  const corners = [];
  for (const x of [-1, 1])
    for (const y of [0, 1])
      for (const z of [-1, 1])
        corners.push(new THREE.Vector3((x * SX) / 2, y * Hc, (z * SZ) / 2));
  const P = new THREE.Vector3();
  function hull(pts) {
    pts = pts.slice().sort((a, b) => a.x - b.x || a.y - b.y);
    const cr = (o, a, b) =>
      (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lo = [],
      up = [];
    for (const p of pts) {
      while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0)
        lo.pop();
      lo.push(p);
    }
    for (const p of pts.slice().reverse()) {
      while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0)
        up.pop();
      up.push(p);
    }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  const toC = (x, z) => ({
    x: ((x + EXT) / (2 * EXT)) * SH,
    y: ((z + EXT) / (2 * EXT)) * SH,
  });
  function drawShadow(L) {
    sx.clearRect(0, 0, SH, SH);
    const lift = st.lift;
    const m = cube.matrixWorld;
    const proj = [],
      foot = [];
    for (const c of corners) {
      P.copy(c).applyMatrix4(m);
      P.y = Math.max(0, P.y);
      const t = P.y / L.y;
      proj.push(toC(P.x - L.x * t, P.z - L.z * t));
      if (c.y === 0) foot.push(toC(P.x, P.z));
    }
    const h = hull(proj);
    // direction of shadow in canvas space
    const cx = foot.reduce((a, p) => a + p.x, 0) / 4,
      cy = foot.reduce((a, p) => a + p.y, 0) / 4;
    const far = proj.reduce(
      (a, p) =>
        (p.x - cx) ** 2 + (p.y - cy) ** 2 > (a.x - cx) ** 2 + (a.y - cy) ** 2
          ? p
          : a,
      proj[0],
    );
    const g = sx.createLinearGradient(cx, cy, far.x, far.y);
    const k = 1 - Math.min(1, lift * 2.2);
    g.addColorStop(0, `rgba(38,62,255,${0.62 * k + 0.25})`);
    g.addColorStop(0.45, `rgba(70,95,255,${0.38 * k + 0.14})`);
    g.addColorStop(1, "rgba(110,130,255,0)");
    sx.save();
    sx.filter = `blur(${10 + lift * 60}px)`;
    sx.fillStyle = g;
    sx.beginPath();
    h.forEach((p, i) => (i ? sx.lineTo(p.x, p.y) : sx.moveTo(p.x, p.y)));
    sx.closePath();
    sx.fill();
    // brighter light pooling through the glass
    sx.globalCompositeOperation = "lighter";
    sx.filter = `blur(${22 + lift * 40}px)`;
    const g2 = sx.createRadialGradient(
      (cx * 2 + far.x) / 3,
      (cy * 2 + far.y) / 3,
      0,
      (cx * 2 + far.x) / 3,
      (cy * 2 + far.y) / 3,
      SH * 0.09,
    );
    g2.addColorStop(0, "rgba(150,170,255,.22)");
    g2.addColorStop(1, "rgba(150,170,255,0)");
    sx.fillStyle = g2;
    sx.fillRect(0, 0, SH, SH);
    sx.restore();
    // contact shadow
    sx.save();
    sx.filter = `blur(${4 + lift * 40}px)`;
    sx.fillStyle = `rgba(20,28,90,${0.38 * (1 - Math.min(1, lift * 3.5)) + 0.04})`;
    sx.beginPath();
    hull(foot).forEach((p, i) =>
      i ? sx.lineTo(p.x, p.y) : sx.moveTo(p.x, p.y),
    );
    sx.closePath();
    sx.fill();
    sx.restore();
    // glow where the glass breaks through the floor
    const gw = Math.sin(Math.min(1, st.rise) * Math.PI) * (st.rise < 1 ? 1 : 0);
    if (gw > 0.01) {
      sx.save();
      sx.globalCompositeOperation = "lighter";
      sx.filter = `blur(${14 + gw * 18}px)`;
      sx.strokeStyle = `rgba(120,145,255,${0.75 * gw})`;
      sx.lineWidth = 10 + gw * 16;
      sx.beginPath();
      hull(foot).forEach((p, i) =>
        i ? sx.lineTo(p.x, p.y) : sx.moveTo(p.x, p.y),
      );
      sx.closePath();
      sx.stroke();
      sx.fillStyle = `rgba(90,115,255,${0.35 * gw})`;
      sx.fill();
      sx.restore();
    }
    shTex.needsUpdate = true;
  }

  /* ---------- loop ---------- */
  const L = new THREE.Vector3();
  let last = performance.now(),
    t = 0,
    frameId = 0;
  function schedule() {
    if (!frameId && !document.hidden && !canvas.hidden)
      frameId = requestAnimationFrame(frame);
  }
  function frame(now) {
    frameId = 0;
    const reduce = motion.matches;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    const k = reduce ? 1 : 1 - Math.pow(0.0015, dt);
    st.ry += (st.tRy - st.ry) * (reduce ? 1 : k * 0.6);
    st.lift += (st.tLift - st.lift) * (reduce ? 1 : k * 0.8);
    st.spin += (st.tSpin - st.spin) * (reduce ? 1 : 1 - Math.pow(0.02, dt));
    st.lx += (st.tlx - st.lx) * (reduce ? 1 : k * 0.5);
    pivot.rotation.y = st.ry + st.spin;
    if (st.riseT > -1) {
      st.riseT += dt;
      const p = Math.max(0, Math.min(1, (st.riseT - 0.0) / 2.2));
      st.rise = p;
      if (p >= 1) st.riseT = -9;
    }
    const re =
      1 -
      Math.pow(1 - st.rise, 3.2) +
      (st.rise < 1 ? Math.sin(st.rise * Math.PI) * 0.03 : 0);
    cube.position.y =
      Hc / 2 +
      st.lift -
      (1 - re) * (Hc + 0.12) +
      (reduce ? 0 : (Math.sin(t * 1.6) * 0.012 * st.lift) / 0.22);
    L.set(st.lx * 0.42, 0.92, -1.0).normalize();
    key.position.copy(L).multiplyScalar(10);
    pivot.updateMatrixWorld(true);
    drawShadow(L);
    renderer.render(scene, camera);
    const settling =
      Math.abs(st.tRy - st.ry) +
      Math.abs(st.tLift - st.lift) +
      Math.abs(st.tSpin - st.spin) +
      Math.abs(st.tlx - st.lx);
    if (st.riseT >= 0 || settling > 0.0001 || (!reduce && st.tLift > 0))
      schedule();
  }
  const sizeObserver = new ResizeObserver(() => {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    placeCam();
    schedule();
  });
  sizeObserver.observe(host);
  document.addEventListener("visibilitychange", schedule);
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    canvas.hidden = true;
    poster.hidden = false;
    host.dataset.renderer = "poster";
    cancelAnimationFrame(frameId);
    frameId = 0;
  });
  canvas.addEventListener("webglcontextrestored", () => {
    canvas.hidden = false;
    poster.hidden = true;
    host.dataset.renderer = "webgl";
    schedule();
  });
  schedule();
}
