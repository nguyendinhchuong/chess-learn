import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'slav-schlechter';
const base = '1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 g6 5.cxd5 cxd5 6.Bf4 Bg7 7.e3 O-O';
const source = { label: 'Lichess · Slav Defense: Schlechter Variation; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/d.tsv#L208' };

export default {
  id,
  intro: 'Schlechter kết hợp tốt d5 của Slav với Tượng fianchetto g7. Sau cxd5 cxd5, hai bên có tốt d đối diện và cột c mở; Trắng thường đưa Tượng ra f4 trước e3, còn Đen cần tìm công việc cho Tượng c8.',
  practicalUse: 'Một cấu trúc để luyện phát triển và phòng thủ trung tâm, không phụ thuộc bẫy. Tượng g7 không tự tạo áp lực lên d4 khi Mã f6 còn chắn đường; mỗi lần đổi quân phải xem lại đường chéo và số quân bảo vệ d5.',
  whitePlan: [
    'Đưa Tượng f1 ra d3 hoặc e2 rồi nhập thành; đừng dùng không gian nhỉnh hơn để trì hoãn an toàn Vua.',
    'Dùng Mã c3, Tượng f4 và Xe trên cột c để gây sức ép. Chuẩn bị e4 bằng quân hỗ trợ thay vì coi d5 là tốt miễn phí.',
    'Gặp ...Bg4, tính ...Bxf3 làm mất một quân giữ d4. Sau ...Nh5, chọn ô rút cho Tượng f4 và kiểm tra khả năng đổi Tượng.',
  ],
  blackPlan: [
    'Giữ d5 bằng Mã f6 và thêm ...Nc6 để tranh d4; nhập thành sớm giúp chịu sức ép trung tâm.',
    'Phát triển Tượng c8 bằng ...Bg4 hoặc ...Bf5 khi thích hợp; kiểm tra nhịp h3 và Qb3 trước khi rời cánh Hậu.',
    'Chuẩn bị ...e5 bằng phối hợp quân, đồng thời theo dõi Tượng f4. Chuyển Tượng g7 sang h6 khi chưa được bảo vệ có thể mất quân vì Bxh6.',
  ],
  keyTakeaways: [
    'Hai tốt d đối diện không có nghĩa hai bên có cùng mức độ hoạt động quân.',
    'Tượng f4 vừa tạo áp lực trung tâm vừa kiểm soát h6; đường chéo đó ảnh hưởng các nước phòng thủ của Đen.',
    'Bd3 và Be2 đều phát triển hợp lý; nhiệm vụ chung là đưa Vua an toàn trước khi mở trung tâm.',
  ],
  lines: [
    v('slav-schlechter-accepted', 'Đổi cột c và phát triển hài hòa', 'accepted', '1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 g6', 'Đây là cách đưa ván cờ từ Slav vào cấu trúc fianchetto. Phần sau vị trí định danh là biến minh họa để luyện phối hợp quân.', [
      ['cxd5', 'Trắng đổi tốt c lấy tốt d.'], ['cxd5', 'Đen dùng tốt c ăn lại, mở cột c.'], ['Bf4', 'Tượng ra ngoài chuỗi tốt trước e3.'], ['Bg7', 'Đen hoàn tất fianchetto, nhưng Mã f6 vẫn chắn đường chéo.'], ['e3', 'Trắng giữ d4 và mở Tượng f1.'], ['O-O', 'Đen đưa Vua an toàn.'], ['Bd3', 'Trắng phát triển Tượng, chuẩn bị nhập thành.'], ['Nc6', 'Đen tăng sức ép lên d4.'],
    ]),
    v('slav-schlechter-defense', 'Đổi quân giữ d4 để giảm sức ép', 'defense', `${base} Bd3`, '...Bg4 tạo nhiệm vụ phòng thủ cụ thể cho Trắng. Đen có thể đổi ở f3 rồi phát triển Mã, thay vì đẩy tốt khi chưa sẵn sàng.', [
      ['Bg4', 'Tượng ghim Mã f3 vào Hậu d1.'], ['h3', 'Trắng hỏi Tượng trước khi tiếp tục bố trí.'], ['Bxf3', 'Đen đổi một quân bảo vệ d4.'], ['Qxf3', 'Hậu ăn lại, giữ cấu trúc tốt.'], ['Nc6', 'Đen đưa thêm quân gây sức ép lên d4.'], ['O-O', 'Trắng hoàn tất an toàn Vua.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Hoàn tất phát triển trước khi mở trung tâm', goal: 'plan', context: 'Trắng đã đưa Tượng c1 ra f4; Tượng f1 còn ở nhà và Vua chưa nhập thành. Đẩy e4 sẽ chạm ngay tốt d5 trong khi e4 chưa đủ bảo vệ.', prompt: 'Chọn cách hoàn tất phát triển và chuẩn bị nhập thành mà chưa thí tốt trung tâm. Có hai đáp án; kiểm tra khả năng ăn lại sau e4.', takeaway: 'Chuẩn bị một nước phá trung tâm bao gồm cả việc tính nước ăn lại, không chỉ đếm không gian sẽ giành được.', choices: [
      a('Bd3: hướng Tượng về cánh Vua', true, 'Tượng phát triển và mở đường nhập thành. Đen có ...Nh5 hoặc ...Bg4, nên Trắng vẫn phải bảo vệ Tượng f4 và trung tâm.', [['Bd3', 'Tượng hoạt động, mở đường cho Vua nhập thành.'], ['Nc6', 'Đen tăng áp lực lên d4.'], ['O-O', 'Trắng đưa Vua an toàn.'], ['Bg4', 'Đen phát triển Tượng và gây ghim Mã f3.']]),
      a('Be2: phát triển gọn, giữ linh hoạt', true, 'Cũng đáp ứng mục tiêu. Tượng ít chủ động hơn ở d3 nhưng Trắng dễ nhập thành và có thể dành d3 cho Hậu hoặc quân khác khi cần.', [['Be2', 'Tượng ra khỏi f1 mà chưa chọn đường tấn công dài.'], ['Nc6', 'Đen phát triển, gây sức ép lên d4.'], ['O-O', 'Trắng hoàn tất an toàn Vua.'], ['Bf5', 'Đen đưa Tượng cuối ra ngoài chuỗi tốt.']]),
      a('e4: mở trung tâm trước khi phát triển Tượng', false, 'Sau ...dxe4, Nxe4? Nxe4 mất Mã vì Trắng không còn quân ăn lại ở e4. Trắng có thể tìm hoạt động bằng Ne5, nhưng đã thí một tốt; đẩy e4 lúc này chưa đáp ứng mục tiêu phát triển mà giữ vật chất.', [['e4', 'Trắng phá trung tâm khi e4 chưa đủ quân hỗ trợ.'], ['dxe4', 'Đen lấy tốt e4 và tấn công Mã f3.'], ['Ne5', 'Trắng đưa Mã lên e5 để tìm hoạt động bù tốt.'], ['Be6', 'Đen phát triển Tượng cuối.'], ['Be2', 'Trắng vẫn cần mở đường nhập thành.'], ['Nd5', 'Đen tăng hoạt động, tấn công Tượng f4 và Mã c3.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} Bd3`, title: 'Phát triển mà không bỏ Tượng', goal: 'defend', context: 'Trắng sắp nhập thành và có hai Tượng hoạt động. Đen còn Mã b8, Tượng c8 chưa phát triển; Tượng trắng f4 kiểm soát h6.', prompt: 'Chọn cách tăng sức ép lên d4 hoặc quân bảo vệ d4 mà không bỏ một Tượng. Hai phương án phát triển đều phù hợp.', takeaway: 'Đổi Tượng đối phương cần có nước ăn lại; chỉ đứng đối diện Tượng chưa tạo ra một cuộc đổi cân bằng.', choices: [
      a('...Nc6: thêm quân đánh d4', true, 'Mã phát triển vào trung tâm và tăng số quân tấn công d4. Đen còn cần giải quyết Tượng c8, nhưng không tạo điểm yếu vật chất mới.', [['Nc6', 'Mã tăng sức ép lên d4.'], ['O-O', 'Trắng đưa Vua an toàn.'], ['Bg4', 'Đen phát triển nốt Tượng và ghim Mã.'], ['h3', 'Trắng hỏi Tượng, chuẩn bị quyết định cấu trúc.']]),
      a('...Bg4: tác động vào Mã f3', true, 'Cũng có cơ sở: Mã f3 đang giữ d4 và bị ghim vào Hậu. Sau h3, đổi ở f3 rồi phát triển Mã là một cách phối hợp rõ ràng.', [['Bg4', 'Tượng ghim Mã f3 vào Hậu.'], ['h3', 'Trắng tấn công Tượng.'], ['Bxf3', 'Đen đổi quân bảo vệ d4.'], ['Qxf3', 'Hậu trắng ăn lại, giữ cấu trúc tốt.']]),
      a('...Bh6: tìm đổi Tượng f4', false, 'Tượng ở h6 không được bảo vệ. Bxh6 lấy quân, đồng thời Tượng trắng trên h6 còn nhắm Xe f8 qua g7; Đen không có cuộc đổi Tượng cân bằng.', [['Bh6', 'Tượng rời g7 đến ô không được bảo vệ.'], ['Bxh6', 'Tượng f4 lấy Tượng h6.'], ['Re8', 'Đen chuyển Xe f8 khỏi đường chéo.'], ['O-O', 'Trắng đưa Vua an toàn với quân hơn.']]),
    ] }),
  ],
  sources: [source, { label: 'Chess.com · Slav Defense: Modern Schlechter Variation', url: 'https://www.chess.com/openings/Slav-Defense-Modern-Schlechter-Variation' }],
} satisfies OpeningStudy;
