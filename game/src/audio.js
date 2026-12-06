// Gentle procedural WebAudio: a market bell, a soft thock, a warm chime. No audio files.
let ctx = null;
function ensureCtx() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type, gain, when) {
  const c = ensureCtx(); if (!c) return;
  const t = c.currentTime + (when || 0);
  const osc = c.createOscillator(); const g = c.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(c.destination); osc.start(t); osc.stop(t + dur + 0.02);
}
export function playBell(state) { if (!state.muted) { tone(1318, 0.35, 'sine', 0.05); tone(1975, 0.25, 'sine', 0.025, 0.02); } }
export function playThock(state) { if (!state.muted) tone(140, 0.09, 'triangle', 0.12); }
export function playChime(state) { if (!state.muted) { tone(880, 0.3, 'sine', 0.05); tone(1174, 0.4, 'sine', 0.04, 0.09); } }
export function playSoft(state) { if (!state.muted) tone(523, 0.12, 'sine', 0.03); }
