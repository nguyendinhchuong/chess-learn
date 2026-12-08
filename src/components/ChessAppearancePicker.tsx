import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { X, Play } from '@phosphor-icons/react';
import { BOARD_THEMES, MOC_MAY_PALETTES, SKIN_OPTIONS, getChessPieces, type ChessMotion } from '../lib/chessAppearance';
import type { Settings } from '../lib/storage';
import { playLine } from '../engine/board';
import { Board } from './Board';
import { useChessAppearance } from './ChessAppearance';

const DEMO = playLine('e4 d5 exd5');
const MOTIONS: { id: ChessMotion; label: string }[] = [
  { id: 'soft', label: 'Theo skin' }, { id: 'simple', label: 'Lướt nhẹ' }, { id: 'none', label: 'Tắt' },
];

interface Props {
  onChange: (patch: Partial<Settings>) => void;
  onClose: () => void;
}

export function ChessAppearancePicker({ onChange, onClose }: Props) {
  const appearance = useChessAppearance();
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = dialog.current!;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      el.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <dialog
      className="appearance-picker"
      aria-labelledby="appearance-title"
      ref={dialog}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="appearance-content">
        <header className="appearance-header">
          <div><h2 id="appearance-title">Bàn và quân cờ</h2><p>Chọn phong cách bạn thích. Thay đổi được lưu ngay.</p></div>
          <button className="icon-btn" onClick={onClose} aria-label="Đóng tùy chỉnh" autoFocus><X size={20} /></button>
        </header>
        <div className="appearance-layout">
          <div className="appearance-preview">
            <Board fen={DEMO.fens[step]} lastMove={step ? DEMO.ucis[step - 1] : null} showCoords={false} />
            <div className="appearance-piece-row" aria-label="Sáu loại quân cờ">
              {['k', 'q', 'b', 'n', 'r', 'p'].map(code => <img key={code} src={getChessPieces(appearance.skin, appearance.palette)['w' + code]} alt={{ k: 'Vua', q: 'Hậu', b: 'Tượng', n: 'Mã', r: 'Xe', p: 'Tốt' }[code]} />)}
            </div>
            <button className="btn small" onClick={() => setStep(old => (old + 1) % DEMO.fens.length)} aria-label="Thử chuyển động"><Play size={15} weight="fill" />Thử chuyển động</button>
            <span className="appearance-preview-label">{step ? `Nước vừa đi: ${DEMO.sans[step - 1]}` : 'Xem trước trên bàn cờ'}</span>
          </div>
          <div className="appearance-options">
            <fieldset><legend>Bộ quân cờ</legend><div className="appearance-skins">
              {SKIN_OPTIONS.map(skin => (
                <button key={skin.id} className="appearance-skin" aria-pressed={appearance.skin === skin.id} onClick={() => onChange({ pieceSkin: skin.id, ...(skin.id === 'moc-may' && appearance.skin !== skin.id ? { piecePalette: appearance.palette, boardTheme: appearance.palette } : {}) })}>
                  <span aria-hidden="true"><img src={getChessPieces(skin.id, appearance.palette).wn} alt="" /><img src={getChessPieces(skin.id, appearance.palette).bp} alt="" /></span>
                  <b>{skin.name}</b>
                </button>
              ))}
            </div></fieldset>
            {appearance.skin === 'moc-may' && <fieldset><legend>Phối màu Mộc Mây</legend><div className="appearance-palettes">
              {MOC_MAY_PALETTES.map(palette => (
                <button key={palette.id} className="appearance-palette" aria-pressed={appearance.palette === palette.id} onClick={() => onChange({ piecePalette: palette.id, boardTheme: palette.id })}>
                  <span className="appearance-color-pair" style={{ '--pair-light': palette.light, '--pair-dark': palette.dark } as CSSProperties} aria-hidden="true"><img src={getChessPieces('moc-may', palette.id).wn} alt="" /></span>
                  <span>{palette.name}</span>
                </button>
              ))}
            </div><p className="appearance-hint">Đổi đồng bộ quân và bàn. Bạn vẫn có thể chọn màu bàn riêng bên dưới.</p></fieldset>}
            <fieldset><legend>Màu bàn cờ</legend><div className="appearance-boards">
              {BOARD_THEMES.map(board => (
                <button key={board.id} className="appearance-board-choice" aria-pressed={appearance.board === board.id} onClick={() => onChange({ boardTheme: board.id })}>
                  <span className="appearance-board-swatch" aria-hidden="true" style={{ '--pair-light': board.light, '--pair-dark': board.dark } as CSSProperties} /><span>{board.name}</span>
                </button>
              ))}
            </div></fieldset>
            <fieldset><legend>Chuyển động</legend><div className="appearance-motions">
              {MOTIONS.map(motion => <button key={motion.id} className="btn small" aria-pressed={appearance.motion === motion.id} onClick={() => onChange({ chessMotion: motion.id })}>{motion.label}</button>)}
            </div><p className="appearance-hint">{appearance.motion === 'soft' ? appearance.skin === 'moc-may' ? 'Nhún mềm khi đi quân; kéo ngang thì nghiêng, kéo dọc thì ngả trước/sau, dừng thì hồi nhẹ. Bụi mây nhỏ khi ăn quân.' : 'Lướt nhẹ theo bộ Cổ điển.' : appearance.motion === 'simple' ? 'Chuyển ô gọn nhẹ, không nhún hay bụi mây.' : 'Quân cờ đổi vị trí ngay lập tức.'} Tự giảm hiệu ứng theo cài đặt thiết bị.</p></fieldset>
          </div>
        </div>
      </div>
    </dialog>, document.body,
  );
}
