import { advanceMotion, callDolphin, createMotion, paintSwimmer, paintWater } from './dolphin-scene.mjs';

const scene = document.querySelector('.hero-art');
const surface = scene.querySelector('.water-surface');
const canvas = surface.querySelector('canvas');
const fallback = surface.querySelector('img');
const controls = scene.querySelector('.water-controls');
const callButton = controls.querySelector('#call-dolphin');
const toggleButton = controls.querySelector('#toggle-motion');
const callStatus = controls.querySelector('#dolphin-status');

const backdrop = document.createElement('canvas');
const context = canvas.getContext('2d', { alpha: false });
const backdropContext = backdrop.getContext('2d', { alpha: false });

if (context && backdropContext && 'ResizeObserver' in window && 'IntersectionObserver' in window) {
  const motion = createMotion();
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !preference.matches;
  let visible = false;
  let frame = null;
  let latest = null;
  let width = 0;
  let height = 0;

  function draw() {
    if (!width || !height) return;
    context.drawImage(backdrop, 0, 0, width, height);
    paintSwimmer(context, width, height, motion);
  }

  function tick(timestamp) {
    frame = null;
    if (latest !== null) advanceMotion(motion, Math.min((timestamp - latest) / 1000, 0.05));
    latest = timestamp;
    draw();
    reconcileMotion();
  }

  function reconcileMotion() {
    const active = playing && visible && document.visibilityState === 'visible';
    if (active && frame === null) {
      frame = requestAnimationFrame(tick);
    } else if (!active) {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      latest = null;
    }
  }

  function setPlaying(next) {
    playing = next;
    toggleButton.textContent = playing ? 'Pause motion' : 'Resume motion';
    reconcileMotion();
  }

  function callAt(x, y) {
    callDolphin(motion, x, y, playing);
    draw();
    callStatus.textContent = 'Signal sent.';
  }

  new ResizeObserver(([{ contentRect }]) => {
    width = contentRect.width;
    height = contentRect.height;
    if (!width || !height) return;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = backdrop.width = Math.round(width * density);
    canvas.height = backdrop.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    backdropContext.setTransform(density, 0, 0, density, 0, 0);
    paintWater(backdropContext, width, height);
    draw();
  }).observe(surface);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    reconcileMotion();
  }).observe(surface);

  surface.addEventListener('click', event => {
    const bounds = surface.getBoundingClientRect();
    callAt((event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height);
  });
  callButton.addEventListener('click', () => callAt(motion.x < 0.5 ? 0.70 : 0.30, 0.43));
  toggleButton.addEventListener('click', () => setPlaying(!playing));
  preference.addEventListener('change', event => setPlaying(!event.matches));
  document.addEventListener('visibilitychange', reconcileMotion);

  controls.hidden = false;
  fallback.hidden = true;
  canvas.hidden = false;
  surface.classList.add('is-interactive');
  setPlaying(playing);
}
