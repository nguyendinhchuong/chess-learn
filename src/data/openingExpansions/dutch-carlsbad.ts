import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'dutch-carlsbad';
const base = '1.d4 f5 2.g3 g6 3.Bg2 Bg7 4.Nh3';
const developed = `${base} Nf6 5.O-O O-O 6.c4 d6`;
const source = { label: 'Lichess · Dutch Defense: Leningrad Variation, Carlsbad Variation; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/a.tsv#L775' };

export default {
  id,
  intro: 'Carlsbad trong Leningrad Hà Lan dùng Nh3 thay cho Nf3. Mã có thể tới f4 để nhắm d5 và e6, đồng thời không chắn đường chéo của Tượng g2. Đổi lại, Trắng cần tránh để Mã h3 đứng lâu ngoài rìa mà không có nhiệm vụ.',
  practicalUse: 'Một cách đổi hướng triển khai trước đội hình ...f5–...g6. Hãy học quan hệ giữa Nf4 và ...e5: sau khi Mã tới f4, Đen có thể dùng tốt trung tâm đuổi nó, nên Trắng phải tính các cuộc đổi trước khi nhảy Mã.',
  whitePlan: [
    'Nhập thành rồi phát triển Nc3 để giữ d5 và e4, hoặc đưa Mã h3 tới f4 khi đã tính được ...e5.',
    'Gặp ...e5, cân nhắc giữ căng thẳng hoặc dxe5 dxe5; khi đổi Hậu, tìm ô d5 cho Mã và đánh giá cấu trúc thay vì tiếp tục tấn công theo quán tính.',
    'Theo dõi ...f4 vào g3 và các nước ...h6–...g5 đuổi Mã. Tượng g2 nhìn tới b7 nhưng tốt b7 vẫn được Tượng c8 bảo vệ.',
  ],
  blackPlan: [
    'Hoàn tất ...Nf6 và nhập thành trước khi mở trung tâm; dùng ...d6 hỗ trợ một đợt ...e5 có thể ăn lại.',
    'Sau Nc3, ...e5 là cách tranh trung tâm, còn ...c6 chuẩn bị d5 và hạn chế Mã trắng; tính d5 của Trắng khi chọn thứ tự.',
    'Không đặt Mã lên d5 khi tốt c4 có thể lấy nó. Đẩy tốt cánh Vua để đuổi Mã phải đi kèm bảo vệ Vua và các ô đen quanh g7.',
  ],
  keyTakeaways: [
    'Nh3 có ý nghĩa khi gắn với ô f4 hoặc phản ứng cụ thể trước trung tâm của Đen.',
    '...e5 vừa tranh trung tâm vừa có thể đuổi Mã f4, nên hai bên phải tính các cuộc đổi ở e5.',
    'Đường chéo dài thông thoáng không biến mọi tốt trên đường đó thành tốt ăn miễn phí.',
  ],
  lines: [
    v('dutch-carlsbad-accepted', 'Mã đi qua h3, hai bên tranh trung tâm', 'accepted', '1.d4 f5 2.g3 g6 3.Bg2 Bg7', 'Nh3 là nước định danh của nhánh. Các nước sau minh họa cách hoàn tất phát triển trước khi hai bên chọn kế hoạch trung tâm.', [
      ['Nh3', 'Mã chọn đường h3–f4 và không chắn Tượng g2.'], ['Nf6', 'Đen phát triển, giữ e4 và d5.'], ['O-O', 'Trắng đưa Vua an toàn.'], ['O-O', 'Đen cũng hoàn tất an toàn Vua.'], ['c4', 'Trắng tăng kiểm soát d5.'], ['d6', 'Đen chuẩn bị hỗ trợ ...e5.'], ['Nc3', 'Mã cánh Hậu phát triển để tranh trung tâm.'], ['e5', 'Đen thực hiện đòn phá được tốt d6 hỗ trợ.'],
    ]),
    v('dutch-carlsbad-defense', 'Hỏi Mã f4 bằng tốt trung tâm', 'defense', `${developed} Nf4`, 'Đen không cần đuổi Mã bằng tốt cánh Vua ngay. ...e5 khiến Trắng phải giải quyết trung tâm; đổi Hậu là một diễn biến tự nhiên, không phải thắng lợi tự động của bên nào.', [
      ['e5', 'Tốt đánh d4 và Mã f4.'], ['dxe5', 'Trắng mở trung tâm trước khi quyết định ô Mã.'], ['dxe5', 'Đen dùng tốt d6 ăn lại, vẫn đuổi Mã.'], ['Qxd8', 'Trắng đề nghị đổi Hậu trên cột d mở.'], ['Rxd8', 'Xe đen lấy lại Hậu, chiếm cột d.'], ['Nd5', 'Mã f4 rời ô bị tấn công và tìm tiền đồn d5.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: developed, title: 'Đưa quân tới trung tâm trước ...e5', goal: 'plan', context: 'Đen đã chuẩn bị ...e5 bằng ...d6. Trắng có Mã h3 đang tìm ô hoạt động và Mã b1 chưa phát triển; đường chéo g2–b7 đang mở.', prompt: 'Chọn cách phối hợp quân để đối phó trung tâm của Đen. Có hai đáp án; trước khi ăn b7, kiểm tra Tượng c8.', takeaway: 'Lợi ích của Nh3 là thêm lựa chọn bố trí quân; lựa chọn đó vẫn phải tính đúng đòn ...e5.', choices: [
      a('Nc3: đưa Mã cuối vào trận', true, 'Tăng kiểm soát d5 và e4, giữ Mã h3 linh hoạt. Sau ...e5, Trắng có thể tiếp tục phát triển hoặc đóng d5 tùy kế hoạch.', [['Nc3', 'Mã b1 phát triển, tăng kiểm soát trung tâm.'], ['e5', 'Đen tranh d4 với tốt được d6 hỗ trợ.'], ['b3', 'Trắng chuẩn bị phát triển Tượng c1.'], ['c6', 'Đen kiểm soát d5 và chuẩn bị bố trí cánh Hậu.']]),
      a('Nf4: đưa Mã h3 vào hoạt động', true, 'Cũng chơi được nếu đã tính ...e5. Trắng có thể đổi ở e5 và đổi Hậu trước khi đưa Mã đến d5, thay vì để Mã bị đuổi mất nhịp liên tục.', [['Nf4', 'Mã nhắm d5 và e6.'], ['e5', 'Đen đuổi Mã đồng thời đánh d4.'], ['dxe5', 'Trắng giải quyết căng thẳng trung tâm.'], ['dxe5', 'Đen ăn lại, tiếp tục tấn công Mã.'], ['Qxd8', 'Trắng dùng cột d để đổi Hậu trước.'], ['Rxd8', 'Đen lấy lại; Trắng còn phải đưa Mã f4 tới ô an toàn như d5.']]),
      a('Bxb7: lấy tốt trên đường chéo dài', false, 'Tượng c8 bảo vệ b7. ...Bxb7 đổi Tượng trắng lấy một tốt và còn giúp Đen phát triển; đường chéo mở không đồng nghĩa tốt cuối đường không có người giữ.', [['Bxb7', 'Tượng g2 lấy tốt b7 nhưng đi vào ô được bảo vệ.'], ['Bxb7', 'Tượng c8 lấy Tượng trắng và phát triển cùng lúc.'], ['Nf4', 'Trắng đưa Mã vào trận nhưng không bù được quân đã mất.'], ['Bc8', 'Đen có thể rút Tượng để giữ lại quân hơn.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${developed} Nc3`, title: 'Chọn thời điểm tranh d5 và e4', goal: 'plan', context: 'Trắng vừa phát triển Mã c3, còn tốt c4 kiểm soát d5. Đen đã có Vua an toàn và tốt d6 hỗ trợ e5.', prompt: 'Chọn cách tranh trung tâm bằng tốt và chuẩn bị thế quân. Có hai phương án phù hợp; đừng nhầm d5 với tiền đồn an toàn cho Mã.', takeaway: 'Một tiền đồn cho Mã cần tránh tốt đối phương; kiểm soát ô bằng quân không xóa được nước ăn của tốt.', choices: [
      a('...e5: thực hiện đòn phá đã chuẩn bị', true, 'Tốt d6 cho phép ăn lại sau dxe5. Đen tranh trung tâm đúng lúc, đồng thời chuẩn bị đối phó Nf4 bằng việc kiểm soát ô đó.', [['e5', 'Đen thách thức d4 với sự hỗ trợ của d6.'], ['dxe5', 'Trắng mở trung tâm.'], ['dxe5', 'Đen giữ cân bằng vật chất và không gian e5.'], ['Qxd8', 'Trắng đổi Hậu trên cột d.'], ['Rxd8', 'Xe đen vào cột mở.'], ['Bg5', 'Trắng phát triển Tượng, ghim Mã f6 vào Xe d8.']]),
      a('...c6: kiểm soát d5 trước', true, 'Cũng là cách bố trí có thể chơi. Đen củng cố d5, nhưng phải sẵn sàng để Trắng đẩy d5 lấy không gian trước khi chuẩn bị ...e5 tiếp.', [['c6', 'Tốt c kiểm soát d5 và b5.'], ['d5', 'Trắng lấy không gian trước khi Đen đẩy e5.'], ['Qe8', 'Hậu rời cột d, hỗ trợ kế hoạch ...e5.'], ['Nf4', 'Trắng đưa Mã vào trung tâm, gây áp lực e6.']]),
      a('...Nd5: đặt Mã ở trung tâm ngay', false, 'Tốt c4 có thể lấy Mã d5. Các quân đen không lấy lại được tốt d5 ngay; một đợt đẩy tốt tiếp theo không khôi phục được Mã đã mất.', [['Nd5', 'Mã tiến vào ô bị tốt c4 kiểm soát.'], ['cxd5', 'Trắng lấy Mã bằng tốt.'], ['e5', 'Đen tìm không gian nhưng không thu hồi được quân.'], ['dxe6', 'Tốt d5 vừa từ c4 tới thực hiện bắt tốt qua đường sau ...e5.']]),
    ] }),
  ],
  sources: [source],
} satisfies OpeningStudy;
