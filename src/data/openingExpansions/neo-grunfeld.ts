import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'neo-grunfeld';
const base = '1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d5 6.cxd5 Nxd5 7.O-O Nb6';
const source = { label: 'Lichess · Neo-Grünfeld Defense: Delayed Exchange Variation; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/d.tsv#L574' };

export default {
  id,
  intro: 'Neo-Grünfeld đưa Tượng trắng lên g2 trước khi đổi d5. Trắng chưa có trung tâm c3–d4–e4 như biến Đổi quân cổ điển; sau ...Nb6, nhiệm vụ trước mắt là giữ d4, phát triển cánh Hậu và chọn thời điểm thêm e4.',
  practicalUse: 'Một cách luyện trung tâm nhỏ nhưng linh hoạt. Cả hai Vua đã nhập thành, nên quyết định quan trọng là quân nào đang giữ d4 và khi nào các Xe, Mã đủ sức hỗ trợ đòn phá bằng tốt.',
  whitePlan: [
    'Phát triển Nc3 để tăng kiểm soát d5, hoặc e3 để trực tiếp giữ d4, đồng thời tính đường phát triển Tượng c1 đang bị tốt e3 hạn chế; đừng rời Mã f3 khi d4 chỉ còn Hậu bảo vệ.',
    'Chuẩn bị e4 bằng quân hỗ trợ rồi tính d5 đuổi Mã c6. Theo dõi ...c5 và các lần đổi làm lộ cột d tới Hậu d1.',
    'Đưa Tượng c1 và Xe vào trận trước khi săn tốt cánh Hậu. Tượng g2 cần đường chéo được mở; Mã f3 hiện vẫn chắn phía trước nó.',
  ],
  blackPlan: [
    'Phát triển ...Nc6 gây sức ép lên d4 hoặc ...Re8 chuẩn bị tranh e4 bằng ...e5; lựa chọn tùy cách Trắng hỗ trợ trung tâm.',
    'Chuẩn bị ...c5 sau khi tính dxc5 và những cuộc đổi trên đường chéo g7–c3; phá trung tâm không phải nước tự động tốt ở mọi thứ tự.',
    'Không dùng Tượng g7 ăn d4 khi Mã f3 và Hậu d1 còn bảo vệ tốt. Giữ Vua an toàn bằng cách duy trì Tượng và các ô đen quanh g7.',
  ],
  keyTakeaways: [
    'Mã f3 có nhiệm vụ giữ d4, ngoài vai trò phát triển và bảo vệ Vua.',
    'Không có trung tâm rộng c3–d4–e4, kế hoạch Grünfeld cần được điều chỉnh theo đúng vị trí hiện tại.',
    '...Nc6 và ...Re8 chuẩn bị sức ép theo hai cách; ...c5 hoặc ...e5 chỉ có ý nghĩa khi tính được các cuộc đổi tiếp theo.',
  ],
  lines: [
    v('neo-grunfeld-accepted', 'Đổi d5 sau khi fianchetto', 'accepted', '1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2', 'Trắng giữ cấu trúc linh hoạt khi đổi tốt d5. Việc Mã đen rút về b6 không kết thúc tranh chấp trung tâm.', [
      ['d5', 'Đen thách thức trung tâm ngay khi Vua đã an toàn.'], ['cxd5', 'Trắng đổi tốt c lấy tốt d.'], ['Nxd5', 'Mã đen ăn lại, chiếm trung tâm.'], ['O-O', 'Trắng hoàn tất an toàn Vua.'], ['Nb6', 'Mã rút trước khi Trắng phát triển thêm quân trung tâm.'], ['Nc3', 'Trắng phát triển Mã, tăng kiểm soát d5 và e4.'], ['Nc6', 'Đen phát triển và trực tiếp gây sức ép lên d4.'],
    ]),
    v('neo-grunfeld-defense', 'Chuẩn bị phản công từ cột e', 'defense', `${base} Nc3`, 'Đen có thể đặt Xe trên cột e trước khi quyết định phá bằng tốt nào. Trắng đáp bằng phát triển và thêm quân giữ d4.', [
      ['Re8', 'Xe hỗ trợ e7 và một đợt ...e5 được chuẩn bị sau đó.'], ['Bf4', 'Trắng đưa Tượng c1 vào trận, kiểm soát e5.'], ['Nc6', 'Đen thêm quân đánh d4.'], ['e3', 'Trắng củng cố d4 bằng tốt.'], ['h6', 'Đen hạn chế quân trắng tới g5 trước khi bố trí tiếp.'], ['Rc1', 'Xe trắng vào cột c nửa mở; tốt đen còn ở c7.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Mã f3 đang giữ gì?', goal: 'plan', context: 'Hai Vua đã nhập thành. Tốt d4 được Hậu d1 và Mã f3 giữ; nếu Mã rời đi, Hậu đen có thể lấy d4 rồi đề nghị đổi Hậu trên cột d.', prompt: 'Chọn cách phát triển củng cố trung tâm trước khi tấn công cánh Vua. Có hai đáp án; kiểm tra d4 sau Ng5.', takeaway: 'Một nước đưa quân lên tấn công phải tính cả nhiệm vụ phòng thủ mà quân đó vừa bỏ lại.', choices: [
      a('Nc3: phát triển và kiểm soát d5', true, 'Đưa Mã cánh Hậu vào trận trong khi vẫn giữ Mã f3 bảo vệ d4. Trắng có thể củng cố e3 trước khi quyết định mở rộng trung tâm.', [['Nc3', 'Mã tăng kiểm soát d5 và e4.'], ['Nc6', 'Đen trực tiếp đánh d4.'], ['e3', 'Trắng thêm tốt bảo vệ d4.'], ['Re8', 'Đen chuẩn bị phản công qua cột e.']]),
      a('e3: giữ d4 trước', true, 'Cũng hợp lý: tốt e3 củng cố trung tâm rồi Trắng phát triển Nc3. Tốt e3 hạn chế đường chéo của Tượng c1, nên Trắng còn cần tìm đường phát triển Tượng qua d2 hoặc b2.', [['e3', 'Tốt e hỗ trợ d4 nhưng hạn chế đường chéo của Tượng c1.'], ['Nc6', 'Đen phát triển và tăng áp lực d4.'], ['Nc3', 'Trắng hoàn tất phát triển Mã.'], ['Re8', 'Đen đặt Xe để chuẩn bị tranh trung tâm.']]),
      a('Ng5: nhắm f7 ngay', false, 'Mã bỏ d4 trước khi có tốt e3 hỗ trợ. ...Qxd4 lấy tốt; Nc3 tiếp tục phát triển, nhưng Đen có thể đổi Hậu ở d1 rồi giữ tốt hơn. Đe dọa cánh Vua chưa bù được việc mất trung tâm.', [['Ng5', 'Mã tiến lên nhưng không còn bảo vệ d4.'], ['Qxd4', 'Đen lấy tốt d4 khi Trắng không có quân nhẹ ăn lại.'], ['Nc3', 'Trắng phát triển Mã, tăng kiểm soát d5 và e4.'], ['Qxd1', 'Đen đổi Hậu theo cột d đã mở.'], ['Rxd1', 'Xe ăn lại, nhưng Trắng đã kém một tốt.'], ['c6', 'Đen củng cố các ô trung tâm.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} Nc3`, title: 'Tạo sức ép trước khi lấy d4', goal: 'plan', context: 'Trắng vừa đưa Mã tới c3. Đen có thể tăng số quân đánh trung tâm, nhưng Tượng g7 không thể một mình ăn d4 được Mã f3 bảo vệ.', prompt: 'Chọn cách chuẩn bị phản công trung tâm mà giữ được quân. Có hai phương án phối hợp; tính nước ăn lại trước ...Bxd4.', takeaway: 'Tạo thêm sức ép lên trung tâm khác với ăn ngay tốt trung tâm đang được bảo vệ.', choices: [
      a('...Nc6: phát triển và đánh d4', true, 'Đưa thêm quân tấn công d4, tạo cơ sở cho các đợt phá tốt sau này. Trắng có thể giữ bằng e3, nên Đen vẫn phải bố trí tiếp.', [['Nc6', 'Mã phát triển và nhắm d4.'], ['e3', 'Trắng củng cố trung tâm.'], ['Re8', 'Xe chuẩn bị hỗ trợ ...e5.'], ['h3', 'Trắng hạn chế ...Bg4 trước khi phát triển Tượng.']]),
      a('...Re8: chuẩn bị tranh cột e', true, 'Cũng có cơ sở. Xe hỗ trợ một đợt ...e5 sau khi quân nhẹ sẵn sàng; trước Bf4, Đen tiếp tục ...Nc6 để tăng áp lực lên d4.', [['Re8', 'Xe chuẩn bị hỗ trợ tốt e.'], ['Bf4', 'Trắng đưa Tượng vào kiểm soát e5.'], ['Nc6', 'Đen thêm quân gây sức ép lên d4.'], ['e3', 'Trắng giữ d4 bằng tốt.']]),
      a('...Bxd4: lấy tốt trên đường chéo', false, 'Mã f3 có thể ăn lại ở d4. Đen đã đổi Tượng lấy một tốt; ...e5 chỉ đuổi Mã, không khôi phục quân đã mất.', [['Bxd4', 'Tượng ăn tốt d4 mà bỏ sót Mã f3 bảo vệ.'], ['Nxd4', 'Trắng lấy Tượng.'], ['e5', 'Đen đuổi Mã để tìm nhịp.'], ['Nc2', 'Mã rút, giữ quân hơn.']]),
    ] }),
  ],
  sources: [source],
} satisfies OpeningStudy;
