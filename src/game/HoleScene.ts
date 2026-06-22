import Phaser from 'phaser';
import type { HoleLayout, HoleSceneEvents } from './types';

const BALL_RADIUS = 9;
const MAX_PULL = 160;
const VELOCITY_SCALE = 0.16;
const MIN_PULL_TO_STROKE = 6;
const STOP_SPEED = 0.05;
const SINK_SPEED_LIMIT = 4;

type PhysicsCircle = Phaser.GameObjects.Arc & {
  body: MatterJS.BodyType;
  setVelocity(x: number, y?: number): PhysicsCircle;
};

type PhysicsRect = (Phaser.GameObjects.Rectangle | Phaser.GameObjects.Image) & {
  setPosition(x: number, y: number): PhysicsRect;
};

interface Mover {
  target: PhysicsRect;
  baseX: number;
  baseY: number;
  axis: 'x' | 'y';
  amplitude: number;
  angularFrequency: number;
}

function clampLength(v: Phaser.Math.Vector2, max: number): Phaser.Math.Vector2 {
  return v.length() > max ? v.clone().normalize().scale(max) : v;
}

/** Generic top-down mini-golf hole, driven entirely by a HoleLayout. */
export default class HoleScene extends Phaser.Scene {
  private readonly layout: HoleLayout;
  private readonly callbacks: HoleSceneEvents;

  private ball!: PhysicsCircle;
  private aimLine!: Phaser.GameObjects.Graphics;
  private dragStart: Phaser.Math.Vector2 | null = null;
  private lastSafePosition!: Phaser.Math.Vector2;
  private movers: Mover[] = [];
  private strokes = 0;
  private sunk = false;

  constructor(layout: HoleLayout, callbacks: HoleSceneEvents = {}) {
    super(`hole-${layout.id}`);
    this.layout = layout;
    this.callbacks = callbacks;
  }

  preload(): void {
    if (this.layout.groundTexture) this.load.image(this.layout.groundTexture.key, this.layout.groundTexture.url);
    for (const decoration of this.layout.decorations ?? []) {
      if (decoration.texture) this.load.image(decoration.texture.key, decoration.texture.url);
    }
    for (const hazard of this.layout.hazards ?? []) {
      if (hazard.texture) this.load.image(hazard.texture.key, hazard.texture.url);
    }
    for (const mo of this.layout.movingObstacles ?? []) {
      if (mo.texture) this.load.image(mo.texture.key, mo.texture.url);
    }
  }

  create(): void {
    const { width, height, groundColor, groundTexture, cup, cupRadius, tee, walls } = this.layout;

    if (groundTexture) {
      this.add.tileSprite(width / 2, height / 2, width, height, groundTexture.key);
    } else {
      this.add.rectangle(width / 2, height / 2, width, height, groundColor);
    }

    for (const decoration of this.layout.decorations ?? []) {
      if (decoration.texture && decoration.tile) {
        this.add.tileSprite(decoration.x, decoration.y, decoration.width, decoration.height, decoration.texture.key);
      } else if (decoration.texture) {
        this.add.image(decoration.x, decoration.y, decoration.texture.key).setDisplaySize(decoration.width, decoration.height);
      } else {
        this.add.rectangle(decoration.x, decoration.y, decoration.width, decoration.height, decoration.color);
      }
    }

    for (const hazard of this.layout.hazards ?? []) {
      if (hazard.texture) {
        this.add.tileSprite(hazard.x, hazard.y, hazard.width, hazard.height, hazard.texture.key);
      } else {
        this.add.rectangle(hazard.x, hazard.y, hazard.width, hazard.height, 0x1565c0);
      }
      this.matter.add.rectangle(hazard.x, hazard.y, hazard.width, hazard.height, {
        isStatic: true,
        isSensor: true,
        label: 'water',
      });
    }

    for (const wall of walls) {
      this.add.rectangle(wall.x, wall.y, wall.width, wall.height, 0x5b3a29).setAngle(wall.angle ?? 0);
      this.matter.add.rectangle(wall.x, wall.y, wall.width, wall.height, {
        isStatic: true,
        angle: Phaser.Math.DegToRad(wall.angle ?? 0),
        friction: 0,
        restitution: 0.7,
        label: 'wall',
      });
    }

    this.add.circle(cup.x, cup.y, cupRadius, 0x000000);
    this.matter.add.circle(cup.x, cup.y, cupRadius, {
      isStatic: true,
      isSensor: true,
      label: 'cup',
    });

    const ballShape = this.add.circle(tee.x, tee.y, BALL_RADIUS, 0xffffff);
    this.ball = this.matter.add.gameObject(ballShape, {
      shape: { type: 'circle', radius: BALL_RADIUS },
      friction: 0.05,
      frictionAir: this.layout.ballFrictionAir,
      restitution: 0.6,
      label: 'ball',
    }) as PhysicsCircle;
    this.lastSafePosition = new Phaser.Math.Vector2(tee.x, tee.y);

    this.movers = (this.layout.movingObstacles ?? []).map((mo) => {
      const shape = mo.texture
        ? this.add.image(mo.x, mo.y, mo.texture.key).setDisplaySize(mo.width, mo.height)
        : this.add.rectangle(mo.x, mo.y, mo.width, mo.height, mo.color);
      const target = this.matter.add.gameObject(shape, {
        isStatic: true,
        friction: 0,
        restitution: 0.5,
        label: 'obstacle',
        shape: { type: 'rectangle', width: mo.width, height: mo.height },
      }) as PhysicsRect;
      const amplitude = mo.range / 2;
      return {
        target,
        baseX: mo.x,
        baseY: mo.y,
        axis: mo.axis,
        amplitude,
        angularFrequency: amplitude > 0 ? mo.speed / amplitude : 0,
      };
    });

    this.aimLine = this.add.graphics();

    this.input.on('pointerdown', this.onPointerDown, this);
    this.input.on('pointermove', this.onPointerMove, this);
    this.input.on('pointerup', this.onPointerUp, this);
    this.matter.world.on('collisionstart', this.onCollisionStart, this);
  }

  update(time: number): void {
    for (const mover of this.movers) {
      const offset = mover.amplitude * Math.sin((time / 1000) * mover.angularFrequency);
      const x = mover.axis === 'x' ? mover.baseX + offset : mover.baseX;
      const y = mover.axis === 'y' ? mover.baseY + offset : mover.baseY;
      mover.target.setPosition(x, y);
    }

    if (this.sunk) return;
    const { velocity } = this.ball.body;
    if (Math.hypot(velocity.x, velocity.y) < STOP_SPEED && (velocity.x !== 0 || velocity.y !== 0)) {
      this.ball.setVelocity(0, 0);
    }
  }

  private isBallStopped(): boolean {
    const { velocity } = this.ball.body;
    return Math.hypot(velocity.x, velocity.y) < STOP_SPEED;
  }

  private pullVector(pointer: Phaser.Input.Pointer): Phaser.Math.Vector2 {
    const pull = new Phaser.Math.Vector2(pointer.worldX, pointer.worldY).subtract(
      new Phaser.Math.Vector2(this.ball.x, this.ball.y),
    );
    return clampLength(pull, MAX_PULL);
  }

  private onPointerDown(pointer: Phaser.Input.Pointer): void {
    if (this.sunk || !this.isBallStopped()) return;
    this.dragStart = new Phaser.Math.Vector2(pointer.worldX, pointer.worldY);
  }

  private onPointerMove(pointer: Phaser.Input.Pointer): void {
    if (!this.dragStart) return;
    const pull = this.pullVector(pointer);
    const aimTo = new Phaser.Math.Vector2(this.ball.x, this.ball.y).subtract(pull);
    const power = pull.length() / MAX_PULL;

    this.aimLine.clear();
    this.aimLine.lineStyle(3, this.powerColor(power), 1);
    this.aimLine.lineBetween(this.ball.x, this.ball.y, aimTo.x, aimTo.y);
  }

  private onPointerUp(pointer: Phaser.Input.Pointer): void {
    if (!this.dragStart) return;
    const pull = this.pullVector(pointer);
    this.dragStart = null;
    this.aimLine.clear();

    if (this.sunk || pull.length() < MIN_PULL_TO_STROKE) return;

    this.lastSafePosition.set(this.ball.x, this.ball.y);
    const velocity = pull.clone().negate().scale(VELOCITY_SCALE);
    this.ball.setVelocity(velocity.x, velocity.y);
    this.strokes += 1;
    this.callbacks.onStroke?.(this.strokes);
  }

  private onCollisionStart(event: Phaser.Physics.Matter.Events.CollisionStartEvent): void {
    for (const pair of event.pairs) {
      const labels = [pair.bodyA.label, pair.bodyB.label];
      if (!labels.includes('ball')) continue;
      if (labels.includes('cup')) this.trySink();
      if (labels.includes('water')) this.handleSplash();
    }
  }

  private handleSplash(): void {
    if (this.sunk) return;
    this.ball.setVelocity(0, 0);
    this.ball.setPosition(this.lastSafePosition.x, this.lastSafePosition.y);
  }

  private trySink(): void {
    if (this.sunk) return;
    const { velocity } = this.ball.body;
    if (Math.hypot(velocity.x, velocity.y) > SINK_SPEED_LIMIT) return;

    this.sunk = true;
    this.ball.setVelocity(0, 0);
    this.tweens.add({ targets: this.ball, scale: 0, duration: 250, ease: 'Cubic.easeIn' });
    this.callbacks.onSunk?.(this.strokes);
  }

  private powerColor(t: number): number {
    const r = Math.round(255 * Math.min(1, t * 2));
    const g = Math.round(255 * Math.min(1, (1 - t) * 2));
    return Phaser.Display.Color.GetColor(r, g, 0);
  }
}
