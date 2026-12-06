// Interface: reputation hearts, order ticket, dialogue bar, inventory strip and hover label.
import { orderOf } from './story.js';
import { INGREDIENT_NAMES } from './recipes.js';

function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function heart(ctx, x, y, filled) {
  ctx.fillStyle = filled ? '#ff5d73' : 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(x, y + 10);
  ctx.bezierCurveTo(x - 16, y - 6, x - 6, y - 16, x, y - 6);
  ctx.bezierCurveTo(x + 6, y - 16, x + 16, y - 6, x, y + 10);
  ctx.fill();
}
function wrapText(ctx, text, maxWidth) {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) { const test = line ? `${line} ${w}` : w; if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test; }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

export function drawHeartsAndTicket(ctx, state) {
  ctx.fillStyle = 'rgba(10,10,26,0.72)'; rr(ctx, 16, 14, 252, 56, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,233,168,0.5)'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('REPUTATION', 30, 32);
  for (let i = 0; i < 5; i++) heart(ctx, 44 + i * 42, 56, i < state.hearts);
  // order ticket (top right, clear of the moon)
  const order = orderOf(state);
  ctx.fillStyle = '#f6ecd2'; rr(ctx, 872, 118, 288, 86, 8); ctx.fill();
  ctx.strokeStyle = '#a08c5a'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#5b2121'; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(state.finished ? 'ALL ORDERS SERVED' : order.ticket, 890, 142);
  ctx.fillStyle = '#3a2b1a'; ctx.font = '18px Georgia, serif';
  ctx.fillText(state.finished ? 'Dawn — stall closed' : order.ailment, 890, 168);
  ctx.fillStyle = '#7c4a12'; ctx.font = 'bold 16px Georgia, serif';
  const shortNeed = { moonleaf: 'Moon', ember: 'Ember', rainwater: 'Rain' };
  const need = state.finished ? '★ ★ ★' : `Need: ${order.recipe.map((r) => shortNeed[r]).join(' → ')}`;
  ctx.fillText(need, 890, 190);
}

export function drawDialogue(ctx, state) {
  ctx.fillStyle = 'rgba(12,10,28,0.92)'; rr(ctx, 16, 578, 880, 96, 14); ctx.fill();
  ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#f2c14e'; rr(ctx, 32, 590, 150, 30, 8); ctx.fill();
  ctx.fillStyle = '#241a08'; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(state.speaker.toUpperCase(), 107, 606);
  ctx.fillStyle = '#fff7e0'; ctx.font = '24px Georgia, serif'; ctx.textAlign = 'left';
  const lines = wrapText(ctx, state.dialogue, 820);
  lines.forEach((ln, i) => ctx.fillText(ln, 40, 634 + i * 26));
}

const SLOT_ICONS = {
  mortar: (ctx, x, y) => { ctx.fillStyle = '#6b7280'; ctx.beginPath(); ctx.ellipse(x, y + 4, 20, 11, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(x - 20, y - 6, 40, 10); },
  spoon: (ctx, x, y) => { ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.ellipse(x - 8, y - 6, 9, 6, -0.6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 2, y - 2); ctx.lineTo(x + 14, y + 10); ctx.stroke(); },
  moonleaf: (ctx, x, y) => { ctx.fillStyle = '#2fbf71'; ctx.beginPath(); ctx.ellipse(x, y, 17, 9, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#14532d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 14, y + 5); ctx.lineTo(x + 14, y - 5); ctx.stroke(); },
  ember: (ctx, x, y) => { const g = ctx.createRadialGradient(x, y, 2, x, y, 18); g.addColorStop(0, '#ffb347'); g.addColorStop(1, '#c2410c'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 15, 10, 0.4, 0, Math.PI * 2); ctx.fill(); },
  rainwater: (ctx, x, y) => { ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.moveTo(x, y - 14); ctx.bezierCurveTo(x + 11, y + 2, x + 9, y + 12, x, y + 12); ctx.bezierCurveTo(x - 9, y + 12, x - 11, y + 2, x, y - 14); ctx.fill(); },
};
export function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(12,10,28,0.92)'; rr(ctx, 912, 578, 352, 96, 14); ctx.fill();
  ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 928, 594);
  const slots = [{ id: 'mortar', label: 'Mortar' }, { id: 'spoon', label: 'Spoon' }];
  const shortLabels = { moonleaf: 'MOON', ember: 'EMBER', rainwater: 'RAIN' };
  state.mortarContents.forEach((id) => slots.push({ id, label: shortLabels[id] || INGREDIENT_NAMES[id] }));
  slots.slice(0, 5).forEach((slot, i) => {
    const sx = 928 + i * 66;
    ctx.fillStyle = 'rgba(255,247,224,0.1)'; rr(ctx, sx, 606, 58, 58, 10); ctx.fill();
    ctx.strokeStyle = 'rgba(255,233,168,0.65)'; ctx.lineWidth = 1.5; ctx.stroke();
    SLOT_ICONS[slot.id](ctx, sx + 29, 630);
    ctx.fillStyle = '#fff7e0'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(slot.label.toUpperCase(), sx + 29, 656);
  });
  // hint strip under dialogue
  ctx.fillStyle = 'rgba(255,233,168,0.95)'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(state.hint, 24, 694);
  ctx.fillStyle = 'rgba(255,247,224,0.75)'; ctx.font = '15px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText(state.muted ? 'M: sound off · R: restart' : 'M: mute · R: restart', 1256, 694);
}

export function drawHoverLabel(ctx, state) {
  if (!state.hover) return;
  const text = `${state.hover.label}  [${state.hover.key}]`;
  ctx.font = 'bold 19px Georgia, serif';
  const w = ctx.measureText(text).width + 22;
  const x = Math.min(Math.max(state.mouseX + 16, 8), 1280 - w - 8);
  const y = Math.max(state.mouseY - 44, 8);
  ctx.fillStyle = 'rgba(12,10,28,0.92)'; rr(ctx, x, y, w, 34, 8); ctx.fill();
  ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#fff7e0'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 11, y + 18);
}
