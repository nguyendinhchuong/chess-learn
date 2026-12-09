import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'martian-gambit';
const base = '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng5 Bg6 6.N1f3';
const accepted = `${base} h6 7.Ne6 fxe6 8.Ne5`;
const source = SOURCES.martian;
export const martian: OpeningStudy = {
  id,
  intro: 'Martian dùng Ne6 để tấn công Hậu d8 và cho tốt f7 ăn Mã. Sau ...fxe6, Ne5 đưa Mã còn lại vào trung tâm, đánh Tượng g6 và khai thác các ô sáng quanh Vua. Điểm khác Alien là Vua đen chưa bị kéo ra ngoài: Trắng phải tạo được đường vào, không thể chỉ trông chờ quyền nhập thành biến mất.',
  practicalUse: 'Đây là lựa chọn rủi ro, có giá trị luyện tính toán và thứ tự nước trong cờ nhanh. Phòng thủ chính xác giúp Đen giữ ưu thế; không nên trình bày Ne6 như một đòn thí đã được chứng minh là tốt. Những thắng lợi đẹp thường bắt đầu từ một quyết định sai tiếp theo của Đen.',
  whitePlan: ['Ne5 phải đi cùng phát triển Tượng: Bc4 nhắm e6, Bd3 gây sức ép lên Tượng g6 và chỉ nhìn tới h7 khi đường chéo đã thông; chọn theo vị trí Tượng đen.', 'Trước g4 hoặc h4, kiểm tra đường Hậu d1–h5 và khả năng nhập thành của mình. Đẩy tốt có thể tự chặn đường tấn công.', 'Nếu Đen rút Tượng đúng và củng cố bằng ...g5, ưu tiên đưa đủ quân vào rồi tính cách thu hồi vật chất; đừng để ...Nxe5 phá quân tấn công chủ lực.'],
  blackPlan: ['Sau Ne5, cứu Tượng g6 đồng thời giữ các ô sáng: ...Bf5 là phương án chắc, ...Be4 cũng đáng xét.', 'Không rút ...Bh5 theo thói quen: Hậu d1 có thể ăn trên h5 với chiếu. Hãy kiểm tra đường chéo đã mở sau khi Mã f3 đi e5.', 'Khi Vua còn ở e8, phát triển Mã và Tượng f8 có tính toán; chủ động trả bớt vật chất nếu đổi được Hậu và giảm áp lực.'],
  keyTakeaways: ['Nước Mã rời f3 vừa tạo đe dọa mới vừa mở đường cho Hậu d1.', 'Ô rút Tượng phải được kiểm tra chiến thuật; “lùi quân” không tự động an toàn.', 'Nếu Đen chọn ...Nf6 thay cho ...h6, có thể chơi Ne5 hoặc Bd3 mà không cần thí quân.'],
  lines: [
    v('martian-accepted', 'Nhận Mã và tranh các ô sáng', 'accepted', `${base} h6`, 'Đây là cơ chế của gambit, không phải chứng minh Trắng đủ bù quân. Sau ...Bf5, Trắng cần phát triển tiếp và chú ý Vua mình.', [
      ['Ne6', 'Mã tấn công Hậu d8 và mời tốt f7 ăn.'], ['fxe6', 'Đen nhận quân, đổi cấu trúc tốt quanh Vua.'], ['Ne5', 'Mã còn lại đánh Tượng g6 và mở đường Hậu d1–h5.'], ['Bf5', 'Tượng giữ vai trò bảo vệ các ô sáng.'], ['g4', 'Trắng đuổi Tượng nhưng cũng làm yếu vùng quanh Vua.'], ['Bh7', 'Tượng rút về ô được bảo vệ.'], ['Bd3', 'Tượng trắng phát triển, tạo sức ép mới.'], ['g5', 'Đen hạn chế một số đường vào; cần tính chứ không đẩy tự động.'],
    ]),
    v('martian-defense', 'Rút Tượng bằng nhịp phản công', 'defense', accepted, '...Be4 cũng có cơ sở: Tượng nhắm tốt g2 và đường chéo tới Xe h1, buộc Trắng chú ý cánh Vua của mình.', [
      ['Be4', 'Tượng rút khỏi đòn đánh và nhắm tốt g2.'], ['f3', 'Trắng chặn đường tới g2, đồng thời đuổi Tượng.'], ['Bh7', 'Tượng rút về, vẫn bảo vệ các ô sáng.'], ['Bd3', 'Trắng hoàn thành phát triển một quân tấn công.'], ['g5', 'Đen lấy không gian và hạn chế đường hoạt động.'], ['h4', 'Trắng tìm tiếp xúc với chuỗi tốt; phải tính an toàn Vua trước khi mở cột.'],
    ]),
    v('martian-sideline', 'Đen phát triển ...Nf6: giữ đủ quân', 'sideline', `${base} Nf6`, 'Thiếu ...h6, cấu trúc và các đòn thí đã khác. Trắng có thế chủ động dễ hiểu bằng quân, không cần ép xuất hiện Martian.', [
      ['Ne5', 'Mã f3 vào trung tâm, đe dọa đổi Tượng g6.'], ['e6', 'Đen mở đường Tượng f8 và củng cố d5.'], ['Bc4', 'Tượng nhắm e6/f7, tạo sức ép bằng phát triển.'], ['Nbd7', 'Đen tăng kiểm soát e5.'], ['Nxg6', 'Mã đổi lấy Tượng, làm thay đổi cấu trúc.'], ['hxg6', 'Đen dùng tốt h ăn lại; cần lưu ý cột h mới mở.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'martian-punish', scenario: 'punish', setup: `${accepted} Bh5`, title: 'Đường chéo d1–h5 vừa mở', goal: 'calculate', context: 'Tượng đen rút về h5, quên rằng Mã trắng đã rời f3.', prompt: 'Tìm chuỗi chiếu hết trong hai nước. Nước tạo ưu thế nhưng bỏ lỡ chiếu hết chưa đạt mục tiêu.', takeaway: 'Sau một nước Mã, kiểm tra cả đường Hậu vừa được giải phóng.', choices: [
      a('Qxh5+: ăn Tượng với chiếu', true, 'Hậu ăn Tượng h5; ...g6 là cách chặn, nhưng Qxg6 kết thúc. Đây là đòn cưỡng bức ngắn, không cần thêm quân.', [['Qxh5+', 'Hậu dùng đường d1–h5 vừa mở để ăn Tượng và chiếu.'], ['g6', 'Đen chặn đường chéo về e8.'], ['Qxg6#', 'Hậu lấy quân chắn; Vua đen không còn nước hợp lệ.']]),
      a('Be2: chuẩn bị nhập thành', false, 'Trắng vẫn có thể giữ thế tốt, nhưng bỏ lỡ chiếu hết trong hai nước. Sau ...Bf7, Tượng không còn đứng trên h5 cho Hậu ăn.', [['Be2', 'Phát triển nhưng không khai thác đường chéo ngay.'], ['Bf7', 'Đen sửa vị trí Tượng.'], ['Bh5', 'Trắng tạo áp lực mới.'], ['g6', 'Lúc này Đen có cách chặn; chuỗi chiếu hết ban đầu không còn.']]),
      a('g4: đuổi Tượng bằng tốt', false, 'g4 tự đặt một tốt lên đường d1–h5, bỏ mất đòn chiếu hết. Đen có thời gian rút Tượng và tiếp tục chống đỡ.', [['g4', 'Tốt g4 chặn đường của Hậu mình.'], ['Bf7', 'Tượng thoát khỏi h5.'], ['Bc4', 'Trắng phải đưa thêm quân vào.'], ['g5', 'Đen tạo chướng ngại mới cho cuộc tấn công.']]),
    ] }),
    ex(id, source, { slug: 'martian-defend', scenario: 'defend', setup: accepted, title: 'Cứu Tượng và giữ nhiệm vụ phòng thủ', goal: 'defend', context: 'Đen hơn quân, nhưng Ne5 vừa đánh Tượng g6 và mở đường Hậu trắng.', prompt: 'Chọn ô rút Tượng giúp giữ ưu thế. Có hai đáp án hợp lệ; phải tính nguy cơ trên đường chéo h5–e8.', takeaway: 'Một quân phòng thủ tốt vừa tránh bị ăn, vừa bảo vệ ô yếu hoặc tạo nhịp phản công.', choices: [
      a('...Bf5: bảo vệ ô sáng', true, 'Giữ Tượng trên đường chéo hữu ích và không cho Hậu chiếu thắng ngay. Trắng có thể đẩy g4, nhưng đổi lại phải cam kết cấu trúc quanh Vua.', [['Bf5', 'Tượng rời ô bị đánh mà vẫn hoạt động.'], ['g4', 'Trắng dùng tốt để đuổi.'], ['Bh7', 'Tượng có chỗ rút an toàn.'], ['Bd3', 'Trắng tiếp tục phát triển; Đen còn việc phải phòng thủ.']]),
      a('...Be4: gây sức ép lên g2', true, 'Cũng giữ ưu thế: sức ép lên g2 tạo một nghĩa vụ phòng thủ cho Trắng. Sau f3, Tượng có thể lùi về h7.', [['Be4', 'Tượng nhắm tốt g2 qua ô f3 vừa trống.'], ['f3', 'Trắng chặn đường và tấn công Tượng.'], ['Bh7', 'Tượng rút.'], ['Bd3', 'Trắng phát triển, Đen tiếp tục giải phóng các quân còn lại.']]),
      a('...Bh5: giữ Tượng gần cánh Vua', false, 'Mất ngay vì Hậu d1 tới h5 được sau khi Mã đã rời f3. Ô trông có vẻ an toàn lại nằm trong chuỗi chiếu hết.', [['Bh5', 'Tượng bước vào đường chéo của Hậu trắng.'], ['Qxh5+', 'Hậu ăn với chiếu.'], ['g6', 'Đen chặn đường.'], ['Qxg6#', 'Trắng chiếu hết.']]),
    ] }),
    ex(id, source, { slug: 'martian-sideline', scenario: 'sideline', setup: `${base} Nf6`, title: 'Không có ...h6, không cần thí', goal: 'plan', context: 'Đen đưa Mã g8 ra f6 thay vì đuổi Mã g5.', prompt: 'Giữ lực lượng và dùng quân để tạo sức ép. Chọn một trong hai phương án phát triển hợp lý.', takeaway: 'Giữ nguyên quân cũng có thể tạo thế chủ động; đòn thí không phải mục đích tự thân.', choices: [
      a('Ne5: chiếm ô trung tâm', true, 'Mã f3 đánh Tượng g6; Trắng giữ đủ quân và tiếp tục bằng Bc4. Cần phân biệt Mã nào đang đi.', [['Ne5', 'Mã f3 vào e5.'], ['e6', 'Đen củng cố trung tâm.'], ['Bc4', 'Tượng phối hợp gây sức ép.'], ['Nbd7', 'Đen tăng phòng thủ e5.']]),
      a('Bd3: phát triển và hỏi Tượng g6', true, 'Cũng hợp lý. Tượng d3 trực tiếp tấn công Tượng g6 và giúp Trắng chuẩn bị nhập thành; không có lý do phải coi đây là sai chỉ vì Ne5 tích cực hơn.', [['Bd3', 'Tượng phát triển và tấn công Tượng g6 trên đường chéo d3–g6.'], ['Bh5', 'Đen tạo ghim tương đối: Mã f3 che Hậu d1 trên đường h5–d1.'], ['h3', 'Trắng chuẩn bị hỏi Tượng và tạo chỗ cho cấu trúc.'], ['h6', 'Đen hỏi Mã g5; Trắng cần đánh giá lại.']]),
      a('Ne6: cố ép đòn thí', false, 'Đen có thể nhận bằng ...fxe6 và giữ ưu thế rõ. Mã f6 đã ra trận giúp phòng thủ; điều kiện của nhánh Martian dự định không còn giống nhau.', [['Ne6', 'Thí Mã dù đối phương đã phát triển thêm.'], ['fxe6', 'Đen nhận quân.'], ['Bc4', 'Trắng tìm sức ép lên e6.'], ['Bh5', 'Tượng tận dụng đường ghim khi Mã f3 chưa rời đi.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
