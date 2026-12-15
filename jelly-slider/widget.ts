import { d, tgpu } from 'typegpu';
import { setupScene } from './src/scene.ts';

export type JellyHandle = {
  setValue: (value: number) => void;
  destroy: () => void;
};

function parseColor(hex: string): [number, number, number] {
  const h = String(hex || '#ff7313').replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [
    Number.parseInt(n.slice(0, 2), 16) / 255,
    Number.parseInt(n.slice(2, 4), 16) / 255,
    Number.parseInt(n.slice(4, 6), 16) / 255,
  ];
}

function clampPercent(value: number) {
  return Math.max(1, Math.min(100, Math.round(Number(value) || 1)));
}

export async function mountGpuJelly(
  canvas: HTMLCanvasElement,
  opts: { value: number; color?: string; onInput?: (value: number, done: boolean) => void },
): Promise<JellyHandle> {
  if (!navigator.gpu) throw new Error('WebGPU is not available');

  const root = await tgpu.init();
  const context = root.configureContext({ canvas, alphaMode: 'premultiplied' });

  function resizeBacking() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const side = Math.max(2, Math.round((Math.min(rect.width, rect.height) || 176) * dpr));
    if (canvas.width !== side || canvas.height !== side) {
      canvas.width = side;
      canvas.height = side;
      return true;
    }
    return false;
  }

  resizeBacking();
  const scene = await setupScene(root, context, { deferStart: true });
  scene.qualityScale = 0.85;
  const [r, g, b] = parseColor(opts.color || '#ff7313');
  scene.jellyColor = d.vec4f(r, g, b, 1);

  let value = clampPercent(opts.value);
  let dragging = false;
  scene.setPercent(value);

  function percentFromEvent(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    const t = (event.clientX - rect.left) / Math.max(1, rect.width);
    return clampPercent(1 + Math.max(0, Math.min(1, t)) * 99);
  }

  function onDown(event: PointerEvent) {
    dragging = true;
    canvas.setPointerCapture?.(event.pointerId);
    value = percentFromEvent(event);
    scene.setPercent(value);
    opts.onInput?.(value, false);
  }

  function onMove(event: PointerEvent) {
    if (!dragging) return;
    value = percentFromEvent(event);
    scene.setPercent(value);
    opts.onInput?.(value, false);
  }

  function onUp(event: PointerEvent) {
    if (!dragging) return;
    dragging = false;
    value = percentFromEvent(event);
    scene.setPercent(value);
    opts.onInput?.(value, true);
  }

  function onCancel() {
    dragging = false;
  }

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onCancel);

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) scene.resume();
    else scene.pause();
  });
  observer.observe(canvas);

  const resizer = new ResizeObserver(() => {
    if (resizeBacking()) scene.onResize();
  });
  resizer.observe(canvas);

  scene.start();

  return {
    setValue(next: number) {
      if (dragging) return;
      value = clampPercent(next);
      scene.setPercent(value);
    },
    destroy() {
      observer.disconnect();
      resizer.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onCancel);
      scene.onCleanup();
      root.destroy();
    },
  };
}
