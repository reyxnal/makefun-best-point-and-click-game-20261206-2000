// Recipe logic: ingredients must arrive in the book's order; mistakes teach, never end the night.
import { orderOf, WRONG_FEEDBACK } from './story.js';
import { say } from './state.js';

export const INGREDIENT_NAMES = { moonleaf: 'Moonleaf', ember: 'Ember Root', rainwater: 'Rainwater' };

export function tryAddIngredient(state, id) {
  if (state.finished) { say(state, 'Apothecary', 'The stall is closing — dawn is here and every customer went home well.'); return 'done'; }
  if (state.phase === 'ready') { say(state, 'Apothecary', 'The remedy is pounded and ready. Wrap it in paper and serve it.'); return 'ready'; }
  const order = orderOf(state);
  const expected = order.recipe[state.mortarContents.length];
  if (id === expected) {
    state.mortarContents.push(id);
    if (state.mortarContents.length === order.recipe.length) {
      state.phase = 'pound';
      say(state, 'Apothecary', `${INGREDIENT_NAMES[id]} in. That is everything — now pound it in the mortar.`, 'Click the Mortar to pound.');
    } else {
      say(state, 'Apothecary', `${INGREDIENT_NAMES[id]} added. What does the book say comes next?`, 'Click the Recipe Book if unsure.');
    }
    return 'added';
  }
  if (state.orderIndex === 1 && id === 'ember') {
    say(state, 'Sari', WRONG_FEEDBACK.emberForSari, 'Cool and gentle: think Rainwater and Moonleaf.');
    return 'wrong';
  }
  if (order.recipe.includes(id)) {
    say(state, 'Apothecary', `Not yet — the book puts ${INGREDIENT_NAMES[expected]} before ${INGREDIENT_NAMES[id]} in this remedy.`, 'Order matters. The Recipe Book spells it out.');
    return 'order';
  }
  say(state, 'Apothecary', WRONG_FEEDBACK.generic, 'Read the Recipe Book, then gather in its order.');
  return 'wrong';
}

export function poundMortar(state) {
  if (state.phase === 'ready') { say(state, 'Apothecary', 'Already smooth and steaming. Serve it in the paper wrap.'); return false; }
  if (state.phase !== 'pound') {
    say(state, 'Apothecary', 'The mortar is not full yet. Gather every ingredient the book names first.', 'Click ingredients 1, 2, 3 — or the glowing baskets and jars.');
    return false;
  }
  state.phase = 'ready';
  state.pounding = 1.6;
  state.steam = 2.2;
  say(state, 'Apothecary', 'Pound, turn, pound… the remedy steams and settles into a smooth paste.', 'Click the Paper Wrap (or press Space) to serve.');
  return true;
}

export function serveRemedy(state) {
  if (state.finished) return false;
  if (state.phase !== 'ready') {
    say(state, orderOf(state).name, orderOf(state).talkAgain, 'Gather the book’s ingredients, pound them, then serve.');
    return false;
  }
  const order = orderOf(state);
  state.hearts = Math.min(5, state.hearts + 1);
  state.served += 1;
  state.mortarContents = [];
  if (state.orderIndex >= 2) {
    state.finished = true;
    state.dawn = true;
    state.phase = 'done';
    say(state, 'Bram', order.servedLine, 'Dawn over the night market. Press R to play another night.');
  } else {
    state.orderIndex += 1;
    state.phase = 'gather';
    const next = orderOf(state);
    say(state, order.name, order.servedLine, `Next: ${next.ticket}. Click the customer to listen.`);
    // The next customer steps up after a beat; keep their greeting ready on talk.
    state.pendingGreeting = true;
  }
  return true;
}
