import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'stafford-gambit';
const base = '1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6';
const accepted = `${base} 4.Nxc6 dxc6 5.d3 Bc5`;
const source = SOURCES.stafford;
export const stafford: OpeningStudy = {
  id,
  intro: 'Stafford là nhánh của Petrov trong đó Đen cho Trắng giữ tốt e5 để đổi lấy phát triển nhanh. Sau Nxc6 dxc6, Tượng f8 ra c5 dễ dàng và Tượng c8 cũng có đường hoạt động. Đen thường phối hợp sức ép lên f2 với Mã f6 và Hậu.',
  practicalUse: 'Có nhiều bẫy hữu ích để luyện phòng thủ và tính toán trong cờ nhanh, nhưng đánh giá khách quan thuận lợi cho Trắng nếu tránh sai lầm. Đen không nên kỳ vọng đối thủ tự đi Bg5; Trắng cần học cả cách giữ tốt bằng phát triển lẫn cách từ chối bằng Nf3.',
  whitePlan: [
    'Sau khi nhận tốt, d3 giữ e4 và mở đường Tượng c1. Tiếp tục Be2 hoặc một cách bảo vệ f2 đã tính kỹ trước khi đưa Vua tới nơi an toàn.',
    'Đừng mặc định Bg5 ghim được Mã f6. Nếu Mã rời f6 với đe dọa mạnh, Hậu d8 có thể nhìn thẳng Tượng g5 qua e7 và f6.',
    'Có thể rút Nf3 ở nước 4 để từ chối: Đen lấy lại e4 và trận đấu chuyển sang phát triển với vật chất cân bằng. Không cần cố thắng tốt nếu chưa quen thế bẫy.',
  ],
  blackPlan: [
    'Dùng ...Bc5 nhắm f2, phối hợp Mã và Hậu; mọi đòn ...Nxe4 hoặc ...Bxf2+ cần được tính theo quân đang đứng trên bàn.',
    'Khi Trắng chọn Bg5 quá sớm, kiểm tra việc Mã f6 rời đi có mở đường Hậu d8 tới g5 hay không. Nước chiếu vào f2 có thể tạo thêm nhịp.',
    'Gặp Trắng phát triển chính xác, tiếp tục phát triển và tìm hoạt động thực tế; không thí thêm chỉ vì đã chọn gambit. Nếu Trắng từ chối, nhận lại tốt và chơi trung tâm bằng ...d5.',
  ],
  keyTakeaways: ['Mã f6 không bị ghim tuyệt đối khi Tượng g5 nhắm Hậu d8.', 'Sức ép f2 cần sự phối hợp; một nước phát triển chính xác có thể làm bẫy mất tác dụng.', 'Từ chối Stafford dẫn sang một ván cờ khác, nơi ...Nxf2 có thể chỉ là mất Mã.'],
  lines: [
    v('stafford-accepted', 'Nhận tốt: hiểu đường phát triển của Đen', 'accepted', base, 'Trắng hơn tốt nhưng cần tôn trọng nhịp phát triển của Đen. Be2 giải quyết một phần áp lực bằng cách sẵn sàng đổi Mã khi ...Ng4 xuất hiện.', [
      ['Nxc6', 'Trắng đổi Mã e5 lấy Mã c6.'], ['dxc6', 'Tốt d7 ăn lại, mở đường Tượng c8 và cột d cho Hậu.'], ['d3', 'Trắng bảo vệ e4, mở đường Tượng c1.'], ['Bc5', 'Đen gây sức ép lên f2.'], ['Be2', 'Tượng phát triển, chuẩn bị đối phó ...Ng4 và nhập thành khi an toàn.'], ['Ng4', 'Mã cùng Tượng tăng áp lực lên f2.'], ['Bxg4', 'Trắng dùng Tượng lấy Mã trước khi đòn tấn công hình thành.'], ['Qh4', 'Đen tấn công Tượng g4 và tiếp tục nhìn f2.'],
    ]),
    v('stafford-defense', 'Trắng chống sức ép ở f2', 'defense', accepted, 'Trắng không cần tìm một đòn phản công ngoạn mục. Phát triển, đổi quân tấn công và bảo vệ f2 có thể dẫn tới đổi Hậu với một thế thuận lợi.', [
      ['Be2', 'Tượng ra e2 để sẵn sàng đổi Mã g4.'], ['Ng4', 'Đen tăng sức ép lên f2.'], ['Bxg4', 'Trắng loại Mã tấn công.'], ['Qh4', 'Hậu đánh Tượng g4 và f2.'], ['Qf3', 'Hậu bảo vệ cả Tượng g4 lẫn tốt f2.'], ['Bxg4', 'Tượng c8 ăn Tượng g4 trên đường chéo đã mở.'], ['Qg3', 'Trắng đề nghị đổi Hậu, tiếp tục bảo vệ f2.'], ['Qxg3', 'Đen đổi Hậu; Trắng sẽ ăn lại bằng tốt h.'],
    ]),
    v('stafford-sideline', 'Nf3: trả tốt và chơi trung tâm', 'sideline', `${base} 4.Nf3 Nxe4 5.Nc3`, 'Vật chất đã cân bằng, nên Đen không cần tìm đòn thí vào f2. ...d5 củng cố Mã e4 và cho hai bên một thế phát triển bình thường.', [
      ['d5', 'Tốt d7 tiến hai ô để bảo vệ Mã e4.'], ['Qe2', 'Hậu trắng tăng sức ép lên Mã e4.'], ['Be7', 'Đen phát triển Tượng, chuẩn bị nhập thành.'], ['Nxe4', 'Mã c3 đổi Mã e4.'], ['dxe4', 'Đen ăn lại bằng tốt trung tâm.'], ['Qxe4', 'Trắng lấy tốt e4 và tạm hơn một tốt.'], ['O-O', 'Đen ưu tiên an toàn Vua và hoạt động quân.'], ['Bb5', 'Trắng phát triển Tượng, gây sức ép lên Mã c6.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'stafford-punish', scenario: 'punish', setup: `${accepted} 6.Bg5`, title: 'Mã f6 có thật sự bị ghim?', goal: 'calculate', context: 'Trắng vừa đặt Tượng ở g5. Tượng c5 của Đen nhìn f2, và đường d8–e7–f6–g5 chỉ bị Mã f6 chắn.', prompt: 'Tìm cách khai thác Tượng g5 và Vua trắng chưa nhập thành để giành ưu thế rõ rệt. Có hai đòn phù hợp.', takeaway: 'Ghim vào Hậu là ghim tương đối: quân vẫn có thể đi nếu tạo đe dọa mạnh hơn.', choices: [
      a('...Nxe4: mở đường Hậu tới g5', true, 'Mã rời f6 không bị cấm. Đen vừa lấy tốt e4 vừa mở đường Hậu d8 tới Tượng g5; các nước chiếu ở f2 tạo thêm nhịp để khai thác.', [['Nxe4', 'Mã lấy tốt và mở đường chéo của Hậu.'], ['Qe2', 'Trắng thêm quân đánh Mã e4.'], ['Bxf2+', 'Tượng lấy f2 bằng chiếu.'], ['Kd1', 'Vua rời đường chiếu.'], ['Qxg5', 'Hậu lấy Tượng g5 qua e7 và f6.'], ['Qxe4+', 'Trắng lấy Mã nhưng không xóa được lợi thế vật chất của Đen.']]),
      a('...Bxf2+: kéo Vua ra trước', true, 'Cũng giành ưu thế: sau Kxf2, ...Nxe4+ có chiếu nên Đen lấy thêm nhịp, rồi Mã có thể lấy Tượng g5.', [['Bxf2+', 'Tượng lấy f2 với chiếu.'], ['Kxf2', 'Vua nhận Tượng và mất quyền nhập thành.'], ['Nxe4+', 'Mã lấy e4 với chiếu lên Vua f2.'], ['Ke1', 'Vua quay về.'], ['Nxg5', 'Mã lấy Tượng g5, thu hồi quân đã thí.'], ['Nc3', 'Trắng phát triển nhưng đã chịu thiệt vật chất và an toàn Vua.']]),
      a('...Qd4: đưa Hậu áp sát', false, 'Qd4 vẫn tạo áp lực và có thể chơi được, nhưng không tận dụng tốt bằng hai đòn cụ thể còn lại. Trắng kịp rút Tượng, nên Đen bỏ cơ hội giành ưu thế lớn.', [['Qd4', 'Hậu cùng Tượng nhắm f2.'], ['Bh4', 'Trắng rút Tượng khỏi đường Hậu d8.'], ['Qxb2', 'Đen lấy tốt cánh Hậu.'], ['Nd2', 'Trắng tiếp tục phát triển để đối phó Hậu đang đi xa.']]),
    ] }),
    ex(id, source, { slug: 'stafford-defend', scenario: 'defend', setup: accepted, title: 'Trắng giữ tốt mà không mắc bẫy', goal: 'defend', context: 'Đen đã đưa Tượng tới c5 để gây sức ép lên f2. Trắng cần phát triển mà vẫn kiểm soát các đòn chiến thuật.', prompt: 'Chọn cách giữ thế thuận lợi trước áp lực lên f2. Có hai phương án đáp ứng yêu cầu.', takeaway: 'Chống gambit bằng một nước cụ thể bảo vệ và phát triển, không bằng cảm giác rằng đối thủ đã mất tốt.', choices: [
      a('Be2: phát triển có phương án đổi quân', true, 'Tượng e2 sẵn sàng lấy Mã nếu ...Ng4. Sau ...Qh4, Qf3 bảo vệ cả Tượng và f2, giúp Trắng giữ thế thuận lợi.', [['Be2', 'Tượng phát triển, nhắm ô g4.'], ['Ng4', 'Đen dồn sức ép lên f2.'], ['Bxg4', 'Trắng loại Mã.'], ['Qh4', 'Hậu đánh Tượng và f2.'], ['Qf3', 'Hậu bảo vệ cả hai mục tiêu.'], ['Bxg4', 'Đen đổi Tượng; Trắng có thể tìm đổi Hậu bằng Qg3.']]),
      a('Qf3: bảo vệ f2 trực tiếp', true, 'Qf3 cũng giữ ưu thế cho Trắng. Hậu có thể bị ...Bg4 đuổi, nên cần chọn ô rút vẫn bảo vệ các điểm trọng yếu và phát triển quân sau đó.', [['Qf3', 'Hậu bảo vệ f2 và e4.'], ['Bg4', 'Tượng c8 ra với nhịp tấn công Hậu.'], ['Qf4', 'Hậu rút, tiếp tục bảo vệ f2 theo cột f.'], ['Qe7', 'Đen đưa Hậu vào trung tâm để phối hợp.']]),
      a('Bg5: ghim Mã để ngăn tấn công', false, 'Tượng g5 không ngăn được ...Nxe4. Mã có thể rời f6 và mở đường cho Hậu lấy Tượng; Trắng đang tự tạo mục tiêu chiến thuật.', [['Bg5', 'Tượng ghim tương đối Mã vào Hậu.'], ['Nxe4', 'Mã lấy tốt và mở đường Hậu d8–g5.'], ['Qe2', 'Trắng tấn công Mã e4.'], ['Qxg5', 'Hậu lấy Tượng, chuyển lợi thế sang Đen.']]),
    ] }),
    ex(id, source, { slug: 'stafford-sideline', scenario: 'sideline', setup: `${base} 4.Nf3 Nxe4 5.Nc3`, title: 'Trắng đã từ chối Stafford', goal: 'plan', context: 'Trắng rút Mã về f3, Đen lấy lại e4. Mã c3 giờ đang đánh Mã e4; vật chất cân bằng.', prompt: 'Chọn cách giữ thế chơi được bằng đổi Mã hoặc củng cố trung tâm. Tránh áp dụng đòn thí f2 ngoài điều kiện phù hợp.', takeaway: 'Một mô-típ đúng trong nhánh nhận gambit có thể sai hoàn toàn khi cấu trúc quân đã đổi.', choices: [
      a('...Nxc3: đổi Mã đang bị đánh', true, 'Đổi đôi Mã là cách đơn giản. Sau dxc3, Đen phát triển Tượng và tổ chức trung tâm; không cần thí quân để tìm bẫy.', [['Nxc3', 'Đen đổi Mã e4 lấy Mã c3.'], ['dxc3', 'Trắng ăn lại, mở đường Tượng c1.'], ['Be7', 'Đen chuẩn bị nhập thành.'], ['Be3', 'Trắng phát triển Tượng.']]),
      a('...d5: bảo vệ Mã bằng tốt', true, 'Cách chủ động cũng tốt: ...d5 giữ Mã e4 và mở đường Tượng c8. Đen có một thế cân bằng để tiếp tục phát triển.', [['d5', 'Tốt trung tâm bảo vệ Mã e4.'], ['Qe2', 'Trắng tăng sức ép lên Mã.'], ['Be7', 'Đen phát triển Tượng.'], ['Nxe4', 'Trắng chọn đổi Mã.'], ['dxe4', 'Đen ăn lại bằng tốt.'], ['Qxe4', 'Trắng lấy tốt, còn Đen có thể nhập thành ngay.']]),
      a('...Nxf2: chĩa Hậu và Xe', false, 'Mã f2 đúng là tấn công Hậu d1 và Xe h1, nhưng Qe2+ tạo chiếu trước khi Mã kịp lấy Xe. Sau khi Đen đáp chiếu, Qxf2 thu hồi Mã.', [['Nxf2', 'Mã chĩa Hậu d1 và Xe h1 nhưng không có chiếu.'], ['Qe2+', 'Trắng chuyển Hậu với chiếu, giữ nhịp để ăn Mã.'], ['Be7', 'Đen phải chặn đường chiếu.'], ['Qxf2', 'Hậu lấy Mã; đòn chĩa đã thất bại.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
