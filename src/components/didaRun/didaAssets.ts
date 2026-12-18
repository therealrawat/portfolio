const R2_ASSET_BASE = 'https://pub-afda1530811e4b0dbb5c85f805a3eadc.r2.dev/assets';

export const DIDA_ASSET_KEYS = {
  bgDayTrail: 'shared/bg-day-trail.webp',
  bgDuskTrail: 'shared/bg-dusk-trail.webp',
  spritesDidaDadi: 'shared/sprites-dida-dadi.webp',
  spritesScenery: 'shared/sprites-scenery.webp',
  spritesHouses: 'shared/sprites-houses.webp',
  spritesTemples: 'shared/sprites-temples.webp',
  spritesObstacles: 'shared/sprites-obstacles.webp',
  spritesTrailPlatforms: 'shared/sprites-trail-platforms.webp',
  spritesTerrainBiomes: 'shared/sprites-terrain-biomes.webp',
} as const;

export type DidaAssetKey = (typeof DIDA_ASSET_KEYS)[keyof typeof DIDA_ASSET_KEYS];

interface SpriteBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface SheetMetadata {
  boxes: Map<string, SpriteBox>;
  sourceCanvas?: HTMLCanvasElement;
}

const imageCache = new Map<DidaAssetKey, HTMLImageElement>();
const inFlightCache = new Map<DidaAssetKey, Promise<HTMLImageElement | null>>();
const sheetMetaCache = new WeakMap<HTMLImageElement, SheetMetadata>();
const seamlessBackdropCache = new WeakMap<HTMLImageElement, HTMLCanvasElement>();

function tryLoadUrl(
  src: string,
  crossOriginMode: 'anonymous' | 'none',
): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    if (crossOriginMode === 'anonymous') {
      img.crossOrigin = 'anonymous';
    }
    let settled = false;

    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (ok && img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve(img);
      } else {
        resolve(null);
      }
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        void img
          .decode()
          .then(() => finish(true))
          .catch(() => finish(img.naturalWidth > 0));
      } else {
        finish(true);
      }
    };

    img.onerror = () => finish(false);
    img.src = src;
  });
}

async function loadImage(key: DidaAssetKey): Promise<HTMLImageElement | null> {
  const cached = imageCache.get(key);
  if (cached) return cached;

  const pending = inFlightCache.get(key);
  if (pending) return pending;

  if (typeof Image === 'undefined') {
    return null;
  }

  const promise = (async () => {
    const r2Src = `${R2_ASSET_BASE}/${key}`;
    const r2CorsImg = await tryLoadUrl(r2Src, 'anonymous');
    if (r2CorsImg) {
      imageCache.set(key, r2CorsImg);
      inFlightCache.delete(key);
      return r2CorsImg;
    }

    const r2PlainImg = await tryLoadUrl(r2Src, 'none');
    if (r2PlainImg) {
      imageCache.set(key, r2PlainImg);
    }
    inFlightCache.delete(key);
    return r2PlainImg;
  })();

  inFlightCache.set(key, promise);
  return promise;
}

export function preloadDidaAssets(onAssetLoaded?: () => void): Promise<void> {
  const keys = Object.values(DIDA_ASSET_KEYS);
  return Promise.all(
    keys.map((key) =>
      loadImage(key).then((img) => {
        if (img) onAssetLoaded?.();
      }),
    ),
  ).then(() => undefined);
}

export function getDidaAsset(key: DidaAssetKey): HTMLImageElement | null {
  return imageCache.get(key) ?? null;
}

function stripWhiteBackgroundFromEdges(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  rows: number,
  cols: number,
): void {
  const w = canvas.width;
  const h = canvas.height;
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const visited = new Uint8Array(w * h);

  const isBgWhite = (idx4: number): boolean => {
    const a = data[idx4 + 3];
    if (a < 20) return true;
    const r = data[idx4];
    const g = data[idx4 + 1];
    const b = data[idx4 + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return r >= 232 && g >= 232 && b >= 232 && max - min <= 22;
  };

  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const enqueue = (px: number, py: number) => {
    if (px < 0 || px >= w || py < 0 || py >= h) return;
    const pos = py * w + px;
    if (visited[pos]) return;
    if (!isBgWhite(pos * 4)) return;
    visited[pos] = 1;
    queue[tail++] = pos;
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }
  for (let r = 1; r < rows; r++) {
    const gy = Math.round((r * h) / rows);
    for (let x = 0; x < w; x += 2) enqueue(x, gy);
  }
  for (let c = 1; c < cols; c++) {
    const gx = Math.round((c * w) / cols);
    for (let y = 0; y < h; y += 2) enqueue(gx, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    data[pos * 4 + 3] = 0;
    const x = pos % w;
    const y = (pos - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x + 1 < w) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y + 1 < h) enqueue(x, y + 1);
  }

  ctx.putImageData(imgData, 0, 0);
}

function scanSheetBoxes(
  img: HTMLImageElement,
  rows: number,
  cols: number,
  stripWhiteBg: boolean,
): SheetMetadata {
  const boxes = new Map<string, SpriteBox>();
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (w <= 0 || h <= 0) return { boxes };

  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  if (!octx) return { boxes };

  octx.drawImage(img, 0, 0);
  if (stripWhiteBg) {
    stripWhiteBackgroundFromEdges(off, octx, rows, cols);
  }

  const data = octx.getImageData(0, 0, w, h).data;
  const step = 3;

  const rowActive = new Uint8Array(h);
  for (let y = 0; y < h; y += step) {
    const rowOffset = y * w * 4;
    for (let x = 0; x < w; x += step) {
      if (data[rowOffset + x * 4 + 3] > 10) {
        rowActive[y] = 1;
        break;
      }
    }
  }

  const yBands: Array<[number, number]> = [];
  let inY = false;
  let bandStart = 0;
  for (let y = 0; y < h; y += step) {
    if (rowActive[y] && !inY) {
      inY = true;
      bandStart = y;
    } else if (!rowActive[y] && inY) {
      inY = false;
      if (y - bandStart > 110) {
        yBands.push([Math.max(0, bandStart - step), Math.min(h, y + step)]);
      }
    }
  }
  if (inY && h - bandStart > 110) {
    yBands.push([Math.max(0, bandStart - step), h]);
  }

  if (yBands.length === rows) {
    for (let r = 0; r < rows; r++) {
      const [y0, y1] = yBands[r];
      const colActive = new Uint8Array(w);
      for (let x = 0; x < w; x += step) {
        for (let y = y0; y < y1; y += step) {
          if (data[(y * w + x) * 4 + 3] > 10) {
            colActive[x] = 1;
            break;
          }
        }
      }

      const xBands: Array<[number, number]> = [];
      let inX = false;
      let colStart = 0;
      for (let x = 0; x < w; x += step) {
        if (colActive[x] && !inX) {
          inX = true;
          colStart = x;
        } else if (!colActive[x] && inX) {
          inX = false;
          if (x - colStart > 60) {
            xBands.push([Math.max(0, colStart - step), Math.min(w, x + step)]);
          }
        }
      }
      if (inX && w - colStart > 60) {
        xBands.push([Math.max(0, colStart - step), w]);
      }

      const colRanges: Array<[number, number]> =
        xBands.length === cols
          ? xBands
          : Array.from({ length: cols }, (_, c) => [
              Math.floor((c * w) / cols),
              Math.ceil(((c + 1) * w) / cols),
            ]);

      for (let c = 0; c < colRanges.length; c++) {
        const [x0, x1] = colRanges[c];
        let minY = y1;
        let maxY = y0;
        let minX = x1;
        let maxX = x0;
        for (let yy = y0; yy < y1; yy += 2) {
          const rowOff = yy * w * 4;
          for (let xx = x0; xx < x1; xx += 2) {
            if (data[rowOff + xx * 4 + 3] > 10) {
              if (xx < minX) minX = xx;
              if (xx > maxX) maxX = xx;
              if (yy < minY) minY = yy;
              if (yy > maxY) maxY = yy;
            }
          }
        }
        if (maxX > minX && maxY > minY) {
          boxes.set(`${r},${c}`, {
            x: Math.max(0, minX - 1),
            y: Math.max(0, minY - 1),
            w: Math.min(w - minX + 1, maxX - minX + 3),
            h: Math.min(h - minY + 1, maxY - minY + 3),
          });
        }
      }
    }
    return { boxes, sourceCanvas: stripWhiteBg ? off : undefined };
  }

  const cellW = w / cols;
  const cellH = h / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = Math.floor(c * cellW);
      const y0 = Math.floor(r * cellH);
      const x1 = Math.floor((c + 1) * cellW);
      const y1 = Math.floor((r + 1) * cellH);
      let minY = y1;
      let maxY = y0;
      let minX = x1;
      let maxX = x0;
      for (let yy = y0; yy < y1; yy += 2) {
        const rowOff = yy * w * 4;
        for (let xx = x0; xx < x1; xx += 2) {
          if (data[rowOff + xx * 4 + 3] > 10) {
            if (xx < minX) minX = xx;
            if (xx > maxX) maxX = xx;
            if (yy < minY) minY = yy;
            if (yy > maxY) maxY = yy;
          }
        }
      }
      if (maxX > minX && maxY > minY) {
        boxes.set(`${r},${c}`, {
          x: minX,
          y: minY,
          w: maxX - minX + 2,
          h: maxY - minY + 2,
        });
      }
    }
  }

  return { boxes, sourceCanvas: stripWhiteBg ? off : undefined };
}

function getSheetMetadata(img: HTMLImageElement, rows: number, cols: number): SheetMetadata {
  const cached = sheetMetaCache.get(img);
  if (cached) return cached;
  const autoStrip =
    img.src.includes('sprites-terrain-biomes') || img.src.includes('sprites-temples');
  try {
    const meta = scanSheetBoxes(img, rows, cols, autoStrip);
    sheetMetaCache.set(img, meta);
    return meta;
  } catch {
    const empty: SheetMetadata = { boxes: new Map() };
    sheetMetaCache.set(img, empty);
    return empty;
  }
}

export function drawGridSprite(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  rows: number,
  cols: number,
  row: number,
  col: number,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  flipX = false,
): void {
  if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return;

  const meta = getSheetMetadata(img, rows, cols);
  const tight = meta.boxes.get(`${row},${col}`);
  const cellW = img.naturalWidth / cols;
  const cellH = img.naturalHeight / rows;

  const sx = tight ? tight.x : col * cellW;
  const sy = tight ? tight.y : row * cellH;
  const sw = tight ? tight.w : cellW;
  const sh = tight ? tight.h : cellH;

  const source: CanvasImageSource = meta.sourceCanvas ?? img;
  const rx = Math.round(dx);
  const ry = Math.round(dy);
  const rw = Math.round(dw);
  const rh = Math.round(dh);

  ctx.imageSmoothingEnabled = false;
  if (!flipX) {
    ctx.drawImage(source, sx, sy, sw, sh, rx, ry, rw, rh);
    return;
  }

  ctx.save();
  ctx.translate(rx + rw, ry);
  ctx.scale(-1, 1);
  ctx.drawImage(source, sx, sy, sw, sh, 0, 0, rw, rh);
  ctx.restore();
}

export function getGridSpriteAspect(
  img: HTMLImageElement,
  rows: number,
  cols: number,
  row: number,
  col: number,
): number {
  if (!img.complete || img.naturalWidth <= 0) return 1;
  const meta = getSheetMetadata(img, rows, cols);
  const tight = meta.boxes.get(`${row},${col}`);
  if (tight && tight.h > 0) return tight.w / tight.h;
  return img.naturalWidth / cols / (img.naturalHeight / rows);
}

export function getSeamlessBackdrop(img: HTMLImageElement): HTMLCanvasElement | null {
  if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return null;
  const cached = seamlessBackdropCache.get(img);
  if (cached) return cached;

  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const blendW = Math.min(240, Math.floor(w * 0.1));
  const outW = w - blendW;

  const c = document.createElement('canvas');
  c.width = outW;
  c.height = h;
  const cctx = c.getContext('2d');
  if (!cctx) return null;

  cctx.imageSmoothingEnabled = false;

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext('2d');
  if (!sctx) return null;
  sctx.drawImage(img, 0, 0);
  if (w >= 2600 && h >= 1480) {
    sctx.drawImage(img, 2100, 1340, 220, 172, 2468, 1340, 220, 172);
  }

  cctx.drawImage(srcCanvas, blendW, 0, outW, h, 0, 0, outW, h);

  const steps = 24;
  const sliceW = blendW / steps;
  for (let i = 0; i < steps; i++) {
    const alpha = (i + 1) / steps;
    const sx = i * sliceW;
    const dx = outW - blendW + sx;
    cctx.save();
    cctx.globalAlpha = alpha;
    cctx.drawImage(srcCanvas, sx, 0, sliceW + 1, h, dx, 0, sliceW + 1, h);
    cctx.restore();
  }

  seamlessBackdropCache.set(img, c);
  return c;
}
