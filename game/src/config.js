// config.js — stage geometry, scene table and scoring constants.
export const STAGE = { width: 1280, height: 720 };
export const PANEL = { width: 608, height: 552, top: 108, leftX: 20, rightX: 652 };
export const HUD = { height: 100 };
export const SCENES = [
  { id: 'harbor', name: 'Scene 1 · Lantern Harbor', place: 'Dusk harbour & lighthouse', seconds: 150, hints: 3, accent: '#ffb454' },
  { id: 'snow', name: 'Scene 2 · Cable-Car Village', place: 'Snow night & frozen lake', seconds: 180, hints: 3, accent: '#8fd8ff' },
  { id: 'oasis', name: 'Scene 3 · Oasis Caravan', place: 'Sunset dunes & palm pool', seconds: 210, hints: 4, accent: '#ff9d7a' },
];
export const SCORE = { find: 200, comboStep: 40, mistake: -60, hint: -80, timeBonusPerSecond: 4, mistakeSeconds: 5 };
export function panelOrigin(side) {
  return { x: side === 0 ? PANEL.leftX : PANEL.rightX, y: PANEL.top };
}
export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
export function gradeFor(score, mistakes) {
  if (score >= 5200 && mistakes <= 3) return 'S · Lantern Keeper';
  if (score >= 4400) return 'A · Sharp-Eyed Sailor';
  if (score >= 3400) return 'B · Tide Watcher';
  if (score >= 2200) return 'C · Harbour Guest';
  return 'D · Still Squinting';
}
