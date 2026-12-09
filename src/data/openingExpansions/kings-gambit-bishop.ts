import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, NOMENCLATURE } from '../openingStudies/helpers';

const id = 'kings-gambit-bishop';
const base = '1.e4 e5 2.f4 exf4 3.Bc4 Qh4+ 4.Kf1 Ne7';
const center = `${base} 5.Nc3 g5 6.d4 Bg7`;
const source = { label: 'Lichess · Bishop’s Gambit, Classical Defense; biến huấn luyện phân tích', url: 'https://github.com/lichess-org/chess-openings/blob/master/c.tsv#L434' };

export default {
  id,
  intro: 'Gambit Tượng phát triển 3.Bc4 trước Mã g1. Sau ...Qh4+ và Kf1, Trắng mất quyền nhập thành nhưng xây được trung tâm d4–e4; Đen giữ tốt f4 bằng ...g5 và phát triển Tượng tới g7. Đây là thế cần cân bằng giữa phát triển, an toàn Vua và thời điểm mở đường.',
  practicalUse: 'Luyện phòng thủ chủ động khi Vua không còn quyền nhập thành. Trắng có thể đuổi Hậu bằng Nf3 hoặc g3; Đen phải đáp lại đòn đánh Hậu thật sự trước khi tiếp tục đẩy tốt tấn công.',
  whitePlan: [
    'Giữ d4–e4 và phát triển Mã c3, Tượng c4 để bù cho tốt đã thí; đừng mở thêm đường tới Vua f1 chỉ vì muốn tấn công nhanh.',
    'Dùng Nf3 hoặc g3 có tính toán để hỏi vị trí Hậu h4. Nếu chọn g3, tính cả việc các tốt f và g bị đổi, làm đường trước Vua thông thoáng hơn.',
    'Sau khi đuổi Hậu, phát triển Tượng c1 và tìm cách phối hợp Xe. Kiểm tra ...d5, ...d6 và áp lực Tượng g7 trước mỗi nước đẩy e5.',
  ],
  blackPlan: [
    'Giữ tốt f4 bằng ...g5 khi thích hợp và hoàn tất ...Ne7, ...Bg7; trung tâm d4–e4 của Trắng cần được thách thức đúng lúc.',
    'Khi Nf3 đánh Hậu h4, rút Hậu tới h5 hoặc h6 theo kế hoạch tiếp theo. ...g4 đánh Mã không cứu được Hậu vì Mã có thể lấy h4.',
    'Nhập thành khi an toàn, chuẩn bị ...d5 hoặc ...d6 để chống trung tâm. Trước khi ăn thêm tốt, kiểm tra các đòn lên f7 và đường chiếu của Tượng c4.',
  ],
  keyTakeaways: ['Mất quyền nhập thành đòi hỏi kế hoạch an toàn Vua cụ thể, không đồng nghĩa với thua ngay.', 'Đuổi Hậu có thể tạo thời gian phát triển trong khi Đen đang giữ tốt hơn.', 'Một đòn đánh Mã không mạnh bằng việc Mã ấy có thể ăn Hậu.'],
  lines: [
    v(`${id}-accepted`, 'Trung tâm rộng trước tốt f4', 'accepted', base, 'Hai bên phát triển theo hai ưu tiên khác nhau: Trắng xây trung tâm, Đen giữ tốt và fianchetto. Nf3 buộc Hậu phải đổi chỗ.', [
      ['Nc3', 'Mã hỗ trợ e4 và d5.'], ['g5', 'Đen bảo vệ tốt f4.'], ['d4', 'Trắng chiếm trung tâm và mở Tượng c1.'], ['Bg7', 'Tượng lên đường chéo dài.'], ['Nf3', 'Mã phát triển với đòn tấn công Hậu h4.'], ['Qh5', 'Hậu rút, vẫn gây sức ép trên cánh Vua.'],
    ]),
    v(`${id}-defense`, 'Đuổi Hậu bằng tốt g', 'defense', center, 'g3 là lựa chọn cụ thể để phá liên kết tốt f4–g5. Nó mở đường trước Vua, nên Trắng cần kết hợp thu hồi tốt với phát triển và bảo vệ các ô quan trọng.', [
      ['g3', 'Tốt g2 đánh Hậu h4 và tốt f4.'], ['Qh6', 'Hậu rút khỏi đòn đánh.'], ['gxf4', 'Trắng lấy tốt f4.'], ['gxf4', 'Đen ăn lại, duy trì tốt ở f4 bằng tốt g.'], ['Qf3', 'Hậu trắng tăng sức ép lên f4 và bảo vệ trung tâm.'], ['Nbc6', 'Đen phát triển Mã b8, hỗ trợ cuộc chiến trung tâm.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: center, title: 'Giảm sức ép của Hậu, giữ trung tâm', goal: 'defend', context: 'Vua trắng ở f1, Hậu đen ở h4 và Đen đang giữ tốt f4. Trắng có trung tâm d4–e4 nhưng còn Mã g1 chưa phát triển.', prompt: 'Chọn cách chủ động giảm sức ép của Hậu và giữ khả năng tranh trung tâm. Có hai phương án phù hợp.', takeaway: 'Đuổi Hậu với tính toán cụ thể giúp Trắng giành nhịp; không cần vội thay đổi một trung tâm đang vững.', choices: [
      a('Nf3: phát triển với nhịp đánh Hậu', true, 'Nf3 vừa đưa quân vào cuộc vừa buộc Hậu rời h4. Trắng tiếp tục tranh không gian bằng h4 nếu đã tính các đòn ở trung tâm.', [['Nf3', 'Mã tấn công Hậu h4.'], ['Qh5', 'Hậu rút và giữ áp lực ở cánh Vua.'], ['h4', 'Trắng thách thức tốt g5.'], ['Nbc6', 'Đen phát triển, tăng sức ép lên trung tâm.']]),
      a('g3: thách thức Hậu và tốt f4', true, 'g3 cũng có cơ sở: sau khi Hậu rút, Trắng có thể đổi các tốt để phá chỗ dựa của f4. Cần tiếp tục bảo vệ Vua vì cột và đường chéo sẽ mở hơn.', [['g3', 'Tốt đánh Hậu h4 và tốt f4.'], ['Qh6', 'Đen rút Hậu.'], ['gxf4', 'Trắng lấy tốt f4.'], ['gxf4', 'Đen ăn lại; Trắng còn có Qf3 để tăng sức ép.']]),
      a('e5: đẩy trung tâm trước khi đuổi Hậu', false, 'e5 không mất quân ngay nhưng giảm hiệu quả trung tâm và để Đen kịp nhập thành rồi phá bằng ...d5. Hai cách đuổi Hậu ở trên giữ thế tốt hơn; đây không phải đòn tấn công cưỡng bức vào Vua đen.', [['e5', 'Tốt rời e4 trong khi Hậu đen vẫn gây sức ép.'], ['O-O', 'Đen đưa Vua vào nơi an toàn.'], ['Ne4', 'Trắng đặt Mã vào e4 để phối hợp.'], ['d5', 'Đen phản công vào trung tâm và Tượng c4.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${center} 7.Nf3`, title: 'Hậu h4 đang bị tấn công', goal: 'defend', context: 'Mã trắng vừa tới f3, đánh Hậu h4. Đen vẫn hơn tốt nhưng phải giải quyết đòn đánh Hậu trước khi tiếp tục tấn công.', prompt: 'Chọn cách giữ Hậu và thế chống đỡ tốt. Có hai phương án đáp ứng yêu cầu.', takeaway: 'Luôn so sánh giá trị mục tiêu: đuổi Mã bằng tốt không giúp nếu đối thủ có thể ăn Hậu.', choices: [
      a('...Qh5: rút Hậu và giữ áp lực', true, 'Qh5 giữ Hậu an toàn, còn các đòn lên cánh Vua và trung tâm để cân nhắc. Nếu Trắng h4, Đen có thể phát triển hoặc nhập thành.', [['Qh5', 'Hậu rút khỏi tầm Mã f3.'], ['h4', 'Trắng thách thức tốt g5.'], ['O-O', 'Đen đưa Vua tới nơi an toàn.'], ['Nxg5', 'Trắng lấy tốt, nhưng mở đường chéo h5–g4–f3–e2–d1 cho Hậu đen.'], ['Qxd1+', 'Đen đổi Hậu bằng nước chiếu, giảm sức tấn công của Trắng.'], ['Nxd1', 'Mã c3 ăn lại ở d1; Đen có thời gian tiếp tục phát triển.']]),
      a('...Qh6: rút Hậu, chuẩn bị ...g4', true, 'Qh6 cũng là phương án chơi được, dù cho Trắng thêm cơ hội giành hoạt động. Sau khi Hậu đã an toàn, ...g4 mới thực sự đuổi Mã.', [['Qh6', 'Hậu rút tới ô không bị Mã f3 đánh.'], ['h4', 'Trắng tấn công tốt g5.'], ['g4', 'Bây giờ tốt g4 đuổi Mã mà không treo Hậu.'], ['Ng5', 'Mã tới g5, giữ sức ép lên f7.']]),
      a('...g4: đuổi Mã trước rồi mới rút Hậu', false, 'Mã f3 không phải chạy. Nxh4 lấy Hậu với lợi thế vật chất rất lớn; các đòn vào trung tâm không bù được việc mất Hậu.', [['g4', 'Đen tấn công Mã nhưng bỏ Hậu ở h4.'], ['Nxh4', 'Mã lấy Hậu.'], ['d5', 'Đen dùng tốt để tạo phản công vào Tượng c4.'], ['Nxd5', 'Mã c3 lấy tốt và giữ thế thắng lớn về vật chất.']]),
    ] }),
  ], sources: [source, { label: 'Chess.com · King’s Gambit', url: 'https://www.chess.com/openings/Kings-Gambit' }, NOMENCLATURE],
} satisfies OpeningStudy;
