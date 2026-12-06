// Mouse and keyboard input: hover names what responds; clicks and keys dispatch actions.
import { hotspotAt, hotspotById, VIEW } from './config.js';

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  // The canvas uses object-fit: contain, so account for letterboxing when the
  // window aspect differs from 16:9: scale to the fitted content, then offset.
  const scale = Math.min(rect.width / VIEW.width, rect.height / VIEW.height);
  const offsetX = (rect.width - VIEW.width * scale) / 2;
  const offsetY = (rect.height - VIEW.height * scale) / 2;
  return {
    x: (event.clientX - rect.left - offsetX) / scale,
    y: (event.clientY - rect.top - offsetY) / scale,
  };
}

export function attachInput(canvas, state, actions) {
  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPoint(canvas, event);
    state.mouseX = p.x; state.mouseY = p.y;
    state.hover = hotspotAt(p.x, p.y);
    canvas.style.cursor = state.hover ? 'pointer' : 'default';
  });
  canvas.addEventListener('click', (event) => {
    const p = canvasPoint(canvas, event);
    const h = hotspotAt(p.x, p.y);
    if (h) actions.activate(h.id);
  });
  window.addEventListener('keydown', (event) => {
    const k = event.key;
    if (k === '1') actions.activate('moonleaf');
    else if (k === '2') actions.activate('ember');
    else if (k === '3') actions.activate('rainwater');
    else if (k === 'b' || k === 'B') actions.activate('book');
    else if (k === 'p' || k === 'P') actions.activate('mortar');
    else if (k === ' ') { event.preventDefault(); actions.space(); }
    else if (k === 'r' || k === 'R') actions.restart();
    else if (k === 'm' || k === 'M') { state.muted = !state.muted; }
  });
  return { hotspotById };
}
