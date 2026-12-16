// shots.js — deterministic screenshot presets (?shot=cover|play|late).
// Only reachable through the query string; normal play never sees these states.
export function shotPreset(search) {
  const name = new URLSearchParams(search).get('shot');
  const presets = {
    cover: { scene: 0, found: [0, 3, 4], score: 1240, combo: 2, hints: 2, mistakes: 1, timeLeft: 97, hintIndex: 5 },
    play: { scene: 1, found: [1, 3, 6, 7], score: 2860, combo: 3, hints: 2, mistakes: 1, timeLeft: 121, hintIndex: -1, crosshair: { x: 492, y: 148 } },
    late: { scene: 2, found: [0, 2, 3, 5, 6, 8, 9, 10], score: 5120, combo: 4, hints: 1, mistakes: 2, timeLeft: 64, hintIndex: 4, crosshair: { x: 438, y: 178 } },
  };
  return presets[name] ? { name, ...presets[name] } : null;
}
