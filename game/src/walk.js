// Walking: the apothecary crosses behind the counter to the clicked hotspot, then acts.
import { WALK_SPEED } from './config.js';

export function walkTo(state, targetX, action) {
  state.targetX = targetX;
  state.pendingAction = action;
  state.walking = Math.abs(targetX - state.playerX) > 4;
  if (!state.walking && action) { const a = action; state.pendingAction = null; a(); }
}

export function updateWalk(state, dt) {
  const dx = state.targetX - state.playerX;
  if (Math.abs(dx) <= 4) {
    state.walking = false;
    if (state.pendingAction) { const a = state.pendingAction; state.pendingAction = null; a(); }
    return;
  }
  const step = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
  state.playerX += step;
  state.facing = Math.sign(dx) || 1;
  state.walkPhase += dt * 11;
  state.walking = true;
}
