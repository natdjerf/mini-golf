import type { HoleLayout } from '../../../game/types';

const WIDTH = 720;
const HEIGHT = 1280;
const MARGIN = 40;

// "Lagoon Loop" comparison draft: the fairway runs alongside the lagoon
// instead of crossing it. Swan boat only nudges into the lane edge, rather
// than blocking it outright — a gentler, more approachable first hole.
const LANE_RIGHT_EDGE = 280;
const LAGOON_TOP = 300;
const LAGOON_BOTTOM = 1000;
const LAGOON_CENTER_Y = (LAGOON_TOP + LAGOON_BOTTOM) / 2;

export const hole1LagoonLoopDraft: HoleLayout = {
  id: 'boston-1-common-lagoon-loop-draft',
  name: 'Boston Common & Public Garden (Lagoon Loop draft)',
  par: 3,
  width: WIDTH,
  height: HEIGHT,
  backgroundColor: 0x0b1f12,
  groundColor: 0x2e7d32,
  tee: { x: 160, y: HEIGHT - 120 },
  cup: { x: 160, y: 140 },
  cupRadius: 16,
  ballFrictionAir: 0.025,
  walls: [
    { x: WIDTH / 2, y: MARGIN / 2, width: WIDTH, height: MARGIN },
    { x: WIDTH / 2, y: HEIGHT - MARGIN / 2, width: WIDTH, height: MARGIN },
    { x: MARGIN / 2, y: HEIGHT / 2, width: MARGIN, height: HEIGHT },
    { x: WIDTH - MARGIN / 2, y: HEIGHT / 2, width: MARGIN, height: HEIGHT },
  ],
  hazards: [
    {
      type: 'water',
      x: (LANE_RIGHT_EDGE + (WIDTH - MARGIN)) / 2,
      y: LAGOON_CENTER_Y,
      width: WIDTH - MARGIN - LANE_RIGHT_EDGE,
      height: LAGOON_BOTTOM - LAGOON_TOP,
    },
  ],
  movingObstacles: [
    {
      x: LANE_RIGHT_EDGE + 20,
      y: LAGOON_CENTER_Y,
      width: 50,
      height: 28,
      axis: 'x',
      range: 80,
      speed: 40,
      color: 0xffffff,
    },
  ],
};
