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
  /** Matter.js frictionAir applied to the ball — higher decelerates faster */
  ballFrictionAir: number;
}

export interface HoleSceneEvents {
  onStroke?: (strokes: number) => void;
  onSunk?: (strokes: number) => void;
}
