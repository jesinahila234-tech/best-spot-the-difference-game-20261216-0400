// art-helpers.js — small vector-painting tools shared by the three scene painters.
// Everything is drawn with canvas paths: no images, no fonts, no network.
export function skyGradient(ctx, stops, height) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 608, height);
}
export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}
export function roundRect(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
export function poly(ctx, points, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}
export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
export function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
export function sparkle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
}
// Deterministic pseudo-random field so both panels share identical decoration.
export function seededField(count, seed) {
  const out = []; let s = seed >>> 0;
  for (let i = 0; i < count; i++) {
    s = (s * 1664525 + 1013904223) >>> 0; const a = s / 4294967296;
    s = (s * 1664525 + 1013904223) >>> 0; const b = s / 4294967296;
    s = (s * 1664525 + 1013904223) >>> 0; const c = s / 4294967296;
    out.push([a, b, c]);
  }
  return out;
}
export function starField(ctx, count, seed, maxY, colour) {
  for (const [a, b, c] of seededField(count, seed)) {
    ctx.globalAlpha = 0.35 + c * 0.65;
    circle(ctx, a * 608, b * maxY, 0.8 + c * 1.7, colour);
  }
  ctx.globalAlpha = 1;
}
export function cloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[-34, 6, 20], [-8, -6, 27], [22, -2, 23], [44, 8, 16]]) {
    ctx.beginPath(); ctx.ellipse(x + dx * scale, y + dy * scale, r * scale, r * 0.62 * scale, 0, 0, Math.PI * 2); ctx.fill();
  }
}
export function bird(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour; ctx.lineWidth = 3 * scale; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16 * scale, y + 4 * scale);
  ctx.quadraticCurveTo(x - 6 * scale, y - 8 * scale, x, y);
  ctx.quadraticCurveTo(x + 6 * scale, y - 8 * scale, x + 16 * scale, y + 4 * scale);
  ctx.stroke();
}
export function moon(ctx, x, y, r, full, glowColour, biteColour) {
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6);
  glow.addColorStop(0, glowColour); glow.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x, y, r, '#ffe9b8');
  circle(ctx, x - r * 0.35, y - r * 0.2, r * 0.16, '#f2d491');
  circle(ctx, x + r * 0.25, y + r * 0.35, r * 0.12, '#f2d491');
  if (!full) { // crescent: bite painted in the local sky colour
    ctx.fillStyle = biteColour || '#2b2a5e';
    ctx.beginPath(); ctx.arc(x + r * 0.55, y - r * 0.28, r * 0.86, 0, Math.PI * 2); ctx.fill();
  }
}
export function lantern(ctx, x, y, scale, body, lit) {
  line(ctx, x, y - 14 * scale, x, y - 6 * scale, 'rgba(20,16,40,0.8)', 2);
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 30 * scale);
    glow.addColorStop(0, 'rgba(255,190,90,0.55)'); glow.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(x, y, 30 * scale, 0, Math.PI * 2); ctx.fill();
  }
  ellipse(ctx, x, y, 10 * scale, 12 * scale, lit ? body : '#4a4560');
  ctx.strokeStyle = 'rgba(60,30,20,0.55)'; ctx.lineWidth = 1.4;
  for (const k of [-0.55, 0, 0.55]) {
    ctx.beginPath(); ctx.ellipse(x, y, Math.abs(k) * 10 * scale + 0.5, 12 * scale, 0, 0, Math.PI * 2); ctx.stroke();
  }
  roundRect(ctx, x - 5 * scale, y - 15 * scale, 10 * scale, 4 * scale, 2, '#5b3a2a');
  roundRect(ctx, x - 5 * scale, y + 11 * scale, 10 * scale, 4 * scale, 2, '#5b3a2a');
}
export function litWindow(ctx, x, y, w, h, lit, frame) {
  roundRect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  roundRect(ctx, x, y, w, h, 2, lit ? '#ffd97a' : '#2c3350');
  if (lit) { ctx.fillStyle = 'rgba(255,170,60,0.35)'; ctx.fillRect(x, y + h * 0.55, w, h * 0.45); }
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2);
}
export function pineTree(ctx, x, y, scale, dark, light) {
  roundRect(ctx, x - 4 * scale, y - 14 * scale, 8 * scale, 16 * scale, 3, '#5b3a2a');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 11) * scale, top = y - (96 - i * 26) * scale, base = y - (34 + i * 24) * scale;
    poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x, top]], i % 2 ? light : dark);
  }
}
