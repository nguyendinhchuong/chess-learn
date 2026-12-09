import { useState } from 'react';
import type { DecisionExercise } from '../data/decisionTypes';
import { Board } from './Board';
import { RichText } from './common';
import { StepControls, useLine, moveLabel } from './LineViewer';
import { useStored } from '../lib/storage';
import { href } from '../lib/router';

interface PracticeRecord { solved: boolean; revealed: boolean }
const goalLabels = { calculate: 'Tính và so sánh', plan: 'Chọn kế hoạch', defend: 'Chọn cách phòng thủ', draw: 'Giữ hòa' };

function Exercise({ exercise: e, record, onRecord }: { exercise: DecisionExercise; record?: PracticeRecord; onRecord: (value: PracticeRecord) => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [ply, setPly] = useState(0);
  const choice = e.choices.find(c => c.id === selected);
  const line = useLine(choice?.line, e.fen);
  const fen = line.fens[ply] ?? e.fen;
  const white = e.fen.split(' ')[1] === 'w';

  const choose = (id: string, reveal = false) => {
    const answer = e.choices.find(c => c.id === id)!;
    setSelected(id);
    setPly(0);
    setRevealed(revealed || reveal);
    onRecord({ solved: !!record?.solved || (answer.accepted && !reveal && !revealed), revealed: !!record?.revealed || reveal });
  };
  const reset = () => { setSelected(null); setPly(0); setRevealed(false); };

  return (
    <div className="decision-layout">
      <div className="decision-board" onKeyDown={event => {
        // Scoped controls: the lesson's separate diagram must not move with this board.
        if (!choice || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault(); event.stopPropagation();
        setPly(p => Math.max(0, Math.min(line.sans.length, p + (event.key === 'ArrowRight' ? 1 : -1))));
      }} tabIndex={0} role="group" aria-label="Bàn cờ bài tập, dùng phím trái phải để xem biến sau khi trả lời">
        <Board fen={fen} orientation={white ? 'white' : 'black'} lastMove={ply ? line.ucis[ply - 1] : null} />
        <p className="small muted decision-turn">{fen.split(' ')[1] === 'w' ? 'Trắng' : 'Đen'} đi · {goalLabels[e.goal]}</p>
        {choice && <>
          <StepControls ply={ply} count={line.sans.length} setPly={setPly} />
          <div className="decision-note" aria-live="polite">
            {ply ? <><b>{moveLabel(e.fen, ply - 1)} {line.sans[ply - 1]}</b><RichText text={choice.notes[ply - 1]} /></> : <p>Bấm ▶ để xem biến của phương án đã chọn.</p>}
          </div>
          <a className="btn small" href={href('/luyen-tap?fen=' + encodeURIComponent(fen))}>Tự chơi tiếp với máy</a>
        </>}
      </div>
      <div className="decision-question">
        <h3>{e.title}</h3>
        <p className="muted">{e.context}</p>
        <RichText text={e.prompt} />
        <p className="small muted">Tính trong đầu trước khi chọn. Bài tập đánh giá mục tiêu đã nêu; có thể có nhiều phương án phù hợp.</p>
        <div className="decision-choices" role="group" aria-label="Các phương án">
          {e.choices.map(c => <button key={c.id} className={'btn decision-choice' + (selected === c.id ? ' selected' : '')} aria-pressed={selected === c.id} onClick={() => choose(c.id)}>
            <b>{c.move}</b><span>{c.label}</span>
          </button>)}
        </div>
        {choice && <div className={'callout ' + (choice.accepted ? 'good' : 'warn')} role="status">
          <div>
            <b>{revealed ? 'Đang xem lời giải' : choice.accepted ? 'Đạt mục tiêu' : 'Chưa đáp ứng mục tiêu'}</b>
            <RichText text={choice.feedback} />
            <p><b>Điểm cần nhớ: </b>{e.takeaway}</p>
          </div>
        </div>}
        <div className="btn-row">
          {choice && <button className="btn small" onClick={reset}>Làm lại</button>}
          <button className="btn small" onClick={() => choose(e.choices.find(c => c.accepted)!.id, true)}>Xem lời giải</button>
        </div>
      </div>
    </div>
  );
}

export function DecisionPractice({ exercises }: { exercises: DecisionExercise[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useStored<Record<string, PracticeRecord>>('decision-progress', {});
  const exercise = exercises[active];
  if (!exercise) return null;
  return <section className="decision-practice card" aria-label="Bài tập quyết định thực chiến" onKeyDown={event => {
    // Choice/navigation focus should not drive the lesson's separate diagram.
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
  }}>
    <h2>Bài tập quyết định thực chiến</h2>
    <p className="small muted">Đã tự chọn đúng: {exercises.filter(e => progress[e.id]?.solved).length}/{exercises.length}</p>
    <div className="btn-row decision-nav" role="group" aria-label="Chọn bài tập">
      {exercises.map((e, i) => <button key={e.id} className={'btn small' + (i === active ? ' primary' : '')} aria-pressed={i === active} aria-label={`Bài ${i + 1}${progress[e.id]?.solved ? ': Đã tự chọn đúng' : progress[e.id]?.revealed ? ': Đã xem lời giải' : ''}`} onClick={() => setActive(i)}>
        Bài {i + 1}{progress[e.id]?.solved ? ' ✓' : progress[e.id]?.revealed ? ' · Đã xem' : ''}
      </button>)}
    </div>
    <Exercise key={exercise.id} exercise={exercise} record={progress[exercise.id]} onRecord={value => setProgress(old => ({ ...old, [exercise.id]: value }))} />
  </section>;
}
