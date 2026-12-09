import { playLine } from '../../engine/board';
import type { DecisionChoice } from '../decisionTypes';
import type { OpeningStudyExercise, OpeningStudyLine } from '../openingStudyTypes';

export type Step = [san: string, note: string];
export const SOURCES = {
  alien: { label: 'Chess.com · Alien Gambit; vị trí huấn luyện phân tích', url: 'https://www.chess.com/openings/Caro-Kann-Defense-Alien-Gambit' },
  martian: { label: 'Chess.com · Martian Gambit; vị trí huấn luyện phân tích', url: 'https://www.chess.com/openings/Caro-Kann-Defense-Classical-Martian-Gambit' },
  halloween: { label: 'Unorthodox Openings Newsletter 8 · Halloween Gambit', url: 'https://www.unorthodoxchessopenings.com/UON/UON-08.pdf' },
  vienna: { label: 'Chess.com · Vienna Game; vị trí huấn luyện phân tích', url: 'https://www.chess.com/openings/Vienna-Game' },
  morra: { label: 'Marc Esserman · Mayhem in the Morra, trích đoạn nhà xuất bản', url: 'https://www.newinchess.com/media/wysiwyg/product_pdf/MayhemintheMorraExcerpt.pdf' },
  portuguese: { label: 'David Smerdon · Smerdon’s Scandinavian, trích đoạn', url: 'https://www.scacco.it/data/attachments/6103/smerdons_scandinavian_extract.pdf' },
  nakhmanson: { label: 'Lichess chess-openings · tên khai cuộc; biến huấn luyện phân tích độc lập', url: 'https://github.com/lichess-org/chess-openings' },
  stafford: { label: 'Chess.com · Stafford Gambit; vị trí huấn luyện phân tích', url: 'https://www.chess.com/openings/Petrovs-Defense-Classical-Stafford-Gambit' },
};
export const NOMENCLATURE = { label: 'Lichess · Danh mục tên và thứ tự nước khai cuộc', url: 'https://github.com/lichess-org/chess-openings' };

export function answer(label: string, accepted: boolean, feedback: string, steps: Step[]): DecisionChoice {
  return { id: '', move: steps[0][0], label, accepted, feedback, line: steps.map(s => s[0]).join(' '), notes: steps.map(s => s[1]) };
}
export function variation(id: string, title: string, kind: OpeningStudyLine['kind'], setup: string, explanation: string, steps: Step[]): OpeningStudyLine {
  return { id, title, kind, setup, explanation, moves: steps.map(s => s[0]).join(' '), notes: steps.map(s => s[1]) };
}
export function exercise(studyId: string, source: OpeningStudyExercise['source'], data: Omit<OpeningStudyExercise, 'id' | 'lessonId' | 'fen' | 'source' | 'verification'> & { slug: string }): OpeningStudyExercise {
  const { slug, ...rest } = data;
  return {
    ...rest, id: `op-${slug}`, lessonId: `opening-${studyId}`,
    fen: playLine(data.setup).fens.at(-1)!, source,
    verification: { method: 'stockfish', checkedAt: '2026-12-08', description: 'Stockfish 18 lite, một luồng, độ sâu 18 cho từng ứng viên. Đáp án xét mục tiêu đã nêu; biến minh họa không nhất thiết cưỡng bức và điểm máy không chứng minh kết quả ván đấu.' },
    choices: data.choices.map((c, i) => ({ ...c, id: String.fromCharCode(97 + i) })),
  };
}
