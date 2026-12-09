# Rồng Thần cờ vua toàn lực và đấu đối chứng

Người dùng đã chấp thuận bỏ giới hạn Elo và đấu với bot JavaScript cấp 6 cũ.

1. Viết kiểm thử thất bại cho cấu hình client không có `elo` và lệnh UCI tắt handicap, đặt Skill Level 20.
2. Bỏ giới hạn trong client; hiển thị “Toàn lực” cho cờ vua thay mức Elo chưa kiểm chứng. Giữ 4 giây/nước, một luồng, Hash 32 MB, cùng tệp Stockfish lite.
3. Kiểm tra unit, TypeScript/build và trình duyệt (cả cờ vua/cờ tướng vì dùng chung giao diện).
4. Tạo harness dùng cùng UciBotEngine và tệp WASM. Đối thủ dùng Searcher/chooseBotMove cũ, cấu hình cấp 6 trước nâng cấp và sách khai cuộc cũ. Chọn sách theo trọng số với seed ghi trong biên bản.
5. Đấu 6 ván: ba khai cuộc (ván mở, Gambit Hậu, Sicilia), mỗi khai cuộc đổi màu; cùng ngân sách 4000 ms/nước. Không xử thắng theo đánh giá engine. Nếu chạm giới hạn an toàn 400 nửa nước, ghi chưa kết thúc, không coi là hòa. Lưu PGN và từng nước JSON.
6. Báo thắng/hòa/thua, giới hạn phép thử và đường dẫn biên bản. Không quy đổi kết quả nhỏ sang Elo. Chạy hai ván đồng thời, mỗi engine một luồng, trên máy nhiều lõi; Node chạy đúng WASM phân phối cho trình duyệt.

Kế hoạch này thay cấu hình `UCI_Elo=2700` trong thiết kế ban đầu đối với cờ vua.
