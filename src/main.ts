import Phaser from 'phaser';
import './style.css';
import HoleScene from './game/HoleScene';
import { placeholderHole } from './game/placeholderHole';

const strokesEl = document.querySelector<HTMLSpanElement>('#strokes')!;
const statusEl = document.querySelector<HTMLSpanElement>('#status')!;

const scene = new HoleScene(placeholderHole, {
  onStroke: (strokes) => {
    strokesEl.textContent = String(strokes);
  },
  onSunk: (strokes) => {
    statusEl.textContent = `HOLED IN ${strokes} (PAR ${placeholderHole.par})`;
  },
});

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#1a1a1a',
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: placeholderHole.width,
    height: placeholderHole.height,
  },
  physics: {
    default: 'matter',
    matter: { gravity: { x: 0, y: 0 }, debug: false },
  },
  scene,
});
