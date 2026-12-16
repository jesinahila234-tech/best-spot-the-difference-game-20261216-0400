// audio.js — tiny WebAudio synth: chimes, buzzes and fanfares, no audio files.
let context = null;
function ensureContext() {
  if (!context) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) context = new AC();
  }
  if (context && context.state === 'suspended') context.resume();
  return context;
}
function tone(freq, at, dur, type, gain) {
  const ctx = ensureContext(); if (!ctx) return;
  const osc = ctx.createOscillator(), amp = ctx.createGain();
  const start = ctx.currentTime + at;
  osc.type = type; osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start); osc.stop(start + dur + 0.05);
}
export function unlockAudio() { ensureContext(); }
export function playFind(combo) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.26, 'sine', 0.14);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}
export function playMistake() {
  tone(180, 0, 0.18, 'sawtooth', 0.07);
  tone(140, 0.08, 0.22, 'sawtooth', 0.07);
}
export function playHint() {
  tone(1180, 0, 0.16, 'sine', 0.1);
  tone(1560, 0.09, 0.22, 'sine', 0.09);
}
export function playTick() { tone(980, 0, 0.06, 'square', 0.035); }
export function playSceneClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.14));
}
export function playTimeout() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.12));
}
export function playClick() { tone(720, 0, 0.07, 'triangle', 0.06); }
