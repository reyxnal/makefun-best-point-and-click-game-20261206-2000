// The night's three orders: who comes, what ails them, and what the book prescribes.
export const ORDERS = [
  {
    customer: 'bram',
    name: 'Bram',
    ticket: 'ORDER 1 — Bram, ferryman',
    ailment: 'River-fog cough',
    recipe: ['moonleaf', 'ember'],
    greeting: 'River fog sits in my chest, apothecary. Every breath rattles like loose oars.',
    talkAgain: 'The fog cough, friend. Moon first, or so my grandmother swore.',
    clue: 'Book: “For fog in the chest — Moonleaf first to open the breath, then Ember Root to warm it.”',
    servedLine: 'Ahh… the rattle is gone. I can row the dawn crossing without coughing at the passengers!',
  },
  {
    customer: 'sari',
    name: 'Sari',
    ticket: 'ORDER 2 — Sari, singer',
    ailment: 'Sore throat before the show',
    recipe: ['rainwater', 'moonleaf'],
    greeting: 'I sing at midnight and my throat is sandpaper. Please — something cool, nothing fiery.',
    talkAgain: 'Cool and gentle, please. My voice is my living.',
    clue: 'Book: “For a singer’s throat — Rainwater to cool, Moonleaf to soothe. Never Ember: it burns.”',
    servedLine: 'Cool as spring water! Tonight the whole market will hear me sing.',
  },
  {
    customer: 'bram',
    name: 'Bram',
    ticket: 'ORDER 3 — Bram returns',
    ailment: 'A sleeping draught for his wife',
    recipe: ['rainwater', 'moonleaf', 'ember'],
    greeting: 'Your moonleaf mix cleared my chest — I rowed all night. Now my wife cannot sleep for worry.',
    talkAgain: 'A gentle draught for my wife, apothecary. She counts roof tiles till dawn.',
    clue: 'Book: “For restless sleep — Rainwater to soften, Moonleaf to quiet, Ember Root last, just to warm.”',
    servedLine: 'She will sleep like the river at rest. Keep the change — and my thanks, twice over.',
  },
];

export const WRONG_FEEDBACK = {
  emberForSari: 'Sari shakes her head: “Ember Root would burn my throat raw — cool and gentle, please!”',
  generic: 'That does not belong in this remedy. The book knows better — check the order of things.',
};
export function orderOf(state) { return ORDERS[Math.min(state.orderIndex, ORDERS.length - 1)]; }
