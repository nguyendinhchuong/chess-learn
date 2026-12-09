import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, NOMENCLATURE } from '../openingStudies/helpers';

const id = 'sicilian-moscow';
const base = '1.e4 c5 2.Nf3 d6 3.Bb5+ Bd7 4.Bxd7+ Qxd7';
const bind = `${base} 5.c4`;
const knights = `${bind} 5...Nf6 6.Nc3 Nc6`;
const source = { label: 'Lichess · Sicilian Defense: Moscow Variation, Sokolsky Variation; biến huấn luyện phân tích', url: 'https://github.com/lichess-org/chess-openings/blob/master/b.tsv#L640' };

export default {
  id,
  intro: 'Moscow với 5.c4 đổi Tượng ở d7 rồi dùng các tốt c4–e4 kiểm soát d5. Trắng chọn cấu trúc và phát triển trước khi quyết định có mở trung tâm bằng d4 hay không. Đen tìm cách phối hợp quân để thách thức sự khống chế ấy, thay vì đẩy ...d5 khi chưa đủ điều kiện.',
  practicalUse: 'Phù hợp để luyện thời điểm phá trung tâm trong thế có ràng buộc không gian. Trắng có thể nhập thành trước hoặc chơi d4 khi đã chuẩn bị; Đen cần nhận ra rằng có thể đẩy một tốt về mặt luật chưa đồng nghĩa với đòn phá tốt có hiệu quả.',
  whitePlan: [
    'Giữ các tốt c4–e4 kiểm soát d5, phát triển Nc3 và đưa Vua vào nơi an toàn. Theo dõi ...b5 vì đó là một cách Đen thách thức cấu trúc từ cánh Hậu.',
    'Chọn thời điểm d4 theo mức độ phát triển: sau ...cxd4, Mã f3 có thể ăn lại, nhưng Hậu đen có thể dùng ...Qg4 để gây sức ép lên e4 và g2.',
    'Không tự bỏ chốt e4 bằng e5 thiếu chuẩn bị. Sau ...dxe5, Trắng không có cách ăn lại thuận lợi và Đen có thêm cột d để hoạt động.',
  ],
  blackPlan: [
    'Phát triển ...Nf6, ...Nc6 hoặc chuẩn bị fianchetto bằng ...g6; hoàn tất an toàn Vua trước khi mở trung tâm mạnh.',
    'Tính ...d5 và ...b5 với đủ quân hỗ trợ. Ngay sau c4, ...d5 cho Trắng exd5 và một tốt trung tâm hơn, chứ không tự giải phóng thế cờ.',
    'Gặp d4, cân nhắc ...cxd4 rồi hoạt động Hậu hoặc phát triển Tượng. Nếu muốn ...Qg4, kiểm tra việc đổi Hậu sau O-O để tránh chỉ đuổi theo tốt.',
  ],
  keyTakeaways: ['c4–e4 khống chế d5 nhưng Trắng vẫn phải phát triển quân.', 'd4 có thể mở trung tâm tốt khi Trắng đã chuẩn bị cách ăn lại.', 'Đòn phá ...d5 cần được tính theo vị trí hiện tại, không chỉ theo tên cấu trúc.'],
  lines: [
    v(`${id}-accepted`, 'c4 rồi phát triển hài hòa', 'accepted', base, 'Trắng xác lập kiểm soát d5 rồi hoàn tất phát triển. Đen có thể fianchetto Tượng f8 để tăng sức ép trên đường chéo dài.', [
      ['c4', 'Tốt c cùng tốt e4 kiểm soát d5.'], ['Nf6', 'Mã phát triển và tấn công e4.'], ['Nc3', 'Trắng phát triển, tăng bảo vệ e4.'], ['Nc6', 'Đen đưa Mã còn lại vào cuộc.'], ['O-O', 'Trắng đưa Vua vào nơi an toàn.'], ['g6', 'Đen chuẩn bị Tượng g7.'],
    ]),
    v(`${id}-defense`, 'Mở trung tâm và xử lý Hậu g4', 'defense', knights, 'd4 cũng là lựa chọn lành mạnh khi Mã đã sẵn sàng ăn lại. Sau ...Qg4, nhập thành giữ khả năng đổi Hậu bằng Xe mà không phải bảo vệ mọi tốt một cách thụ động.', [
      ['d4', 'Trắng thách thức tốt c5 và mở trung tâm.'], ['cxd4', 'Đen đổi tốt c lấy tốt d.'], ['Nxd4', 'Mã f3 lấy lại và chiếm trung tâm.'], ['Qg4', 'Hậu gây sức ép lên e4 và g2, đồng thời nhìn Hậu d1.'], ['O-O', 'Trắng đưa Vua an toàn, Xe f1 sẵn sàng ăn lại ở d1.'], ['Qxd1', 'Đen chọn đổi Hậu; Trắng có thể đáp Rxd1.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: knights, title: 'Giữ e4 hay đẩy tốt tiến tiếp?', goal: 'plan', context: 'Các Mã đã phát triển, tốt c4–e4 cùng kiểm soát d5. Trắng có thể nhập thành hoặc mở trung tâm khi đã chuẩn bị cách ăn lại.', prompt: 'Chọn cách tiếp tục mà vẫn giữ thế thuận lợi. Có hai phương án phù hợp; hãy kiểm tra khả năng đối thủ ăn tốt trước mỗi nước đẩy.', takeaway: 'Giữ một tốt trung tâm hữu ích hơn đẩy nó tiến nếu đối thủ có thể ăn mà bạn không lấy lại thuận lợi.', choices: [
      a('O-O: bảo vệ Vua trước', true, 'Nhập thành là cách chắc chắn để phối hợp các Xe trước khi mở trung tâm. Sau ...g6, Trắng vẫn có thể chọn d4.', [['O-O', 'Vua tới nơi an toàn.'], ['g6', 'Đen chuẩn bị Tượng g7.'], ['d4', 'Trắng mở trung tâm khi đã nhập thành.'], ['cxd4', 'Đen đổi tốt; Mã f3 có thể lấy lại.']]),
      a('d4: mở trung tâm với cách ăn lại rõ ràng', true, 'd4 cũng tốt: Mã f3 ăn lại ở d4 và Trắng còn có thể nhập thành. Nếu ...Qg4, cần tính việc đổi Hậu thay vì lo mất g2 một cách máy móc.', [['d4', 'Trắng thách thức tốt c5.'], ['cxd4', 'Đen đổi tốt.'], ['Nxd4', 'Mã f3 lấy lại ở trung tâm.'], ['Qg4', 'Đen tạo sức ép lên e4, g2 và Hậu d1.']]),
      a('e5: đuổi Mã f6 để lấy thêm không gian', false, 'Mã không cần chạy ngay: ...dxe5 lấy tốt và mở cột d. Trắng không có cách ăn lại thuận lợi vì Mã c6 bảo vệ e5.', [['e5', 'Tốt tiến và tấn công Mã f6.'], ['dxe5', 'Đen lấy tốt thay vì rút Mã.'], ['d3', 'Trắng củng cố trung tâm còn lại.'], ['Rd8', 'Xe a8 tới d8, phối hợp với Hậu d7 trên cột d.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: bind, title: 'Chuẩn bị trước khi phá d5', goal: 'plan', context: 'Trắng vừa chơi c4 và cùng tốt e4 khống chế d5. Đen còn hai Mã ở vị trí ban đầu và Vua chưa nhập thành.', prompt: 'Chọn cách chống trung tâm trắng mà không cho tốt vô ích. Hai nước phát triển đều đáp ứng yêu cầu.', takeaway: 'Một đòn giải phóng trung tâm cần lực hỗ trợ; phát triển quân cũng là cách chuẩn bị phản công.', choices: [
      a('...Nf6: phát triển và gây sức ép e4', true, 'Nf6 tấn công e4, thúc Trắng làm rõ cách bảo vệ trung tâm. Đen có thể tiếp tục ...Nc6 và hoàn tất phát triển.', [['Nf6', 'Mã gây sức ép lên e4.'], ['Nc3', 'Trắng phát triển và bảo vệ tốt.'], ['Nc6', 'Đen phát triển Mã còn lại.'], ['O-O', 'Trắng đưa Vua vào nơi an toàn.']]),
      a('...Nc6: đưa Mã cánh Hậu vào cuộc', true, 'Nc6 cũng hợp lý. Nếu Trắng chơi d4, Đen đổi ở d4 rồi có thể fianchetto Tượng để tăng hoạt động.', [['Nc6', 'Mã tăng kiểm soát d4 và e5.'], ['d4', 'Trắng mở trung tâm.'], ['cxd4', 'Đen đổi tốt c lấy tốt d.'], ['Nxd4', 'Trắng ăn lại bằng Mã f3.']]),
      a('...d5: phá cấu trúc ngay', false, 'Đẩy d5 khi các quân chưa sẵn sàng cho Trắng exd5 với thế thuận lợi. Đen có thể chơi tiếp bằng ...e6 để tìm hoạt động, nhưng đã nhượng một tốt và không có đủ bù đắp so với phát triển trước.', [['d5', 'Đen mở trung tâm khi quân chưa phối hợp.'], ['exd5', 'Trắng lấy tốt d5.'], ['e6', 'Đen tìm cách thách thức tốt d5.'], ['O-O', 'Trắng bảo vệ Vua và giữ thế thuận lợi.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
} satisfies OpeningStudy;
