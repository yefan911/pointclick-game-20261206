export const HOTSPOTS = [
  { id: 'lamp', label: 'Brass Lamp', x: 654, y: 430, r: 46, walkX: 654, walkY: 560 },
  { id: 'door', label: 'Boathouse Door', x: 1118, y: 470, r: 52, walkX: 1118, walkY: 580 },
  { id: 'telescope', label: 'Telescope', x: 873, y: 426, r: 42, walkX: 873, walkY: 560 },
  { id: 'mat', label: 'Doormat', x: 514, y: 496, r: 34, walkX: 514, walkY: 555 },
  { id: 'flask', label: 'Oil Flask', x: 458, y: 412, r: 30, walkX: 458, walkY: 540 },
  { id: 'mira', label: 'Mira', x: 640, y: 480, r: 60, walkX: 640, walkY: 560 },
];

export function hotspotAt(x, y) {
  return HOTSPOTS.find(hotspot => (x - hotspot.x) ** 2 + (y - hotspot.y) ** 2 <= hotspot.r ** 2) ?? null;
}

export function drawHotspotGlow(ctx, hotspot, t, hovered) {
  if (!hotspot) return;
  const time = Number.isFinite(t) ? t : 0;
  const pulse = (Math.sin(time * 3) + 1) / 2;
  const radius = hotspot.r + 3 + pulse * 4;
  ctx.save();
  ctx.strokeStyle = `rgba(239, 190, 100, ${hovered ? 0.48 + pulse * 0.24 : 0.12 + pulse * 0.08})`;
  ctx.lineWidth = hovered ? 3 : 1.5;
  ctx.shadowColor = '#efbe64';
  ctx.shadowBlur = hovered ? 16 : 7;
  ctx.beginPath();
  ctx.arc(hotspot.x, hotspot.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  if (hovered) {
    ctx.shadowBlur = 0;
    ctx.font = '18px Georgia';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const width = ctx.measureText(hotspot.label).width + 28;
    const y = hotspot.y - hotspot.r - 39;
    ctx.fillStyle = 'rgba(23, 25, 28, 0.94)';
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(hotspot.x - width / 2, y, width, 30, 15);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f4d698';
    ctx.fillText(hotspot.label, hotspot.x, y + 15);
  }
  ctx.restore();
}
