(() => {
  const field = document.querySelector('#field');
  const buddy = document.querySelector('#buddy');
  const motion = document.querySelector('#motion');
  const skin = document.querySelector('#skin');
  const chat = document.querySelector('#chat');
  const query = document.querySelector('#query');
  const posture = buddy.querySelector('.posture');
  const pupils = buddy.querySelector('.pupils');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const stateKey = 'freeui.iris-buddy.v1';
  let preferences = {};
  try { preferences = JSON.parse(localStorage.getItem(stateKey)) || {}; } catch { /* Storage is optional. */ }
  if (Array.from(skin.options).some(option => option.value === preferences.skin)) {
    skin.value = preferences.skin;
    skin.dispatchEvent(new Event('change', { bubbles: true }));
  }
  document.documentElement.dataset.skin = skin.value;

  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const limitX = () => Math.max(0, field.clientWidth - buddy.offsetWidth);
  const limitY = () => Math.max(0, field.clientHeight - buddy.offsetHeight);
  const startAt = (fraction, fallback, limit) => (Number.isFinite(fraction) ? clamp(fraction, 0, 1) : fallback) * limit;
  let x = startAt(preferences.x, 0.5, limitX());
  let y = startAt(preferences.y, 0.5, limitY());
  let mode = ['pinned', 'wander'].includes(preferences.mode) ? preferences.mode : 'rest';
  let facing = 1;
  let timer = 0;
  let frame = 0;
  let tumble;
  let drag;
  let suppressClick = false;
  let blinkTimer = 0;
  let gazeFrame = 0;

  function save() {
    try {
      localStorage.setItem(stateKey, JSON.stringify({ skin: skin.value, mode, x: x / (limitX() || 1), y: y / (limitY() || 1) }));
    } catch { /* The component also works with storage blocked. */ }
  }
  function place(lift = 0) {
    buddy.style.transform = 'translate3d(' + x + 'px,' + clamp(y - lift, 0, limitY()) + 'px,0)';
  }
  function reflect() {
    buddy.classList.toggle('pinned', mode === 'pinned');
    buddy.classList.toggle('resting', mode === 'rest');
    const roaming = mode === 'wander' && !reduce.matches;
    motion.textContent = roaming ? 'Pin Buddy' : 'Let roam';
    motion.setAttribute('aria-pressed', String(roaming));
    motion.disabled = reduce.matches;
    motion.title = reduce.matches ? 'Roaming is paused with reduced motion enabled' : motion.textContent;
  }
  function stopMovement() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    if (tumble) tumble.cancel();
    tumble = undefined;
    buddy.classList.remove('hopping');
    place();
  }
  function mayRoam() {
    return mode === 'wander' && !document.hidden && !reduce.matches && !chat.open && !drag;
  }
  function schedule(delay = 850 + Math.random() * 2600) {
    clearTimeout(timer);
    if (mayRoam()) timer = setTimeout(hop, delay);
  }
  function hop() {
    if (!mayRoam()) return;
    if (Math.random() < 0.16 && typeof posture.animate === 'function') {
      const direction = Math.random() < .5 ? 1 : -1;
      const turns = [[0,0,0], [.18,16,0], [.42,78,12], [.66,78,12], [.86,-8,0], [1,0,0]];
      tumble = posture.animate(turns.map(([offset, angle, lift]) => ({
        offset, transform: 'rotate(' + angle * direction + 'deg) translateY(' + lift + 'px)'
      })), { duration: 1700, easing: 'cubic-bezier(.5,.05,.5,.95)' });
      tumble.onfinish = () => { tumble = undefined; schedule(700 + Math.random() * 1800); };
      return;
    }
    const fromX = x, fromY = y, floor = Math.max(0, limitY() - 16);
    const step = (Math.random() < .5 ? -1 : 1) * (55 + Math.random() * 120);
    let toX = clamp(x + step, 0, limitX());
    if (toX <= 18 || toX >= limitX() - 18) toX = clamp(x - step, 0, limitX());
    const toY = clamp(Math.random() < .22 ? floor - 24 - Math.random() * 90 :
      (y < floor - 30 ? y + 40 + Math.random() * 80 : floor), 0, limitY());
    const dist = Math.hypot(toX - x, toY - y);
    const arc = Math.min(34, 10 + dist * .14) + (Math.random() < .2 ? 14 : 0);
    const duration = clamp(dist * 4.5, 620, 1500);
    const start = performance.now();
    if (Math.abs(toX - x) > 4) facing = toX >= x ? 1 : -1;
    buddy.style.setProperty('--facing', facing);
    buddy.classList.add('hopping');
    function stepFrame(now) {
      const p = Math.min(1, (now - start) / duration);
      const e = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
      x = fromX + (toX - fromX) * e; y = fromY + (toY - fromY) * e;
      place(arc * Math.sin(Math.PI * p));
      if (p < 1) frame = requestAnimationFrame(stepFrame);
      else { buddy.classList.remove('hopping'); schedule(); }
    }
    frame = requestAnimationFrame(stepFrame);
  }
  function changeMode(value) {
    stopMovement();
    mode = value;
    reflect(); save(); schedule(400);
  }
  motion.addEventListener('click', () => changeMode(mode === 'wander' ? 'pinned' : 'wander'));
  skin.addEventListener('change', () => { document.documentElement.dataset.skin = skin.value; save(); });

  buddy.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    stopMovement();
    suppressClick = false;
    drag = { id: event.pointerId, x, y, startX: event.clientX, startY: event.clientY, moved: false, shaken: false, direction: 0, flips: [] };
    buddy.setPointerCapture(event.pointerId);
  });
  buddy.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id || drag.shaken) return;
    const dx = event.clientX - drag.startX, dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) <= 6) return;
    drag.moved = true;
    const nextX = clamp(drag.x + dx, 0, limitX());
    const increment = nextX - x;
    x = nextX; y = clamp(drag.y + dy, 0, limitY()); place();
    if (chat.open) alignChat();
    if (Math.abs(increment) <= 3) return;
    const direction = Math.sign(increment);
    if (drag.direction && direction !== drag.direction) {
      const now = performance.now();
      drag.flips = drag.flips.filter(time => now - time < 800);
      drag.flips.push(now);
      if (drag.flips.length >= 4) {
        drag.shaken = true;
        changeMode('wander');
        buddy.classList.add('freed');
        setTimeout(() => buddy.classList.remove('freed'), 720);
      }
    }
    drag.direction = direction;
  });
  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const { moved, shaken } = drag;
    drag = undefined;
    suppressClick = moved || event.type === 'pointercancel';
    if (moved && !shaken) changeMode('pinned');
    else schedule();
  }
  buddy.addEventListener('pointerup', finishDrag);
  buddy.addEventListener('pointercancel', finishDrag);
  buddy.addEventListener('lostpointercapture', finishDrag);
  buddy.addEventListener('click', event => {
    if (event.detail !== 0 && suppressClick) { suppressClick = false; return; }
    chat.open ? chat.close() : openChat();
  });

  function blink() {
    clearTimeout(blinkTimer); buddy.classList.remove('blink');
    if (document.hidden || reduce.matches) return;
    blinkTimer = setTimeout(() => {
      buddy.classList.add('blink');
      blinkTimer = setTimeout(blink, 150);
    }, 2600 + Math.random() * 4200);
  }
  window.addEventListener('pointermove', event => {
    if (reduce.matches || document.hidden || event.pointerType === 'touch') return;
    cancelAnimationFrame(gazeFrame);
    gazeFrame = requestAnimationFrame(() => {
      const bounds = buddy.getBoundingClientRect();
      const dx = event.clientX - bounds.x - bounds.width / 2, dy = event.clientY - bounds.y - bounds.height * .46;
      const angle = Math.atan2(dy, dx), radius = Math.min(4, Math.hypot(dx,dy) / 48);
      pupils.setAttribute('transform', 'translate(' + (facing * radius * Math.cos(angle)).toFixed(1) + ' ' + (radius * Math.sin(angle)).toFixed(1) + ')');
    });
  });
  function syncMotion() { stopMovement(); reflect(); schedule(); blink(); }
  reduce.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);

  function alignChat() {
    const rect = buddy.getBoundingClientRect();
    const edge = 8, gap = 14, w = chat.offsetWidth, h = chat.offsetHeight;
    let left = rect.right + gap;
    if (left + w > window.innerWidth - edge) left = rect.left - gap - w;
    if (left < edge) left = clamp(rect.left, edge, window.innerWidth - edge - w);
    chat.style.left = left + 'px';
    chat.style.top = clamp(rect.top + (rect.height - h) / 2, edge, window.innerHeight - edge - h) + 'px';
  }
  function openChat() {
    stopMovement(); chat.show(); alignChat(); buddy.setAttribute('aria-expanded', 'true'); query.focus({ preventScroll: true });
  }
  chat.querySelector('.close').addEventListener('click', () => chat.close());
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && chat.open) { event.preventDefault(); chat.close(); } });
  chat.addEventListener('close', () => { buddy.setAttribute('aria-expanded','false'); buddy.focus({ preventScroll:true }); schedule(); });
  new ResizeObserver(() => {
    stopMovement(); x = clamp(x, 0, limitX()); y = clamp(y, 0, limitY()); place();
    if (chat.open) alignChat();
    schedule();
  }).observe(field);
  reflect(); place(); schedule(); blink();
  if (!reduce.matches && posture.animate) {
    posture.animate([{opacity:0, transform:'translateY(40px) scale(.4)'}, {opacity:1, transform:'translateY(-30px) scale(1.05)',offset:.6}, {opacity:1, transform:'none'}], {duration:820,easing:'cubic-bezier(.34,1.4,.64,1)'});
  }

  const modules = [
    ['Home','🏠'], ['Live View','📹'], ['Cameras','🎥'], ['Cam Health','🩺'], ['Map','🗺️'],
    ['ANPR','🚗'], ['Violations','🚦'], ['VCC','🚙'], ['FRS','🧑'], ['Analytics','📊'],
    ['Search','🔍'], ['Alerts','🔔'], ['Reports','📄'], ['Settings','⚙️']
  ];
  const responses = {
    camera: 'Demo camera health · 8 of 9 cameras are online. The courtyard camera last checked in at 09:42.',
    vehicle: 'Demo vehicle count · 126 today. North gate counted 72 vehicles and south gate counted 54.',
    alert: 'Demo alerts · West entry at 09:32 and east lobby at 09:17. Both are sample records.'
  };
  function message(text, user = false) {
    document.querySelector('#welcome').hidden = true;
    const item = document.createElement('p');
    item.className = 'bubble ' + (user ? 'user-message' : 'buddy-message');
    item.setAttribute('aria-label', user ? 'You' : 'Buddy');
    item.textContent = text;
    document.querySelector('#messages').append(item);
    const thread = document.querySelector('#thread');
    thread.scrollTop = thread.scrollHeight;
  }
  function send(value) {
    const text = value.trim();
    if (!text) return;
    message(text, true);
    query.value = '';
    let answer = 'Try “camera health”, “vehicle count”, or “alerts” for a sample report. Open Jump to module to browse the demo modules.';
    if (/camera|health/i.test(text)) answer = responses.camera;
    else if (/vehicle|traffic|count/i.test(text)) answer = responses.vehicle;
    else if (/alert|frs/i.test(text)) answer = responses.alert;
    message(answer); query.focus({ preventScroll:true });
  }
  document.querySelectorAll('.prompts button').forEach(button => button.addEventListener('click', () => send(button.textContent)));
  document.querySelector('#compose').addEventListener('submit', event => { event.preventDefault(); send(query.value); });
  const tiles = document.querySelector('#tiles');
  modules.forEach(([label, icon]) => {
    const button = document.createElement('button'), glyph = document.createElement('span');
    button.type = 'button'; glyph.textContent = icon; glyph.setAttribute('aria-hidden','true');
    button.append(glyph, document.createTextNode(label));
    button.addEventListener('click', () => {
      document.querySelector('.launcher').open = false;
      message(label, true); message(label + ' selected in the demo workspace.');
      buddy.dispatchEvent(new CustomEvent('iris-buddy:module', { bubbles: true, detail: { label } }));
      query.focus({ preventScroll:true });
    });
    tiles.append(button);
  });
})();
