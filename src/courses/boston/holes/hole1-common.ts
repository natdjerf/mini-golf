import type { HoleLayout } from '../../../game/types';
import swanBoatUrl from '../assets/swan-boat.png';
import grassUrl from '../assets/grass.png';
import waterUrl from '../assets/water.png';
import woodDeckUrl from '../assets/wood-deck.png';
import treeUrl from '../assets/tree.png';
import lamppostUrl from '../assets/lamppost.png';
import tulipBedUrl from '../assets/tulip-bed.png';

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

const grass = { key: 'grass', url: grassUrl };
const water = { key: 'water', url: waterUrl };
const woodDeck = { key: 'wood-deck', url: woodDeckUrl };
const tree = { key: 'tree', url: treeUrl };
const lamppost = { key: 'lamppost', url: lamppostUrl };
const tulipBed = { key: 'tulip-bed', url: tulipBedUrl };

export const hole1Common: HoleLayout = {
  id: 'boston-1-common',
  name: 'Boston Common & Public Garden',
  par: 4,
  width: WIDTH,
  height: HEIGHT,
  backgroundColor: 0x0b1f12,
  groundColor: 0x2e7d32,
  groundTexture: grass,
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
    {
      x: (BRIDGE_LEFT + BRIDGE_RIGHT) / 2,
      y: LAGOON_CENTER_Y,
      width: BRIDGE_RIGHT - BRIDGE_LEFT,
      height: LAGOON_HEIGHT,
      color: 0xc2a878,
      texture: woodDeck,
      tile: true,
    },
    // tree cluster, top-left
    { x: 85, y: 150, width: 78, height: 86, color: 0x2e7d32, texture: tree },
    { x: 140, y: 180, width: 78, height: 86, color: 0x2e7d32, texture: tree },
    { x: 100, y: 245, width: 78, height: 86, color: 0x2e7d32, texture: tree },
    // tree cluster, bottom-right
    { x: 595, y: 1055, width: 78, height: 86, color: 0x2e7d32, texture: tree },
    { x: 640, y: 1025, width: 78, height: 86, color: 0x2e7d32, texture: tree },
    { x: 615, y: 1115, width: 78, height: 86, color: 0x2e7d32, texture: tree },
    // lampposts flanking the bridge's lower entrance
    { x: 260, y: 820, width: 42, height: 43, color: 0x1b3a2f, texture: lamppost },
    { x: 460, y: 820, width: 42, height: 43, color: 0x1b3a2f, texture: lamppost },
    // tulip beds lining both banks of the lagoon, on either side of the bridge
    { x: 140, y: 475, width: 180, height: 40, color: 0x1b3a2f, texture: tulipBed },
    { x: 580, y: 475, width: 180, height: 40, color: 0x1b3a2f, texture: tulipBed },
    { x: 140, y: 805, width: 180, height: 40, color: 0x1b3a2f, texture: tulipBed },
    { x: 580, y: 805, width: 180, height: 40, color: 0x1b3a2f, texture: tulipBed },
  ],
  hazards: [
    { type: 'water', x: (MARGIN + BRIDGE_LEFT) / 2, y: LAGOON_CENTER_Y, width: BRIDGE_LEFT - MARGIN, height: LAGOON_HEIGHT, texture: water },
    { type: 'water', x: (BRIDGE_RIGHT + (WIDTH - MARGIN)) / 2, y: LAGOON_CENTER_Y, width: WIDTH - MARGIN - BRIDGE_RIGHT, height: LAGOON_HEIGHT, texture: water },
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
