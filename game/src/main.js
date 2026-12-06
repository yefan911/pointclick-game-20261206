// Mira and the Last Light — boot, loop, walking, puzzle logic, dialogue flow.
// ?shot=start|play|end&seed=N stages a scene and sets window.__shotReady.
import { W, GROUND_Y, WALK_SPEED, LINES } from './config.js';
import { DialogueBox } from './dialogue.js';
import { HOTSPOTS, hotspotAt } from './hotspots.js';
import { inventoryHit } from './inventory.js';
import { createInput } from './input.js';
import { drawFrame } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = createInput(canvas);

export function createState() {
  return {
    x: 640, y: GROUND_Y, targetX: 640, dir: 1, walkPhase: 0,
    held: [], selectedId: null,
    hasKey: false, hasFlask: false,
    doorOpen: false, lampLit: false, lampGlow: 0,
    won: false, showTitle: true,
    dialogue: new DialogueBox(),
    hoverId: null, hoverLabel: '', mouseX: 640, mouseY: 360,
    pendingHotspot: null, startedAt: 0,
  };
}

const state = createState();
state.dialogue.say(LINES.intro);

function say(lines) { state.dialogue.say(lines); }

function refreshHeld() {
  state.held = [];
  if (state.hasKey) state.held.push('key');
  if (state.hasFlask) state.held.push('flask');
}

function useHotspot(hs) {
  const sel = state.selectedId;
  if (hs.id === 'mira') {
    say(state.lampLit ? LINES.miraDone : state.doorOpen ? LINES.miraMid : LINES.miraEarly);
    return;
  }
  if (hs.id === 'telescope') { say(LINES.telescope); return; }
  if (hs.id === 'mat') {
    if (!state.hasKey) { state.hasKey = true; refreshHeld(); say(LINES.matBefore); }
    else say(LINES.matAfter);
    return;
  }
  if (hs.id === 'flask') {
    if (!state.hasFlask) { state.hasFlask = true; refreshHeld(); say(LINES.flaskBefore); }
    else say(LINES.flaskAfter);
    return;
  }
  if (hs.id === 'door') {
    if (state.doorOpen) { say(LINES.doorAgain); return; }
    if (sel === 'key') {
      state.doorOpen = true; state.selectedId = null; say(LINES.doorOpen); return;
    }
    say(sel ? LINES.doorWrongItem : LINES.doorLocked);
    return;
  }
  if (hs.id === 'lamp') {
    if (state.lampLit) { say(LINES.miraDone); return; }
    if (sel === 'flask' && state.hasFlask) {
      state.lampLit = true; state.selectedId = null; state.won = true;
      say(LINES.lampLit); return;
    }
    say(sel ? LINES.lampWrongItem : LINES.lampNoOil);
  }
}

function walkTo(x, thenHotspot) {
  state.targetX = Math.max(90, Math.min(1190, x));
  state.pendingHotspot = thenHotspot || null;
}

function handleClick(p) {
  if (state.dialogue.isActive()) { state.dialogue.advance(); return; }
  const inv = inventoryHit(p.x, p.y, W);
  if (inv && state.held.includes(inv)) {
    state.selectedId = state.selectedId === inv ? null : inv;
    return;
  }
  const hs = hotspotAt(p.x, p.y);
  if (hs) {
    const spot = HOTSPOTS.find((h) => h.id === hs.id);
    walkTo(spot.walkX, spot);
    return;
  }
  if (p.y < 640) walkTo(p.x, null);
}

canvas.addEventListener('gameclick', (ev) => handleClick(ev.detail));

function update(dt) {
  const dx = state.targetX - state.x;
  if (Math.abs(dx) > 3) {
    const step = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
    state.x += step;
    state.dir = step > 0 ? 1 : -1;
    state.walkPhase += dt * 9;
  } else if (state.pendingHotspot) {
    const spot = state.pendingHotspot;
    state.pendingHotspot = null;
    useHotspot(spot);
  }
  if (state.lampLit && state.lampGlow < 1) state.lampGlow = Math.min(1, state.lampGlow + dt * 0.7);
  const hs = hotspotAt(input.mouse.x, input.mouse.y);
  state.hoverId = hs ? hs.id : null;
  state.hoverLabel = hs ? (state.selectedId && hs.id !== 'mira' ? `${state.selectedId === 'key' ? 'Brass Key' : 'Oil Flask'} → ${hs.label}` : hs.label) : '';
  state.mouseX = input.mouse.x; state.mouseY = input.mouse.y;
  if (input.consumeAdvance() && state.dialogue.isActive()) state.dialogue.advance();
  if (input.pressed('KeyR') && state.won) resetGame();
}

function resetGame() {
  const keep = state.dialogue;
  Object.assign(state, createState());
  state.dialogue = keep;
  state.dialogue.say(LINES.intro);
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;
  state.dialogue.setLineTime(t);
  update(dt);
  drawFrame(ctx, state, t);
  requestAnimationFrame(loop);
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, state);
  drawFrame(ctx, state, 6);
  requestAnimationFrame(() => { drawFrame(ctx, state, 6.05); window.__shotReady = true; });
} else {
  requestAnimationFrame(loop);
}

window.__game = state;
window.__handleClick = handleClick;
