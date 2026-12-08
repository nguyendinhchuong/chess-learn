import { describe, expect, it } from 'vitest';
import { PIECE_SVG } from '../src/assets/pieces';
import {
  BOARD_THEMES,
  getChessPieces,
  MOC_MAY_PALETTES,
  normalizeChessAppearance,
  SKIN_OPTIONS,
} from '../src/lib/chessAppearance';

const defaults = { skin: 'classic', palette: 'clay', board: 'wood', motion: 'soft' };
const pieceKeys = ['bb', 'bk', 'bn', 'bp', 'bq', 'br', 'wb', 'wk', 'wn', 'wp', 'wq', 'wr'];

function svgFromUri(uri: string): string {
  expect(uri).toMatch(/^data:image\/svg\+xml(?:;charset=utf-8)?,/);
  return decodeURIComponent(uri.slice(uri.indexOf(',') + 1));
}

/** Validate the self-contained SVG subset used by the pieces, including paint references. */
function expectValidSvg(svg: string) {
  expect(svg).toMatch(/^<svg\s[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  expect(svg).toContain('viewBox="0 0 100 100"');
  expect(svg).toContain('data-family="moc-may"');
  expect(svg).not.toMatch(/<(?:image|text|script|foreignObject|filter)\b|(?:NaN|undefined|Infinity)|\bhref=/);
  const tags = svg.match(/<[^>]+>/g) ?? [];
  expect(tags.join('')).toBe(svg.replace(/>\s+</g, '><').trim());
  const stack: string[] = [];
  for (const tag of tags) {
    const name = tag.match(/^<\/?([A-Za-z][\w-]*)\b/)?.[1];
    expect(name).toBeTruthy();
    const attributes = [...tag.matchAll(/\s([\w:-]+)="[^"]*"/g)].map(match => match[1]);
    expect(new Set(attributes).size, `Duplicate attributes in ${tag}`).toBe(attributes.length);
    if (tag.startsWith('</')) expect(stack.pop()).toBe(name);
    else if (!tag.endsWith('/>')) stack.push(name!);
  }
  expect(stack).toEqual([]);
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  expect(new Set(ids).size).toBe(ids.length);
  for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(id);
}

describe('chess appearance settings', () => {
  it('retains classic defaults for missing and legacy settings', () => {
    expect(normalizeChessAppearance()).toEqual(defaults);
    expect(normalizeChessAppearance({})).toEqual(defaults);
    expect(normalizeChessAppearance({ boardTheme: 'green' })).toEqual({ ...defaults, board: 'green' });
  });

  it('falls back independently for each invalid stored value', () => {
    expect(normalizeChessAppearance({
      pieceSkin: 'unknown', piecePalette: 'matcha', boardTheme: 9, chessMotion: 'none',
    })).toEqual({ skin: 'classic', palette: 'matcha', board: 'wood', motion: 'none' });
    expect(normalizeChessAppearance({
      pieceSkin: 'moc-may', piecePalette: null, boardTheme: 'rose', chessMotion: false,
    })).toEqual({ skin: 'moc-may', palette: 'clay', board: 'rose', motion: 'soft' });
    expect(normalizeChessAppearance({
      pieceSkin: {}, piecePalette: [], boardTheme: '__proto__', chessMotion: 'constructor',
    })).toEqual(defaults);
  });

  it('keeps skin, palette, board and motion choices independent', () => {
    expect(normalizeChessAppearance({
      pieceSkin: 'moc-may', piecePalette: 'ocean', boardTheme: 'wood', chessMotion: 'simple',
    })).toEqual({ skin: 'moc-may', palette: 'ocean', board: 'wood', motion: 'simple' });
    for (const palette of MOC_MAY_PALETTES) {
      expect(normalizeChessAppearance({ piecePalette: palette.id, boardTheme: palette.id }))
        .toEqual({ ...defaults, palette: palette.id, board: palette.id });
    }
  });

  it('offers the classic skin and five approved Mộc Mây palettes', () => {
    expect(SKIN_OPTIONS.map(option => option.id)).toEqual(['classic', 'moc-may']);
    expect(MOC_MAY_PALETTES.map(palette => palette.id)).toEqual(['clay', 'matcha', 'ocean', 'lavender', 'rose']);
    expect(BOARD_THEMES.map(board => board.id)).toEqual([
      'wood', 'green', 'blue', 'clay', 'matcha', 'ocean', 'lavender', 'rose',
    ]);
    for (const palette of MOC_MAY_PALETTES) {
      expect(BOARD_THEMES.find(board => board.id === palette.id)).toMatchObject({
        light: palette.light, dark: palette.dark, frame: palette.frame,
      });
      for (const color of [palette.light, palette.dark, palette.frame, palette.white, palette.black, palette.accent]) {
        expect(color).toMatch(/^#[\da-f]{6}$/i);
      }
    }
  });
});

describe('chess piece assets', () => {
  it('returns the unchanged classic set for every palette', () => {
    for (const palette of MOC_MAY_PALETTES) {
      expect(getChessPieces('classic', palette.id)).toBe(PIECE_SVG);
    }
  });

  it.each(['clay', 'matcha', 'ocean', 'lavender', 'rose'] as const)(
    'provides all 12 self-contained SVG pieces for %s', palette => {
      const pieces = getChessPieces('moc-may', palette);
      expect(Object.keys(pieces).sort()).toEqual(pieceKeys);
      expect(new Set(Object.values(pieces)).size).toBe(12);
      for (const uri of Object.values(pieces)) expectValidSvg(svgFromUri(uri));
    },
  );

  it('uses six different silhouettes with identical geometry for both armies and all palettes', () => {
    const geometry = (uri: string) => [...svgFromUri(uri).matchAll(/<(?:path|circle|ellipse)\b[^>]*>/g)]
      .map(([tag]) => tag.replace(/\s(?:fill|stroke|opacity|fill-opacity|stroke-opacity)="[^"]*"/g, ''))
      .join('');
    const clay = getChessPieces('moc-may', 'clay');
    const shapes = ['p', 'n', 'b', 'r', 'q', 'k'].map(piece => geometry(clay[`w${piece}`]));
    expect(new Set(shapes).size).toBe(6);
    for (const palette of MOC_MAY_PALETTES) {
      const pieces = getChessPieces('moc-may', palette.id);
      for (const piece of ['p', 'n', 'b', 'r', 'q', 'k']) {
        expect(geometry(pieces[`w${piece}`])).toBe(geometry(clay[`w${piece}`]));
        expect(geometry(pieces[`b${piece}`])).toBe(geometry(clay[`w${piece}`]));
      }
    }
  });

  it('reuses each generated palette and separates palettes from each other', () => {
    const sets = MOC_MAY_PALETTES.map(palette => getChessPieces('moc-may', palette.id));
    expect(new Set(sets).size).toBe(5);
    for (const [index, palette] of MOC_MAY_PALETTES.entries()) {
      expect(getChessPieces('moc-may', palette.id)).toBe(sets[index]);
      expect(svgFromUri(sets[index].wp)).toContain(palette.white);
      expect(svgFromUri(sets[index].bp)).toContain(palette.black);
      expect(svgFromUri(sets[index].wp)).toContain(palette.accent);
    }
    expect(new Set(sets.map(set => set.wk)).size).toBe(5);
  });
});
