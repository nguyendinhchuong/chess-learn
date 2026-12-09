# Rồng Thần toàn lực đấu bot JavaScript cũ

Kết quả: **6 thắng, 0 hòa, 0 thua** (6/6 điểm cho Stockfish).

| Ván | Khai cuộc | Stockfish cầm | Kết quả Stockfish | Kết quả ván | Số nước | Kết thúc |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Open game | Trắng | Thắng | 1-0 | 56 | checkmate |
| 2 | Open game | Đen | Thắng | 0-1 | 56 | checkmate |
| 3 | Queens Gambit Declined | Trắng | Thắng | 1-0 | 62 | checkmate |
| 4 | Queens Gambit Declined | Đen | Thắng | 0-1 | 68 | checkmate |
| 5 | Sicilian Defence | Trắng | Thắng | 1-0 | 40 | checkmate |
| 6 | Sicilian Defence | Đen | Thắng | 0-1 | 63 | checkmate |

## Điều kiện

- Ba khai cuộc cố định, mỗi khai cuộc hai ván đổi màu; bắt đầu tự tính sau bốn nửa nước khai cuộc.
- Stockfish 18 lite single WASM phân phối trong ứng dụng, qua cùng lớp UciBotEngine: UCI_LimitStrength=false, Skill Level=20, MultiPV=1, Hash 32 MB, một luồng, 4000 ms/nước.
- Đối thủ: Searcher/chooseBotMove JavaScript cấp 6 trước nâng cấp (HEAD 2bf7b7f740a1b7cb7274fe921ad331c42b445894); maxDepth=64, evalMode=full, quiescence=true, MultiPV=1, noise=0, randomChance=0, bookChance=1, 4000 ms/nước. Sách chọn theo trọng số với seed ghi trong JSON.
- Máy Apple M1 Pro, 10 CPU logic, Node v24.1.0. Mỗi ván chỉ một bên đang tính. Đây là đo engine dưới Node với đúng WASM của web, không phải sáu ván thao tác UI. Tác vụ khác trên máy có thể ảnh hưởng số nút tìm kiếm trong ngân sách thời gian thực.
- Không xử thắng theo điểm đánh giá, không xử thua do đồng hồ. Giữ đầy đủ lịch sử nước đi. Hòa theo luật trong ứng dụng; giới hạn an toàn 400 nửa nước không được tính là hòa.
- Mỗi JSON lưu thông số, SHA-256 mã nguồn/engine, thời gian, độ sâu, nước đi và FEN. Thời gian đo gồm khởi tạo ở nước đầu. Hai bên có cùng ngân sách tối đa 4 giây, không nhất thiết dùng hết: bot cũ vốn dừng sau một vòng độ sâu hoàn chỉnh nếu đã vượt nửa ngân sách (search.ts); sách khai cuộc và nước bắt buộc cũng có thể đi nhanh hơn. Quy tắc quản lý thời gian cũ được giữ nguyên.
- Đã phát lại toàn bộ nước, đối chiếu SAN/FEN, bên cầm quân và kết quả cuối theo luật; không có ván chưa kết thúc trong báo cáo.

## Giới hạn

Sáu ván là kiểm tra đối chứng nhỏ với bot cũ, không xác định Elo FIDE hay đảm bảo thắng ứng dụng khác. Bản lite, hiệu năng trình duyệt/thiết bị và thời gian suy nghĩ vẫn ảnh hưởng sức mạnh. Không đo cờ tướng trong đợt này.

## Tái lập

Chạy <code>npm run bench:dragon</code> để đấu đủ sáu ván (mặc định tuần tự). Có thể tách hai tiến trình bằng <code>GAMES=1,3,5</code> và <code>GAMES=2,4,6</code>; dùng OUT_DIR mới để giữ bộ kết quả này. Sau đó chạy <code>npm run bench:dragon:report</code> với cùng OUT_DIR. Thời gian tìm kiếm phụ thuộc máy nên nước đi không được đảm bảo giống từng nước.

Biên bản: [toàn bộ sáu ván](matches.pgn). Mỗi ván có game-N.pgn và game-N.json trong cùng thư mục.

Điều kiện chạy song song và kiểm thử của bộ kết quả gốc: [nhật ký đợt đấu](run-notes.md).
