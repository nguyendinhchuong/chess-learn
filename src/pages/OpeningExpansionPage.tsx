import { lazy, Suspense } from 'react';
import { OPENING_EXPANSION_CATALOG } from '../data/openingExpansionCatalog';
import { OPENING_EXPANSION_LOADERS } from '../data/openingExpansionLoaders';
import { OpeningStudyContent } from '../components/OpeningStudyContent';
import { href } from '../lib/router';

// Define lazy components once: switching lessons must not recreate component types.
const lessons = new Map(OPENING_EXPANSION_CATALOG.map(meta => [meta.id, lazy(async () => {
  const { default: study } = await OPENING_EXPANSION_LOADERS[meta.id]();
  return { default: () => <OpeningStudyContent study={study} meta={meta} /> };
})]));

export default function OpeningExpansionPage({ parentId, id }: { parentId: string; id: string }) {
  const meta = OPENING_EXPANSION_CATALOG.find(item => item.id === id && item.parentId === parentId);
  const Lesson = meta && lessons.get(meta.id);
  if (!Lesson) return <div className="empty-state">Không tìm thấy biến khai cuộc này. <a href={href('/khai-cuoc/' + parentId)}>Về khai cuộc</a></div>;
  return <Suspense fallback={<div className="empty-state">Đang mở bài học và bài tập…</div>}><Lesson key={id} /></Suspense>;
}
