import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, NOMENCLATURE } from '../openingStudies/helpers';

const id = 'ruy-lopez-schliemann';
const base = '1.e4 e5 2.Nf3 Nc6 3.Bb5 f5 4.Nc3 fxe4 5.Nxe4 d5';
const sharp = `${base} 6.Nxe5 dxe4 7.Nxc6 Qg5`;
const source = { label: 'Lichess · Ruy Lopez: Schliemann Defense, Classical Variation; biến huấn luyện phân tích', url: 'https://github.com/lichess-org/chess-openings/blob/master/c.tsv#L1044' };

export default {
  id,
  intro: 'Schliemann–Jaenisch dùng 3...f5 để thách thức e4 ngay trong khai cuộc Tây Ban Nha. Sau ...d5 và các lần đổi Mã, bàn cờ có thể mở rất nhanh: Hậu đen ở g5 vừa nhìn g2 vừa nhắm Tượng b5. Giá trị của mỗi nước phụ thuộc các đòn chiếu và quân đang bị tấn công.',
  practicalUse: 'Dùng để luyện tính toán trong thế phát triển chưa hoàn tất. Với Trắng, nhập thành không phải lúc nào cũng là nước phòng thủ đủ; với Đen, một tốt ở g2 không đáng lấy nếu cho phép Hậu trắng chiếu vào h5.',
  whitePlan: [
    'Phát triển Nc3 và kiểm tra ...d5 trước khi ăn thêm tốt. Ở nhánh sắc bén, theo dõi cả Tượng b5 và tốt g2.',
    'Sau ...Qg5, Qe2 bảo vệ Tượng b5 qua đường chéo e2–d3–c4–b5; Nd4+ là một cách khác dùng chiếu mở để tranh nhịp.',
    'Chỉ nhập thành sau khi xử lý quân đang bị đánh. An toàn Vua không bù cho việc bỏ Tượng b5 không được bảo vệ.',
  ],
  blackPlan: [
    'Dùng ...f5 và ...d5 tạo áp lực trung tâm, nhưng tính chính xác thứ tự đổi quân vì Vua e8 còn ở giữa bàn.',
    'Sau Qe2, phát triển ...Nf6 để kiểm soát h5 và đưa thêm quân vào cuộc; đừng chỉ đếm số tốt có thể ăn.',
    'Trước ...Qxg2, kiểm tra Qh5+ và các đòn chiếu tiếp theo. Khi Trắng dùng Nd4+ mở đường Tượng b5, chặn chiếu hoặc dời Vua trước khi tiếp tục tấn công.',
  ],
  keyTakeaways: ['Hậu g5 đồng thời đe dọa g2 và Tượng b5.', 'Một nước chiếu mở có thể thay đổi thứ tự ưu tiên của cả hai bên.', 'Phát triển ...Nf6 có nhiệm vụ phòng thủ cụ thể: kiểm soát h5.'],
  lines: [
    v(`${id}-accepted`, 'Nhánh đổi Mã và Hậu g5', 'accepted', base, 'Trắng nhận thách thức bằng tính toán cụ thể. Hậu g5 tạo sức ép nên Trắng cần một nước vừa phối hợp quân vừa bảo vệ mục tiêu.', [
      ['Nxe5', 'Mã f3 lấy tốt e5.'], ['dxe4', 'Tốt d5 lấy Mã e4.'], ['Nxc6', 'Mã e5 lấy Mã c6 và tấn công Hậu d8.'], ['Qg5', 'Hậu rời d8, nhắm g2 và Tượng b5.'], ['Qe2', 'Hậu trắng bảo vệ Tượng b5 trên đường chéo.'], ['Nf6', 'Mã phát triển và kiểm soát h5.'],
    ]),
    v(`${id}-defense`, 'Dùng chiếu mở để giải quyết sức ép', 'defense', sharp, 'Nd4+ mở đường Tượng b5 chiếu Vua e8. Sau ...c6, Trắng có thời gian rút Tượng; đây là phương án thực tế khác Qe2.', [
      ['Nd4+', 'Mã rời c6, mở đường Tượng b5 chiếu Vua.'], ['c6', 'Đen chặn đường chiếu và tấn công Tượng b5.'], ['Bf1', 'Tượng về nơi an toàn và bảo vệ g2.'], ['Qg6', 'Hậu đổi vị trí, tiếp tục phối hợp với tốt e4.'], ['d3', 'Trắng thách thức tốt e4 và mở Tượng c1.'], ['Nf6', 'Đen phát triển Mã, chuẩn bị đưa Vua tới nơi an toàn.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: sharp, title: 'Giải quyết hai mục tiêu của Hậu g5', goal: 'defend', context: 'Hậu đen vừa tới g5. Tượng b5 chưa được bảo vệ; g2 cũng đang bị nhắm tới. Mã c6 hiện chắn đường chiếu của Tượng tới e8.', prompt: 'Chọn cách giữ thế chơi tốt trước sức ép của Hậu. Có hai phương án đáp ứng yêu cầu.', takeaway: 'Trước một nước tự nhiên như nhập thành, kiểm tra mọi quân đang bị đối thủ tấn công.', choices: [
      a('Qe2: bảo vệ Tượng và phối hợp quân', true, 'Qe2 nối Hậu với Tượng b5. Đen cần phát triển cẩn thận; nếu lấy g2 ngay thì Qh5+ tạo đòn tấn công mạnh vào Vua e8.', [['Qe2', 'Hậu bảo vệ Tượng b5 qua d3 và c4.'], ['Nf6', 'Đen ngăn Qh5+ bằng cách kiểm soát h5.'], ['O-O', 'Trắng có thể nhập thành khi Tượng đã được bảo vệ.'], ['a6', 'Đen hỏi Tượng b5 sẽ rút về đâu.']]),
      a('Nd4+: tranh nhịp bằng chiếu mở', true, 'Nd4+ là lựa chọn có cơ sở. Khi ...c6 chặn chiếu và đánh Tượng, Bf1 vừa cứu Tượng vừa bảo vệ g2.', [['Nd4+', 'Mã mở đường Tượng b5 chiếu Vua.'], ['c6', 'Đen chặn chiếu bằng tốt.'], ['Bf1', 'Tượng rút và bảo vệ g2.'], ['Qg6', 'Đen bố trí lại Hậu.']]),
      a('O-O: nhập thành ngay để tránh rắc rối', false, 'Nhập thành bỏ qua việc Tượng b5 đang bị Hậu g5 đánh theo hàng ngang. ...Qxb5 lấy Tượng mà Trắng không có cách thu hồi quân đủ bù đắp.', [['O-O', 'Vua rời trung tâm nhưng Tượng vẫn không được bảo vệ.'], ['Qxb5', 'Hậu lấy Tượng b5.'], ['Nd4', 'Trắng rút Mã về trung tâm.'], ['Qd5', 'Hậu giữ vị trí tích cực với lợi thế vật chất.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${sharp} 8.Qe2`, title: 'G2 có thật sự là tốt miễn phí?', goal: 'defend', context: 'Hậu trắng ở e2 bảo vệ Tượng b5 và có thể tới h5 để chiếu. Đen còn Mã g8 chưa phát triển và Vua vẫn ở e8.', prompt: 'Chọn cách giảm nguy cơ tấn công Vua và giữ thế chống đỡ tốt nhất trong ba phương án.', takeaway: 'Một nước phát triển đúng lúc có thể quan trọng hơn ăn tốt hoặc thu hồi quân ngay.', choices: [
      a('...Nf6: phát triển và kiểm soát h5', true, 'Nf6 xử lý đòn Qh5+ đồng thời đưa quân vào cuộc. Trắng vẫn có sức ép, nhưng Đen giữ được khả năng phòng thủ và phản công.', [['Nf6', 'Mã kiểm soát h5 và phát triển với nhiệm vụ cụ thể.'], ['O-O', 'Trắng đưa Vua vào nơi an toàn.'], ['a6', 'Đen tấn công Tượng b5.'], ['Ba4', 'Tượng giữ đường chéo, tránh bị đổi ngay.']]),
      a('...Qxg2: lấy tốt và đe dọa Xe', false, 'Bỏ qua Qh5+ khiến Vua đen phải đối phó một chuỗi chiếu mạnh. Mối đe dọa vào Xe h1 không đủ để bù việc Vua bị kéo ra khi quân chưa phát triển.', [['Qxg2', 'Hậu lấy tốt và nhìn Xe h1.'], ['Qh5+', 'Trắng chiếu trên đường chéo h5–e8.'], ['Kd7', 'Vua rời e8.'], ['Qf7+', 'Hậu tiếp tục chiếu, phối hợp với Tượng và Mã.']]),
      a('...bxc6: thu hồi Mã trước', false, 'Ăn Mã mở đường Tượng b5 tới c6 với chiếu. Sau đó Tượng có thể lấy Xe a8; Đen chịu thiệt lớn hơn phương án phát triển Mã.', [['bxc6', 'Tốt b7 lấy Mã nhưng mở đường chéo của Tượng.'], ['Bxc6+', 'Tượng lấy tốt bằng chiếu.'], ['Kd8', 'Vua rời đường chiếu.'], ['Bxa8', 'Tượng lấy Xe a8.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
} satisfies OpeningStudy;
