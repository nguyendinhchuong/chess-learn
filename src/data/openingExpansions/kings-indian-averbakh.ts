import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'kings-indian-averbakh';
const base = '1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6';
const source = { label: 'Lichess · King’s Indian Defense: Averbakh Variation, Main Line; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/e.tsv#L306' };

export default {
  id,
  intro: 'Averbakh đưa Tượng tới e2 và g5 trước khi phát triển Mã g1. Đen có thể phản công bằng ...c5–...e6, tạo cấu trúc gần Benoni và gây áp lực vào d5. Ván cờ vì thế không nhất thiết đi theo cuộc đua ...f5 của Ấn Độ cổ trung tâm đóng.',
  practicalUse: 'Dùng hệ thống này khi muốn có không gian và giữ linh hoạt cho Mã g1. Trắng phải trả lời các cuộc đổi ở d5; Đen phải nhớ Mã f6 đang bị ghim tương đối vào Hậu d8 trước khi tính các nước ăn tốt.',
  whitePlan: [
    'Giữ d5–e4 bằng quân phát triển: Nf3 chuẩn bị nhập thành ngắn, còn Qd2 phối hợp hai Tượng và để ngỏ lựa chọn cho Mã.',
    'Sau ...exd5, cân nhắc cxd5 hoặc exd5 theo cấu trúc mong muốn; kiểm tra cột e và đường chéo g7 trước khi chọn tốt ăn lại.',
    'Gặp ...h6, đưa Tượng g5 về ô an toàn rồi tính ...b5 hoặc ...f5. Không đẩy e5 chỉ vì muốn đuổi Mã khi tốt d6 có thể ăn lại.',
  ],
  blackPlan: [
    'Dùng ...c5 và ...e6 đánh chân trung tâm d4–d5; tạo hoạt động quân bằng các cuộc đổi thay vì chỉ chịu không gian của Trắng.',
    'Giải quyết ghim bằng ...h6 hỏi Tượng hoặc đổi ở d5 rồi bố trí tiếp. Mã f6 rời đi có thể để Bxd8 lấy Hậu.',
    'Chuẩn bị ...b5 hoặc ...f5 theo thế quân sau khi Trắng chọn cách ăn lại; giữ d6 và kiểm tra các đòn lên e6 trước khi mở thêm đường.',
  ],
  keyTakeaways: [
    'Tốt d5 là điểm tranh chấp cụ thể; cùng một hệ thống có thể chuyển sang cấu trúc khác sau mỗi cách ăn lại.',
    'Ghim vào Hậu không cấm Mã đi theo luật, nhưng có thể khiến một nước ăn tốt trở thành đổi Hậu bất lợi.',
    'Nf3 và Qd2 đều phát triển kế hoạch có cơ sở; đẩy e5 sớm là một quyết định thí tốt cần được tính riêng.',
  ],
  lines: [
    v('kings-indian-averbakh-accepted', 'Phản công kiểu Benoni vào d5', 'accepted', '1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5', 'Trắng lấy không gian còn Đen tấn công bằng hai tốt. Hai bên phải xử lý căng thẳng trung tâm trước khi chọn cánh tấn công.', [
      ['c5', 'Đen thách thức d4 bằng tốt c.'], ['d5', 'Trắng lấy không gian và cố định tốt c5.'], ['e6', 'Đen tiếp tục tấn công d5 từ phía kia.'], ['Nf3', 'Trắng phát triển Mã và chuẩn bị nhập thành.'], ['exd5', 'Đen đổi tốt để có cột e nửa mở.'], ['cxd5', 'Trắng giữ cặp tốt d5–e4 và có cột c nửa mở; tốt đen vẫn ở c5.'], ['h6', 'Đen hỏi Tượng đang ghim Mã f6.'], ['Bf4', 'Tượng rút nhưng tiếp tục gây sức ép lên d6.'],
    ]),
    v('kings-indian-averbakh-defense', 'Hỏi Tượng trước khi đổi trung tâm', 'defense', `${base} Nf3`, 'Đen có thể đổi thứ tự bằng cách hỏi Tượng trước. Sau đó phản công vẫn phải gắn với các điểm d5, e4 và ô của Tượng trắng.', [
      ['h6', 'Đen tấn công Tượng g5, buộc Trắng chọn ô.'], ['Bf4', 'Tượng giữ hoạt động và nhắm d6.'], ['exd5', 'Đen mở căng thẳng trung tâm.'], ['cxd5', 'Trắng giữ không gian bằng tốt d5.'], ['Nh5', 'Mã đuổi Tượng f4 sau khi ghim đã được giải quyết.'], ['Be3', 'Tượng lùi, tiếp tục giữ các ô trung tâm.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Giữ trung tâm trước sức ép hai phía', goal: 'plan', context: 'Đen đánh d5 bằng tốt e6, còn d6 có thể lấy một tốt trắng tiến lên e5. Trắng chưa phát triển Mã g1.', prompt: 'Chọn cách phối hợp quân để giữ trung tâm mà chưa thí tốt. Có hai kế hoạch phù hợp; phân biệt phát triển với đẩy e5 hy sinh tốt.', takeaway: 'Đẩy tốt tấn công Mã không luôn tạo nhịp: một tốt đối phương có thể bắt ngay tốt vừa tiến.', choices: [
      a('Nf3: phát triển và chuẩn bị nhập thành', true, 'Giữ trung tâm trong khi đưa thêm quân vào trận. Sau ...h6 và ...exd5, Trắng có thể rút Tượng rồi ăn lại bằng tốt c.', [['Nf3', 'Mã hỗ trợ e5, d4 và chuẩn bị nhập thành.'], ['h6', 'Đen hỏi Tượng g5.'], ['Bf4', 'Tượng rút, giữ sức ép lên d6.'], ['exd5', 'Đen đổi tốt e lấy tốt d5.'], ['cxd5', 'Trắng giữ không gian trung tâm.'], ['Re8', 'Đen đưa Xe vào cột e nửa mở.']]),
      a('Qd2: phối hợp trước khi chọn ô cho Mã', true, 'Cũng có cơ sở. Hậu hỗ trợ Tượng g5 và cho Trắng lựa chọn ăn lại bằng tốt e để giữ sức ép trên cột e; an toàn Vua vẫn cần được hoàn tất.', [['Qd2', 'Hậu phối hợp với Tượng g5.'], ['exd5', 'Đen yêu cầu Trắng chọn cấu trúc.'], ['exd5', 'Trắng mở cột e và giữ tốt c4.'], ['Re8', 'Đen chiếm cột e đang mở.'], ['Nf3', 'Trắng phát triển quân còn thiếu.'], ['Nbd7', 'Đen đưa Mã cuối vào trận.']]),
      a('e5: đuổi Mã bằng tốt', false, 'Không đáp ứng nhiệm vụ giữ trung tâm mà chưa thí tốt: ...dxe5 lấy được tốt vừa tiến. Trắng có thể tìm hoạt động bù lại, nhưng đây không phải một nhịp đuổi Mã miễn phí hay một nước thắng quân.', [['e5', 'Tốt e tấn công Mã f6.'], ['dxe5', 'Tốt d6 ăn tốt e5, nên Mã chưa phải rút.'], ['Qd2', 'Trắng tìm phát triển và sức ép bù tốt.'], ['exd5', 'Đen tiếp tục đánh d5.'], ['cxd5', 'Trắng giữ tốt tiến nhưng đã kém một tốt.'], ['Qd6', 'Hậu củng cố các tốt trung tâm.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} Nf3`, title: 'Đánh trung tâm trong khi Mã bị ghim', goal: 'defend', context: 'Mã f6 đang nằm giữa Tượng g5 và Hậu d8. Tốt e4 trông có thể ăn được, nhưng việc rời f6 làm thay đổi đường chéo của Tượng.', prompt: 'Chọn cách xử lý sức ép trung tâm hoặc hỏi Tượng mà giữ được vật chất. Có hai đáp án; tính Bxd8 trước mọi nước Mã f6.', takeaway: 'Khi một quân bị ghim vào Hậu, phải tính cái giá của việc mở đường chéo trước khi đếm tốt ăn được.', choices: [
      a('...exd5: giải quyết căng thẳng trung tâm', true, 'Đổi tốt không làm lộ Hậu. Đen tạo cột e nửa mở và có thể hỏi Tượng ở nước sau để tăng tự do cho Mã.', [['exd5', 'Đen đổi tốt ở điểm tranh chấp.'], ['cxd5', 'Trắng ăn lại và giữ d5–e4.'], ['h6', 'Đen buộc Tượng g5 chọn ô.'], ['Be3', 'Tượng rút, giải ghim cho Mã đen.']]),
      a('...h6: hỏi Tượng trước', true, 'Thứ tự này cũng tốt: Trắng phải giải quyết Tượng trước khi củng cố trung tâm. Đen tiếp tục ...exd5 khi đã rõ Tượng sẽ đứng ở đâu.', [['h6', 'Tốt tấn công Tượng đang ghim Mã.'], ['Bf4', 'Trắng giữ hoạt động của Tượng.'], ['exd5', 'Đen mở căng thẳng d5.'], ['cxd5', 'Trắng chọn cấu trúc tốt d5–e4.']]),
      a('...Nxe4: lấy tốt trung tâm', false, 'Mã rời f6 làm lộ Hậu d8. Đen có các nước trung gian lên c3 nhưng vẫn phải đổi Hậu lấy lượng quân không đủ; ăn một tốt không bù được tổn thất đó.', [['Nxe4', 'Mã ăn tốt nhưng bỏ đường chéo tới Hậu.'], ['Bxd8', 'Tượng lấy Hậu d8.'], ['Bxc3+', 'Đen dùng Tượng g7 ăn Mã c3 kèm chiếu.'], ['bxc3', 'Trắng ăn lại Tượng.'], ['Rxd8', 'Xe thu lại Tượng trắng: Đen mất Hậu và Tượng, còn Trắng mất Tượng, Mã và tốt e.']]),
    ] }),
  ],
  sources: [source],
} satisfies OpeningStudy;
