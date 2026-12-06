// The painted stall: indigo night (or dawn), lanterns, canopy, counter and labelled goods.
import { TABLE, hotspotById } from './config.js';

function grad(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); for (const [o, c] of stops) g.addColorStop(o, c); return g; }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function label(ctx, text, cx, y, bg) {
  ctx.font = 'bold 24px Georgia, serif'; const w = ctx.measureText(text).width + 26;
  ctx.fillStyle = bg; rr(ctx, cx - w / 2, y, w, 34, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(255,244,214,0.9)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fff7e0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, cx, y + 18);
}

function drawSky(ctx, state) {
  ctx.fillStyle = state.dawn
    ? grad(ctx, 0, 0, 0, 720, [[0, '#3b4a7a'], [0.45, '#c97b5a'], [0.75, '#f2c14e'], [1, '#5c4033']])
    : grad(ctx, 0, 0, 0, 720, [[0, '#141b3d'], [0.5, '#232a5e'], [0.8, '#3a2b57'], [1, '#241a33']]);
  ctx.fillRect(0, 0, 1280, 720);
  // stars (fixed pattern) and moon
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  for (let i = 0; i < 70; i++) { const sx = (i * 173) % 1280, sy = (i * 97) % 240; ctx.fillRect(sx, sy, 2, 2); }
  const glow = ctx.createRadialGradient(1150, 80, 5, 1150, 80, 90);
  glow.addColorStop(0, 'rgba(255,240,190,0.55)'); glow.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = glow; ctx.fillRect(1050, 0, 200, 180);
  ctx.fillStyle = '#f6e7b8'; ctx.beginPath(); ctx.arc(1150, 80, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = state.dawn ? '#c97b5a' : '#232a5e'; ctx.beginPath(); ctx.arc(1164, 72, 26, 0, Math.PI * 2); ctx.fill();
  // distant rooftops
  ctx.fillStyle = 'rgba(10,12,30,0.85)';
  ctx.beginPath(); ctx.moveTo(0, 300);
  const roofs = [0, 120, 240, 360, 500, 640, 780, 920, 1060, 1280];
  roofs.forEach((rx, i) => { ctx.lineTo(rx, 300 - ((i * 37) % 60)); ctx.lineTo(rx + 60, 300 - ((i * 53) % 70)); });
  ctx.lineTo(1280, 340); ctx.lineTo(0, 340); ctx.closePath(); ctx.fill();
}

function drawLantern(ctx, x, y, r, hue, t) {
  const sway = Math.sin(t * 1.2 + x) * 3;
  ctx.strokeStyle = 'rgba(20,16,10,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + sway, y - r); ctx.stroke();
  const g = ctx.createRadialGradient(x + sway, y, 2, x + sway, y, r * 2.6);
  g.addColorStop(0, 'rgba(255,210,110,0.5)'); g.addColorStop(1, 'rgba(255,210,110,0)');
  ctx.fillStyle = g; ctx.fillRect(x + sway - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  ctx.fillStyle = hue; ctx.beginPath(); ctx.ellipse(x + sway, y, r * 0.82, r, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,40,10,0.55)'; ctx.lineWidth = 1.5;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.ellipse(x + sway, y, Math.abs(i) * r * 0.4 + 3, r, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.fillStyle = '#5c3317'; ctx.fillRect(x + sway - 6, y - r - 4, 12, 5); ctx.fillRect(x + sway - 6, y + r, 12, 5);
}

function drawStall(ctx, state) {
  // back wall + shelf jars
  ctx.fillStyle = '#2e1f16'; ctx.fillRect(150, 210, 980, 250);
  ctx.fillStyle = '#4a3220'; ctx.fillRect(150, 300, 980, 14);
  for (let i = 0; i < 9; i++) {
    const jx = 190 + i * 108;
    ctx.fillStyle = ['#7a5c2e', '#5e7a3a', '#7a3a4a', '#3a5e7a'][i % 4];
    rr(ctx, jx, 258, 44, 42, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(jx + 7, 264, 7, 28);
    ctx.fillStyle = '#3a2413'; ctx.fillRect(jx + 10, 250, 24, 9);
  }
  // canopy: striped teal & cream with scalloped edge
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = i % 2 ? '#f2e3c1' : '#0e7c86';
    ctx.beginPath();
    ctx.moveTo(130 + i * 73, 150); ctx.lineTo(203 + i * 73, 150); ctx.lineTo(213 + i * 73, 212); ctx.lineTo(120 + i * 73, 212);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#0b5e66'; ctx.fillRect(120, 212, 1040, 8);
  for (let i = 0; i < 14; i++) { ctx.fillStyle = i % 2 ? '#f2e3c1' : '#0e7c86'; ctx.beginPath(); ctx.arc(156 + i * 73, 220, 20, 0, Math.PI); ctx.fill(); }
  // poles
  ctx.fillStyle = '#5c4033'; ctx.fillRect(150, 210, 14, 260); ctx.fillRect(1116, 210, 14, 260);
  // lantern strings
  drawLantern(ctx, 250, 120, 26, '#e4572e', state.time);
  drawLantern(ctx, 460, 100, 22, '#f2c14e', state.time);
  drawLantern(ctx, 660, 116, 26, '#e4572e', state.time);
  drawLantern(ctx, 870, 100, 22, '#f2c14e', state.time);
  drawLantern(ctx, 1050, 124, 24, '#e4572e', state.time);
  // stall sign
  ctx.fillStyle = '#3a2413'; rr(ctx, 430, 226, 420, 44, 8); ctx.fill();
  ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 27px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('NIGHT MARKET APOTHECARY', 640, 249);
}

function drawCounter(ctx) {
  ctx.fillStyle = grad(ctx, 0, TABLE.y, 0, TABLE.y + TABLE.height, [[0, '#8a5a33'], [0.2, '#a06a3a'], [1, '#5c3a1e']]);
  ctx.fillRect(TABLE.x, TABLE.y, TABLE.width, TABLE.height);
  ctx.fillStyle = '#c08547'; ctx.fillRect(TABLE.x, TABLE.y, TABLE.width, 16);
  ctx.strokeStyle = 'rgba(40,22,8,0.5)'; ctx.lineWidth = 2;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(TABLE.x, TABLE.y + i * 24); ctx.lineTo(TABLE.x + TABLE.width, TABLE.y + i * 24); ctx.stroke(); }
  for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(TABLE.x + 40 + i * 88, TABLE.y + 30 + (i % 3) * 18); ctx.lineTo(TABLE.x + 96 + i * 88, TABLE.y + 30 + (i % 3) * 18); ctx.stroke(); }
  ctx.fillStyle = '#241a33'; ctx.fillRect(0, 570, 1280, 150);
}

function drawMoonleaf(ctx, h, state) {
  const cx = h.x + h.w / 2;
  ctx.fillStyle = '#8a5a33'; ctx.beginPath(); ctx.moveTo(h.x + 16, h.y + 78); ctx.lineTo(h.x + h.w - 16, h.y + 78); ctx.lineTo(h.x + h.w - 34, h.y + h.h); ctx.lineTo(h.x + 34, h.y + h.h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5c3a1e'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(h.x + 24, h.y + 92 + i * 14); ctx.lineTo(h.x + h.w - 24, h.y + 92 + i * 14); ctx.stroke(); }
  for (let i = 0; i < 9; i++) {
    const lx = h.x + 34 + (i % 3) * 58, ly = h.y + 44 + Math.floor(i / 3) * 18;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate((i - 4) * 0.28 + Math.sin(state.time + i) * 0.03);
    ctx.fillStyle = i % 2 ? '#57cc99' : '#2fbf71';
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#14532d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke();
    ctx.restore();
  }
  label(ctx, '1 · MOONLEAF', cx, h.y - 40, '#14532d');
}
function drawEmber(ctx, h, state) {
  const cx = h.x + h.w / 2;
  ctx.fillStyle = 'rgba(190,220,235,0.28)'; rr(ctx, h.x + 26, h.y + 26, h.w - 52, h.h - 26, 16); ctx.fill();
  ctx.strokeStyle = 'rgba(230,245,255,0.85)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#5c3317'; rr(ctx, h.x + 42, h.y + 8, h.w - 84, 20, 6); ctx.fill();
  for (let i = 0; i < 6; i++) {
    const rx = h.x + 52 + (i % 3) * 34, ry = h.y + 84 + Math.floor(i / 3) * 28;
    const pulse = 0.75 + Math.sin(state.time * 3 + i * 1.7) * 0.25;
    const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, 26);
    g.addColorStop(0, `rgba(255,${Math.floor(140 * pulse + 60)},40,0.95)`); g.addColorStop(1, 'rgba(200,60,20,0.15)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(rx, ry, 16, 11, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(h.x + 40, h.y + 36, 9, 84);
  label(ctx, '2 · EMBER ROOT', cx, h.y - 40, '#7c2d12');
}
function drawRainwater(ctx, h, state) {
  const cx = h.x + h.w / 2;
  ctx.fillStyle = '#46606e'; ctx.beginPath(); ctx.ellipse(cx, h.y + 96, 62, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5d7d8c'; ctx.beginPath(); ctx.ellipse(cx - 14, h.y + 82, 40, 26, -0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#33454f'; ctx.fillRect(cx - 20, h.y + 40, 40, 16);
  ctx.strokeStyle = '#33454f'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 52, h.y + 86); ctx.lineTo(cx + 88, h.y + 62); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, h.y + 52, 44, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,220,255,0.9)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) { const dx = cx + 92 + i * 8, dy = h.y + 70 + ((state.time * 30 + i * 14) % 26); ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx, dy + 8); ctx.stroke(); }
  label(ctx, '3 · RAINWATER', cx, h.y - 40, '#1e4d6b');
}
function drawBook(ctx, h) {
  ctx.fillStyle = '#7a2e2e'; rr(ctx, h.x + 8, h.y + 8, h.w - 16, h.h - 10, 5); ctx.fill();
  ctx.fillStyle = '#f6ecd2'; rr(ctx, h.x + 16, h.y + 14, h.w - 32, h.h - 22, 4); ctx.fill();
  ctx.strokeStyle = '#8a7a52'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(h.x + 26, h.y + 28 + i * 13); ctx.lineTo(h.x + h.w - 26, h.y + 28 + i * 13); ctx.stroke(); }
  label(ctx, 'RECIPE BOOK', h.x + h.w / 2, h.y + h.h + 4, '#5b2121');
}
function drawMortar(ctx, h, state) {
  const cx = h.x + h.w / 2;
  ctx.fillStyle = '#4b5563'; ctx.beginPath(); ctx.ellipse(cx, h.y + 58, 52, 26, 0, 0, Math.PI); ctx.fill();
  ctx.fillRect(cx - 52, h.y + 34, 104, 24);
  ctx.fillStyle = '#6b7280'; ctx.beginPath(); ctx.ellipse(cx, h.y + 34, 52, 12, 0, 0, Math.PI * 2); ctx.fill();
  const cols = { moonleaf: '#2fbf71', ember: '#f06423', rainwater: '#38bdf8' };
  state.mortarContents.forEach((id, i) => { ctx.fillStyle = cols[id]; ctx.beginPath(); ctx.ellipse(cx - 24 + i * 24, h.y + 32, 12, 6, 0, 0, Math.PI * 2); ctx.fill(); });
  const lift = state.pounding > 0 ? Math.abs(Math.sin(state.time * 12)) * 12 : 0;
  ctx.strokeStyle = '#374151'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 30, h.y + 30 - lift); ctx.lineTo(cx + 52, h.y + 2 - lift); ctx.stroke();
  if (state.steam > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 4;
    for (let i = 0; i < 3; i++) {
      const sx = cx - 22 + i * 22, ph = (state.time * 1.4 + i * 0.4) % 1;
      ctx.beginPath(); ctx.moveTo(sx, h.y + 24 - ph * 8);
      ctx.bezierCurveTo(sx - 8, h.y + 6 - ph * 16, sx + 8, h.y - 8 - ph * 16, sx, h.y - 22 - ph * 16); ctx.stroke();
    }
  }
  label(ctx, 'MORTAR', cx, h.y + h.h + 4, '#374151');
}
function drawServe(ctx, h, state) {
  const cx = h.x + h.w / 2;
  ctx.fillStyle = state.phase === 'ready' ? '#ffe9a8' : '#e8dcc0';
  ctx.beginPath(); ctx.moveTo(h.x + 20, h.y + 30); ctx.lineTo(h.x + h.w - 20, h.y + 30); ctx.lineTo(h.x + h.w - 34, h.y + h.h - 8); ctx.lineTo(h.x + 34, h.y + h.h - 8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#a08c5a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#b5651d'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(h.x + 30, h.y + 44); ctx.lineTo(h.x + h.w - 30, h.y + 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, h.y + 30); ctx.lineTo(cx, h.y + h.h - 12); ctx.stroke();
  label(ctx, 'SERVE', cx, h.y + h.h + 4, '#7c4a12');
}

export function drawScene(ctx, state) {
  drawSky(ctx, state);
  drawStall(ctx, state);
  drawMoonleaf(ctx, hotspotById('moonleaf'), state);
  drawEmber(ctx, hotspotById('ember'), state);
  drawRainwater(ctx, hotspotById('rainwater'), state);
  drawCounter(ctx);
  drawBook(ctx, hotspotById('book'));
  drawMortar(ctx, hotspotById('mortar'), state);
  drawServe(ctx, hotspotById('serve'), state);
  // hover highlight ring
  if (state.hover) {
    const h = state.hover;
    ctx.strokeStyle = 'rgba(255,233,168,0.95)'; ctx.lineWidth = 4;
    rr(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, 12); ctx.stroke();
  }
}
export function drawCounterFront(ctx) {
  // counter front overlaps the apothecary's robe hem so he reads as behind the stall
  ctx.fillStyle = 'rgba(70,42,18,0.0)';
  ctx.fillRect(0, 0, 0, 0);
}
