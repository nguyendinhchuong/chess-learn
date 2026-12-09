import { useMemo, type ReactNode } from 'react';
import { Board } from './Board';
import { safeLine } from './LineViewer';
import { href } from '../lib/router';

interface Props {
  to: string;
  title: string;
  subtitle: string;
  moves: string;
  forSide: 'white' | 'black';
  previewPlies?: number;
  badge?: ReactNode;
  seen?: boolean;
  description?: string;
  footer?: ReactNode;
}

/** One card layout for the original openings and their practical lessons. */
export function OpeningCard({ to, title, subtitle, moves, forSide, previewPlies, badge, seen, description, footer }: Props) {
  const preview = useMemo(() => {
    const line = safeLine(moves);
    const count = Math.min(previewPlies ?? line.sans.length, line.sans.length);
    const text = line.sans.slice(0, count).map((san, i) => (i % 2 === 0 ? `${i / 2 + 1}.` : '') + san).join(' ');
    return { fen: line.fens[count], text };
  }, [moves, previewPlies]);

  return <a className="game-card opening-card" href={href(to)}>
    <div className="gc-board">
      <Board fen={preview.fen} showCoords={false} orientation={forSide} />
      <div className="opening-card-content">
        <div className="opening-card-tags">
          {badge && <span className="tag">{badge}</span>}
          <span className={'tag ' + (forSide === 'white' ? 'amber' : 'blue')}>Cho {forSide === 'white' ? 'Trắng' : 'Đen'}</span>
          {seen && <span className="tag green">✓ Đã xem</span>}
        </div>
        <h3>{title}</h3>
        <div className="small muted">{subtitle}</div>
        <div className="line-moves">{preview.text}</div>
        {description && <p className="opening-card-description small muted">{description}</p>}
        {footer}
      </div>
    </div>
  </a>;
}
