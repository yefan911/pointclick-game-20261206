export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', color: '#d9a441' },
  flask: { id: 'flask', name: 'Oil Flask', color: '#7fb069' },
};

const SLOT_SIZE = 56;
const SLOT_Y = 652;

function slots(W) {
  return [
    { id: 'key', x: W / 2 - 70 },
    { id: 'flask', x: W / 2 + 70 },
  ];
}

function hasItem(held, id) {
  if (!held) return false;
  if (Array.isArray(held) || held instanceof Set) {
    return Array.from(held).some(item => item === id || item?.id === id);
  }
  if (held instanceof Map) return held.has(id);
  if (typeof held === 'string') return held === id;
  return Boolean(held[id]) || held.id === id;
}

export function drawInventory(ctx, held, selectedId, W) {
  ctx.save();
  ctx.fillStyle = '#291f1a';
  ctx.fillRect(0, 648, W, 64);
  ctx.strokeStyle = '#493328';
  ctx.lineWidth = 1;
  for (const y of [650, 665, 690, 710]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (const { id, x } of slots(W)) {
    const left = x - SLOT_SIZE / 2;
    ctx.fillStyle = '#171714';
    ctx.fillRect(left, SLOT_Y, SLOT_SIZE, SLOT_SIZE);
    ctx.strokeStyle = selectedId === id ? '#efbb5b' : '#675141';
    ctx.lineWidth = selectedId === id ? 3 : 1;
    ctx.strokeRect(left, SLOT_Y, SLOT_SIZE, SLOT_SIZE);
    if (!hasItem(held, id)) continue;
    ctx.save();
    ctx.translate(x, SLOT_Y + 21);
    ctx.strokeStyle = ITEMS[id].color;
    ctx.fillStyle = ITEMS[id].color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    if (id === 'key') {
      ctx.beginPath();
      ctx.arc(-12, -3, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-5, -3);
      ctx.lineTo(18, -3);
      ctx.moveTo(10, -3);
      ctx.lineTo(10, 5);
      ctx.moveTo(17, -3);
      ctx.lineTo(17, 3);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-5, -15);
      ctx.lineTo(5, -15);
      ctx.lineTo(5, -6);
      ctx.lineTo(12, 0);
      ctx.lineTo(12, 11);
      ctx.quadraticCurveTo(0, 16, -12, 11);
      ctx.lineTo(-12, 0);
      ctx.lineTo(-5, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#bb945e';
      ctx.fillRect(-6, -18, 12, 5);
    }
    ctx.restore();
    ctx.fillStyle = '#f0dfc3';
    ctx.font = '11px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(ITEMS[id].name, x, 704, 52);
  }
  ctx.restore();
}

export function inventoryHit(x, y, W) {
  if (y < SLOT_Y || y > SLOT_Y + SLOT_SIZE) return null;
  for (const slot of slots(W)) {
    if (Math.abs(x - slot.x) <= SLOT_SIZE / 2) return slot.id;
  }
  return null;
}
