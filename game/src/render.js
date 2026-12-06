// Frame composition: painted scene, Mira, hotspot glows, dialogue, inventory, banners.
import { drawScene } from './scene.js';
import { drawMira, MIRA_H } from './character.js';
import { HOTSPOTS, drawHotspotGlow } from './hotspots.js';
import { drawInventory } from './inventory.js';

export function drawFrame(ctx, state, t) {
  drawScene(ctx, { doorOpen: state.doorOpen, lampLit: state.lampLit, lampGlow: state.lampGlow }, t);

  for (const hs of HOTSPOTS) {
    if (hs.id === 'mira') continue;
    if (hs.id === 'mat' && state.hasKey) continue;
    if (hs.id === 'flask' && state.hasFlask) continue;
    drawHotspotGlow(ctx, hs, t, state.hoverId === hs.id);
  }

  const moving = Math.abs(state.targetX - state.x) > 4;
  drawMira(ctx, state.x, state.y, state.dir, state.walkPhase, moving);

  if (state.hoverId === 'mira') {
    drawHotspotGlow(ctx, HOTSPOTS.find((h) => h.id === 'mira'), t, true);
  }

  // Title strip on the opening frame.
  if (state.showTitle) {
    ctx.save();
    ctx.fillStyle = 'rgba(10,14,20,0.55)';
    ctx.beginPath();
    ctx.roundRect(340, 18, 600, 64, 14);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f3d9a4';
    ctx.font = 'bold 34px Georgia';
    ctx.fillText('MIRA AND THE LAST LIGHT', 640, 52);
    ctx.font = '16px Georgia';
    ctx.fillStyle = '#cfd8e3';
    ctx.fillText('a point-and-click miniature · click to walk and look', 640, 74);
    ctx.restore();
  }

  if (state.dialogue.isActive()) state.dialogue.draw(ctx, 1280, 720, t);

  drawInventory(ctx, state.held, state.selectedId, 1280);

  if (state.won) {
    ctx.save();
    ctx.fillStyle = 'rgba(10,14,20,0.45)';
    ctx.beginPath();
    ctx.roundRect(390, 120, 500, 92, 16);
    ctx.fill();
    ctx.strokeStyle = '#e6b65c';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f3d9a4';
    ctx.font = 'bold 36px Georgia';
    ctx.fillText('THE LIGHT BURNS AGAIN', 640, 162);
    ctx.font = '18px Georgia';
    ctx.fillStyle = '#e8eef5';
    ctx.fillText('Press R to play again', 640, 194);
    ctx.restore();
  }

  if (state.hoverLabel && !state.dialogue.isActive()) {
    ctx.save();
    ctx.font = 'bold 20px Georgia';
    const w = ctx.measureText(state.hoverLabel).width + 28;
    ctx.fillStyle = 'rgba(10,14,20,0.8)';
    ctx.beginPath();
    ctx.roundRect(state.mouseX - w / 2, state.mouseY - 44, w, 32, 9);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f3d9a4';
    ctx.fillText(state.hoverLabel, state.mouseX, state.mouseY - 21);
    ctx.restore();
  }
  void MIRA_H;
}
