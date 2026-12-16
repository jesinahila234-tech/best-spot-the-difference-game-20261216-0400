// art-oasis.js — Scene 3 painter: sunset oasis, caravan tents and camels.
// variant=true applies the eleven oasis differences listed in differences.js.
import { skyGradient, circle, ellipse, roundRect, poly, line, sparkle, starField, cloud, bird, lantern, seededField } from './art-helpers.js';

function palm(ctx, x, y, scale, lean, variant, dropCoconut) {
  ctx.strokeStyle = '#7a4a2f'; ctx.lineWidth = 11 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 18 * scale, y - 80 * scale, x + lean * 44 * scale, y - 150 * scale); ctx.stroke();
  const topX = x + lean * 44 * scale, topY = y - 150 * scale;
  ctx.strokeStyle = '#2a7d5f'; ctx.lineWidth = 6 * scale;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    const ex = topX + Math.cos(a) * 78 * scale * (i < 3.5 ? -1 : 1) * (0.55 + (i % 3) * 0.22);
    const ey = topY - Math.sin(a) * 34 * scale + 34 * scale;
    ctx.beginPath(); ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + (ex - topX) * 0.6, topY - 30 * scale, ex, ey); ctx.stroke();
  }
  const nuts = dropCoconut && variant ? 2 : 3;
  const spots = [[-9, 8], [8, 10], [0, 17]];
  for (let i = 0; i < nuts; i++) circle(ctx, topX + spots[i][0] * scale, topY + spots[i][1] * scale, 7 * scale, '#8a5f3a');
}
function tent(ctx, x, y, w, h, cloth, variant, flagHere, darkLanternHere) {
  poly(ctx, [[x, y], [x + w, y], [x + w / 2, y - h]], cloth);
  poly(ctx, [[x + w / 2, y - h], [x + w, y], [x + w * 0.72, y]], 'rgba(90,40,30,0.28)');
  ctx.strokeStyle = 'rgba(120,60,40,0.55)'; ctx.lineWidth = 3;
  for (const k of [0.25, 0.5, 0.75]) {
    ctx.beginPath(); ctx.moveTo(x + w * k, y); ctx.lineTo(x + w / 2, y - h); ctx.stroke();
  }
  poly(ctx, [[x + w / 2 - 17, y], [x + w / 2 + 17, y], [x + w / 2, y - h * 0.52]], '#4a2b33');
  line(ctx, x + w / 2, y - h, x + w / 2, y - h - 26, '#5b3a2a', 3.4);
  const flag = flagHere ? (variant ? '#2a9d8f' : '#d64541') : '#e8a13c';
  poly(ctx, [[x + w / 2, y - h - 26], [x + w / 2 + 30, y - h - 18], [x + w / 2, y - h - 9]], flag);
  lantern(ctx, x + w * 0.8, y - 26, 0.8, '#ffb454', !(variant && darkLanternHere));
  line(ctx, x + 6, y, x - 16, y + 16, 'rgba(90,60,40,0.7)', 2.4);
  line(ctx, x + w - 6, y, x + w + 16, y + 16, 'rgba(90,60,40,0.7)', 2.4);
}
function camel(ctx, x, y, scale, variant, blanketHere, tasselHere) {
  ctx.strokeStyle = '#b07a45'; ctx.lineWidth = 8 * scale; ctx.lineCap = 'round';
  for (const dx of [-30, -14, 22, 38]) { ctx.beginPath(); ctx.moveTo(x + dx * scale, y - 26 * scale); ctx.lineTo(x + dx * scale, y + 22 * scale); ctx.stroke(); }
  ellipse(ctx, x, y - 38 * scale, 52 * scale, 27 * scale, '#c68b52');
  ellipse(ctx, x - 12 * scale, y - 64 * scale, 20 * scale, 15 * scale, '#c68b52');
  ellipse(ctx, x + 18 * scale, y - 62 * scale, 17 * scale, 13 * scale, '#bd8148');
  ctx.strokeStyle = '#c68b52'; ctx.lineWidth = 15 * scale;
  ctx.beginPath(); ctx.moveTo(x + 44 * scale, y - 48 * scale);
  ctx.quadraticCurveTo(x + 66 * scale, y - 78 * scale, x + 76 * scale, y - 92 * scale); ctx.stroke();
  ellipse(ctx, x + 84 * scale, y - 94 * scale, 15 * scale, 9 * scale, '#c68b52');
  circle(ctx, x + 80 * scale, y - 97 * scale, 2.4 * scale, '#3a2b22');
  poly(ctx, [[x + 70 * scale, y - 102 * scale], [x + 76 * scale, y - 112 * scale], [x + 78 * scale, y - 100 * scale]], '#b07a45');
  ctx.strokeStyle = '#8a5f3a'; ctx.lineWidth = 4 * scale;
  ctx.beginPath(); ctx.moveTo(x - 50 * scale, y - 48 * scale);
  ctx.quadraticCurveTo(x - 64 * scale, y - 24 * scale, x - 58 * scale, y - 4 * scale); ctx.stroke();
  // Saddle blanket (colour difference on the left camel) and neck tassel.
  const blanket = blanketHere ? (variant ? '#3a7bd5' : '#c73e5a') : '#7a4a8c';
  roundRect(ctx, x - 26 * scale, y - 74 * scale, 44 * scale, 30 * scale, 5, blanket);
  ctx.fillStyle = 'rgba(255,220,150,0.85)';
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 22 * scale + i * 11 * scale, y - 50 * scale, 5 * scale, 7 * scale);
  if (!(variant && tasselHere)) {
    line(ctx, x + 66 * scale, y - 72 * scale, x + 66 * scale, y - 52 * scale, '#d64541', 3.4 * scale);
    circle(ctx, x + 66 * scale, y - 48 * scale, 5.5 * scale, '#ffd97a');
  }
  roundRect(ctx, x - 34 * scale, y - 84 * scale, 16 * scale, 16 * scale, 3, '#8a5f3a');
  roundRect(ctx, x + 20 * scale, y - 82 * scale, 15 * scale, 15 * scale, 3, '#a06a3e');
}
export function paintOasis(ctx, variant, t) {
  skyGradient(ctx, [[0, '#3b2a63'], [0.4, '#a03d63'], [0.72, '#e8762e'], [1, '#ffc46b']], 380);
  starField(ctx, 78, 2026, 150, '#ffe9c9');
  if (variant) sparkle(ctx, 200, 64, 15, '#fff3c9'); // difference: bright star
  // Low sun with a halo, half sunk behind the far dune.
  const halo = ctx.createRadialGradient(304, 252, 30, 304, 252, 190);
  halo.addColorStop(0, 'rgba(255,205,110,0.75)'); halo.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(304, 252, 190, 0, Math.PI * 2); ctx.fill();
  circle(ctx, 304, 252, 58, '#ffd97a');
  circle(ctx, 304, 252, 48, '#ffe9a8');
  cloud(ctx, 110, 120, 0.9, 'rgba(255,170,140,0.7)');
  cloud(ctx, 500, 150, 0.8, 'rgba(255,180,150,0.6)');
  bird(ctx, 150, 92, 0.9, '#3a2340'); bird(ctx, 392, 108, 0.75, '#3a2340');
  if (variant) bird(ctx, 455, 82, 0.85, '#3a2340'); // extra bird
  // Dune layers.
  poly(ctx, [[0, 380], [0, 300], [150, 268], [330, 306], [480, 276], [608, 312], [608, 380]], '#c96a45');
  poly(ctx, [[0, 430], [0, 356], [190, 322], [390, 362], [608, 336], [608, 430]], '#e08a4e');
  ctx.strokeStyle = 'rgba(255,220,170,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 356); ctx.quadraticCurveTo(190, 322, 390, 362); ctx.quadraticCurveTo(500, 380, 608, 336); ctx.stroke();
  // Tents, palms, desert plant.
  tent(ctx, 52, 428, 150, 104, '#f0d3a0', variant, true, false); // flag near (128,312)
  tent(ctx, 412, 436, 142, 96, '#e8c491', variant, false, true); // lantern near (482,392)? x=412+113=525
  palm(ctx, 44, 448, 1.15, 1, variant, true); // coconuts near (86,218)? top=44+50=94, y=448-172=276
  palm(ctx, 566, 452, 1.05, -1, variant, false);
  palm(ctx, 150, 470, 0.72, 1, false, false);
  // Flowering desert plant (flower is a difference).
  ctx.strokeStyle = '#2a7d5f'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(560, 392); ctx.lineTo(560, 322); ctx.stroke();
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(560, 356); ctx.quadraticCurveTo(534, 356, 534, 332); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(560, 344); ctx.quadraticCurveTo(586, 344, 586, 320); ctx.stroke();
  if (!variant) { for (let i = 0; i < 5; i++) circle(ctx, 560 + Math.cos(i * 1.26) * 8, 312 + Math.sin(i * 1.26) * 8, 6.5, '#ff7a9d'); circle(ctx, 560, 312, 5, '#ffd97a'); }
  // Lantern string between the tents; one lantern is a difference.
  ctx.strokeStyle = 'rgba(40,24,50,0.85)'; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(150, 338); ctx.quadraticCurveTo(304, 392, 452, 344); ctx.stroke();
  [0.12, 0.3, 0.5, 0.7, 0.88].forEach((k, i) => {
    if (variant && i === 2) return; // missing lantern near (304,376)
    const x = 150 + (452 - 150) * k;
    const y = (1 - k) * (1 - k) * 338 + 2 * (1 - k) * k * 392 + k * k * 344;
    lantern(ctx, x, y + 15, 0.9, ['#ffb454', '#ff7a66', '#ffd97a', '#ff9d7a', '#ffb454'][i], true);
  });
  // Sand foreground and the oasis pool.
  ctx.fillStyle = '#eda55c'; ctx.fillRect(0, 428, 608, 124);
  poly(ctx, [[0, 428], [200, 414], [420, 432], [608, 420], [608, 428], [0, 428]], '#f2b56e');
  for (const [a, b, c] of seededField(46, 555)) {
    ctx.globalAlpha = 0.25 + c * 0.4;
    roundRect(ctx, a * 600, 436 + b * 106, 14 + c * 30, 3, 2, '#c97e42');
  }
  ctx.globalAlpha = 1;
  ellipse(ctx, 300, 492, 150, 38, '#2a7d8f');
  ellipse(ctx, 300, 488, 136, 32, '#3aa3b8');
  ellipse(ctx, 262, 482, 62, 13, 'rgba(255,220,150,0.55)');
  for (const [x, y] of [[212, 496], [386, 500], [338, 472]]) {
    ellipse(ctx, x, y, 17, 7, '#2a7d5f');
  }
  if (variant) { // lotus that appears on the right
    for (const dx of [-11, 0, 11]) ellipse(ctx, 300 + dx, 482 - Math.abs(dx) * 0.3, 8, 12, '#ff9db8');
    circle(ctx, 300, 480, 4.5, '#ffd97a');
  }
  // Camels drinking at the pool edge.
  camel(ctx, 218, 470, 0.92, variant, true, false); // blanket near (218,418)
  camel(ctx, 372, 478, 0.82, variant, false, true); // tassel near (426,430)
  // Water jars in the foreground (stripe colour is a difference).
  for (const [x, s, stripe] of [[84, 1, '#2a7d8f'], [128, 0.78, '#c73e5a'], [540, 1.05, variant ? '#3a7bd5' : '#c73e5a']]) {
    ellipse(ctx, x, 512, 20 * s, 26 * s, '#a85f3a');
    roundRect(ctx, x - 8 * s, 478 * 1, 16 * s, 12 * s, 3, '#8a4a2f');
    ctx.fillStyle = stripe; ctx.fillRect(x - 19 * s, 502, 38 * s, 8 * s);
    ellipse(ctx, x, 480, 9 * s, 4 * s, '#5b3a2a');
  }
  // Grass tufts at the waterline.
  ctx.strokeStyle = '#2a7d5f'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (const x of [168, 186, 424, 444, 250, 356]) {
    for (const lean of [-7, 0, 7]) { ctx.beginPath(); ctx.moveTo(x, 510); ctx.quadraticCurveTo(x + lean, 492, x + lean * 1.7, 480); ctx.stroke(); }
  }
}
