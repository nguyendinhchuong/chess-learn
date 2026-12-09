import { OPENING_STUDIES } from '../data/openingStudies';
import { OPENING_STUDY_CATALOG } from '../data/openingStudyCatalog';
import { OpeningStudyContent } from '../components/OpeningStudyContent';
import { href } from '../lib/router';

export default function OpeningStudyPage({ id }: { id: string }) {
  const study = OPENING_STUDIES.find(s => s.id === id);
  const meta = OPENING_STUDY_CATALOG.find(s => s.id === id);
  if (!study || !meta) return <div className="empty-state">Không tìm thấy chuyên đề. <a href={href('/khai-cuoc')}>Về khai cuộc</a></div>;
  return <OpeningStudyContent key={id} study={study} meta={meta} />;
}
