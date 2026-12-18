import {
  DIDA_ASSET_KEYS,
  drawGridSprite,
  getDidaAsset,
  getGridSpriteAspect,
  getSeamlessBackdrop,
} from './didaAssets';
import { DIDA_THEME, drawProceduralDida, type DidaAnimState, type DidaCharacter } from './didaSprite';

export type SeasonId = 'spring' | 'monsoon' | 'dusk' | 'winter';

export interface SeasonMeta {
  id: SeasonId;
  garhwali: string;
  label: string;
  accentHex: string;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  tintOverlay: string;
  groundColor: string;
  deepGroundColor: string;
  particleColor: string;
}

export const SEASONS: readonly SeasonMeta[] = [
  {
    id: 'spring',
    garhwali: 'Chait',
    label: 'Spring',
    accentHex: '#72B043',
    skyTop: '#1D4E89',
    skyMid: '#4589C4',
    skyHorizon: '#A8DADC',
    tintOverlay: 'rgba(218, 236, 248, 0.14)',
    groundColor: '#4A311E',
    deepGroundColor: '#382415',
    particleColor: '#E0243C',
  },
  {
    id: 'monsoon',
    garhwali: 'Chaumasa',
    label: 'Monsoon',
    accentHex: '#3A86B8',
    skyTop: '#1A2B3C',
    skyMid: '#2D455C',
    skyHorizon: '#617C92',
    tintOverlay: 'rgba(22, 42, 62, 0.32)',
    groundColor: '#1D496B',
    deepGroundColor: '#13314A',
    particleColor: '#7CC6FE',
  },
  {
    id: 'dusk',
    garhwali: 'Sharad',
    label: 'Golden Dusk',
    accentHex: '#F4B41A',
    skyTop: '#241538',
    skyMid: '#6E2B52',
    skyHorizon: '#E98A56',
    tintOverlay: 'rgba(72, 24, 52, 0.20)',
    groundColor: '#432B1B',
    deepGroundColor: '#2E1C11',
    particleColor: '#F4B41A',
  },
  {
    id: 'winter',
    garhwali: 'Hiund',
    label: 'Winter',
    accentHex: '#A9C2E3',
    skyTop: '#182438',
    skyMid: '#31496B',
    skyHorizon: '#98B4D4',
    tintOverlay: 'rgba(204, 224, 245, 0.18)',
    groundColor: '#526B87',
    deepGroundColor: '#384B61',
    particleColor: '#F4F8FF',
  },
] as const;

const SEASON_DURATION_SEC = 13.5;
const LOGICAL_HEIGHT = 240;
const GROUND_Y = 192;
const DIDA_WIDTH = 28;
const DIDA_HEIGHT = 38;
const DIDA_PIXEL_SIZE = 2;
const GRAVITY = 960;
const JUMP_VY = -332;
const BASE_SPEED = 148;

type ObstacleKind = 'boulder' | 'bush' | 'log' | 'crow';

interface Obstacle {
  kind: ObstacleKind;
  x: number;
  y: number;
  width: number;
  height: number;
  bobPhase: number;
}

interface Platform {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface KafalItem {
  x: number;
  y: number;
  size: number;
  golden: boolean;
  bobPhase: number;
  collected: boolean;
}

interface SceneryProp {
  sheet: 'scenery' | 'houses' | 'temples';
  x: number;
  row: number;
  col: number;
  height: number;
  overlap: number;
  speedFactor: number;
  flipX: boolean;
}

interface Cloud {
  x: number;
  yRatio: number;
  height: number;
  speedFactor: number;
}

interface WeatherParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface PropDef {
  sheet: 'scenery' | 'houses' | 'temples';
  row: number;
  col: number;
  height: number;
  overlap: number;
  speedFactor: number;
  weight: number;
}

const SCENERY_POOL: readonly PropDef[] = [
  { sheet: 'houses', row: 0, col: 0, height: 68, overlap: 8, speedFactor: 0.45, weight: 3.5 },
  { sheet: 'houses', row: 0, col: 1, height: 58, overlap: 7, speedFactor: 0.45, weight: 3.5 },
  { sheet: 'houses', row: 1, col: 0, height: 56, overlap: 7, speedFactor: 0.45, weight: 3.0 },
  { sheet: 'houses', row: 2, col: 0, height: 56, overlap: 7, speedFactor: 0.45, weight: 3.0 },
  { sheet: 'temples', row: 0, col: 0, height: 72, overlap: 9, speedFactor: 0.44, weight: 0.7 },
  { sheet: 'temples', row: 1, col: 1, height: 70, overlap: 8, speedFactor: 0.44, weight: 0.7 },
  { sheet: 'scenery', row: 1, col: 0, height: 62, overlap: 3, speedFactor: 0.56, weight: 2.0 },
  { sheet: 'scenery', row: 1, col: 1, height: 52, overlap: 3, speedFactor: 0.58, weight: 2.0 },
  { sheet: 'scenery', row: 1, col: 2, height: 24, overlap: 3, speedFactor: 0.64, weight: 1.5 },
  { sheet: 'scenery', row: 2, col: 0, height: 34, overlap: 2, speedFactor: 0.60, weight: 1.4 },
  { sheet: 'scenery', row: 2, col: 1, height: 34, overlap: 2, speedFactor: 0.60, weight: 1.4 },
];

export interface DidaHudCallback {
  onSeasonChange?: (season: SeasonMeta) => void;
  onKafalCollect?: (totalKafals: number) => void;
}

export class DidaRunnerEngine {
  private logicalWidth = 560;
  private character: DidaCharacter = 'dida';
  private timeMs = 0;
  private scrollPx = 0;
  private totalKafals = 0;
  private seasonIndex = 0;
  private seasonElapsed = 0;

  private didaY = GROUND_Y - DIDA_HEIGHT;
  private vy = 0;
  private isGrounded = true;

  private obstacles: Obstacle[] = [];
  private platforms: Platform[] = [];
  private kafals: KafalItem[] = [];
  private scenery: SceneryProp[] = [];
  private clouds: Cloud[] = [];
  private weather: WeatherParticle[] = [];
  private bursts: BurstParticle[] = [];
  private floatingTexts: FloatingText[] = [];

  private nextObstacleTimer = 1.1;
  private nextPropTimer = 0.7;
  private nextCloudTimer = 1.4;
  private callbacks: DidaHudCallback;

  constructor(callbacks: DidaHudCallback = {}) {
    this.callbacks = callbacks;
    this.seedInitialScene();
  }

  public setLogicalWidth(widthPx: number, heightPx: number): void {
    if (widthPx <= 0 || heightPx <= 0) return;
    const nextW = Math.max(180, Math.min(820, Math.round(LOGICAL_HEIGHT * (widthPx / heightPx))));
    this.logicalWidth = nextW;
  }

  public getLogicalDimensions(): { width: number; height: number } {
    return { width: this.logicalWidth, height: LOGICAL_HEIGHT };
  }

  public setCharacter(character: DidaCharacter): void {
    this.character = character;
  }

  public getSeason(): SeasonMeta {
    return SEASONS[this.seasonIndex];
  }

  public cycleSeason(): void {
    this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
    this.seasonElapsed = 0;
    this.callbacks.onSeasonChange?.(SEASONS[this.seasonIndex]);
  }

  public triggerManualJump(): void {
    if (this.isGrounded) {
      this.performJump(JUMP_VY);
    }
  }

  private get didaX(): number {
    return Math.round(this.logicalWidth * 0.16);
  }

  private seedInitialScene(): void {
    this.clouds = [
      { x: 64, yRatio: 0.15, height: 22, speedFactor: 0.16 },
      { x: 240, yRatio: 0.24, height: 18, speedFactor: 0.20 },
      { x: 430, yRatio: 0.14, height: 20, speedFactor: 0.18 },
    ];

    const starterXs = [45, 190, 335, 470];
    for (let i = 0; i < starterXs.length; i++) {
      this.spawnSceneryAt(starterXs[i]);
    }

    for (let i = 0; i < 48; i++) {
      this.weather.push({
        x: Math.random() * 820,
        y: Math.random() * GROUND_Y,
        vx: -24 - Math.random() * 20,
        vy: 30 + Math.random() * 40,
        size: Math.random() < 0.35 ? 2 : 1,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  private spawnSceneryAt(x: number): void {
    const totalWeight = SCENERY_POOL.reduce((sum, p) => sum + p.weight, 0);
    let roll = Math.random() * totalWeight;
    let chosen = SCENERY_POOL[0];
    for (const def of SCENERY_POOL) {
      roll -= def.weight;
      if (roll <= 0) {
        chosen = def;
        break;
      }
    }

    this.scenery.push({
      sheet: chosen.sheet,
      x,
      row: chosen.row,
      col: chosen.col,
      height: chosen.height,
      overlap: chosen.overlap,
      speedFactor: chosen.speedFactor,
      flipX: chosen.sheet === 'scenery' && Math.random() < 0.45,
    });
  }

  private spawnObstaclePattern(): void {
    const spawnX = this.logicalWidth + 36;
    const roll = Math.random();

    if (roll < 0.24) {
      // Boulder + floating kafals above arc
      const w = 24;
      const h = 20;
      this.obstacles.push({
        kind: 'boulder',
        x: spawnX,
        y: GROUND_Y - h,
        width: w,
        height: h,
        bobPhase: 0,
      });
      this.spawnKafalArc(spawnX + w / 2, GROUND_Y - 56, 3);
      return;
    }

    if (roll < 0.48) {
      // Kilmora thorny bush
      const w = 26;
      const h = 22;
      this.obstacles.push({
        kind: 'bush',
        x: spawnX,
        y: GROUND_Y - h,
        width: w,
        height: h,
        bobPhase: 0,
      });
      if (Math.random() < 0.65) {
        this.kafals.push({
          x: spawnX + 6,
          y: GROUND_Y - 60,
          size: 12,
          golden: Math.random() < 0.22,
          bobPhase: Math.random() * 6,
          collected: false,
        });
      }
      return;
    }

    if (roll < 0.70) {
      // Cut deodar log + wooden machan platform ahead
      const logW = 28;
      const logH = 18;
      this.obstacles.push({
        kind: 'log',
        x: spawnX,
        y: GROUND_Y - logH,
        width: logW,
        height: logH,
        bobPhase: 0,
      });

      if (Math.random() < 0.55) {
        const platW = 54;
        const platY = GROUND_Y - 46;
        this.platforms.push({
          x: spawnX + 90,
          y: platY,
          width: platW,
          height: 10,
        });
        this.spawnKafalLine(spawnX + 98, platY - 22, 3);
      }
      return;
    }

    if (roll < 0.86) {
      // Swooping Himalayan crow (either low to jump over or high to dash beneath)
      const isHigh = Math.random() < 0.45;
      this.obstacles.push({
        kind: 'crow',
        x: spawnX,
        y: isHigh ? GROUND_Y - DIDA_HEIGHT - 22 : GROUND_Y - 26,
        width: 22,
        height: 14,
        bobPhase: Math.random() * 6,
      });
      if (isHigh) {
        this.spawnKafalLine(spawnX, GROUND_Y - 24, 2);
      }
      return;
    }

    // Wooden machan bridge with kafal trail
    const platW = 64;
    const platY = GROUND_Y - 42;
    this.platforms.push({
      x: spawnX,
      y: platY,
      width: platW,
      height: 10,
    });
    this.spawnKafalLine(spawnX + 10, platY - 22, 3);
  }

  private spawnKafalArc(centerX: number, apexY: number, count: number): void {
    const spacing = 18;
    const startX = centerX - ((count - 1) * spacing) / 2;
    for (let i = 0; i < count; i++) {
      const norm = count > 1 ? (i / (count - 1)) * 2 - 1 : 0;
      const yOffset = norm * norm * 14;
      this.kafals.push({
        x: startX + i * spacing,
        y: apexY + yOffset,
        size: 12,
        golden: i === Math.floor(count / 2) && Math.random() < 0.25,
        bobPhase: i * 0.8,
        collected: false,
      });
    }
  }

  private spawnKafalLine(startX: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.kafals.push({
        x: startX + i * 18,
        y,
        size: 12,
        golden: i === count - 1 && Math.random() < 0.2,
        bobPhase: i * 0.9,
        collected: false,
      });
    }
  }

  private performJump(velocityY: number): void {
    this.vy = velocityY;
    this.isGrounded = false;
    const season = this.getSeason();
    for (let i = 0; i < 4; i++) {
      this.bursts.push({
        x: this.didaX + 8 + Math.random() * 12,
        y: GROUND_Y - 2,
        vx: -30 - Math.random() * 45,
        vy: -18 - Math.random() * 28,
        size: 2,
        color: season.id === 'winter' ? '#F4F8FF' : season.id === 'monsoon' ? '#7CC6FE' : '#C6A885',
        life: 0.35,
        maxLife: 0.35,
      });
    }
  }

  private updateAutoJump(speed: number): void {
    if (!this.isGrounded) return;

    const runnerRight = this.didaX + DIDA_WIDTH;
    // Check upcoming ground/low obstacles
    for (const obs of this.obstacles) {
      if (obs.x + obs.width < this.didaX) continue;
      if (obs.kind === 'crow' && obs.y + obs.height < GROUND_Y - DIDA_HEIGHT - 3) {
        continue; // Safe to dash underneath high crows
      }

      const dist = obs.x - runnerRight;
      const lead = speed * 0.24;
      if (dist >= -4 && dist <= lead) {
        this.performJump(JUMP_VY);
        return;
      }
    }

    // Occasionally hop onto an approaching machan platform for Kafals
    for (const plat of this.platforms) {
      const dist = plat.x - runnerRight;
      if (dist >= 4 && dist <= speed * 0.20 && plat.y < GROUND_Y - 20) {
        this.performJump(JUMP_VY * 0.95);
        return;
      }
    }
  }

  public update(dtSec: number): void {
    const dt = Math.min(dtSec, 0.05);
    this.timeMs += dt * 1000;

    // Season cycling
    this.seasonElapsed += dt;
    if (this.seasonElapsed >= SEASON_DURATION_SEC) {
      this.seasonElapsed -= SEASON_DURATION_SEC;
      this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
      this.callbacks.onSeasonChange?.(SEASONS[this.seasonIndex]);
    }

    const season = this.getSeason();
    const speed =
      season.id === 'monsoon'
        ? BASE_SPEED * 0.92
        : season.id === 'winter'
          ? BASE_SPEED * 0.96
          : BASE_SPEED;

    this.scrollPx += speed * dt;

    // Auto-jump AI
    this.updateAutoJump(speed);

    // Dida vertical physics + platform landing
    const prevFeetY = this.didaY + DIDA_HEIGHT;
    this.vy += GRAVITY * dt;
    this.didaY += this.vy * dt;
    const nextFeetY = this.didaY + DIDA_HEIGHT;

    let landed = false;
    if (this.vy >= 0) {
      for (const plat of this.platforms) {
        const overlapsX =
          this.didaX + DIDA_WIDTH - 4 > plat.x && this.didaX + 4 < plat.x + plat.width;
        if (overlapsX && prevFeetY <= plat.y + 5 && nextFeetY >= plat.y) {
          this.didaY = plat.y - DIDA_HEIGHT;
          this.vy = 0;
          landed = true;
          break;
        }
      }
    }

    if (!landed && nextFeetY >= GROUND_Y) {
      const wasAirborne = !this.isGrounded && this.vy > 80;
      this.didaY = GROUND_Y - DIDA_HEIGHT;
      this.vy = 0;
      landed = true;

      if (wasAirborne) {
        for (let i = 0; i < 5; i++) {
          this.bursts.push({
            x: this.didaX + 6 + Math.random() * 14,
            y: GROUND_Y - 2,
            vx: (Math.random() - 0.5) * 65,
            vy: -15 - Math.random() * 35,
            size: 2,
            color:
              season.id === 'winter'
                ? '#F4F8FF'
                : season.id === 'monsoon'
                  ? '#7CC6FE'
                  : '#C6A885',
            life: 0.32,
            maxLife: 0.32,
          });
        }
      }
    }
    this.isGrounded = landed;

    // Scroll & spawn obstacles
    for (const obs of this.obstacles) {
      obs.x -= (obs.kind === 'crow' ? speed * 1.18 : speed) * dt;
    }
    this.obstacles = this.obstacles.filter((o) => o.x + o.width > -40);

    this.nextObstacleTimer -= dt;
    if (this.nextObstacleTimer <= 0) {
      this.spawnObstaclePattern();
      this.nextObstacleTimer = 1.35 + Math.random() * 1.1;
    }

    // Scroll platforms & kafals
    for (const plat of this.platforms) {
      plat.x -= speed * dt;
    }
    this.platforms = this.platforms.filter((p) => p.x + p.width > -40);

    for (const item of this.kafals) {
      item.x -= speed * dt;
      if (!item.collected) {
        const overlapsX =
          this.didaX + DIDA_WIDTH > item.x && this.didaX < item.x + item.size;
        const overlapsY =
          this.didaY + DIDA_HEIGHT > item.y && this.didaY < item.y + item.size;
        if (overlapsX && overlapsY) {
          item.collected = true;
          const gain = item.golden ? 5 : 1;
          this.totalKafals += gain;
          this.callbacks.onKafalCollect?.(this.totalKafals);
          this.floatingTexts.push({
            x: item.x,
            y: item.y - 4,
            text: `+${gain}`,
            color: item.golden ? '#F4B41A' : '#FF758F',
            life: 0.65,
            maxLife: 0.65,
          });
          for (let i = 0; i < 5; i++) {
            this.bursts.push({
              x: item.x + 6,
              y: item.y + 6,
              vx: (Math.random() - 0.5) * 70,
              vy: -25 - Math.random() * 45,
              size: 2,
              color: item.golden ? '#F4B41A' : '#E0243C',
              life: 0.4,
              maxLife: 0.4,
            });
          }
        }
      }
    }
    this.kafals = this.kafals.filter((k) => !k.collected && k.x + k.size > -30);

    // Clouds & modular village scenery
    for (const c of this.clouds) {
      c.x -= speed * c.speedFactor * dt;
    }
    this.clouds = this.clouds.filter((c) => c.x > -90);
    this.nextCloudTimer -= dt;
    if (this.nextCloudTimer <= 0 && this.clouds.length < 5) {
      this.clouds.push({
        x: this.logicalWidth + 50,
        yRatio: 0.1 + Math.random() * 0.22,
        height: 16 + Math.round(Math.random() * 10),
        speedFactor: 0.15 + Math.random() * 0.08,
      });
      this.nextCloudTimer = 2.4 + Math.random() * 2.2;
    }

    for (const prop of this.scenery) {
      prop.x -= speed * prop.speedFactor * dt;
    }
    this.scenery = this.scenery.filter((p) => p.x > -180);
    this.nextPropTimer -= dt;
    if (this.nextPropTimer <= 0) {
      this.spawnSceneryAt(this.logicalWidth + 70);
      this.nextPropTimer = 1.2 + Math.random() * 1.4;
    }

    // Seasonal weather particles
    for (const wp of this.weather) {
      if (season.id === 'monsoon') {
        wp.x -= (speed * 0.45 + 60) * dt;
        wp.y += 230 * dt;
      } else if (season.id === 'winter') {
        wp.x -= (speed * 0.25 + Math.sin(this.timeMs * 0.002 + wp.phase) * 18) * dt;
        wp.y += 38 * dt;
      } else if (season.id === 'dusk') {
        wp.x -= speed * 0.18 * dt;
        wp.y += Math.sin(this.timeMs * 0.003 + wp.phase) * 12 * dt;
      } else {
        wp.x -= speed * 0.32 * dt;
        wp.y += (14 + Math.sin(this.timeMs * 0.003 + wp.phase) * 8) * dt;
      }

      if (wp.y > GROUND_Y || wp.x < -12) {
        wp.x = Math.random() * (this.logicalWidth + 120);
        wp.y = season.id === 'dusk' ? 40 + Math.random() * (GROUND_Y - 56) : -6;
      }
    }

    // Burst & floating text particles
    for (const b of this.bursts) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 220 * dt;
      b.life -= dt;
    }
    this.bursts = this.bursts.filter((b) => b.life > 0);

    for (const ft of this.floatingTexts) {
      ft.y -= 28 * dt;
      ft.life -= dt;
    }
    this.floatingTexts = this.floatingTexts.filter((ft) => ft.life > 0);
  }

  public render(ctx: CanvasRenderingContext2D): void {
    const W = this.logicalWidth;
    const season = this.getSeason();
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, LOGICAL_HEIGHT);

    // 1. Seamless R2 Backdrop (day vs dusk) with procedural Himalayan fallback
    const useDuskBg = season.id === 'dusk' || season.id === 'winter';
    const bgImg = getDidaAsset(
      useDuskBg ? DIDA_ASSET_KEYS.bgDuskTrail : DIDA_ASSET_KEYS.bgDayTrail,
    );
    const drewBg = this.drawBackdrop(ctx, bgImg, season);
    if (!drewBg) {
      this.drawProceduralSkyAndPeaks(ctx, season);
    }

    // Seasonal atmosphere tint
    ctx.fillStyle = season.tintOverlay;
    ctx.fillRect(0, 0, W, GROUND_Y);

    // 2. Parallax Clouds
    this.drawClouds(ctx);

    // 3. Midground Garhwali pathal houses, temples & pines
    this.drawScenery(ctx);

    // 4. Weather particles behind foreground trail
    this.drawWeather(ctx, season);

    // 5. Foreground seasonal ground trail
    this.drawGround(ctx, season);

    // 6. Platforms (machan bridges)
    for (const plat of this.platforms) {
      this.drawPlatform(ctx, plat);
    }

    // 7. Obstacles
    for (const obs of this.obstacles) {
      this.drawObstacle(ctx, obs);
    }

    // 8. Kafal berries
    for (const item of this.kafals) {
      if (!item.collected) {
        this.drawKafal(ctx, item);
      }
    }

    // 9. Garhwali Dida / Dadi mascot
    this.drawRunner(ctx);

    // 10. Particles & floating popups
    for (const b of this.bursts) {
      ctx.fillStyle = b.color;
      ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
    }

    for (const ft of this.floatingTexts) {
      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = '#160F1D';
      ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }
  }

  private drawBackdrop(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement | null,
    season: SeasonMeta,
  ): boolean {
    if (!img) return false;
    const seamless = getSeamlessBackdrop(img);
    if (!seamless) return false;

    const drawH = Math.round(GROUND_Y / 0.81);
    const drawY = Math.round(GROUND_Y - drawH * 0.81);
    const tileW = Math.round(drawH * (seamless.width / seamless.height));

    if (drawY > 0) {
      ctx.fillStyle = season.skyTop;
      ctx.fillRect(0, 0, this.logicalWidth, drawY + 2);
    }

    const offset = Math.floor(this.scrollPx * 0.1) % tileW;
    for (let x = -offset; x < this.logicalWidth; x += tileW) {
      ctx.drawImage(seamless, 0, 0, seamless.width, seamless.height, x, drawY, tileW, drawH);
    }
    return true;
  }

  private drawProceduralSkyAndPeaks(ctx: CanvasRenderingContext2D, season: SeasonMeta): void {
    const W = this.logicalWidth;
    const topEnd = Math.round(GROUND_Y * 0.38);
    const midEnd = Math.round(GROUND_Y * 0.68);
    ctx.fillStyle = season.skyTop;
    ctx.fillRect(0, 0, W, topEnd);
    ctx.fillStyle = season.skyMid;
    ctx.fillRect(0, topEnd, W, midEnd - topEnd);
    ctx.fillStyle = season.skyHorizon;
    ctx.fillRect(0, midEnd, W, GROUND_Y - midEnd);

    if (season.id === 'dusk' || season.id === 'winter') {
      ctx.fillStyle = 'rgba(255, 246, 229, 0.7)';
      for (let i = 0; i < 28; i++) {
        const sx = (i * 61 + 19) % W;
        const sy = (i * 31 + 13) % (midEnd - 12);
        const tw = (Math.floor(this.timeMs / 450) + i) % 4 === 0 ? 2 : 1;
        ctx.fillRect(sx, sy, tw, tw);
      }
    }

    // Distant snow-capped Himalayan peaks
    const tileW = 192;
    const shift = Math.floor(this.scrollPx * 0.08) % tileW;
    const baseY = GROUND_Y - 46;
    for (let start = -shift; start < W + tileW; start += tileW) {
      const peaks = [
        { cx: start + 48, peakY: baseY - 90, halfW: 66 },
        { cx: start + 136, peakY: baseY - 104, halfW: 78 },
      ];
      for (const pk of peaks) {
        for (let y = pk.peakY; y < baseY; y += 3) {
          const progress = (y - pk.peakY) / (baseY - pk.peakY);
          const half = Math.max(4, Math.floor(progress * pk.halfW));
          ctx.fillStyle = progress < 0.44 ? DIDA_THEME.himalayaSnow : '#7189B0';
          ctx.fillRect(pk.cx - half, y, half, 3);
          ctx.fillStyle = progress < 0.38 ? DIDA_THEME.himalayaShade : '#4C628A';
          ctx.fillRect(pk.cx, y, half, 3);
        }
      }
    }
  }

  private drawClouds(ctx: CanvasRenderingContext2D): void {
    const img = getDidaAsset(DIDA_ASSET_KEYS.spritesScenery);
    if (img) {
      const aspect = getGridSpriteAspect(img, 3, 4, 2, 3);
      for (const c of this.clouds) {
        const dw = Math.max(16, Math.round(c.height * aspect));
        const dy = Math.round(GROUND_Y * c.yRatio);
        drawGridSprite(ctx, img, 3, 4, 2, 3, c.x, dy, dw, c.height, false);
      }
      return;
    }

    ctx.fillStyle = 'rgba(255, 246, 229, 0.72)';
    for (const c of this.clouds) {
      const dy = Math.round(GROUND_Y * c.yRatio);
      ctx.fillRect(Math.round(c.x), dy, 30, 6);
      ctx.fillRect(Math.round(c.x + 6), dy - 5, 18, 5);
    }
  }

  private drawScenery(ctx: CanvasRenderingContext2D): void {
    const sceneryImg = getDidaAsset(DIDA_ASSET_KEYS.spritesScenery);
    const housesImg = getDidaAsset(DIDA_ASSET_KEYS.spritesHouses);
    const templesImg = getDidaAsset(DIDA_ASSET_KEYS.spritesTemples);

    if (sceneryImg || housesImg || templesImg) {
      ctx.save();
      ctx.globalAlpha = 0.86;
      for (const p of this.scenery) {
        const cfg =
          p.sheet === 'houses'
            ? { img: housesImg, rows: 3, cols: 2, minW: 20 }
            : p.sheet === 'temples'
              ? { img: templesImg, rows: 3, cols: 2, minW: 20 }
              : { img: sceneryImg, rows: 3, cols: 4, minW: 12 };
        if (!cfg.img) continue;
        const aspect = getGridSpriteAspect(cfg.img, cfg.rows, cfg.cols, p.row, p.col);
        const dw = Math.max(cfg.minW, Math.round(p.height * aspect));
        const dy = Math.round(GROUND_Y - p.height + p.overlap);
        drawGridSprite(
          ctx,
          cfg.img,
          cfg.rows,
          cfg.cols,
          p.row,
          p.col,
          p.x,
          dy,
          dw,
          p.height,
          p.flipX,
        );
      }
      ctx.restore();
      return;
    }

    // Procedural pine ridge & traditional pathal house fallback
    const tileW = 256;
    const shift = Math.floor(this.scrollPx * 0.45) % tileW;
    ctx.fillStyle = DIDA_THEME.pineDark;
    ctx.fillRect(0, GROUND_Y - 36, this.logicalWidth, 18);
    ctx.fillStyle = DIDA_THEME.terraceLight;
    ctx.fillRect(0, GROUND_Y - 20, this.logicalWidth, 20);

    for (let start = -shift; start < this.logicalWidth + tileW; start += tileW) {
      const hx = start + 88;
      const hy = GROUND_Y - 56;
      ctx.fillStyle = '#D9CBB8';
      ctx.fillRect(hx, hy + 10, 32, 24);
      ctx.fillStyle = DIDA_THEME.deodarWood;
      ctx.fillRect(hx - 2, hy + 18, 36, 4);
      ctx.fillStyle = '#F4B41A';
      ctx.fillRect(hx + 5, hy + 13, 5, 5);
      ctx.fillRect(hx + 22, hy + 13, 5, 5);
      ctx.fillStyle = DIDA_THEME.pathalSlate;
      ctx.fillRect(hx - 4, hy + 7, 40, 4);
      ctx.fillRect(hx, hy + 3, 32, 4);
    }
  }

  private drawWeather(ctx: CanvasRenderingContext2D, season: SeasonMeta): void {
    for (const wp of this.weather) {
      const wx = Math.round(wp.x);
      const wy = Math.round(wp.y);
      if (season.id === 'monsoon') {
        ctx.fillStyle = 'rgba(180, 224, 255, 0.48)';
        ctx.fillRect(wx, wy, 1, 6);
        ctx.fillRect(wx - 1, wy + 5, 1, 3);
      } else if (season.id === 'winter') {
        ctx.fillStyle = 'rgba(244, 248, 255, 0.78)';
        ctx.fillRect(wx, wy, wp.size, wp.size);
      } else if (season.id === 'dusk') {
        const pulse = Math.sin(this.timeMs * 0.006 + wp.phase) > 0 ? 0.85 : 0.25;
        ctx.fillStyle = `rgba(244, 180, 26, ${pulse})`;
        ctx.fillRect(wx, wy, 2, 2);
      } else {
        ctx.fillStyle = 'rgba(255, 117, 143, 0.65)';
        ctx.fillRect(wx, wy, 2, 2);
      }
    }
  }

  private drawGround(ctx: CanvasRenderingContext2D, season: SeasonMeta): void {
    const W = this.logicalWidth;
    const groundH = LOGICAL_HEIGHT - GROUND_Y;

    const biomeImg = getDidaAsset(DIDA_ASSET_KEYS.spritesTerrainBiomes);
    if (season.id === 'monsoon' && biomeImg) {
      ctx.fillStyle = season.groundColor;
      ctx.fillRect(0, GROUND_Y, W, groundH);
      const drawTileW = 54;
      const drawTileH = 48;
      const shift = Math.floor(this.scrollPx) % drawTileW;
      // water_a: { cell: [1, 0], anchorY: 0.0 } - Gadhera stream ground tile A
      for (let x = -shift; x < W + drawTileW; x += drawTileW) {
        drawGridSprite(ctx, biomeImg, 3, 4, 1, 0, x, GROUND_Y, drawTileW + 1, drawTileH);
      }
      return;
    }

    if (season.id === 'winter' && biomeImg) {
      ctx.fillStyle = season.groundColor;
      ctx.fillRect(0, GROUND_Y + 1, W, Math.max(0, groundH - 1));
      const drawTileW = 54;
      const drawTileH = 48;
      const tileIdx = Math.floor(this.scrollPx / drawTileW);
      const shift = Math.floor(this.scrollPx) % drawTileW;
      let idx = tileIdx;
      for (let x = -shift; x < W + drawTileW; x += drawTileW) {
        const col = idx % 6 === 4 ? 3 : idx % 2 === 0 ? 0 : 1;
        drawGridSprite(ctx, biomeImg, 3, 4, 0, col, x, GROUND_Y - 4, drawTileW + 1, drawTileH);
        idx++;
      }
      return;
    }

    const groundImg = getDidaAsset(DIDA_ASSET_KEYS.spritesTrailPlatforms);
    if (groundImg) {
      ctx.fillStyle = season.groundColor;
      ctx.fillRect(0, GROUND_Y + 1, W, Math.max(0, groundH - 1));
      ctx.fillStyle = season.deepGroundColor;
      ctx.fillRect(0, GROUND_Y + 34, W, Math.max(0, groundH - 34));

      const tileW = 48;
      const tileH = 44;
      const tileIdx = Math.floor(this.scrollPx / tileW);
      const shift = Math.floor(this.scrollPx) % tileW;
      let idx = tileIdx;
      for (let x = -shift; x < W + tileW; x += tileW) {
        const col = idx % 2 === 0 ? 0 : 1;
        drawGridSprite(ctx, groundImg, 3, 5, 1, col, x, GROUND_Y - 4, tileW + 1, tileH);
        idx++;
      }
      return;
    }

    // Procedural fallback ground
    ctx.fillStyle =
      season.id === 'winter'
        ? '#DCE8F5'
        : season.id === 'monsoon'
          ? '#3A86B8'
          : '#4C8C4A';
    ctx.fillRect(0, GROUND_Y, W, 5);
    ctx.fillStyle = season.groundColor;
    ctx.fillRect(0, GROUND_Y + 5, W, groundH - 5);
  }

  private drawPlatform(ctx: CanvasRenderingContext2D, plat: Platform): void {
    const x = Math.round(plat.x);
    const y = Math.round(plat.y);
    const platImg = getDidaAsset(DIDA_ASSET_KEYS.spritesTrailPlatforms);
    if (platImg) {
      const col = plat.width >= 60 ? 0 : 1;
      const drawH = plat.width >= 60 ? 16 : 22;
      drawGridSprite(ctx, platImg, 3, 5, 0, col, x - 2, y - 2, plat.width + 4, drawH);
      return;
    }

    ctx.fillStyle = '#160F1D';
    ctx.fillRect(x, y, plat.width, plat.height);
    ctx.fillStyle = DIDA_THEME.deodarWood;
    ctx.fillRect(x + 1, y + 1, plat.width - 2, plat.height - 2);
  }

  private drawObstacle(ctx: CanvasRenderingContext2D, obs: Obstacle): void {
    const x = Math.round(obs.x);
    const y = Math.round(obs.y);
    const obsImg = getDidaAsset(DIDA_ASSET_KEYS.spritesObstacles);

    if (obsImg && obs.kind !== 'crow') {
      const cell: Record<Exclude<ObstacleKind, 'crow'>, [number, number, number]> = {
        bush: [0, 2, 24],
        boulder: [0, 3, 22],
        log: [1, 0, 20],
      };
      const [row, col, drawH] = cell[obs.kind];
      const aspect = getGridSpriteAspect(obsImg, 2, 4, row, col);
      const drawW = Math.max(obs.width, Math.round(drawH * aspect));
      const dx = Math.round(obs.x + obs.width / 2 - drawW / 2);
      const dy = Math.round(obs.y + obs.height - drawH + 3);
      drawGridSprite(ctx, obsImg, 2, 4, row, col, dx, dy, drawW, drawH);
      return;
    }

    if (obs.kind === 'crow') {
      const wingUp = Math.floor((this.timeMs + obs.bobPhase * 100) / 140) % 2 === 0;
      const cy = y + (wingUp ? -1 : 1);
      ctx.fillStyle = '#24293D';
      ctx.fillRect(x + 5, cy + 4, 11, 6);
      ctx.fillRect(x + 2, cy + 3, 5, 5);
      ctx.fillStyle = '#3D4866';
      ctx.fillRect(x + 6, wingUp ? cy - 2 : cy + 8, 9, 5);
      ctx.fillStyle = '#F4B41A';
      ctx.fillRect(x - 2, cy + 5, 4, 2);
      return;
    }

    ctx.fillStyle = '#160F1D';
    ctx.fillRect(x, y, obs.width, obs.height);
    ctx.fillStyle =
      obs.kind === 'bush'
        ? '#1E4631'
        : obs.kind === 'log'
          ? DIDA_THEME.deodarWood
          : '#6A7385';
    ctx.fillRect(x + 2, y + 2, obs.width - 4, obs.height - 4);
  }

  private drawKafal(ctx: CanvasRenderingContext2D, item: KafalItem): void {
    const bob = Math.round(Math.sin(this.timeMs * 0.006 + item.bobPhase) * 2);
    const x = Math.round(item.x);
    const y = Math.round(item.y + bob);
    const obsImg = getDidaAsset(DIDA_ASSET_KEYS.spritesObstacles);

    if (obsImg) {
      const drawH = item.golden ? 19 : 16;
      const aspect = getGridSpriteAspect(obsImg, 2, 4, 0, 0);
      const drawW = Math.round(drawH * aspect);
      const dx = Math.round(x + item.size / 2 - drawW / 2);
      const dy = Math.round(y + item.size / 2 - drawH / 2);
      drawGridSprite(ctx, obsImg, 2, 4, 0, 0, dx, dy, drawW, drawH);
      return;
    }

    ctx.fillStyle = '#72B043';
    ctx.fillRect(x + 4, y - 2, 4, 2);
    ctx.fillStyle = item.golden ? '#F4B41A' : DIDA_THEME.kafalRed;
    ctx.fillRect(x + 2, y + 1, item.size - 4, item.size - 2);
  }

  private drawRunner(ctx: CanvasRenderingContext2D): void {
    const animState: DidaAnimState = this.isGrounded
      ? 'run'
      : this.vy < 0
        ? 'jump'
        : 'fall';

    // Contact shadow
    const feetY = this.didaY + DIDA_HEIGHT;
    const airDist = Math.max(0, GROUND_Y - feetY);
    const shadowScale = Math.max(0.45, 1 - airDist / 90);
    ctx.save();
    ctx.fillStyle = `rgba(16, 18, 20, ${(0.35 * shadowScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(
      Math.round(this.didaX + DIDA_WIDTH / 2),
      GROUND_Y + 1,
      Math.max(4, Math.round(13 * shadowScale)),
      3,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();

    const sheetImg = getDidaAsset(DIDA_ASSET_KEYS.spritesDidaDadi);
    if (sheetImg) {
      const row = this.character === 'dadi' ? 1 : 0;
      const col =
        animState === 'jump'
          ? 4
          : animState === 'fall'
            ? 5
            : (Math.floor(this.timeMs / 95) % 3) + 1;
      const aspect = getGridSpriteAspect(sheetImg, 2, 7, row, col);
      const drawH = DIDA_HEIGHT;
      const drawW = Math.round(drawH * aspect);
      const dx = Math.round(this.didaX + DIDA_WIDTH / 2 - drawW / 2);
      const dy = Math.round(feetY - drawH);
      drawGridSprite(ctx, sheetImg, 2, 7, row, col, dx, dy, drawW, drawH, false);
      return;
    }

    drawProceduralDida(ctx, {
      x: this.didaX,
      y: this.didaY,
      pixelSize: DIDA_PIXEL_SIZE,
      state: animState,
      timeMs: this.timeMs,
      character: this.character,
    });
  }
}
