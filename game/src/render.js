// render.js — HUD, twin panels, markers, particles and overlay cards.
// Scene painters draw the pictures; this file draws everything around them.
import { STAGE, PANEL, SCENES, formatClock, gradeFor, panelOrigin } from './config.js';
import { DIFFERENCES } from './differences.js';
import { paintHarbor } from './art-harbor.js';
import { paintSnow } from './art-snow.js';
import { paintOasis } from './art-oasis.js';

const PAINTERS = [paintHarbor, paintSnow, paintOasis];
export const BUTTONS = [
  { id: 'hint', x: 872, y: 674, w: 118, h: 36, label: 'Hint  (H)' },
  { id: 'pause', x: 1002, y: 674, w: 118, h: 36, label: 'Pause  (P)' },
  { id: 'restart', x: 1132, y: 674, w: 124, h: 36, label: 'Restart  (R)' },
];
function text(ctx, value, x, y, size, colour, align, weight) {
  ctx.fillStyle = colour;
  ctx.font = (weight || 700) + ' ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = align || 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}
function pill(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}
function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, STAGE.height);
  g.addColorStop(0, '#141038'); g.addColorStop(0.6, '#0d1230'); g.addColorStop(1, '#090d24');
  ctx.fillStyle = g; ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  ctx.fillStyle = 'rgba(255,220,170,0.5)';
  for (let i = 0; i < 42; i++) {
    const x = (i * 173) % 1280, y = (i * 97) % 720;
    if (y > 100 && y < 668) continue;
    ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
  }
}
function drawHud(ctx, state) {
  const scene = SCENES[state.scene];
  const total = DIFFERENCES[state.scene].length;
  const left = total - state.found.size;
  text(ctx, 'LANTERN HARBOR', 24, 30, 31, '#ffe9b8', 'left', 900);
  text(ctx, 'Twin Tides · spot the difference', 25, 58, 16, '#b9c4e8', 'left', 600);
  text(ctx, scene.name + ' — ' + scene.place, 25, 84, 16, scene.accent, 'left', 800);
  // The big remaining counter, centre stage.
  pill(ctx, 492, 10, 296, 88, 'rgba(24,20,58,0.92)', scene.accent);
  text(ctx, left + ' LEFT', 640, 42, 47, '#ffffff', 'center', 900);
  text(ctx, 'of ' + total + ' differences', 640, 74, 15, '#b9c4e8', 'center', 700);
  for (let i = 0; i < total; i++) {
    ctx.beginPath(); ctx.arc(640 + (i - (total - 1) / 2) * 22, 89, 5, 0, Math.PI * 2);
    ctx.fillStyle = state.found.has(i) ? '#ffd97a' : 'rgba(185,196,232,0.35)'; ctx.fill();
  }
  // Right-hand stats.
  const urgent = state.timeLeft <= 20 && state.mode === 'play';
  const stats = [
    ['TIME', formatClock(state.timeLeft), urgent ? '#ff7a66' : '#ffffff'],
    ['SCORE', String(state.score), '#ffd97a'],
    ['COMBO', 'x' + Math.max(1, state.combo), '#8fd8ff'],
    ['HINTS', String(state.hints), '#ffb4d9'],
    ['MISSES', String(state.mistakes), '#c9b8e8'],
  ];
  stats.forEach(([label, value, colour], i) => {
    const x = 830 + i * 87;
    text(ctx, label, x, 28, 13, '#8f9cc9', 'center', 800);
    text(ctx, value, x, 60, label === 'TIME' ? 32 : 28, colour, 'center', 900);
  });
  if (urgent && Math.floor(state.timeLeft * 2) % 2 === 0) {
    pill(ctx, 790, 82, 92, 20, 'rgba(214,69,65,0.9)');
    text(ctx, 'HURRY!', 836, 92, 13, '#ffffff', 'center', 900);
  }
}
function drawFoundMarker(ctx, d, t, recent) {
  const r = Math.max(24, d.r * 0.78);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 6;
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffb454'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // Check badge on the ring.
  ctx.beginPath(); ctx.arc(d.x + r * 0.72, d.y - r * 0.72, 11, 0, Math.PI * 2);
  ctx.fillStyle = '#2a9d8f'; ctx.fill();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(d.x + r * 0.72 - 5, d.y - r * 0.72);
  ctx.lineTo(d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 4);
  ctx.lineTo(d.x + r * 0.72 + 5.5, d.y - r * 0.72 - 4.5);
  ctx.stroke();
  if (recent) {
    const k = (t % 900) / 900;
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = '#ffd97a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 6 + k * 26, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}
function drawPanel(ctx, state, side, t) {
  const origin = panelOrigin(side);
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.beginPath(); ctx.roundRect(origin.x - 3, origin.y - 3, PANEL.width + 6, PANEL.height + 6, 18);
  ctx.fillStyle = '#2a2456'; ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.roundRect(origin.x, origin.y, PANEL.width, PANEL.height, 15); ctx.clip();
  ctx.translate(origin.x, origin.y);
  PAINTERS[state.scene](ctx, side === 1, t);
  const list = DIFFERENCES[state.scene];
  for (const i of state.found) drawFoundMarker(ctx, list[i], t, state.lastFound === i);
  if (state.hintIndex >= 0 && !state.found.has(state.hintIndex)) {
    const d = list[state.hintIndex];
    const k = (t % 1100) / 1100;
    ctx.globalAlpha = 0.95 - k * 0.55;
    ctx.strokeStyle = '#ff6ec7'; ctx.lineWidth = 5; ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(d.x, d.y, 30 + k * 22, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  if (state.mistakeMark && state.mistakeMark.side === side) {
    const m = state.mistakeMark, s = 15;
    ctx.strokeStyle = '#ff5040'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - s, m.y - s); ctx.lineTo(m.x + s, m.y + s);
    ctx.moveTo(m.x + s, m.y - s); ctx.lineTo(m.x - s, m.y + s);
    ctx.stroke();
  }
  // Particles and floating score text live in panel space.
  for (const p of state.particles) {
    if (p.side !== side) continue;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.colour; ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const f of state.floaters) {
    if (f.side !== side) continue;
    text(ctx, f.text, f.x, f.y, 24, f.colour, 'center', 900);
  }
  // Crosshair on the active panel, ghost twin on the other.
  if (state.crosshair.visible && state.mode === 'play') {
    const c = state.crosshair, ghost = c.side !== side;
    ctx.globalAlpha = ghost ? 0.4 : 1;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(c.x, c.y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffb454'; ctx.lineWidth = 2;
    for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
      ctx.beginPath(); ctx.moveTo(c.x + dx * 0.72, c.y + dy * 0.72);
      ctx.lineTo(c.x + dx, c.y + dy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // Panel label chip.
  pill(ctx, origin.x + 14, origin.y + 12, side === 0 ? 118 : 168, 30, 'rgba(10,12,36,0.72)');
  text(ctx, side === 0 ? 'ORIGINAL' : 'TWIN · SPOT IT', origin.x + 28, origin.y + 27, 15, '#ffe9b8', 'left', 900);
}
function drawFooter(ctx, state) {
  text(ctx, state.message || 'Click either picture where they differ. Arrows + Enter work too.',
    24, 692, 17, '#d8def5', 'left', 700);
  for (const b of BUTTONS) {
    pill(ctx, b.x, b.y, b.w, b.h, 'rgba(38,32,84,0.95)', 'rgba(185,196,232,0.5)');
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 16, '#ffffff', 'center', 800);
  }
}
function drawCard(ctx, title, lines, footer, accent) {
  ctx.fillStyle = 'rgba(7,9,28,0.52)'; ctx.fillRect(0, 0, STAGE.width, STAGE.height);
  const w = 620, h = 150 + lines.length * 34, x = (STAGE.width - w) / 2, y = (STAGE.height - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 26;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fillStyle = 'rgba(22,18,54,0.96)'; ctx.fill();
  ctx.restore();
  ctx.strokeStyle = accent; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.stroke();
  text(ctx, title, STAGE.width / 2, y + 52, 38, '#ffe9b8', 'center', 900);
  lines.forEach((line, i) => text(ctx, line, STAGE.width / 2, y + 104 + i * 34, 19, '#d8def5', 'center', 650));
  pill(ctx, STAGE.width / 2 - 190, y + h - 58, 380, 42, accent);
  text(ctx, footer, STAGE.width / 2, y + h - 36, 18, '#241a10', 'center', 900);
}
function drawOverlay(ctx, state) {
  const scene = SCENES[state.scene];
  if (state.mode === 'start') {
    drawCard(ctx, 'Lantern Harbor: Twin Tides', [
      'Two pictures, almost the same. Find every difference',
      'before the lanterns burn down. Click either picture,',
      'or steer the ring with arrow keys and press Enter.',
      'H hint · P pause · R restart · 1/2/3 scenes',
      'Harbour 7 · Snow village 9 · Oasis 11 differences',
    ], 'Click or press Enter to play', '#ffb454');
  } else if (state.mode === 'paused') {
    drawCard(ctx, 'Paused', ['The tide waits for no one — except now.'], 'Press P or click to resume', '#8fd8ff');
  } else if (state.mode === 'clear') {
    drawCard(ctx, scene.name.split('·')[1].trim() + ' complete!', [
      'Every difference found. Time bonus +' + state.lastBonus + '.',
      'Score ' + state.score + ' · misses ' + state.mistakes,
    ], state.scene < 2 ? 'Click or press Enter for the next scene' : 'Click or press Enter for your grade', scene.accent);
  } else if (state.mode === 'timeout') {
    drawCard(ctx, 'The lanterns went out', [
      (DIFFERENCES[state.scene].length - state.found.size) + ' differences were still hiding.',
      'Score so far ' + state.score + '.',
    ], 'Click or press R to try this scene again', '#ff7a66');
  } else if (state.mode === 'final') {
    drawCard(ctx, 'Voyage complete!', [
      'Final score ' + state.score + ' · misses ' + state.mistakes,
      'Grade: ' + gradeFor(state.score, state.mistakes),
      'Every harbour, village and oasis twin unmasked.',
    ], 'Click or press R to sail again', '#ffd97a');
  }
}
export function drawGame(ctx, state, t) {
  drawBackdrop(ctx);
  drawHud(ctx, state);
  drawPanel(ctx, state, 0, t);
  drawPanel(ctx, state, 1, t);
  drawFooter(ctx, state);
  if (state.mode !== 'play') drawOverlay(ctx, state);
}
