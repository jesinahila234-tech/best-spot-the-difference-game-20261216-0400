// differences.js — the hidden changes. Coordinates are panel-local (608 x 552).
// Each scene painter receives variant=false for the left picture and variant=true
// for the right picture, and applies exactly these changes, nothing else.
export const DIFFERENCES = [
  [ // Lantern Harbor — 7
    { x: 92, y: 86, r: 44, label: 'The moon is full on the right' },
    { x: 438, y: 96, r: 36, label: 'An extra gull' },
    { x: 226, y: 238, r: 34, label: 'A harbour lantern is missing' },
    { x: 210, y: 302, r: 32, label: 'A cottage window went dark' },
    { x: 535, y: 295, r: 40, label: 'The lighthouse band changed colour' },
    { x: 222, y: 402, r: 46, label: 'The sail lost its stripe' },
    { x: 455, y: 488, r: 36, label: 'The buoy changed colour' },
  ],
  [ // Cable-Car Village — 9
    { x: 520, y: 76, r: 42, label: 'The moon is full on the right' },
    { x: 180, y: 182, r: 42, label: 'The red cable car turned blue' },
    { x: 420, y: 222, r: 40, label: 'A cable-car window went dark' },
    { x: 150, y: 388, r: 32, label: 'A chalet window went dark' },
    { x: 328, y: 280, r: 38, label: 'An extra puff of chimney smoke' },
    { x: 70, y: 306, r: 36, label: 'The pine lost its star' },
    { x: 500, y: 452, r: 42, label: 'The snowman scarf changed colour' },
    { x: 84, y: 474, r: 36, label: 'The signpost arrow flipped' },
    { x: 348, y: 492, r: 38, label: 'A lake lantern reflection is missing' },
  ],
  [ // Oasis Caravan — 11
    { x: 200, y: 64, r: 34, label: 'A bright star appeared' },
    { x: 455, y: 82, r: 36, label: 'An extra desert bird' },
    { x: 94, y: 284, r: 38, label: 'A coconut is missing' },
    { x: 140, y: 306, r: 34, label: 'The tent flag changed colour' },
    { x: 301, y: 380, r: 34, label: 'A caravan lantern is missing' },
    { x: 526, y: 410, r: 34, label: 'A tent lantern went dark' },
    { x: 218, y: 418, r: 44, label: 'A saddle blanket changed colour' },
    { x: 426, y: 436, r: 40, label: 'A camel tassel is missing' },
    { x: 560, y: 320, r: 38, label: 'The desert flower is missing' },
    { x: 300, y: 482, r: 40, label: 'A lotus appeared on the pool' },
    { x: 540, y: 502, r: 36, label: 'A water jar stripe changed colour' },
  ],
];
export function differenceCount(sceneIndex) { return DIFFERENCES[sceneIndex].length; }
export function hitDifference(sceneIndex, found, x, y) {
  const list = DIFFERENCES[sceneIndex];
  let best = -1, bestDist = Infinity;
  for (let i = 0; i < list.length; i++) {
    if (found.has(i)) continue;
    const d = list[i];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  }
  return best;
}
export function nearestUnfound(sceneIndex, found, seed) {
  const open = DIFFERENCES[sceneIndex].map((d, i) => i).filter((i) => !found.has(i));
  if (!open.length) return -1;
  return open[Math.abs(seed) % open.length];
}
