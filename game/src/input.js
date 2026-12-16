// input.js — mouse and keyboard, translated into stage coordinates for main.js.
import { STAGE, PANEL } from './config.js';
export function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * STAGE.width / rect.width,
    y: (event.clientY - rect.top) * STAGE.height / rect.height,
  };
}
export function panelAt(point) {
  if (point.y < PANEL.top || point.y > PANEL.top + PANEL.height) return null;
  if (point.x >= PANEL.leftX && point.x <= PANEL.leftX + PANEL.width) {
    return { side: 0, x: point.x - PANEL.leftX, y: point.y - PANEL.top };
  }
  if (point.x >= PANEL.rightX && point.x <= PANEL.rightX + PANEL.width) {
    return { side: 1, x: point.x - PANEL.rightX, y: point.y - PANEL.top };
  }
  return null;
}
export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointermove', (e) => handlers.onHover(panelAt(stagePoint(canvas, e))));
  canvas.addEventListener('pointerdown', (e) => {
    const point = stagePoint(canvas, e);
    handlers.onPress(panelAt(point), point);
  });
  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Tab'].includes(key)) e.preventDefault();
    handlers.onKey(key, e.shiftKey);
  });
}
