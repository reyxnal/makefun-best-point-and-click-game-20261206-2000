// Entry point: wires state, actions, input and the render loop for Night Market Apothecary.
import { createState, resetState, say } from './state.js';
import { orderOf } from './story.js';
import { tryAddIngredient, poundMortar, serveRemedy } from './recipes.js';
import { walkTo, updateWalk } from './walk.js';
import { drawScene } from './scene.js';
import { drawApothecary, drawCustomer } from './characters.js';
import { drawHeartsAndTicket, drawDialogue, drawInventory, drawHoverLabel } from './ui.js';
import { attachInput } from './input.js';
import { hotspotById } from './config.js';
import { applyShot, shotFromUrl } from './shots.js';
import { playBell, playThock, playChime, playSoft } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
const shotName = shotFromUrl();
if (shotName) applyShot(state, shotName);

function talkToCustomer() {
  const order = orderOf(state);
  state.talkCount += 1;
  if (state.pendingGreeting) {
    state.pendingGreeting = false;
    say(state, order.name, order.greeting, 'Click the Recipe Book for the remedy, then gather in order.');
  } else if (state.finished) {
    say(state, 'Bram', 'Best apothecary on the river. See you tomorrow night!');
  } else {
    say(state, order.name, state.talkCount % 2 ? order.talkAgain : order.greeting, 'The Recipe Book knows the cure and its order.');
  }
  playBell(state);
}
function readRecipeBook() {
  say(state, 'Recipe Book', orderOf(state).clue, 'Gather the ingredients in exactly that order: keys 1, 2, 3 or click.');
  playSoft(state);
}
const actions = {
  activate(id) {
    const h = hotspotById(id); if (!h) return;
    if (id === 'customer') { walkTo(state, h.walkX, talkToCustomer); return; }
    if (id === 'book') { walkTo(state, h.walkX, readRecipeBook); return; }
    if (id === 'mortar') { walkTo(state, h.walkX, () => { if (poundMortar(state)) playThock(state); }); return; }
    if (id === 'serve') { walkTo(state, h.walkX, () => { if (serveRemedy(state)) playChime(state); }); return; }
    walkTo(state, h.walkX, () => { const r = tryAddIngredient(state, id); if (r === 'added') playSoft(state); else playThock(state); });
  },
  space() {
    if (state.phase === 'ready') actions.activate('serve');
    else actions.activate('customer');
  },
  restart() { resetState(state); playBell(state); },
};
attachInput(canvas, state, actions);
window.__apothecary = { state, actions };

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!shotName) {
    state.time += dt;
    updateWalk(state, dt);
    if (state.pounding > 0) state.pounding -= dt;
    if (state.steam > 0) state.steam -= dt;
  }
  drawScene(ctx, state);
  drawApothecary(ctx, state);
  drawCustomer(ctx, state, orderOf(state).customer);
  drawHeartsAndTicket(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  drawHoverLabel(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
