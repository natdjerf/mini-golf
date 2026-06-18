export interface Vec2 {
  x: number;
  y: number;
}

export interface WallSegment {
  x: number;
  y: number;
  width: number;
  height: number;
  /** degrees, default 0 */
  angle?: number;
}

/** Purely visual ground tile (e.g. a path or bridge deck) — no collision body */
export interface Decoration {
  x: number;
  y: number;
  width: number;
  height: number;
  color: number;
}

/** A zone that resets the ball to its pre-putt position on contact */
export interface HazardZone {
  type: 'water';
  x: number;
  y: number;
  width: number;
  height: number;
}

/** A solid obstacle that oscillates back and forth along one axis */
export interface MovingObstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  axis: 'x' | 'y';
  /** total travel distance, centered on x/y */
  range: number;
  /** peak speed in px/s */
  speed: number;
  color: number;
}

export interface HoleLayout {
  id: string;
  name: string;
  par: number;
  width: number;
  height: number;
  backgroundColor: number;
  groundColor: number;
  tee: Vec2;
  cup: Vec2;
  cupRadius: number;
  walls: WallSegment[];
  decorations?: Decoration[];
  hazards?: HazardZone[];
  movingObstacles?: MovingObstacle[];
  /** Matter.js frictionAir applied to the ball — higher decelerates faster */
  ballFrictionAir: number;
}

export interface HoleSceneEvents {
  onStroke?: (strokes: number) => void;
  onSunk?: (strokes: number) => void;
}
