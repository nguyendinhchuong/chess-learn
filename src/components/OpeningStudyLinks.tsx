import type { OpeningStudyCardMeta } from '../data/openingStudyTypes';
import { OpeningCard } from './OpeningCard';

export function OpeningStudyLinks({ studies }: { studies: OpeningStudyCardMeta[] }) {
  if (!studies.length) return null;
  return <section className="opening-study-links" aria-label="Chuyên đề khai cuộc thực chiến">
    <h2>Chuyên đề khai cuộc thực chiến</h2>
    <p className="muted">Học cách tấn công, phòng thủ và xử lý khi đối thủ chọn hướng khác.</p>
    <div className="grid cols-2">
      {studies.map(study => <OpeningCard key={study.id}
        to={'/khai-cuoc/' + study.id} title={study.title} subtitle={study.familyLabel}
        moves={study.previewMoves} forSide={study.forSide} badge="3 bài tập"
        description={study.description} footer={<span className="small muted">Học cả hai phía</span>}
      />)}
    </div>
  </section>;
}
