// Mutable game state: order progress, mortar contents, walking and dialogue.
import { PLAYER_HOME_X } from './config.js';

export function createState() {
  return {
    orderIndex: 0,
    phase: 'gather', // gather | pound | ready | done
    mortarContents: [],
    hearts: 2,
    served: 0,
    finished: false,
    dawn: false,
    playerX: PLAYER_HOME_X,
    targetX: PLAYER_HOME_X,
    pendingAction: null,
    walking: false,
    walkPhase: 0,
    facing: 1,
    hover: null,
    mouseX: 0,
    mouseY: 0,
    speaker: 'Bram',
    dialogue: 'River fog sits in my chest, apothecary. Every breath rattles like loose oars.',
    hint: 'Click Bram to talk. Click the Recipe Book for the cure.',
    steam: 0,
    pounding: 0,
    time: 0,
    muted: false,
    talkCount: 0,
  };
}
export function resetState(state) { Object.assign(state, createState()); }
export function say(state, speaker, dialogue, hint) {
  state.speaker = speaker;
  state.dialogue = dialogue;
  if (hint !== undefined) state.hint = hint;
}
