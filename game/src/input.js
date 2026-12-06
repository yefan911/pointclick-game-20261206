// Mouse and keyboard: clicks walk/use, hover labels hotspots, keys advance dialogue.
export function createInput(canvas) {
  const mouse = { x: 640, y: 360, down: false };
  const keys = new Set();

  function toGame(ev) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - r.left) / r.width) * 1280,
      y: ((ev.clientY - r.top) / r.height) * 720,
    };
  }

  canvas.addEventListener('pointermove', (ev) => {
    const p = toGame(ev);
    mouse.x = p.x; mouse.y = p.y;
  });
  canvas.addEventListener('pointerdown', (ev) => {
    const p = toGame(ev);
    mouse.x = p.x; mouse.y = p.y; mouse.down = true;
    canvas.dispatchEvent(new CustomEvent('gameclick', { detail: p }));
  });
  window.addEventListener('keydown', (ev) => {
    keys.add(ev.code);
    if (ev.code === 'Space' || ev.code === 'Enter') ev.preventDefault();
  });
  window.addEventListener('keyup', (ev) => keys.delete(ev.code));

  return {
    mouse,
    pressed(code) { return keys.has(code); },
    consumeAdvance() {
      if (keys.has('Enter') || keys.has('Space')) { keys.delete('Enter'); keys.delete('Space'); return true; }
      return false;
    },
  };
}
