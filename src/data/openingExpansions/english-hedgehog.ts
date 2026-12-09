import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'english-hedgehog';
const base = '1.c4 e6 2.Nf3 c5 3.Nc3 Nf6 4.g3 b6 5.Bg2 Bb7 6.O-O Be7 7.d4 cxd4 8.Qxd4 d6 9.Rd1 a6 10.b3 Nbd7';
const source = { label: 'Lichess · English Opening: Symmetrical, Hedgehog, Flexible Formation; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/a.tsv#L458' };

export default {
  id,
  intro: 'Hedgehog bố trí các tốt đen ở a6, b6, d6 và e6, nhường không gian nhưng giữ khả năng phá bằng ...b5 hoặc ...d5. Trắng có quân chủ động và Xe d1 đứng sau Hậu d4 để chuẩn bị gây sức ép lên d6; nhiệm vụ là tăng sức ép mà không bỏ sót phản công trung tâm.',
  practicalUse: 'Một bài học về thời điểm: bên có không gian cần hoàn tất phối hợp trước khi xâm nhập, còn bên chật hơn không nên đẩy tốt chỉ để thoát cảm giác bị ép. D6 là mục tiêu lâu dài nhưng được Tượng e7 bảo vệ ngay lúc này.',
  whitePlan: [
    'Phát triển Tượng c1 bằng Bb2 để tác động trung tâm hoặc Ba3 để tăng áp lực d6; phối hợp với Xe d1 trước khi đổi quân.',
    'Chuẩn bị e4 và bố trí Hậu, Xe trên các cột trung tâm. Sau ...Nc5, kiểm tra sức ép lên e4 và khả năng Đen đổi bớt quân để giảm không gian chật.',
    'Luôn tính ...b5 và ...d5 trước khi tiến quân cánh Hậu. Không dùng Hậu ăn d6 khi Tượng e7 có thể lấy lại; có mục tiêu không có nghĩa đã đủ sức lấy mục tiêu.',
  ],
  blackPlan: [
    'Nhập thành để bảo vệ Vua, rồi dùng ...Qc7 để nối Xe và chọn ...Rac8 hoặc ...Re8 theo cấu trúc; phối hợp quân sau hàng tốt trước khi phá thế.',
    'Giữ d6 bằng Tượng e7 và quân hỗ trợ. Sau Ba3, cân nhắc ...Nc5 để chặn đường Tượng tới d6 và tăng kiểm soát e4.',
    'Chỉ đẩy ...b5 hoặc ...d5 sau khi tính các cuộc đổi. Nếu ...b5 cxb5 mà chưa thể lấy lại thuận lợi, phải hiểu đó là thí tốt để đổi lấy hoạt động, không phải phá thế miễn phí.',
  ],
  keyTakeaways: [
    'Không gian hơn cho Trắng nhiều lựa chọn bố trí, nhưng các đòn phá của Đen vẫn là mối đe dọa thực tế.',
    'Tốt yếu có thể được phòng thủ chiến thuật: d6 vẫn nằm trong tầm bảo vệ của Tượng e7.',
    'Một đợt ...b5 cần được đánh giá theo quân hỗ trợ và an toàn Vua; hình dáng Hedgehog không tự bảo đảm nó đúng lúc.',
  ],
  lines: [
    v('english-hedgehog-accepted', 'Dựng hàng tốt Con nhím', 'accepted', '1.c4 e6 2.Nf3 c5 3.Nc3 Nf6 4.g3 b6 5.Bg2 Bb7 6.O-O Be7', 'Trắng mở cột d để gây áp lực; Đen chọn đội hình gọn sau hàng tốt. Cả hai cần phát triển tiếp trước khi quyết định đẩy tốt.', [
      ['d4', 'Trắng tranh trung tâm trực tiếp.'], ['cxd4', 'Đen đổi tốt c lấy tốt d.'], ['Qxd4', 'Hậu ăn lại và chiếm vị trí trung tâm.'], ['d6', 'Đen dựng chân trung tâm, giữ e5 và chuẩn bị bố trí quân phía sau.'], ['Rd1', 'Xe xếp sau Hậu d4 trên cột d nửa mở, chuẩn bị gây sức ép lên d6.'], ['a6', 'Đen giữ b5 và chuẩn bị một đợt ...b5 trong tương lai.'], ['b3', 'Trắng chuẩn bị phát triển Tượng c1.'], ['Nbd7', 'Mã b8 vào đội hình, hỗ trợ e5 và c5.'], ['Bb2', 'Tượng trắng tăng tác động lên trung tâm.'], ['O-O', 'Đen đưa Vua an toàn; Hậu d8 còn chắn giữa hai Xe.'],
    ]),
    v('english-hedgehog-defense', 'Đối phó áp lực trực tiếp lên d6', 'defense', `${base} Ba3`, 'Ba3 đưa thêm Tượng nhắm d6. ...Nc5 chặn đường Tượng a3 tới d6 và tăng kiểm soát e4, giúp Đen có thời gian hoàn tất an toàn Vua.', [
      ['Nc5', 'Mã d7 tiến lên c5, chặn đường chéo a3–d6 và kiểm soát e4.'], ['Qe3', 'Trắng rút Hậu, vẫn giữ phối hợp trung tâm.'], ['O-O', 'Đen hoàn tất an toàn Vua.'], ['Rac1', 'Trắng đưa Xe còn lại vào cột c.'], ['Qc7', 'Hậu đen phối hợp với Mã c5 và tốt d6.'], ['Nd4', 'Trắng cải thiện Mã, tăng kiểm soát các ô trung tâm.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Tăng áp lực mà chưa xâm nhập', goal: 'plan', context: 'Trắng có không gian và Xe d1 đứng sau Hậu d4 để chuẩn bị đánh d6, nhưng Tượng c1 còn chưa phát triển. Tốt d6 được Tượng e7 giữ, còn ...Nc5 có thể chặn đường Tượng nếu nó ra a3.', prompt: 'Chọn cách phát triển Tượng để tăng sức ép trung tâm mà giữ được vật chất. Có hai bố trí phù hợp; d6 chưa phải tốt có thể ăn bằng Hậu.', takeaway: 'Tăng số quân gây sức ép trước khi xâm nhập; phân biệt một điểm yếu lâu dài với mục tiêu đang bỏ rơi.', choices: [
      a('Bb2: phát triển trên đường chéo dài', true, 'Tượng tham gia kiểm soát trung tâm và để Trắng chuẩn bị e4. Đen vẫn có thể bố trí ...Qc7, nên Trắng phải tiếp tục kiểm tra các đòn phá.', [['Bb2', 'Tượng c1 vào đường chéo hướng e5.'], ['O-O', 'Đen hoàn tất an toàn Vua.'], ['e4', 'Trắng tăng không gian khi quân đã phối hợp.'], ['Qc7', 'Đen bố trí Hậu và chuẩn bị các Xe.']]),
      a('Ba3: tăng áp lực d6', true, 'Cũng hợp lý: Tượng trực tiếp nhắm d6. Sau ...Nc5 chặn đường Tượng, Trắng có thể điều chỉnh Hậu và tiếp tục phối hợp thay vì cố lấy tốt bằng mọi giá.', [['Ba3', 'Tượng nhắm d6 qua b4 và c5.'], ['Nc5', 'Đen chặn đường chéo a3–d6 và kiểm soát e4.'], ['Qe3', 'Hậu rút nhưng vẫn giữ thế phối hợp.'], ['O-O', 'Đen đưa Vua an toàn.']]),
      a('Qxd6: thu hoạch tốt yếu ngay', false, 'Tượng e7 bảo vệ d6. Sau ...Bxd6 Rxd6, Trắng đã đổi Hậu lấy Tượng và tốt; việc Xe ăn lại không khôi phục cân bằng vật chất.', [['Qxd6', 'Hậu ăn tốt đang được Tượng e7 giữ.'], ['Bxd6', 'Tượng lấy Hậu.'], ['Rxd6', 'Xe thu lại Tượng, nhưng tổn thất vật chất vẫn lớn.'], ['Qc7', 'Đen phát triển Hậu và có thể tiếp tục gây sức ép lên Xe d6.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} Bb2`, title: 'Đã tới lúc phá bằng ...b5 chưa?', goal: 'defend', context: 'Trắng vừa hoàn tất hai Tượng. Đen còn Vua ở e8 và Hậu d8 đang chắn giữa hai Xe; ...b5 sẽ bị tốt c4 ăn, nên cần tính có thể lấy lại hay phải thí tốt.', prompt: 'Chọn cách hoàn tất phối hợp để chuẩn bị đòn phá, chưa chủ động thí tốt. Có hai đáp án; so sánh nhập thành hoặc bố trí Hậu với ...b5 ngay.', takeaway: 'Hedgehog cần đòn phá đúng lúc; giữ đội hình thêm một nhịp để phối hợp có thể tốt hơn một đợt phá phải thí tốt.', choices: [
      a('...O-O: bảo vệ Vua trước', true, 'Vua an toàn; sau ...Qc7 hai Xe mới được nối với nhau. Đen chuẩn bị đòn phá trong điều kiện tốt hơn, đồng thời vẫn cần theo dõi e4 tăng không gian của Trắng.', [['O-O', 'Đen đưa Vua an toàn; Hậu d8 còn chắn giữa hai Xe.'], ['e4', 'Trắng tăng không gian trung tâm.'], ['Qc7', 'Hậu rời d8, nối hai Xe, hỗ trợ d6 và chuẩn bị Xe vào cột c.'], ['Qe3', 'Trắng đưa Hậu về e3, hỗ trợ e4 và giữ phối hợp trung tâm.']]),
      a('...Qc7: bố trí Hậu và chuẩn bị Xe', true, 'Cũng phù hợp: Hậu tăng phối hợp ở trung tâm, rồi Đen sớm nhập thành. Nước này giữ căng thẳng mà chưa phải trả tốt để tìm hoạt động.', [['Qc7', 'Hậu hỗ trợ các điểm c5 và d6.'], ['e4', 'Trắng lấy thêm không gian.'], ['O-O', 'Đen hoàn tất an toàn Vua.'], ['Qe3', 'Trắng điều chỉnh Hậu để hỗ trợ tốt e4.']]),
      a('...b5: phá thế ngay', false, 'Đây là một quyết định thí tốt sau cxb5, không đáp ứng mục tiêu chuẩn bị mà giữ vật chất. Đen có thể tìm bù bằng nhập thành và ...d5, nhưng chưa đủ cơ sở để coi ...b5 là một đợt phá thuận lợi chỉ vì đã có đội hình Con nhím.', [['b5', 'Đen đẩy tốt khi Xe và Vua chưa sẵn sàng.'], ['cxb5', 'Trắng lấy tốt; Đen phải tìm hoạt động bù lại.'], ['O-O', 'Đen ưu tiên an toàn Vua thay vì lấy lại ngay.'], ['Qe3', 'Trắng rút Hậu, giữ tốt hơn.'], ['d5', 'Đen mở trung tâm để tìm bù cho tốt thí.'], ['a4', 'Trắng củng cố tốt b5 trước áp lực cánh Hậu.']]),
    ] }),
  ],
  sources: [source],
} satisfies OpeningStudy;
