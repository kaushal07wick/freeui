const surface = document.querySelector('.pond-water');
const canvas = surface.querySelector('canvas');
const still = surface.querySelector('img');
const controls = document.querySelector('.pond-tools');
const looks = [...controls.querySelectorAll('[name="look"]')];
const backgrounds = controls.querySelector('select');
const status = document.querySelector('.pond-message');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const params = new URLSearchParams(location.search);
let look = looks.find(input => input.value === params.get('look')) ?? looks[0];
let pond;
let backdropVersion = 0;

function showStatus(text) {
  status.textContent = text;
  status.hidden = !text || controls.hidden;
}

function setLook(input) {
  look = input;
  input.checked = true;
  surface.dataset.look = input.value;
  still.src = input.dataset.poster;
  pond?.setLook(input.value);
}

async function setBackdrop() {
  const version = ++backdropVersion;
  const image = backgrounds.value;
  surface.style.backgroundImage = image ? 'url("' + image + '")' : '';
  surface.toggleAttribute('data-backdrop', Boolean(image));
  try {
    await pond?.setBackdrop(image || null);
    if (version === backdropVersion) showStatus('');
  } catch {
    if (version === backdropVersion) showStatus('This background image could not be loaded.');
  }
}

function start() {
  pond?.destroy();
  pond = undefined;
  canvas.hidden = motion.matches;
  if (motion.matches) return;
  try {
    pond = window.createKoiPond(canvas, { look: look.value });
    setBackdrop();
  } catch {
    canvas.hidden = true;
    showStatus('Still preview');
  }
}

const initialBed = [...backgrounds.options].find(option => option.textContent.toLowerCase().replaceAll(' ', '-') === params.get('bed'));
if (initialBed) backgrounds.value = initialBed.value;
controls.hidden = params.has('background');
if (controls.hidden) canvas.tabIndex = -1;
setLook(look);
setBackdrop();
start();
for (const input of looks) input.addEventListener('change', () => setLook(input));
backgrounds.addEventListener('change', setBackdrop);
canvas.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  pond?.feed(0.5, 0.5);
});
motion.addEventListener('change', start);
window.addEventListener('pagehide', () => { pond?.destroy(); pond = undefined; });
window.addEventListener('pageshow', event => { if (event.persisted) start(); });
