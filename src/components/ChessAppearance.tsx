import { createContext, useContext, type ImgHTMLAttributes } from 'react';
import { getChessPieces, normalizeChessAppearance, type ChessAppearance } from '../lib/chessAppearance';

export const ChessAppearanceContext = createContext<ChessAppearance>(normalizeChessAppearance());
export const useChessAppearance = () => useContext(ChessAppearanceContext);

/** Reuse the same piece family in notation, player strips and landing scenes. */
export function ChessPieceImage({ code, ...props }: { code: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>) {
  const appearance = useChessAppearance();
  return <img {...props} src={getChessPieces(appearance.skin, appearance.palette)[code]} alt={props.alt ?? ''} draggable={false} />;
}
