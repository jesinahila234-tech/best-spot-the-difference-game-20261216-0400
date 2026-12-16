// art-harbor.js — Scene 1 painter: dusk harbour, lighthouse, lanterns and boats.
// variant=true applies the seven harbour differences listed in differences.js.
import { skyGradient, circle, ellipse, roundRect, poly, line, starField, cloud, bird, moon, lantern, litWindow, seededField } from './art-helpers.js';

function cottage(ctx, x, y, w, h, wall, roof, variant, darkWindowHere) {
  roundRect(ctx, x, y, w, h, 4, wall);
  poly(ctx, [[x - 8, y + 4], [x + w + 8, y + 4], [x + w / 2, y - 34]], roof);
  roundRect(ctx, x + w * 0.62, y - 30, 12, 24, 2, '#6b4a5a');
  litWindow(ctx, x + 12, y + 18, 20, 24, true, '#3c2b3f');
  litWindow(ctx, x + w - 34, y + 18, 20, 24, !(variant && darkWindowHere), '#3c2b3f');
  roundRect(ctx, x + w / 2 - 10, y + h - 36, 20, 36, 8, '#4a2f42');
  circle(ctx, x + w / 2 + 5, y + h - 18, 2.4, '#ffd97a');
}
function sailboat(ctx, x, y, scale, hull, variant, striped) {
  line(ctx, x, y - 118 * scale, x, y, '#3a2b33', 4 * scale);
  poly(ctx, [[x + 4 * scale, y - 112 * scale], [x + 4 * scale, y - 14 * scale], [x + 62 * scale, y - 14 * scale]], '#fff3dd');
  if (striped && !variant) { // the sail stripe that vanishes on the right
    ctx.save(); ctx.beginPath();
    ctx.moveTo(x + 4 * scale, y - 112 * scale); ctx.lineTo(x + 4 * scale, y - 14 * scale); ctx.lineTo(x + 62 * scale, y - 14 * scale); ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#e4572e'; ctx.fillRect(x, y - 62 * scale, 70 * scale, 15 * scale);
    ctx.fillStyle = '#2a9d8f'; ctx.fillRect(x, y - 40 * scale, 70 * scale, 9 * scale);
    ctx.restore();
  }
  poly(ctx, [[x - 4 * scale, y - 100 * scale], [x - 4 * scale, y - 14 * scale], [x - 44 * scale, y - 14 * scale]], '#f6d8a8');
  poly(ctx, [[x, y - 118 * scale], [x + 26 * scale, y - 110 * scale], [x, y - 100 * scale]], '#e4572e');
  poly(ctx, [[x - 58 * scale, y], [x + 68 * scale, y], [x + 46 * scale, y + 26 * scale], [x - 36 * scale, y + 26 * scale]], hull);
  roundRect(ctx, x - 58 * scale, y - 5 * scale, 126 * scale, 8 * scale, 4, '#5b3a2a');
  lantern(ctx, x - 44 * scale, y - 22 * scale, 0.75 * scale, '#ffb454', true);
}
function lighthouse(ctx, variant) {
  // Rocky point, then the striped tower; the middle band is difference 5.
  poly(ctx, [[452, 392], [608, 392], [608, 340], [560, 322], [500, 336], [468, 362]], '#3d3654');
  poly(ctx, [[480, 392], [540, 352], [592, 392]], '#4c4266');
  const bands = ['#f4ead8', '#e4572e', '#f4ead8', variant ? '#2a9d8f' : '#e4572e', '#f4ead8'];
  for (let i = 0; i < bands.length; i++) {
    const y = 176 + i * 34, inset = i * 2.2;
    poly(ctx, [[508 + inset, y + 34], [562 - inset, y + 34], [560 - inset, y], [510 + inset, y]], bands[i]);
  }
  roundRect(ctx, 528, 286, 15, 24, 6, '#3c2b3f');
  litWindow(ctx, 529, 214, 13, 16, true, '#3c2b3f');
  roundRect(ctx, 500, 162, 70, 14, 4, '#3c2b3f');
  for (let i = 0; i < 6; i++) line(ctx, 506 + i * 12, 162, 506 + i * 12, 148, '#3c2b3f', 3);
  roundRect(ctx, 518, 122, 34, 28, 4, '#ffd97a');
  line(ctx, 535, 122, 535, 150, '#3c2b3f', 3);
  poly(ctx, [[512, 124], [558, 124], [535, 100]], '#c73e2c');
  circle(ctx, 535, 98, 4, '#ffd97a');
  // Beam sweeping left over the water.
  const beam = ctx.createLinearGradient(520, 136, 250, 210);
  beam.addColorStop(0, 'rgba(255,225,150,0.34)'); beam.addColorStop(1, 'rgba(255,225,150,0)');
  ctx.fillStyle = beam;
  poly(ctx, [[518, 128], [518, 146], [248, 226], [248, 196]], 'rgba(255,225,150,0.16)');
}
export function paintHarbor(ctx, variant, t) {
  skyGradient(ctx, [[0, '#2b2a5e'], [0.42, '#7a3b69'], [0.72, '#e2703a'], [1, '#ffb454']], 360);
  starField(ctx, 46, 1234, 170, '#ffe9c9');
  moon(ctx, 92, 86, 30, variant, 'rgba(255,233,184,0.5)', '#4a3370');
  cloud(ctx, 222, 66, 1, 'rgba(255,190,160,0.75)');
  cloud(ctx, 398, 48, 0.8, 'rgba(255,170,150,0.65)');
  cloud(ctx, 512, 84, 0.62, 'rgba(255,200,170,0.6)');
  bird(ctx, 318, 128, 1, '#2c2340'); bird(ctx, 372, 104, 0.8, '#2c2340');
  if (variant) bird(ctx, 438, 96, 0.9, '#2c2340'); // difference 2: extra gull
  // Far headland and harbour town.
  poly(ctx, [[0, 352], [0, 300], [90, 272], [210, 300], [330, 282], [440, 318], [608, 330], [608, 352]], '#4a3560');
  cottage(ctx, 34, 282, 84, 78, '#f2c99b', '#8c3b54', variant, false);
  cottage(ctx, 138, 272, 96, 88, '#e8a87c', '#6d2f4f', variant, true); // window at 198,308
  cottage(ctx, 258, 286, 82, 74, '#f6d8a8', '#9c4a3c', variant, false);
  cottage(ctx, 356, 296, 70, 64, '#df9a7a', '#5d2c4e', variant, false);
  // Lantern string sagging across the quay; one lantern is difference 3.
  ctx.strokeStyle = 'rgba(30,20,50,0.85)'; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(18, 196); ctx.quadraticCurveTo(232, 252, 452, 188); ctx.stroke();
  const stringAt = [0.06, 0.2, 0.34, 0.48, 0.62, 0.76, 0.9];
  const lanternColours = ['#ffb454', '#ff7a66', '#ffd97a', '#ff9d7a', '#ffb454', '#ff7a66', '#ffd97a'];
  stringAt.forEach((k, i) => {
    if (variant && i === 3) return; // missing lantern near (232,224)
    const x = 18 + (452 - 18) * k;
    const y = (1 - k) * (1 - k) * 196 + 2 * (1 - k) * k * 252 + k * k * 188;
    lantern(ctx, x, y + 16, 0.95, lanternColours[i], true);
  });
  lighthouse(ctx, variant);
  // Sea with sunset path and ripples.
  const sea = ctx.createLinearGradient(0, 352, 0, 552);
  sea.addColorStop(0, '#b8526b'); sea.addColorStop(0.35, '#5d3a6e'); sea.addColorStop(1, '#1d2a52');
  ctx.fillStyle = sea; ctx.fillRect(0, 352, 608, 200);
  // Stone quay the cottages stand on, with mooring posts.
  ctx.fillStyle = '#43304f'; ctx.fillRect(0, 350, 462, 17);
  ctx.fillStyle = 'rgba(255,200,150,0.25)'; ctx.fillRect(0, 350, 462, 3);
  for (let x = 26; x < 462; x += 58) roundRect(ctx, x, 356, 7, 20, 3, '#2e2138');
  for (const [a, b, c] of seededField(70, 777)) {
    const y = 362 + b * 178, w = 12 + c * 38 * (0.4 + b);
    ctx.globalAlpha = 0.16 + c * 0.4;
    roundRect(ctx, a * 600, y, w, 3, 2, b < 0.4 ? '#ffb454' : '#9fd8e8');
  }
  ctx.globalAlpha = 1;
  // Lantern reflections.
  for (const x of [70, 150, 300, 390]) {
    ctx.globalAlpha = 0.35; roundRect(ctx, x, 366, 7, 52, 3, '#ffb454'); ctx.globalAlpha = 1;
  }
  sailboat(ctx, 198, 452, 1.05, '#8c3b54', variant, true); // striped sail near (205,412)
  sailboat(ctx, 392, 470, 0.62, '#2a6d8f', false, false);
  // Rowboat and buoy (difference 7: buoy colour).
  poly(ctx, [[36, 500], [128, 500], [108, 522], [54, 522]], '#6d4a2f');
  roundRect(ctx, 32, 494, 100, 8, 4, '#8a5f3a');
  line(ctx, 96, 498, 132, 478, '#5b3a2a', 4);
  const bob = Math.sin(t / 700) * 2;
  poly(ctx, [[438, 500 + bob], [472, 500 + bob], [462, 478 + bob], [448, 478 + bob]], variant ? '#2a9d8f' : '#e4572e');
  roundRect(ctx, 446, 488 + bob, 18, 7, 3, '#fff3dd');
  circle(ctx, 455, 474 + bob, 5, '#ffd97a');
  ellipse(ctx, 455, 506 + bob, 26, 5, 'rgba(159,216,232,0.35)');
  // Foreground dock, crates, barrels and a watching cat.
  ctx.fillStyle = '#3a2b3f'; ctx.fillRect(0, 524, 608, 28);
  for (let x = 6; x < 608; x += 46) line(ctx, x, 524, x - 8, 552, 'rgba(255,200,150,0.14)', 3);
  roundRect(ctx, 286, 492, 38, 34, 3, '#8a5f3a'); roundRect(ctx, 292, 464, 30, 30, 3, '#a06a3e');
  line(ctx, 286, 492, 324, 526, '#6d4a2f', 3); line(ctx, 324, 492, 286, 526, '#6d4a2f', 3);
  ellipse(ctx, 348, 508, 15, 19, '#7a4a63'); ellipse(ctx, 348, 490, 15, 5, '#96607c');
  ellipse(ctx, 556, 512, 17, 12, '#241d33'); circle(ctx, 572, 500, 9, '#241d33');
  poly(ctx, [[565, 494], [567, 484], [572, 493]], '#241d33');
  poly(ctx, [[574, 493], [579, 484], [580, 495]], '#241d33');
  ctx.strokeStyle = '#241d33'; ctx.lineWidth = 5; ctx.beginPath();
  ctx.moveTo(542, 514); ctx.quadraticCurveTo(528, 500, 534, 486); ctx.stroke();
  circle(ctx, 575, 499, 1.8, '#ffd97a');
}
