import { useState } from 'react';
import { OPENINGS } from '../data/openings';
import type { OpeningStudy, OpeningStudyMeta, OpeningStudyLine } from '../data/openingStudyTypes';
import { Board } from './Board';
import { DecisionPractice } from './DecisionPractice';
import { MoveList, RichText } from './common';
import { GuideBox, moveLabel, PurposeText, StepControls, useLine, useMovePurpose } from './LineViewer';
import { href } from '../lib/router';
import { START_FEN } from '../engine/board';

function StudyLine({ branch, orientation }: { branch: OpeningStudyLine; orientation: 'white' | 'black' }) {
  const setup = useLine(branch.setup);
  const line = useLine(branch.setup + ' ' + branch.moves);
  const [ply, setPly] = useState(setup.sans.length);
  const purpose = useMovePurpose(line, ply);
  const note = ply > setup.sans.length ? branch.notes[ply - setup.sans.length - 1] : undefined;
  return <div className="stage opening-study-stage" aria-label="Bàn cờ bài học">
    <div className="stage-board" tabIndex={0} role="group" aria-label="Bàn cờ minh họa, dùng phím trái phải để xem nước đi" onKeyDown={event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault(); event.stopPropagation();
      setPly(p => Math.max(0, Math.min(line.sans.length, p + (event.key === 'ArrowRight' ? 1 : -1))));
    }}>
      <Board fen={line.fens[ply]} orientation={orientation} lastMove={ply ? line.ucis[ply - 1] : null} />
    </div>
    <div className="stage-panel">
      <h3>{branch.title}</h3>
      <GuideBox stepKey={branch.id + ':' + ply}>
        {ply > 0 && <b>{moveLabel(START_FEN, ply - 1)} {line.sans[ply - 1]}</b>}
        {note ? <RichText text={note} /> : ply === setup.sans.length ? <RichText text={branch.explanation} /> : <PurposeText text={purpose} />}
      </GuideBox>
      <StepControls ply={ply} count={line.sans.length} setPly={setPly} />
      <MoveList sans={line.sans} current={ply - 1} onSelect={i => setPly(i + 1)} />
      <div className="btn-row">
        <button className="btn small" onClick={() => setPly(setup.sans.length)}>Về vị trí trọng tâm</button>
        <a className="btn small" href={href('/luyen-tap?fen=' + encodeURIComponent(line.fens[ply]))}>Luyện tiếp từ đây</a>
      </div>
    </div>
  </div>;
}

export function OpeningStudyContent({ study, meta }: { study: OpeningStudy; meta: OpeningStudyMeta }) {
  const id = study.id;
  const [branchIndex, setBranchIndex] = useState(0);
  const [orientation, setOrientation] = useState<'white' | 'black'>(meta.forSide);
  const branch = study.lines[branchIndex];
  const parents = OPENINGS.filter(o => meta.relatedOpeningIds.includes(o.id));

  return <article className="opening-study">
    <div className="breadcrumb"><a href={href('/khai-cuoc')}>Khai cuộc</a> › {parents.length === 1 && <><a href={href('/khai-cuoc/' + parents[0].id)}>{parents[0].name}</a> › </>}{meta.title}</div>
    <div className="page-head">
      <h1>{meta.title}</h1>
      <p className="muted">{meta.familyLabel} · Tấn công và phòng thủ cho cả hai bên</p>
      <RichText text={study.intro} />
    </div>
    {parents.length > 0 && <nav className="btn-row" aria-label="Khai cuộc liên quan">
      {parents.map(o => <a className="btn small" key={o.id} href={href('/khai-cuoc/' + o.id)}>{o.name}</a>)}
    </nav>}
    <div className="callout info opening-study-use"><div><b>Khi nào nên sử dụng?</b><RichText text={study.practicalUse} /></div></div>
    <section aria-label="Các nhánh khai cuộc">
      <div className="opening-study-toolbar">
        <label className="line-select">Chọn nhánh để học
          <select aria-label="Chọn nhánh khai cuộc" value={branchIndex} onChange={event => setBranchIndex(Number(event.target.value))}>
            {study.lines.map((line, i) => <option key={line.id} value={i}>{line.title}</option>)}
          </select>
        </label>
        <button className="btn small" onClick={() => setOrientation(side => side === 'white' ? 'black' : 'white')}>Xem từ phía {orientation === 'white' ? 'Đen' : 'Trắng'}</button>
      </div>
      <StudyLine key={branch.id} branch={branch} orientation={orientation} />
    </section>
    <section className="knowledge" aria-label="Kế hoạch của hai bên">
      <div className="two-col">
        <div className="card"><h2>Cách chơi và phòng thủ cho Trắng</h2><ul className="idea-list">{study.whitePlan.map((text, i) => <li key={i}><RichText text={text} /></li>)}</ul></div>
        <div className="card"><h2>Cách chơi và phòng thủ cho Đen</h2><ul className="idea-list">{study.blackPlan.map((text, i) => <li key={i}><RichText text={text} /></li>)}</ul></div>
      </div>
      <div className="card opening-study-takeaways"><h2>Điểm cần nhớ</h2><ul className="idea-list">{study.keyTakeaways.map((text, i) => <li key={i}><RichText text={text} /></li>)}</ul></div>
    </section>
    <DecisionPractice key={id} exercises={study.exercises} />
  </article>;
}
