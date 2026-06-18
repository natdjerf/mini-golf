import Phaser from 'phaser';
import './style.css';
import HoleScene from './game/HoleScene';
import { hole1Common } from './courses/boston/holes/hole1-common';

const activeHole = hole1Common;

const strokesEl = document.querySelector<HTMLSpanElement>('#strokes')!;
const statusEl = document.querySelector<HTMLSpanElement>('#status')!;

const scene = new HoleScene(activeHole, {
  onStroke: (strokes) => {
    strokesEl.textContent = String(strokes);
  },
  onSunk: (strokes) => {
    statusEl.textContent = `HOLED IN ${strokes} (PAR ${activeHole.par})`;
  },
});

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#1a1a1a',
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.NO_CENTER,
    width: activeHole.width,
    height: activeHole.height,
  },
  physics: {
    default: 'matter',
    matter: { gravity: { x: 0, y: 0 }, debug: false },
  },
  scene,
});
