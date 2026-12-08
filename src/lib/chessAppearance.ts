import { createMocMayPieces } from '../assets/mocMay';
import { PIECE_SVG } from '../assets/pieces';

export type ChessSkin = 'classic' | 'moc-may';
export type PiecePalette = 'clay' | 'matcha' | 'ocean' | 'lavender' | 'rose';
export type BoardTheme = 'wood' | 'green' | 'blue' | PiecePalette;
export type ChessMotion = 'soft' | 'simple' | 'none';

export interface ChessAppearance {
  skin: ChessSkin;
  palette: PiecePalette;
  board: BoardTheme;
  motion: ChessMotion;
}

export const SKIN_OPTIONS: { id: ChessSkin; name: string }[] = [
  { id: 'classic', name: 'Cổ điển' },
  { id: 'moc-may', name: 'Mộc Mây' },
];
export const MOC_MAY_PALETTES: {
  id: PiecePalette; name: string; light: string; dark: string; frame: string;
  white: string; black: string; accent: string;
}[] = [
  { id: 'clay', name: 'Đất nung', light: '#F3DFC1', dark: '#BA8D78', frame: '#875C45', white: '#FFF5DE', black: '#49354A', accent: '#E5AE81' },
  { id: 'matcha', name: 'Matcha', light: '#E2EDD7', dark: '#88AB8E', frame: '#3C6E58', white: '#FAFBEF', black: '#245044', accent: '#BBD59C' },
  { id: 'ocean', name: 'Đại Dương', light: '#DCECF3', dark: '#7EA4BB', frame: '#35647F', white: '#F4FBFF', black: '#243F63', accent: '#9DD8D9' },
  { id: 'lavender', name: 'Oải Hương', light: '#ECE2F4', dark: '#AC96C3', frame: '#705783', white: '#FCF5FF', black: '#493451', accent: '#E7BCD7' },
  { id: 'rose', name: 'Đào Hồng', light: '#F7E1E6', dark: '#CE98A9', frame: '#9A5F78', white: '#FFF6F7', black: '#66334E', accent: '#F3BCB2' },
];
export const BOARD_THEMES: { id: BoardTheme; name: string; light: string; dark: string; frame: string }[] = [
  { id: 'wood', name: 'Gỗ', light: '#f0d9b5', dark: '#b58863', frame: '#7b543b' },
  { id: 'green', name: 'Xanh lá', light: '#ebecd0', dark: '#779556', frame: '#496333' },
  { id: 'blue', name: 'Xanh dương', light: '#dee3e6', dark: '#8ca2ad', frame: '#546d79' },
  ...MOC_MAY_PALETTES.map(({ id, name, light, dark, frame }) => ({ id, name, light, dark, frame })),
];

export function normalizeChessAppearance(input?: {
  pieceSkin?: unknown; piecePalette?: unknown; boardTheme?: unknown; chessMotion?: unknown;
}): ChessAppearance {
  return {
    skin: SKIN_OPTIONS.find(option => option.id === input?.pieceSkin)?.id ?? 'classic',
    palette: MOC_MAY_PALETTES.find(option => option.id === input?.piecePalette)?.id ?? 'clay',
    board: BOARD_THEMES.find(option => option.id === input?.boardTheme)?.id ?? 'wood',
    motion: input?.chessMotion === 'none' || input?.chessMotion === 'simple' ? input.chessMotion : 'soft',
  };
}

const pieceCache = new Map<PiecePalette, Record<string, string>>();

export function getChessPieces(skin: ChessSkin, palette: PiecePalette): Record<string, string> {
  if (skin === 'classic') return PIECE_SVG;
  const cached = pieceCache.get(palette);
  if (cached) return cached;
  const colors = MOC_MAY_PALETTES.find(option => option.id === palette) ?? MOC_MAY_PALETTES[0];
  const pieces = createMocMayPieces(colors);
  pieceCache.set(palette, pieces);
  return pieces;
}
