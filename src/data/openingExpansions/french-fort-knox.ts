import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'french-fort-knox';
const base = '1.e4 e6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bd7 5.Nf3 Bc6';
const source = { label: 'Lichess · French Defense: Rubinstein Variation, Fort Knox Variation (C10)', url: 'https://github.com/lichess-org/chess-openings/blob/master/c.tsv#L104' };

const study: OpeningStudy = {
  id,
  intro: 'Fort Knox đổi tốt trung tâm sớm rồi giải phóng Tượng c8 qua d7–c6. Đen có ít không gian hơn nhưng Tượng lập tức đánh Mã e4; Trắng phải giải quyết đe dọa đó trước khi tận dụng lợi thế phát triển.',
  practicalUse: 'Hệ thống phù hợp để luyện cách chống một thế trận gọn: Trắng giữ d4 và phát triển có mục đích, còn Đen đổi bớt quân rồi tìm ...c5. Các biến tiếp theo là minh họa huấn luyện, không phải chuỗi nước bắt buộc.',
  whitePlan: [
    'Sau ...Bc6, bảo vệ Mã e4 bằng Bd3 hoặc rút Nc3. Một nước chờ như h3 để mất Mã vì e4 chưa có quân bảo vệ.',
    'Nhập thành, đưa Xe lên e1 và dùng c4 khi d4 được bảo vệ. Kiểm tra sức ép của Tượng c6 lên f3 nếu Mã rời e4.',
    'Có thể đổi Nxf6+ để giảm áp lực, nhưng tính cách Đen ăn lại trước: Hậu f6 cũng tạo hoạt động và không nhất thiết là mục tiêu dễ đuổi.',
  ],
  blackPlan: [
    'Tượng c6 gây sức ép thật lên e4; sau Bd3, phát triển ...Nd7 và ...Ngf6 thay vì săn tốt không đủ lực lượng.',
    'Khi Nxf6+ xuất hiện, giải quyết nước chiếu bằng cách ăn lại. Cả ...Nxf6 và ...Qxf6 đều giữ vật chất; chạy Vua bỏ Mã là thiệt hại không cần thiết.',
    'Hoàn thành phát triển và nhập thành, rồi giải phóng Tượng khỏi c6 để chuẩn bị ...c5. Khi Tượng còn ở c6, tốt c7 chưa thể tiến hai ô; ...Bxf3 là một cách đổi quân và mở đường.',
  ],
  keyTakeaways: ['Đường c6–e4 khiến nước phát triển Tượng đồng thời là một đe dọa.', 'Đổi quân giúp Đen bớt chật nhưng không thay thế nhiệm vụ phát triển và an toàn Vua.', 'Cách ăn lại bằng Hậu hay Mã làm thay đổi bố trí quân, không tự tạo ra một đáp án duy nhất.'],
  lines: [
    v(`${id}-accepted`, 'Bảo vệ e4 rồi phát triển', 'accepted', base, 'Trắng giữ Mã bằng một nước phát triển; Đen đưa cả hai Mã vào tranh trung tâm.', [
      ['Bd3', 'Tượng bảo vệ Mã e4 và chuẩn bị nhập thành.'], ['Nd7', 'Mã b8 ra d7, không chặn Tượng c6.'], ['O-O', 'Trắng đưa Vua khỏi trung tâm.'], ['Ngf6', 'Mã g8 tăng sức ép lên e4.'], ['Ng3', 'Mã e4 tránh đổi và giữ đường hoạt động.'], ['Be7', 'Đen mở đường nhập thành.'],
    ]),
    v(`${id}-defense`, 'Ăn lại bằng Hậu sau nước chiếu', 'defense', `${base} 6.Bd3 Nd7 7.O-O Ngf6 8.Nxf6+`, 'Đen có thể dùng Hậu ăn lại, giữ Mã d7 và tiếp tục phát triển. Trắng dùng không gian trung tâm thay vì đuổi Hậu bằng mọi giá.', [
      ['Qxf6', 'Hậu ăn Mã đang chiếu, giữ cân bằng vật chất.'], ['Be2', 'Tượng d3 rời đường d và hỗ trợ Mã f3.'], ['Bd6', 'Đen phát triển Tượng f8, chuẩn bị nhập thành.'], ['c4', 'Trắng củng cố d4 và lấy thêm không gian.'], ['O-O', 'Đen hoàn tất an toàn Vua.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Mã e4 đang cần được bảo vệ', goal: 'defend', context: 'Đen vừa đưa Tượng từ d7 tới c6. Mã e4 chưa có quân trắng nào bảo vệ.', prompt: 'Chọn cách giữ Mã và tiếp tục phát triển. Có hai phương án hợp lý.', takeaway: 'Đếm quân tấn công và bảo vệ trước khi đi một nước chờ.', choices: [
      a('Bd3: phát triển để bảo vệ', true, 'Tượng vừa ra trận vừa bảo vệ e4; Trắng có thể nhập thành ở nước sau.', [['Bd3', 'Tượng bảo vệ Mã e4.'], ['Nd7', 'Đen phát triển Mã b8.'], ['O-O', 'Trắng đưa Vua về an toàn.'], ['Ngf6', 'Đen tăng sức ép trung tâm.']]),
      a('Nc3: rút Mã về ô phát triển', true, 'Rút Mã cũng giữ được quân và tiếp tục tranh d5. Trắng không bắt buộc phải giữ Mã trên e4.', [['Nc3', 'Mã thoát khỏi đường Tượng c6.'], ['Nf6', 'Đen phát triển Mã g8.'], ['Bd3', 'Trắng chuẩn bị nhập thành.'], ['Be7', 'Đen cũng hoàn thành đường nhập thành.']]),
      a('h3: tạo ô thoáng trước', false, 'h3 không giải quyết Mã đang bị đánh. Đen lấy Mã bằng Tượng và giữ phần vật chất hơn.', [['h3', 'Nước tốt không bảo vệ e4.'], ['Bxe4', 'Tượng lấy Mã không được bảo vệ.'], ['Ne5', 'Trắng tìm hoạt động cho Mã còn lại.'], ['Nf6', 'Đen phát triển và giữ ưu thế vật chất.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} 6.Bd3 Nd7 7.O-O Ngf6 8.Ng3 Be7 9.c4 O-O 10.Qe2`, title: 'Chuẩn bị đòn phá trung tâm ...c5', goal: 'plan', context: 'Trắng có c4–d4 và nhiều không gian. Tượng c6 đang chặn đường tốt c7, trong khi Mã f3 nằm trên đường chéo của Tượng.', prompt: 'Chọn cách giảm sức ép hoặc cải thiện quân trước khi mở trung tâm. Có hai phương án dùng được.', takeaway: 'Đòn phá tốt cần cả ô đi thông thoáng lẫn đủ quân hỗ trợ.', choices: [
      a('...Bxf3: đổi quân để mở đường c7', true, 'Đổi Tượng lấy Mã giảm lực lượng hỗ trợ trung tâm của Trắng, đồng thời giải phóng c6 cho ...c5.', [['Bxf3', 'Tượng đổi lấy Mã f3 và rời c6.'], ['Qxf3', 'Hậu trắng ăn lại.'], ['c5', 'Bây giờ tốt c7 có thể thách thức d4.'], ['Be3', 'Trắng phát triển Tượng để bảo vệ trung tâm.']]),
      a('...Re8: phối hợp quân trước', true, 'Một phương án chậm hơn nhưng chơi được: Xe hỗ trợ trung tâm. Đen phải tính tiếp các lần đổi trên e5, chưa thể đi ...c5 khi Tượng vẫn chắn c6.', [['Re8', 'Xe hỗ trợ các quân trung tâm.'], ['Ne5', 'Trắng dùng không gian để đưa Mã f3 vào e5.'], ['Nxe5', 'Mã d7 đổi Mã e5.'], ['dxe5', 'Trắng ăn lại, buộc Đen tính ô rút cho Mã f6.']]),
      a('...e5: mở trung tâm ngay', false, 'Đòn phá này quá sớm: dxe5 lấy tốt với nhịp đánh Mã f6, trong khi Mã d7 không thể ăn lại miễn phí vì Mã f3 kiểm soát e5.', [['e5', 'Đen đẩy tốt khi chưa đủ hỗ trợ cho trao đổi.'], ['dxe5', 'Trắng lấy tốt và tấn công Mã f6.'], ['Ng4', 'Mã tìm hoạt động để bù cho tốt mất.'], ['Bf4', 'Trắng phát triển, bảo vệ e5 và giữ thế thuận lợi.']]),
    ] }),
  ],
  sources: [source],
};

export default study;
