import { OPENING_EXPANSION_CATALOG, openingExpansionPath } from '../data/openingExpansionCatalog';
import { OpeningCard } from './OpeningCard';

export function OpeningExpansionLinks({ openingId }: { openingId: string }) {
  const studies = OPENING_EXPANSION_CATALOG.filter(item => item.parentId === openingId);
  if (!studies.length) return null;
  return <section className="opening-study-links" aria-label="Biến khai cuộc và bài tập">
    <h2>Biến khai cuộc và bài tập</h2>
    <div className="grid cols-2">
      {studies.map(study => <OpeningCard key={study.id}
        to={openingExpansionPath(study)} title={study.title} subtitle={study.familyLabel}
        moves={study.definingMoves} forSide={study.forSide} badge="2 bài tập"
        description={study.description} footer={<span className="small muted">Học cả hai phía</span>}
      />)}
    </div>
  </section>;
}
