// Shared layout constants and hotspot geometry for the apothecary stall.
export const VIEW = { width: 1280, height: 720 };
export const TABLE = { x: 110, y: 452, width: 1060, height: 118 };
export const PLAYER_HOME_X = 560;
export const WALK_SPEED = 560;

export const HOTSPOTS = [
  { id: 'moonleaf', label: 'Moonleaf', short: 'MOONLEAF', key: '1', x: 205, y: 322, w: 190, h: 132, walkX: 300 },
  { id: 'ember', label: 'Ember Root', short: 'EMBER ROOT', key: '2', x: 500, y: 308, w: 170, h: 146, walkX: 585 },
  { id: 'rainwater', label: 'Rainwater', short: 'RAINWATER', key: '3', x: 770, y: 312, w: 200, h: 142, walkX: 870 },
  { id: 'book', label: 'Recipe Book', short: 'RECIPE BOOK', key: 'B', x: 408, y: 450, w: 112, h: 78, walkX: 465 },
  { id: 'mortar', label: 'Mortar — pound', short: 'MORTAR', key: 'P', x: 640, y: 448, w: 130, h: 86, walkX: 705 },
  { id: 'serve', label: 'Paper Wrap — serve', short: 'SERVE', key: 'Space', x: 920, y: 448, w: 130, h: 88, walkX: 975 },
  { id: 'customer', label: 'Talk', short: 'TALK', key: 'Space', x: 1075, y: 300, w: 190, h: 260, walkX: 900 },
];

export function hotspotAt(px, py) {
  for (const h of HOTSPOTS) {
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}
export function hotspotById(id) { return HOTSPOTS.find((h) => h.id === id) || null; }
