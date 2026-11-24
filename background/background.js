export const frameRate = 30;
export const frameCount = frameRate * 10;

const canvas = document.querySelector('canvas');
const exportMode = new URLSearchParams(window.location.search).has('render');
const context = canvas.getContext('2d', { alpha: false, willReadFrequently: exportMode });
const backgroundColor = getComputedStyle(document.documentElement).backgroundColor;
const { width, height } = canvas;

const animations = {
  a: { height: 109, poseChanges: [130, 246] },
  b: { height: 98, poseChanges: [30, 173] },
  c: { height: 107, poseChanges: [3, 79, 130, 173, 212, 246] },
  d: { height: 115, poseChanges: [70, 94, 209, 233], bobHeight: 6 },
};

const rows = [
  { baseline: 185, phase: 0, pair: 'cb' },
  { baseline: 345, phase: 0, pair: 'ad' },
  { baseline: 522, phase: 43, pair: 'cb' },
  { baseline: 683, phase: 43, pair: 'ad' },
  { baseline: 858, phase: 88, pair: 'cb' },
  { baseline: 1018, phase: 88, pair: 'ad' },
];

await Promise.all(Object.entries(animations).map(async ([name, animation]) => {
  animation.poses = await Promise.all([1, 2].map(async pose => {
    const image = new Image();
    image.src = new URL(`../Images/background/${name}-0${pose}.png`, import.meta.url);
    await image.decode();
    return image;
  }));
}));

function createGrainTile() {
  const tile = document.createElement('canvas');
  tile.width = 384;
  tile.height = 384;
  const tileContext = tile.getContext('2d');
  const grainData = tileContext.createImageData(tile.width, tile.height);
  const cellSize = 2;
  const columns = tile.width / cellSize;
  let seed = 82371;

  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32 - 0.5;
  }

  const cells = Float32Array.from({ length: columns * (tile.height / cellSize) }, noise);
  for (let y = 0; y < tile.height; y++) {
    for (let x = 0; x < tile.width; x++) {
      const cell = Math.floor(y / cellSize) * columns + Math.floor(x / cellSize);
      const value = 128 + cells[cell] * 42 + noise() * 50;
      const pixel = (y * tile.width + x) * 4;
      grainData.data.set([value, value, value, 255], pixel);
    }
  }

  tileContext.putImageData(grainData, 0, 0);
  return tile;
}

const grainTile = createGrainTile();
const grain = context.createPattern(grainTile, 'repeat');
context.imageSmoothingQuality = 'high';

function drawSprite(animation, frame, x, baseline) {
  const pose = animation.poseChanges.filter(change => frame >= change).length % 2;
  const image = animation.poses[pose];
  const spriteWidth = animation.height * image.naturalWidth / image.naturalHeight;

  context.save();
  context.translate(x, baseline);

  if (animation.bobHeight) {
    const cycle = 4 * Math.PI * frame / frameCount;
    const lift = animation.bobHeight * (1 - Math.cos(cycle)) / 2;
    context.translate(0, -lift);
  }

  context.drawImage(image, -spriteWidth / 2, -animation.height, spriteWidth, animation.height);
  context.restore();
}

export function drawFrame(frameNumber) {
  const frame = ((frameNumber % frameCount) + frameCount) % frameCount;
  context.fillStyle = backgroundColor;
  context.fillRect(0, 0, width, height);

  for (const { baseline, phase, pair } of rows) {
    for (let repeat = 0; repeat < 6; repeat++) {
      const localFrame = (frame + frameCount * 2 - phase - repeat * 57) % frameCount;
      const column = repeat * 309;
      drawSprite(animations[pair[0]], localFrame, 111 + column, baseline);
      drawSprite(animations[pair[1]], localFrame, 259 + column, baseline);
    }
  }

  const grainFrame = Math.floor(frame / 2);
  context.save();
  context.globalCompositeOperation = 'soft-light';
  context.translate(grainFrame * 67 % grainTile.width, grainFrame * 47 % grainTile.height);
  context.fillStyle = grain;
  context.fillRect(-grainTile.width, -grainTile.height, width + grainTile.width, height + grainTile.height);
  context.restore();
}

drawFrame(0);

if (!exportMode) {
  let startTime;
  let previousFrame;

  function animate(time) {
    startTime ??= time;
    const frame = Math.floor((time - startTime) * frameRate / 1000) % frameCount;
    if (frame !== previousFrame) {
      drawFrame(frame);
      previousFrame = frame;
    }
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}
