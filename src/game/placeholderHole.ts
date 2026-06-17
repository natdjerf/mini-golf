import type { HoleLayout } from './types';

const WIDTH = 720;
const HEIGHT = 1280;
const MARGIN = 40;

/**
 * Plain rectangular green used to validate ball physics and swipe-to-putt
 * feel before any real course art exists. Not part of a course pack.
 */
export const placeholderHole: HoleLayout = {
  id: 'placeholder',
  name: 'Test Green',
  par: 3,
  width: WIDTH,
  height: HEIGHT,
  backgroundColor: 0x111111,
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
    { x: WIDTH / 2 + 60, y: HEIGHT / 2, width: 220, height: 24, angle: 30 },
  ],
};
