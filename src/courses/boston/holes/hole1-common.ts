import type { HoleLayout } from '../../../game/types';
import swanBoatUrl from '../assets/swan-boat.png';

const WIDTH = 720;
const HEIGHT = 1280;
const MARGIN = 40;

// "Footbridge Gauntlet": a lagoon fills most of the green, crossed by a
// narrow footbridge (echoing the real Public Garden lagoon bridge). A swan
// boat drifts back and forth through the bridge gap, so timing the
// crossing matters as much as aim.
const BRIDGE_LEFT = 300;
const BRIDGE_RIGHT = 420;
const LAGOON_TOP = 500;
const LAGOON_BOTTOM = 780;
const LAGOON_CENTER_Y = (LAGOON_TOP + LAGOON_BOTTOM) / 2;
const LAGOON_HEIGHT = LAGOON_BOTTOM - LAGOON_TOP;

export const hole1Common: HoleLayout = {
  id: 'boston-1-common',
  name: 'Boston Common & Public Garden',
  par: 4,
  width: WIDTH,
  height: HEIGHT,
  backgroundColor: 0x0b1f12,
  groundColor: 0x2e7d32,
  tee: { x: WIDTH / 2, y: HEIGHT - 120 },
  cup: { x: WIDTH / 2, y: 140 },
  cupRadius: 16,
  ballFrictionAir: 0.025,
  walls: [
    { x: WIDTH / 2, y: MARGIN / 2, width: WIDTH, height: MARGIN },
    { x: WIDTH / 2, y: HEIGHT - MARGIN / 2, width: WIDTH, height: MARGIN },
    { x: MARGIN / 2, y: HEIGHT / 2, width: MARGIN, height: HEIGHT },
    { x: WIDTH - MARGIN / 2, y: HEIGHT / 2, width: MARGIN, height: HEIGHT },
    // footbridge rails
    { x: BRIDGE_LEFT, y: LAGOON_CENTER_Y, width: 6, height: LAGOON_HEIGHT },
    { x: BRIDGE_RIGHT, y: LAGOON_CENTER_Y, width: 6, height: LAGOON_HEIGHT },
  ],
  decorations: [
    { x: (BRIDGE_LEFT + BRIDGE_RIGHT) / 2, y: LAGOON_CENTER_Y, width: BRIDGE_RIGHT - BRIDGE_LEFT, height: LAGOON_HEIGHT, color: 0xc2a878 },
  ],
  hazards: [
    { type: 'water', x: (MARGIN + BRIDGE_LEFT) / 2, y: LAGOON_CENTER_Y, width: BRIDGE_LEFT - MARGIN, height: LAGOON_HEIGHT },
    { type: 'water', x: (BRIDGE_RIGHT + (WIDTH - MARGIN)) / 2, y: LAGOON_CENTER_Y, width: WIDTH - MARGIN - BRIDGE_RIGHT, height: LAGOON_HEIGHT },
  ],
  movingObstacles: [
    {
      x: (BRIDGE_LEFT + BRIDGE_RIGHT) / 2,
      y: LAGOON_CENTER_Y,
      width: 100,
      height: 55,
      axis: 'x',
      range: 320,
      speed: 60,
      color: 0xffffff,
      texture: { key: 'swan-boat', url: swanBoatUrl },
    },
  ],
};
