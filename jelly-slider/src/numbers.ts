import type { SampledFlag, TgpuRoot, TgpuTexture } from 'typegpu';

const PERCENTAGE_WIDTH = 256 * 2;
const PERCENTAGE_HEIGHT = 128 * 2;
const PERCENTAGE_COUNT = 101; // 0% to 100%

export class NumberProvider {
  digitTextureAtlas: TgpuTexture<{
    size: [typeof PERCENTAGE_WIDTH, typeof PERCENTAGE_HEIGHT, typeof PERCENTAGE_COUNT];
    format: 'rgba8unorm';
  }> &
    SampledFlag;

  constructor(root: TgpuRoot) {
    this.digitTextureAtlas = root
      .createTexture({
        size: [PERCENTAGE_WIDTH, PERCENTAGE_HEIGHT, PERCENTAGE_COUNT],
        format: 'rgba8unorm',
      })
      .$usage('sampled', 'render');
  }

  async fillAtlas() {
    // Ensure the font is loaded before drawing
    await Promise.all([
      document.fonts.load('180px "Reddit Mono"'),
      document.fonts.load('140px "JetBrains Mono"'),
    ]);

    const canvas = document.createElement('canvas');
    canvas.width = PERCENTAGE_WIDTH;
    canvas.height = PERCENTAGE_HEIGHT;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      throw new Error('Failed to get 2D context');
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'white';
    ctx.font = '700 190px ui-sans-serif, system-ui, sans-serif';

    const percentageImages: ImageBitmap[] = [];

    for (let i = 0; i <= 100; i++) {
      ctx.clearRect(0, 0, PERCENTAGE_WIDTH, PERCENTAGE_HEIGHT);
      ctx.fillText(`${i}%`, PERCENTAGE_WIDTH / 2, PERCENTAGE_HEIGHT / 2);
      const bitmap = await createImageBitmap(canvas);
      percentageImages.push(bitmap);
    }

    this.digitTextureAtlas.write(percentageImages);
  }
}
