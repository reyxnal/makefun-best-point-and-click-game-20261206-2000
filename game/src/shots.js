// Deterministic screenshot poses (?shot=cover|mix|return|dawn) for the entry's own screenshots.
import { say } from './state.js';
import { ORDERS } from './story.js';

export function applyShot(state, name) {
  state.time = 3.25; // frozen lantern sway and ember pulse for repeatable renders
  if (name === 'cover') {
    state.orderIndex = 0; state.phase = 'gather'; state.hearts = 3;
    state.mortarContents = ['moonleaf']; state.playerX = 420; state.targetX = 420; state.facing = -1;
    say(state, 'Bram', ORDERS[0].greeting, 'Moonleaf is in the mortar. The book says Ember Root comes next.');
  } else if (name === 'mix') {
    state.orderIndex = 0; state.phase = 'ready'; state.hearts = 3;
    state.mortarContents = ['moonleaf', 'ember']; state.playerX = 630; state.targetX = 630;
    state.pounding = 1.2; state.steam = 2.0;
    say(state, 'Apothecary', 'Pound, turn, pound… the remedy steams and settles into a smooth paste.', 'Click the Paper Wrap (or press Space) to serve Bram.');
  } else if (name === 'return') {
    state.orderIndex = 2; state.phase = 'gather'; state.hearts = 4; state.served = 2;
    state.mortarContents = ['rainwater']; state.playerX = 745; state.targetX = 745; state.facing = 1;
    say(state, 'Bram', ORDERS[2].greeting, 'Bram remembers your first remedy. Read the book for the sleeping draught.');
  } else if (name === 'dawn') {
    state.orderIndex = 2; state.phase = 'done'; state.finished = true; state.dawn = true;
    state.hearts = 5; state.served = 3; state.mortarContents = [];
    state.playerX = 465; state.targetX = 465;
    say(state, 'Bram', ORDERS[2].servedLine, 'Dawn over the night market. Press R to play another night.');
  }
  return name;
}
export function shotFromUrl() {
  const q = new URLSearchParams(window.location.search);
  const s = q.get('shot');
  return ['cover', 'mix', 'return', 'dawn'].includes(s) ? s : null;
}
