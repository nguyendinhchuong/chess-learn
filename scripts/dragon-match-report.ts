// Replay every recorded move before writing a six-game result report.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { Position } from '../src/engine/board';

const dir = resolve(process.env.OUT_DIR ?? 'docs/benchmarks/dragon-full-strength-2026-12-09');
interface Turn { uci: string; san: string; fenAfter: string; engine: string; elapsedMs: number; depth: number; book: boolean }
interface Game {
  id: number; newWhite: boolean; result: string; reason: string; finishedAt: string | null;
  opening: { name: string; moves: string[] }; turns: Turn[];
  settings: { timeMs: number; threads: number; hashMB: number; limitStrength: boolean; skillLevel: number };
  environment: { node: string; cpu: string; logicalCpus: number; gitHead: string; sha256: Record<string, string> };
}
const games = Array.from({ length: 6 }, (_, i) => JSON.parse(readFileSync(join(dir, `game-${i + 1}.json`), 'utf8')) as Game);
let wins = 0, draws = 0, losses = 0;
const rows: string[] = [];
for (const [i, game] of games.entries()) {
  assert.equal(game.id, i + 1);
  assert.equal(game.newWhite, i % 2 === 0);
  assert.ok(game.finishedAt);
  assert.notEqual(game.result, '*', `Game ${game.id} is unfinished`);
  assert.equal(game.settings.timeMs, 4000);
  assert.equal(game.settings.limitStrength, false);
  assert.equal(game.settings.skillLevel, 20);
  assert.deepEqual(game.environment.sha256, games[0].environment.sha256);
  if (i % 2 === 1) assert.deepEqual(game.opening, games[i - 1].opening);
  const pos = new Position();
  for (const [ply, turn] of game.turns.entries()) {
    assert.equal(pos.status().over, false, `Move after game over in game ${game.id}`);
    assert.equal(turn.engine, ply < game.opening.moves.length ? 'opening'
      : ((ply % 2 === 0) === game.newWhite ? 'stockfish' : 'old-js'));
    const move = pos.moveFromUci(turn.uci);
    assert.ok(move, `Illegal move in game ${game.id}: ${turn.uci}`);
    assert.equal(pos.moveToSan(move), turn.san);
    pos.make(move);
    assert.equal(pos.fen(), turn.fenAfter);
  }
  assert.equal(pos.status().result, game.result);
  assert.equal(pos.status().reason, game.reason);
  const draw = game.result === '1/2-1/2';
  const win = !draw && (game.result === '1-0') === game.newWhite;
  if (draw) draws++; else if (win) wins++; else losses++;
  rows.push(`| ${game.id} | ${game.opening.name} | ${game.newWhite ? 'Trắng' : 'Đen'} | ${win ? 'Thắng' : draw ? 'Hòa' : 'Thua'} | ${game.result} | ${Math.ceil(game.turns.length / 2)} | ${game.reason} |`);
}
const env = games[0].environment;
const report = `# Rồng Thần toàn lực đấu bot JavaScript cũ

Kết quả: **${wins} thắng, ${draws} hòa, ${losses} thua** (${wins + draws / 2}/6 điểm cho Stockfish).

| Ván | Khai cuộc | Stockfish cầm | Kết quả Stockfish | Kết quả ván | Số nước | Kết thúc |
| --- | --- | --- | --- | --- | --- | --- |
${rows.join('\n')}

## Điều kiện

- Ba khai cuộc cố định, mỗi khai cuộc hai ván đổi màu; bắt đầu tự tính sau bốn nửa nước khai cuộc.
- Stockfish 18 lite single WASM phân phối trong ứng dụng, qua cùng lớp UciBotEngine: UCI_LimitStrength=false, Skill Level=20, MultiPV=1, Hash 32 MB, một luồng, 4000 ms/nước.
- Đối thủ: Searcher/chooseBotMove JavaScript cấp 6 trước nâng cấp (HEAD ${env.gitHead}); maxDepth=64, evalMode=full, quiescence=true, MultiPV=1, noise=0, randomChance=0, bookChance=1, 4000 ms/nước. Sách chọn theo trọng số với seed ghi trong JSON.
- Máy ${env.cpu}, ${env.logicalCpus} CPU logic, Node ${env.node}. Mỗi ván chỉ một bên đang tính. Đây là đo engine dưới Node với đúng WASM của web, không phải sáu ván thao tác UI. Tác vụ khác trên máy có thể ảnh hưởng số nút tìm kiếm trong ngân sách thời gian thực.
- Không xử thắng theo điểm đánh giá, không xử thua do đồng hồ. Giữ đầy đủ lịch sử nước đi. Hòa theo luật trong ứng dụng; giới hạn an toàn 400 nửa nước không được tính là hòa.
- Mỗi JSON lưu thông số, SHA-256 mã nguồn/engine, thời gian, độ sâu, nước đi và FEN. Thời gian đo gồm khởi tạo ở nước đầu. Hai bên có cùng ngân sách tối đa 4 giây, không nhất thiết dùng hết: bot cũ vốn dừng sau một vòng độ sâu hoàn chỉnh nếu đã vượt nửa ngân sách (search.ts); sách khai cuộc và nước bắt buộc cũng có thể đi nhanh hơn. Quy tắc quản lý thời gian cũ được giữ nguyên.
- Đã phát lại toàn bộ nước, đối chiếu SAN/FEN, bên cầm quân và kết quả cuối theo luật; không có ván chưa kết thúc trong báo cáo.

## Giới hạn

Sáu ván là kiểm tra đối chứng nhỏ với bot cũ, không xác định Elo FIDE hay đảm bảo thắng ứng dụng khác. Bản lite, hiệu năng trình duyệt/thiết bị và thời gian suy nghĩ vẫn ảnh hưởng sức mạnh. Không đo cờ tướng trong đợt này.

## Tái lập

Chạy <code>npm run bench:dragon</code> để đấu đủ sáu ván (mặc định tuần tự). Có thể tách hai tiến trình bằng <code>GAMES=1,3,5</code> và <code>GAMES=2,4,6</code>; dùng OUT_DIR mới để giữ bộ kết quả này. Sau đó chạy <code>npm run bench:dragon:report</code> với cùng OUT_DIR. Thời gian tìm kiếm phụ thuộc máy nên nước đi không được đảm bảo giống từng nước.

Biên bản: [toàn bộ sáu ván](matches.pgn). Mỗi ván có game-N.pgn và game-N.json trong cùng thư mục.
`;
writeFileSync(join(dir, 'README.md'), report);
writeFileSync(join(dir, 'matches.pgn'), games.map(g => readFileSync(join(dir, `game-${g.id}.pgn`), 'utf8')).join('\n'));
console.log(JSON.stringify({ wins, draws, losses, score: wins + draws / 2, games: games.length, verifiedPlies: games.reduce((n, g) => n + g.turns.length, 0), report: join(dir, 'README.md') }, null, 2));
