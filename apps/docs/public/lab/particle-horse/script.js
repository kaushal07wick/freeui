(() => {
  const canvas = document.querySelector('.ride canvas');
  const ctx = canvas.getContext('2d');
  const action = document.getElementById('action');
  const message = document.getElementById('message');
  const score = document.getElementById('score');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const keys = new Set();
  const starCount = 6;
  const speed = 140;
  let mode = 'ready';
  let caught = 0, passed = 0, travel = 0, stride = 0, lift = 0, velocity = 0, offset = 0;
  let width = 0, height = 0, scale = 1, frame = 0, last = 0;
  let seed = 31;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  // Sample a hand-drawn side profile once. Only the articulated legs and tail need repainting.
  const coat = document.createElement('canvas');
  coat.width = 300;
  coat.height = 220;
  const pen = coat.getContext('2d');
  const profile = new Path2D('M -49 -42 Q -64 -65 -47 -75 Q -38 -84 -17 -75 Q 2 -69 17 -78 Q 28 -84 41 -104 L 44 -113 L 48 -105 L 54 -112 L 54 -102 Q 60 -100 60 -95 L 71 -84 Q 75 -79 68 -76 L 53 -81 Q 49 -70 40 -54 Q 31 -34 15 -36 Q -4 -32 -26 -41 Q -42 -29 -49 -42 Z');
  pen.fillStyle = '#356b68';
  pen.scale(2, 2);
  pen.translate(66, 118);
  pen.fill(profile);
  pen.resetTransform();
  for (let i = 0; i < 15500; i++) {
    const x = random() * 140 - 63, y = random() * 87 - 114;
    if (!pen.isPointInPath(profile, x, y)) continue;
    pen.fillStyle = ['#75bdb0', '#c5f0cb', '#9fd9b8', '#628f8a'][i % 4];
    const size = .55 + random() * 1.5;
    pen.fillRect((x + 66) * 2, (y + 118) * 2, size, size);
  }
  pen.fillStyle = '#152c35';
  pen.fillRect((54 + 66) * 2, (-96 + 118) * 2, 4, 4);
  const sky = Array.from({length: 85}, () => ({x: random(), y: random(), r: random() + .35}));
  const riderX = () => width * .34 + offset;
  const starX = () => width * .34 + 210 + passed * 270 - travel;

  function leg(hip, phase, back) {
    const reach = Math.sin(phase);
    const kneeX = hip + reach * 13 + (hip < 0 ? 5 : -3);
    const kneeY = -24 - Math.max(0, -Math.cos(phase)) * 10;
    const hoofX = kneeX + reach * 17 - (hip < 0 ? 8 : 2);
    const hoofY = -3 - Math.max(0, -Math.cos(phase)) * 18;
    ctx.lineCap = 'round';
    ctx.strokeStyle = back ? '#467b79' : '#93cbb4';
    ctx.lineWidth = back ? 4 : 5;
    ctx.beginPath();
    ctx.moveTo(hip, -47); ctx.lineTo(kneeX, kneeY); ctx.lineTo(hoofX, hoofY); ctx.stroke();
    ctx.fillStyle = back ? '#89aa9c' : '#ffd691';
    ctx.fillRect(hoofX - 2, hoofY - 1, 5, 2.5);
  }

  function horse(x, ground) {
    ctx.save();
    ctx.translate(x, ground - lift - Math.abs(Math.sin(stride)) * 2);
    const phase = lift > 4 ? 1.9 : stride;
    leg(-37, phase + 2.6, true); leg(20, phase + .5, true);
    leg(-39, phase, false); leg(20, phase + 3.3, false);
    // The mane and tail are separate ribbons of windblown points.
    for (let row = 0; row < 17; row++) {
      ctx.fillStyle = row % 3 ? '#8bc7ae' : '#d3f0c6';
      for (let s = 0; s < 28 - row / 2; s++) {
        const wave = Math.sin(stride + s / 8 + row / 11);
        ctx.fillRect(-47 - s * 1.6, -70 + row / 2 + s * .48 + wave * s * .22, 1.4, 1.2);
        ctx.fillRect(44 - s * 1.25, -102 + row * .37 + s * .75 + wave * s * .12, 1.2, 1);
      }
    }
    ctx.drawImage(coat, -66, -118, 150, 110);
    ctx.restore();
  }

  function star(x, y, radius) {
    ctx.fillStyle = '#ffcb83';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const theta = i * Math.PI / 4;
      const r = i % 2 ? radius * .24 : radius;
      ctx.lineTo(x + Math.cos(theta) * r, y + Math.sin(theta) * r);
    }
    ctx.closePath(); ctx.fill();
  }

  function draw() {
    const ground = height * .78;
    const skyColor = ctx.createLinearGradient(0, 0, 0, height);
    skyColor.addColorStop(0, '#111d34'); skyColor.addColorStop(.67, '#35505b'); skyColor.addColorStop(1, '#213537');
    ctx.fillStyle = skyColor; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#c4d5ce';
    for (const point of sky) ctx.fillRect(point.x * width, point.y * ground * .8, point.r, point.r);
    ctx.fillStyle = '#f6c796'; ctx.beginPath(); ctx.arc(width * .78, ground * .33, 15, 0, Math.PI * 2); ctx.fill();
    for (let ridge = 0; ridge < 2; ridge++) {
      ctx.fillStyle = ridge ? '#1d343e' : '#2b414f';
      ctx.beginPath(); ctx.moveTo(0, height);
      for (let x = 0; x <= width + 3; x += 3) {
        const u = x + travel * (.05 + ridge * .06);
        ctx.lineTo(x, ground - 25 + ridge * 16 + Math.sin(u / 83 + ridge) * 15 + Math.cos(u / 29) * 4);
      }
      ctx.lineTo(width, height); ctx.fill();
    }
    ctx.fillStyle = '#89a995'; ctx.fillRect(0, ground + 1, width, .75);
    ctx.fillStyle = '#4a6866';
    for (let x = -(travel % 18); x < width; x += 18) ctx.fillRect(x, ground + 6, 1, 3);
    if (mode === 'riding') star(starX(), ground - 112, 9);
    horse(riderX(), ground);
  }

  function finish(text) {
    mode = 'finished';
    keys.clear(); lift = velocity = 0;
    action.textContent = 'Ride again';
    message.textContent = text;
  }

  function tick(now) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, .05) : 0;
    last = now;
    if (mode === 'riding') {
      travel += dt * speed;
      const direction = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
      offset = Math.min(width * .33, Math.max(-width * .15, offset + direction * dt * 115));
      lift = Math.max(0, lift + velocity * dt);
      velocity = lift ? velocity - 610 * dt : 0;
      const distance = starX() - riderX();
      const collected = Math.abs(distance) < 24 && lift > 26;
      if (collected || distance < -26) {
        passed++;
        if (collected) { caught++; score.textContent = caught + ' / ' + starCount + ' stars'; }
        message.textContent = collected ? 'Star caught.' : 'Star passed.';
        if (passed === starCount) finish('Ride complete. You caught ' + caught + ' of ' + starCount + ' stars.');
      }
    }
    if (mode === 'riding' || (!reduced.matches && mode === 'ready')) stride += dt * 7;
    draw();
    if (mode === 'riding' || (!reduced.matches && mode === 'ready')) frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (frame || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }

  function play() {
    if (mode === 'riding') {
      if (!lift && velocity === 0) velocity = 253;
    } else {
      caught = passed = travel = offset = lift = velocity = 0;
      mode = 'riding';
      score.textContent = '0 / ' + starCount + ' stars';
      action.textContent = 'Jump';
      message.textContent = 'Jump when a gold star reaches your horse.';
    }
    canvas.focus({preventScroll: true});
    wake();
  }

  action.addEventListener('click', play);
  canvas.addEventListener('click', play);
  canvas.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape' && mode === 'riding') {
      finish('Ride ended. You caught ' + caught + ' of ' + starCount + ' stars.');
      action.focus();
    } else if (event.code === 'Space' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!event.repeat) play();
    } else if (mode === 'riding' && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault(); keys.add(event.key);
    }
  });
  canvas.addEventListener('keyup', event => keys.delete(event.key));
  canvas.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; keys.clear(); }
    else wake();
  });
  reduced.addEventListener('change', wake);
  new ResizeObserver(() => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    scale = Math.min(box.width / 380, box.height / 220, 3);
    width = box.width / scale; height = box.height / scale;
    ctx.setTransform(ratio * scale, 0, 0, ratio * scale, 0, 0);
    draw(); wake();
  }).observe(canvas);
})();
