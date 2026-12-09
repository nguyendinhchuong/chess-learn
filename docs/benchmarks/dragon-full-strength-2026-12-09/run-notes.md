# Nhật ký đợt đấu ngày 09/12/2026

- Chạy hai tiến trình: `GAMES=1,3,5 npm run bench:dragon` và `GAMES=2,4,6 npm run bench:dragon`.
- Mỗi tiến trình đấu tuần tự ba ván; tối đa hai ván đồng thời trên Apple M1 Pro, 10 CPU logic.
- Hoàn thành bộ 318 unit tests, 18 Playwright tests và production build trước khi đấu. Sau khi khởi động hai ván đầu có một lượt TypeScript kiểm tra script báo cáo (không chạy tìm kiếm engine). Không chạy lại bộ kiểm thử nặng trong khi đấu.
- Dev server cho người dùng vẫn được giữ hoạt động. Không khẳng định máy hoàn toàn không có tải nền.
- Các ván trong bộ này đều dùng 4000 ms/nước, không dùng kết quả smoke test 50 ms. Biên bản smoke test được lưu ngoài thư mục này.
- Sách khai cuộc, board, search và eval của đối thủ được đối chiếu không thay đổi so với HEAD trước nâng cấp. Tham số bot cũ được ghi trong từng JSON; nhãn Elo 2200 cũ không được coi là rating đã hiệu chuẩn.
