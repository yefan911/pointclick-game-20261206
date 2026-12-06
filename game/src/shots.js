// Staged screenshot scenes: each plays the real state forward so the frame is
// what a short game really looks like. start = opening, play = mid-puzzle
// (key + flask held, dialogue open), end = lamp lit, game won.
import { LINES } from './config.js';

export function stageShot(name, state) {
  if (name === 'play') {
    state.hasKey = true;
    state.hasFlask = true;
    state.held = ['key', 'flask'];
    state.x = 873; state.targetX = 873; state.dir = 1;
    state.showTitle = false;
    state.dialogue.say(LINES.telescope);
    state.dialogue.setLineTime(0);
    return;
  }
  if (name === 'end') {
    state.hasKey = true;
    state.hasFlask = true;
    state.held = ['key', 'flask'];
    state.doorOpen = true;
    state.lampLit = true;
    state.lampGlow = 1;
    state.won = true;
    state.x = 548; state.targetX = 548; state.dir = 1;
    state.showTitle = false;
    state.dialogue.say(LINES.lampLit);
    state.dialogue.setLineTime(0);
    return;
  }
  // start: opening frame, intro dialogue showing, Mira centre.
  state.x = 640; state.targetX = 640;
  state.dialogue.say(LINES.intro);
  state.dialogue.setLineTime(0);
}
