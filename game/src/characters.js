// Painted characters: the teal-robed apothecary behind the counter and tonight's customers.
function ellipse(ctx, x, y, rx, ry, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
function poly(ctx, pts, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); }

export function drawApothecary(ctx, state) {
  const x = state.playerX;
  const bob = state.walking ? Math.abs(Math.sin(state.walkPhase)) * 5 : Math.sin(state.time * 1.6) * 1.5;
  const baseY = 470 - bob;
  // shadow on the stall floor
  ellipse(ctx, x, 468, 52, 9, 'rgba(0,0,0,0.35)');
  // teal robe (clear silhouette against the warm stall)
  poly(ctx, [[x - 44, baseY], [x - 30, baseY - 118], [x + 30, baseY - 118], [x + 44, baseY]], '#0e7c86');
  poly(ctx, [[x - 30, baseY - 118], [x + 30, baseY - 118], [x + 18, baseY - 40], [x - 18, baseY - 40]], '#12a3b4');
  // sash + pouch
  ctx.fillStyle = '#f2c14e'; ctx.fillRect(x - 32, baseY - 62, 64, 10);
  ellipse(ctx, x + 26 * state.facing, baseY - 46, 11, 13, '#b5651d');
  // arms: one reaches while pounding
  const reach = state.pounding > 0 ? Math.sin(state.time * 14) * 10 : 0;
  ctx.strokeStyle = '#0e7c86'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 26, baseY - 104); ctx.lineTo(x - 44, baseY - 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 26, baseY - 104); ctx.lineTo(x + 42, baseY - 62 + reach); ctx.stroke();
  ellipse(ctx, x - 45, baseY - 56, 7, 7, '#f0c297'); ellipse(ctx, x + 43, baseY - 60 + reach, 7, 7, '#f0c297');
  // head, hat, scarf
  ellipse(ctx, x, baseY - 138, 24, 27, '#f0c297');
  poly(ctx, [[x - 34, baseY - 156], [x + 34, baseY - 156], [x + 16, baseY - 184], [x - 16, baseY - 184]], '#0b5e66');
  ctx.fillStyle = '#f2c14e'; ctx.fillRect(x - 34, baseY - 160, 68, 6);
  ctx.fillStyle = '#e4572e'; ctx.fillRect(x - 17, baseY - 116, 34, 7); // scarf band below the chin
  ctx.fillStyle = '#263238';
  ellipse(ctx, x - 8 + state.facing * 3, baseY - 140, 3, 4, '#263238');
  ellipse(ctx, x + 8 + state.facing * 3, baseY - 140, 3, 4, '#263238');
  ctx.strokeStyle = '#8d5524'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + state.facing * 3, baseY - 128, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

export function drawCustomer(ctx, state, who) {
  const x = 1152; const baseY = 585;
  const sway = Math.sin(state.time * 1.3) * 2;
  ellipse(ctx, x, baseY + 4, 56, 10, 'rgba(0,0,0,0.4)');
  if (who === 'sari') {
    poly(ctx, [[x - 46, baseY], [x - 26, baseY - 150 + sway], [x + 26, baseY - 150 + sway], [x + 46, baseY]], '#a4133c');
    poly(ctx, [[x - 26, baseY - 150 + sway], [x + 26, baseY - 150 + sway], [x + 14, baseY - 70], [x - 14, baseY - 70]], '#c9184a');
    ctx.strokeStyle = '#a4133c'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 24, baseY - 138 + sway); ctx.lineTo(x - 40, baseY - 84); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 24, baseY - 138 + sway); ctx.lineTo(x + 38, baseY - 86); ctx.stroke();
    ellipse(ctx, x, baseY - 176 + sway, 23, 26, '#c68642');
    ellipse(ctx, x, baseY - 202 + sway, 13, 12, '#1d1d1d'); // hair bun
    poly(ctx, [[x - 23, baseY - 182 + sway], [x + 23, baseY - 182 + sway], [x + 23, baseY - 164 + sway], [x - 23, baseY - 164 + sway]], '#1d1d1d');
    ctx.fillStyle = '#ffd166'; ctx.fillRect(x - 18, baseY - 160 + sway, 36, 6); // scarf band
    ellipse(ctx, x - 8, baseY - 176 + sway, 3, 4, '#1d1d1d'); ellipse(ctx, x + 8, baseY - 176 + sway, 3, 4, '#1d1d1d');
    ctx.strokeStyle = '#7f5539'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, baseY - 164 + sway, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else {
    // Bram the ferryman: broad coat, cap, beard
    poly(ctx, [[x - 50, baseY], [x - 34, baseY - 152 + sway], [x + 34, baseY - 152 + sway], [x + 50, baseY]], '#5c4033');
    poly(ctx, [[x - 34, baseY - 152 + sway], [x + 34, baseY - 152 + sway], [x + 20, baseY - 66], [x - 20, baseY - 66]], '#7f5539');
    ctx.strokeStyle = '#5c4033'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 30, baseY - 140 + sway); ctx.lineTo(x - 46, baseY - 80); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 30, baseY - 140 + sway); ctx.lineTo(x + 44, baseY - 82); ctx.stroke();
    ellipse(ctx, x, baseY - 178 + sway, 25, 27, '#e0ac69');
    poly(ctx, [[x - 20, baseY - 164 + sway], [x + 20, baseY - 164 + sway], [x + 10, baseY - 138 + sway], [x - 10, baseY - 138 + sway]], '#d9d9d9'); // beard
    ctx.fillStyle = '#33415c'; ctx.fillRect(x - 27, baseY - 208 + sway, 54, 14);
    ctx.fillRect(x - 34, baseY - 196 + sway, 68, 6);
    ellipse(ctx, x - 9, baseY - 182 + sway, 3, 4, '#1d1d1d'); ellipse(ctx, x + 9, baseY - 182 + sway, 3, 4, '#1d1d1d');
  }
}
