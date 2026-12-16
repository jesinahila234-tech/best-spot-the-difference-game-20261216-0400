// main.js — game state, timer, scoring and the frame loop for Twin Tides.
import { SCENES, SCORE, PANEL } from './config.js';
import { DIFFERENCES, hitDifference, nearestUnfound } from './differences.js';
import { drawGame, BUTTONS } from './render.js';
import { attachInput } from './input.js';
import { shotPreset } from './shots.js';
import { unlockAudio, playFind, playMistake, playHint, playTick, playSceneClear, playTimeout, playClick } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const preset = shotPreset(window.location.search);
const PARTICLE_COLOURS = ['#ffd97a', '#ffb454', '#8fd8ff', '#ff9db8', '#a8e6b0'];

const state = {
  mode: preset ? 'play' : 'start',
  scene: preset ? preset.scene : 0,
  found: new Set(preset ? preset.found : []),
  score: preset ? preset.score : 0,
  combo: preset ? preset.combo : 0,
  hints: preset ? preset.hints : SCENES[0].hints,
  mistakes: preset ? preset.mistakes : 0,
  timeLeft: preset ? preset.timeLeft : SCENES[0].seconds,
  message: '',
  hintIndex: preset ? preset.hintIndex : -1,
  hintUntil: 0,
  lastFound: preset ? preset.found[preset.found.length - 1] : -1,
  lastBonus: 0,
  mistakeMark: null,
  particles: [],
  floaters: [],
  crosshair: { x: 304, y: 276, side: 1, visible: false },
  shakeUntil: 0,
  lastTickSecond: -1,
};
function announce(message) {
  state.message = message;
  if (status) status.textContent = message;
}
function loadScene(index, keepScore) {
  state.scene = index;
  state.found = new Set();
  state.combo = 0;
  state.hints = SCENES[index].hints;
  state.timeLeft = SCENES[index].seconds;
  state.hintIndex = -1;
  state.lastFound = -1;
  state.mistakeMark = null;
  state.particles = [];
  state.floaters = [];
  state.lastTickSecond = -1;
  if (!keepScore) { state.score = 0; state.mistakes = 0; }
  state.mode = 'play';
  announce(SCENES[index].name + ': find ' + DIFFERENCES[index].length + ' differences.');
}
function burst(x, y, side, count) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (i % 5) * 0.31;
    const speed = 0.05 + (i % 7) * 0.016;
    state.particles.push({
      x, y, side, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 0.035,
      life: 620 + (i % 6) * 90, maxLife: 900, size: 2.6 + (i % 4),
      colour: PARTICLE_COLOURS[i % PARTICLE_COLOURS.length],
    });
  }
}
function markAt(panel, now) {
  if (state.mode !== 'play' || !panel) return;
  const index = hitDifference(state.scene, state.found, panel.x, panel.y);
  if (index >= 0) {
    const d = DIFFERENCES[state.scene][index];
    state.found.add(index);
    state.lastFound = index;
    state.combo += 1;
    if (state.hintIndex === index) state.hintIndex = -1;
    const gained = SCORE.find + (state.combo - 1) * SCORE.comboStep;
    state.score += gained;
    burst(d.x, d.y, 0, 20); burst(d.x, d.y, 1, 20);
    state.floaters.push({ x: d.x, y: d.y - 44, side: panel.side, text: '+' + gained, colour: '#ffd97a', born: now });
    playFind(state.combo);
    const left = DIFFERENCES[state.scene].length - state.found.size;
    announce('Found: ' + d.label + '. ' + left + ' to go.');
    if (left === 0) {
      state.lastBonus = Math.round(state.timeLeft) * SCORE.timeBonusPerSecond;
      state.score += state.lastBonus;
      state.mode = 'clear';
      playSceneClear();
      announce('Scene complete. Time bonus ' + state.lastBonus + '.');
    }
  } else {
    state.combo = 0;
    state.mistakes += 1;
    state.score = Math.max(0, state.score + SCORE.mistake);
    state.timeLeft = Math.max(0, state.timeLeft - SCORE.mistakeSeconds);
    state.mistakeMark = { x: panel.x, y: panel.y, side: panel.side, until: now + 750 };
    state.shakeUntil = now + 260;
    state.floaters.push({ x: panel.x, y: panel.y - 34, side: panel.side, text: SCORE.mistake + ' · -5s', colour: '#ff8a7a', born: now });
    playMistake();
    announce('Not there — minus 5 seconds.');
  }
}
function useHint(now) {
  if (state.mode !== 'play') return;
  if (state.hints <= 0) { announce('No hints left in this scene.'); playMistake(); return; }
  const index = nearestUnfound(state.scene, state.found, Math.floor(now / 1000) + state.found.size * 3);
  if (index < 0) return;
  state.hints -= 1;
  state.score = Math.max(0, state.score + SCORE.hint);
  state.hintIndex = index;
  state.hintUntil = now + 3200;
  playHint();
  announce('A lantern glows near one difference…');
}
function advance() {
  if (state.mode === 'start') { loadScene(0, false); playClick(); }
  else if (state.mode === 'paused') { state.mode = 'play'; playClick(); }
  else if (state.mode === 'clear') {
    if (state.scene < 2) loadScene(state.scene + 1, true);
    else { state.mode = 'final'; playSceneClear(); }
  } else if (state.mode === 'timeout') loadScene(state.scene, true);
  else if (state.mode === 'final') loadScene(0, false);
}
attachInput(canvas, {
  onHover(panel) {
    if (panel) {
      state.crosshair = { x: panel.x, y: panel.y, side: panel.side, visible: true };
    }
  },
  onPress(panel, point) {
    unlockAudio();
    const button = BUTTONS.find((b) => point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h);
    if (button && state.mode === 'play') {
      if (button.id === 'hint') useHint(performance.now());
      else if (button.id === 'pause') { state.mode = 'paused'; playClick(); }
      else if (button.id === 'restart') loadScene(state.scene, true);
      return;
    }
    if (state.mode !== 'play') { advance(); return; }
    if (panel) {
      state.crosshair = { x: panel.x, y: panel.y, side: panel.side, visible: true };
      markAt(panel, performance.now());
    }
  },
  onKey(key, shift) {
    unlockAudio();
    const step = shift ? 42 : 16;
    const c = state.crosshair;
    if (key === 'ArrowLeft') { c.x = Math.max(8, c.x - step); c.visible = true; }
    else if (key === 'ArrowRight') { c.x = Math.min(PANEL.width - 8, c.x + step); c.visible = true; }
    else if (key === 'ArrowUp') { c.y = Math.max(8, c.y - step); c.visible = true; }
    else if (key === 'ArrowDown') { c.y = Math.min(PANEL.height - 8, c.y + step); c.visible = true; }
    else if (key === 'Tab') { c.side = 1 - c.side; c.visible = true; }
    else if (key === 'Enter' || key === ' ') {
      if (state.mode !== 'play') advance();
      else markAt({ side: c.side, x: c.x, y: c.y }, performance.now());
    } else if (key === 'h' || key === 'H') useHint(performance.now());
    else if (key === 'p' || key === 'P' || key === 'Escape') {
      if (state.mode === 'play') state.mode = 'paused';
      else if (state.mode === 'paused') state.mode = 'play';
    } else if (key === 'r' || key === 'R') loadScene(state.scene, state.mode !== 'final');
    else if (key >= '1' && key <= '3') loadScene(Number(key) - 1, true);
  },
});
// Screenshot presets get a frozen burst on the most recent find.
if (preset) {
  const d = DIFFERENCES[state.scene][state.lastFound];
  burst(d.x, d.y, 0, 18); burst(d.x, d.y, 1, 18);
  for (const p of state.particles) { p.x += p.vx * 300; p.y += p.vy * 300; p.life = p.maxLife * 0.72; }
  if (preset.crosshair) state.crosshair = { ...preset.crosshair, side: 1, visible: true };
  announce('Found ' + state.found.size + ' of ' + DIFFERENCES[state.scene].length + ' — keep hunting!');
}
let previous = performance.now();
function frame(now) {
  const dt = Math.min(64, now - previous);
  previous = now;
  if (state.mode === 'play' && !preset) {
    state.timeLeft -= dt / 1000;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole; playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.mode = 'timeout';
      playTimeout();
      announce('Time up.');
    }
  }
  if (!preset) {
    if (state.hintIndex >= 0 && now > state.hintUntil) state.hintIndex = -1;
    if (state.mistakeMark && now > state.mistakeMark.until) state.mistakeMark = null;
    for (const p of state.particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.00016 * dt; p.life -= dt;
    }
    state.particles = state.particles.filter((p) => p.life > 0);
    for (const f of state.floaters) f.y -= dt * 0.035;
    state.floaters = state.floaters.filter((f) => now - f.born < 1300);
  }
  ctx.save();
  if (now < state.shakeUntil) {
    const k = (state.shakeUntil - now) / 260;
    ctx.translate(Math.sin(now / 18) * 5 * k, 0);
  }
  drawGame(ctx, state, preset ? 1400 : now);
  ctx.restore();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
