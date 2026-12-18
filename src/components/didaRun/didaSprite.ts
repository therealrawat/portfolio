export type DidaCharacter = 'dida' | 'dadi';
export type DidaAnimState = 'idle' | 'run' | 'jump' | 'fall';

export const DIDA_THEME = {
  outline: '#160F1D',
  topiMain: '#8C1C24',
  topiBand: '#F4B41A',
  topiTrim: '#E63946',
  hair: '#DFE4EA',
  skin: '#DCA16D',
  skinShade: '#B77847',
  eye: '#160F1D',
  kurta: '#F5EAD4',
  kurtaShade: '#D6C4A4',
  sadri: '#29324E',
  sadriTrim: '#D9383A',
  shawlGold: '#F4B41A',
  kandi: '#C68642',
  kandiDark: '#865222',
  kandiRim: '#E8B16F',
  kafalRed: '#E0243C',
  kafalHighlight: '#FF758F',
  trousers: '#4A3B32',
  boots: '#241B19',
  aipanRed: '#9E2A2B',
  aipanCream: '#FFF6E5',
  himalayaSnow: '#F4F8FF',
  himalayaShade: '#A9C2E3',
  pineDark: '#1C3B2B',
  pineMid: '#2D5E40',
  terraceLight: '#6DA34D',
  terraceDark: '#47763B',
  terraceGold: '#D8A244',
  pathalSlate: '#4B5568',
  deodarWood: '#7A4928',
  riverBlue: '#3A86B8',
} as const;

const PALETTE: Record<string, string> = {
  '.': '',
  O: DIDA_THEME.outline,
  T: DIDA_THEME.topiMain,
  G: DIDA_THEME.topiBand,
  R: DIDA_THEME.topiTrim,
  H: DIDA_THEME.hair,
  S: DIDA_THEME.skin,
  s: DIDA_THEME.skinShade,
  E: DIDA_THEME.eye,
  K: DIDA_THEME.kurta,
  k: DIDA_THEME.kurtaShade,
  V: DIDA_THEME.sadri,
  r: DIDA_THEME.sadriTrim,
  B: DIDA_THEME.kandi,
  b: DIDA_THEME.kandiDark,
  L: DIDA_THEME.kandiRim,
  F: DIDA_THEME.kafalRed,
  f: DIDA_THEME.kafalHighlight,
  P: DIDA_THEME.trousers,
  Z: DIDA_THEME.boots,
};

const DADI_PALETTE: Record<string, string> = {
  ...PALETTE,
  T: '#1E6B47',
  G: '#2E8B57',
  R: '#F4B41A',
  V: '#9E2A2B',
  r: '#D97706',
  P: '#5C3A28',
};

const FRAME_IDLE_A: string[] = [
  '.....OOOOOO.....',
  '....OTTTTTTO....',
  '...OTTRRRRRO....',
  '...OGGGGGGGGO...',
  '...OOOOOOOOOO...',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO....',
  'OLBLOVVVVKKVO...',
  'OBFBOOVrVVKKO...',
  'OBbBOVVVVVSSO...',
  'OBBBOOVVVVOO....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '....OPPPOPPO....',
  '....OPPOOPPO....',
  '....OZZOOZZO....',
  '....OOO..OOO....',
];

const FRAME_IDLE_B: string[] = [
  '................',
  '.....OOOOOO.....',
  '....OTTTTTTO....',
  '...OTTRRRRRO....',
  '...OGGGGGGGGO...',
  '...OOOOOOOOOO...',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO....',
  'OLBLOVVVVKKVO...',
  'OBFBOOVrVVKKO...',
  'OBbBOVVVVVSSO...',
  'OBBBOOVVVVOO....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '....OPPPOPPO....',
  '....OPPOOPPO....',
  '....OZZOOZZO....',
];

const FRAME_RUN_1: string[] = [
  '.....OOOOOO.....',
  '....OTTTTTTO....',
  '...OTTRRRRRO....',
  '...OGGGGGGGGO...',
  '...OOOOOOOOOO...',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO....',
  'OLBLOVVVKKKVO...',
  'OBFBOOVrVVKKSO..',
  'OBbBOVVVVVVOO...',
  'OBBBOOVVVVO.....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '...OPPOO.OPPO...',
  '..OPPO....OPPO..',
  '..OZZO....OZZO..',
  '..OOO......OOO..',
];

const FRAME_RUN_2: string[] = [
  '................',
  '.....OOOOOO.....',
  '....OTTTTTTO....',
  '...OTTRRRRRO....',
  '...OGGGGGGGGO...',
  '...OOOOOOOOOO...',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO....',
  'OLBLOVVVVKKVO...',
  'OBFBOOVrVVKKO...',
  'OBbBOVVVVVSSO...',
  'OBBBOOVVVVOO....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '....OPPPPPO.....',
  '....OPPOZZO.....',
  '....OZZOOO......',
];

const FRAME_RUN_3: string[] = [
  '.....OOOOOO.....',
  '....OTTTTTTO....',
  '...OTTRRRRRO....',
  '...OGGGGGGGGO...',
  '...OOOOOOOOOO...',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO....',
  'OLBLOVVVVKKVO...',
  'OBFBOKKVVVVVO...',
  'OBbBOKKSSVVOO...',
  'OBBBOOVVVVO.....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '....OPPOOPPO....',
  '...OPPO..OPPO...',
  '...OZZO...OZZO..',
  '...OOO.....OOO..',
];

const FRAME_JUMP: string[] = [
  '.....OOOOOO.....',
  '....OTTTTTTO....',
  '...OTTRRRRRO....',
  '...OGGGGGGGGO...',
  '...OOOOOOOOOO...',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO.OO.',
  'OLBLOVVVVKKVOSSO',
  'OBFBOOVrVVKKOOK.',
  'OBbBOVVVVVVOO...',
  'OBBBOOVVVVO.....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '...OPPP..OPPO...',
  '...OZZO...OZZO..',
  '...OOO.....OOO..',
  '................',
];

const FRAME_FALL: string[] = [
  '....OOOOOO......',
  '...OTTTTTTO.....',
  '..OTTRRRRRO.....',
  '..OGGGGGGGGO....',
  '..OOOOOOOOOO....',
  '...OHHSSSSSSSO..',
  '...OHSSESESSSO..',
  '...OOHSHHHHSSO..',
  '....OSSSSsSSO...',
  '.OOO.OOOOOOO....',
  'OLBLOVVVVKKVO...',
  'OBFBOOVrVVKKSSO.',
  'OBbBOVVVVVVOO...',
  'OBBBOOVVVVO.....',
  '.OOOBOVVVVO.....',
  '....OOVVVVO.....',
  '....OPPOOPPO....',
  '....OZZOOZZO....',
  '....OOO..OOO....',
  '................',
];

function selectFrame(state: DidaAnimState, timeMs: number): string[] {
  switch (state) {
    case 'idle':
      return Math.floor(timeMs / 420) % 2 === 0 ? FRAME_IDLE_A : FRAME_IDLE_B;
    case 'run': {
      const idx = Math.floor(timeMs / 95) % 4;
      if (idx === 0) return FRAME_RUN_1;
      if (idx === 1 || idx === 3) return FRAME_RUN_2;
      return FRAME_RUN_3;
    }
    case 'jump':
      return FRAME_JUMP;
    case 'fall':
      return FRAME_FALL;
  }
}

export function drawProceduralDida(
  ctx: CanvasRenderingContext2D,
  options: {
    x: number;
    y: number;
    pixelSize: number;
    state: DidaAnimState;
    timeMs: number;
    character: DidaCharacter;
  },
): void {
  const { x, y, pixelSize, state, timeMs, character } = options;
  const palette = character === 'dadi' ? DADI_PALETTE : PALETTE;
  const frame = selectFrame(state, timeMs);
  const startX = Math.round(x);
  const startY = Math.round(y);

  for (let row = 0; row < frame.length; row++) {
    const line = frame[row];
    for (let col = 0; col < line.length; col++) {
      const ch = line[col];
      if (ch === '.') continue;
      const color = palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(startX + col * pixelSize, startY + row * pixelSize, pixelSize, pixelSize);
    }
  }
}
