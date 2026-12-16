// art-snow.js — Scene 2 painter: cable cars over a snowy village at night.
// variant=true applies the nine snow differences listed in differences.js.
import { skyGradient, circle, ellipse, roundRect, poly, line, star, starField, cloud, moon, lantern, litWindow, pineTree, seededField } from './art-helpers.js';

function cableCar(ctx, x, y, body, variant, darkWindowHere) {
  line(ctx, x, y - 52, x, y - 26, '#1d2440', 4);
  roundRect(ctx, x - 14, y - 58, 28, 9, 4, '#1d2440');
  roundRect(ctx, x - 34, y - 26, 68, 54, 10, body);
  roundRect(ctx, x - 34, y - 26, 68, 12, 6, 'rgba(255,255,255,0.85)');
  litWindow(ctx, x - 26, y - 8, 20, 22, true, '#1d2440');
  litWindow(ctx, x + 6, y - 8, 20, 22, !(variant && darkWindowHere), '#1d2440');
  roundRect(ctx, x - 34, y + 20, 68, 8, 4, 'rgba(20,24,48,0.45)');
}
function chalet(ctx, x, y, w, h, wall, variant, darkWindowHere, smokeHere) {
  roundRect(ctx, x, y, w, h, 4, wall);
  poly(ctx, [[x - 12, y + 6], [x + w + 12, y + 6], [x + w / 2, y - 40]], '#5d3a4a');
  poly(ctx, [[x - 12, y + 6], [x + w + 12, y + 6], [x + w / 2, y - 40]], 'rgba(255,255,255,0.0)');
  ctx.strokeStyle = '#eef6ff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 10, y + 4); ctx.lineTo(x + w / 2, y - 38); ctx.lineTo(x + w + 10, y + 4); ctx.stroke();
  roundRect(ctx, x + w * 0.68, y - 34, 13, 26, 2, '#7a5560');
  // Chimney smoke; the extra puff is a difference on the middle chalet.
  const puffs = smokeHere && variant ? 4 : 3;
  for (let i = 0; i < puffs; i++) {
    ctx.globalAlpha = 0.75 - i * 0.14;
    circle(ctx, x + w * 0.68 + 7 + i * 9, y - 46 - i * 15, 7 + i * 3.4, '#dfeaf6');
  }
  ctx.globalAlpha = 1;
  litWindow(ctx, x + 12, y + 16, 20, 24, !(variant && darkWindowHere), '#3a2b3f');
  litWindow(ctx, x + w - 34, y + 16, 20, 24, true, '#3a2b3f');
  roundRect(ctx, x + w / 2 - 10, y + h - 34, 20, 34, 8, '#4a2f42');
  for (let i = 0; i < 5; i++) lantern(ctx, x + 8 + i * (w - 16) / 4, y + 8, 0.5, i % 2 ? '#ff9d7a' : '#ffd97a', true);
}
export function paintSnow(ctx, variant, t) {
  skyGradient(ctx, [[0, '#101a3e'], [0.55, '#27406e'], [1, '#5d7fa8']], 430);
  starField(ctx, 80, 4242, 250, '#eaf4ff');
  moon(ctx, 520, 76, 28, variant, 'rgba(220,238,255,0.5)', '#24365f');
  cloud(ctx, 150, 62, 0.9, 'rgba(180,205,235,0.5)');
  cloud(ctx, 350, 92, 0.7, 'rgba(180,205,235,0.42)');
  // Mountain ridges with snow caps.
  poly(ctx, [[0, 360], [90, 190], [180, 300], [270, 160], [380, 310], [470, 205], [608, 330], [608, 360]], '#31497a');
  for (const [x, y, s] of [[90, 190, 34], [270, 160, 40], [470, 205, 30]]) {
    poly(ctx, [[x - s, y + s * 1.15], [x, y], [x + s, y + s * 1.15], [x + s * 0.4, y + s * 0.8], [x, y + s * 1.05], [x - s * 0.45, y + s * 0.78]], '#eef6ff');
  }
  poly(ctx, [[0, 400], [120, 300], [260, 380], [400, 300], [608, 390], [608, 430], [0, 430]], '#3f5c8c');
  // Cable line and its two cars (colour + dark window are differences).
  line(ctx, -6, 118, 614, 224, '#141c36', 3);
  line(ctx, -6, 128, 614, 234, 'rgba(20,28,54,0.55)', 2);
  roundRect(ctx, 24, 96, 10, 120, 4, '#2c3554'); roundRect(ctx, 566, 196, 10, 110, 4, '#2c3554');
  cableCar(ctx, 180, 182, variant ? '#3a7bd5' : '#d64541', false, false);
  cableCar(ctx, 420, 222, '#e8a13c', variant, true);
  // Village row.
  chalet(ctx, 104, 362, 96, 84, '#8a5f4a', variant, true, false); // dark window near (150,388)
  chalet(ctx, 238, 352, 104, 94, '#a06a4e', variant, false, true); // smoke near (302,296)
  chalet(ctx, 386, 366, 92, 80, '#7a5244', variant, false, false);
  // Decorated pine (its star is a difference) and plain pines.
  pineTree(ctx, 70, 446, 1.35, '#1e4d3f', '#2a6d55');
  for (const [a, b, c] of seededField(16, 99)) {
    circle(ctx, 70 + (a - 0.5) * 52 * (0.4 + b), 340 + b * 92, 3.2, ['#ff7a66', '#ffd97a', '#8fd8ff'][Math.floor(c * 3)]);
  }
  if (!variant) star(ctx, 70, 306, 13, '#ffd97a');
  pineTree(ctx, 530, 440, 1.15, '#1e4d3f', '#2a6d55');
  pineTree(ctx, 576, 452, 0.9, '#245c49', '#2f7d60');
  pineTree(ctx, 36, 462, 0.85, '#245c49', '#2f7d60');
  // Snowfield and frozen lake.
  ctx.fillStyle = '#e8f1fb'; ctx.fillRect(0, 438, 608, 114);
  ellipse(ctx, 300, 512, 215, 34, '#b9d9ee');
  ellipse(ctx, 300, 508, 190, 27, '#cfe8f7');
  ctx.strokeStyle = 'rgba(90,140,180,0.5)'; ctx.lineWidth = 2;
  for (const [x, y, w] of [[170, 502, 70], [330, 522, 90], [240, 534, 60]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.4, y + 5); ctx.lineTo(x + w, y - 3); ctx.stroke();
  }
  // Lantern posts around the lake; one reflection is a difference.
  for (const x of [128, 238, 348, 458]) {
    line(ctx, x, 470, x, 442, '#2c3554', 4);
    lantern(ctx, x, 436, 0.85, '#ffb454', true);
    if (!(variant && x === 348)) { ctx.globalAlpha = 0.4; roundRect(ctx, x - 3, 486, 7, 26, 3, '#ffb454'); ctx.globalAlpha = 1; }
  }
  // Signpost (arrow direction is a difference).
  line(ctx, 84, 512, 84, 452, '#5b3a2a', 6);
  const dir = variant ? -1 : 1;
  poly(ctx, [[84 - 26 * dir, 462], [84 + 30 * dir, 462], [84 + 42 * dir, 474], [84 + 30 * dir, 486], [84 - 26 * dir, 486]], '#a06a3e');
  circle(ctx, 84, 474, 3.4, '#5b3a2a');
  // Snowman (scarf colour is a difference).
  ellipse(ctx, 500, 496, 30, 24, '#ffffff'); circle(ctx, 500, 458, 19, '#ffffff');
  roundRect(ctx, 484, 430, 32, 8, 3, '#2c3554'); roundRect(ctx, 490, 410, 20, 22, 3, '#2c3554');
  circle(ctx, 493, 454, 2.6, '#1d2440'); circle(ctx, 507, 454, 2.6, '#1d2440');
  poly(ctx, [[500, 460], [522, 464], [500, 466]], '#e8762e');
  roundRect(ctx, 482, 472, 36, 10, 5, variant ? '#3a7bd5' : '#d64541');
  roundRect(ctx, 508, 480, 9, 22, 4, variant ? '#3a7bd5' : '#d64541');
  line(ctx, 476, 488, 448, 470, '#5b3a2a', 4); line(ctx, 524, 488, 550, 472, '#5b3a2a', 4);
  circle(ctx, 500, 492, 3, '#2c3554'); circle(ctx, 500, 504, 3, '#2c3554');
  // Falling snow, identical in both panels at any instant.
  ctx.fillStyle = '#ffffff';
  for (const [a, b, c] of seededField(90, 31337)) {
    const y = (b * 552 + t * (0.012 + c * 0.02)) % 552;
    ctx.globalAlpha = 0.35 + c * 0.6;
    ctx.beginPath(); ctx.arc(a * 608 + Math.sin(t / 900 + c * 9) * 6, y, 1.1 + c * 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
