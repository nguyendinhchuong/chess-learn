import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'pirc-sveshnikov';
const base = '1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.g3 Bg7 5.Bg2 O-O 6.Nge2 e5 7.O-O';
const source = { label: 'Lichess · Pirc Defense: Sveshnikov System (B07); tên xác nhận tới 4.g3, tiếp diễn minh họa từ bản nghiên cứu', url: 'https://github.com/lichess-org/chess-openings/blob/master/b.tsv#L248' };

const study: OpeningStudy = {
  id,
  intro: 'Hệ thống Sveshnikov trong Pirc bắt đầu bằng g3: Trắng đưa Tượng lên g2 và thường phát triển Mã g1 qua e2. Sau khi hai bên nhập thành, ...e5 buộc Trắng quyết định giữ, đổi hay đóng trung tâm.',
  practicalUse: 'Bố trí này phù hợp để luyện quyết định theo cấu trúc thay vì tấn công cánh Vua theo một công thức. Khi trung tâm còn mở, thu hồi tốt d4 và an toàn Vua là ưu tiên; khi d5 khóa trung tâm, cả ...c6 lẫn việc bố trí lại Mã có ý nghĩa.',
  whitePlan: [
    'Đưa Tượng lên g2, Mã lên e2 và nhập thành trước khi mở rộng. Tượng g2 cùng Mã c3 bảo vệ e4, nhưng vẫn phải theo dõi ...exd4.',
    'Sau ...exd4, Nxd4 đặt Mã vào trung tâm; Qxd4 cũng có thể chơi nhưng phải sẵn sàng cho các nhịp phát triển đánh Hậu.',
    'Nếu dùng d5 để khóa trung tâm, tính trước ...c6 hoặc ...f5 đã được chuẩn bị. Không để một ý tưởng đổi Tượng g7 bằng Bh6 biến thành việc bỏ Tượng không được bảo vệ.',
  ],
  blackPlan: [
    'Dùng ...e5 thách thức d4 khi Vua đã an toàn. Sau ...exd4, ...Nc6 phát triển quân và gây sức ép lên Mã hoặc Hậu d4.',
    'Trong trung tâm đóng với d5, ...c6 tấn công tốt d5, còn ...Nd7 giải phóng f6 và chuẩn bị ...f5. Chọn theo quân trắng đang kiểm soát các ô nào.',
    'Không đẩy ...g5 chỉ vì trung tâm đóng: tốt g6 đang che Vua, và Tượng c1 có đường tới g5. Giữ các quân phòng thủ và kiểm tra mỗi tốt sẽ được ai bảo vệ.',
  ],
  keyTakeaways: ['Trung tâm mở và trung tâm đóng đòi hỏi kế hoạch khác nhau.', 'Nxd4 và Qxd4 đều có thể thu hồi tốt; việc bị đuổi Hậu bằng nhịp phải được tính trước.', 'Đóng trung tâm cho thời gian điều quân, không khiến mọi đòn đẩy tốt quanh Vua trở nên an toàn.'],
  lines: [
    v(`${id}-accepted`, 'Đổi ở d4 và tranh trung tâm', 'accepted', base, 'Đen đổi tốt để phát triển Mã với sức ép. Trắng có thể đổi Mã c6, tạo một cấu trúc mới thay vì cố giữ nguyên trung tâm ban đầu.', [
      ['exd4', 'Đen đổi tốt e5 lấy tốt d4.'], ['Nxd4', 'Mã e2 ăn lại và chiếm trung tâm.'], ['Nc6', 'Đen phát triển Mã, tấn công d4.'], ['Nxc6', 'Trắng đổi Mã và tác động tới cấu trúc cánh Hậu.'], ['bxc6', 'Đen ăn lại, có cặp tốt c6–d6 cần sử dụng chủ động.'], ['Bg5', 'Trắng phát triển Tượng và gây ghim tương đối lên Mã f6.'],
    ]),
    v(`${id}-defense`, 'Trung tâm đóng: phản công bằng ...c6', 'defense', `${base} Nc6 8.d5 Ne7 9.h3`, 'Khi Trắng khóa d5, Đen có thể tấn công tốt d5 bằng ...c6. Hai bên cần tính cấu trúc sau trao đổi thay vì chỉ nhìn về cánh Vua.', [
      ['c6', 'Đen thách thức tốt d5.'], ['a4', 'Trắng giành không gian cánh Hậu và hạn chế ...b5.'], ['cxd5', 'Đen mở điểm tiếp xúc trung tâm.'], ['exd5', 'Trắng dùng tốt e ăn lại, đổi cấu trúc trung tâm.'], ['Nf5', 'Mã e7 tới ô hoạt động, nhìn d4 và h4.'], ['Re1', 'Trắng đưa Xe lên cột e nửa mở, hướng tới tốt e5.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: `${base} exd4`, title: 'Thu hồi trung tâm trước khi đổi Tượng', goal: 'defend', context: 'Đen vừa lấy tốt d4. Cả Mã e2 và Hậu d1 đều có thể ăn lại; Tượng g7 vẫn bảo vệ h6.', prompt: 'Chọn cách thu hồi tốt d4 và giữ lực lượng. Hai cách ăn lại đều hợp lý.', takeaway: 'Một mục tiêu dài hạn như đổi Tượng fianchetto không thay thế được việc kiểm tra quân có bị mất ngay hay không.', choices: [
      a('Nxd4: chiếm trung tâm bằng Mã', true, 'Mã e2 có ô d4 tự nhiên. Trước ...Nc6, Trắng có thể đổi Mã rồi đánh giá cấu trúc c6–d6 của Đen.', [['Nxd4', 'Mã ăn lại tốt và vào trung tâm.'], ['Nc6', 'Đen phát triển với sức ép lên d4.'], ['Nxc6', 'Trắng đổi Mã.'], ['bxc6', 'Đen ăn lại, thay đổi cấu trúc tốt.']]),
      a('Qxd4: thu hồi bằng Hậu', true, 'Hậu ăn lại cũng dùng được. Trắng cần giữ chỗ rút Hậu và không coi các nhịp phát triển của Đen là lý do tự động bác bỏ cách này.', [['Qxd4', 'Hậu thu hồi tốt d4.'], ['Re8', 'Đen đưa Xe lên cột e.'], ['Qd1', 'Hậu rút, giữ vật chất và nhường d4 cho quân khác.'], ['Nc6', 'Đen phát triển Mã b8.']]),
      a('Bh6: đổi Tượng g7 ngay', false, 'Tượng h6 không được quân nào bảo vệ; Trắng chưa bố trí Hậu d2 phía sau Tượng để có thể ăn lại. Sau ...Bxh6, Trắng không có quân ăn lại ở h6 và bị thiếu Tượng.', [['Bh6', 'Tượng tới h6 khi chưa có quân bảo vệ.'], ['Bxh6', 'Đen lấy Tượng.'], ['Nxd4', 'Trắng thu hồi được tốt nhưng không lấy lại quân đã mất.'], ['Bg7', 'Tượng đen trở lại đường chéo phòng thủ.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} Nc6 8.d5 Ne7 9.h3`, title: 'Chọn đòn phá cho trung tâm đã đóng', goal: 'plan', context: 'Tốt d5 khóa trung tâm. Mã f6 đang chắn tốt f7, trong khi c6 là điểm tiếp xúc trực tiếp với chuỗi tốt trắng.', prompt: 'Chọn cách phản công có chuẩn bị. Có hai kế hoạch hợp lý trong các lựa chọn.', takeaway: 'Trước khi đẩy tốt ở cánh, xác định đòn phá trung tâm và điều kiện để quân hỗ trợ nó.', choices: [
      a('...c6: đánh vào d5', true, 'Đen thách thức tốt d5 và có thể thay đổi cấu trúc bằng ...cxd5. Đây là phản công trung tâm có mục tiêu rõ.', [['c6', 'Tốt c7 tạo tiếp xúc với d5.'], ['a4', 'Trắng ngăn bớt không gian cánh Hậu.'], ['cxd5', 'Đen mở điểm tiếp xúc.'], ['exd5', 'Trắng ăn lại, tạo cột e nửa mở về phía tốt e5.']]),
      a('...Nd7: chuẩn bị đường cho tốt f', true, 'Mã f6 rời cột f, tạo khả năng ...f5 sau khi đã tính các ô yếu. Đen có thể dùng ...f6 để đáp lại Bg5 trong biến minh họa.', [['Nd7', 'Mã f6 giải phóng đường tiến của tốt f7.'], ['Bg5', 'Trắng đưa Tượng ra tích cực.'], ['f6', 'Tốt đuổi Tượng và bảo vệ e5.'], ['Be3', 'Tượng rút, vẫn kiểm soát các ô trung tâm.']]),
      a('...g5: mở rộng ngay trước Vua', false, 'Tốt g5 không được bảo vệ và Tượng c1 có đường ăn. Đen mất tốt che Vua mà chưa tạo được đòn phá hữu ích.', [['g5', 'Đen đẩy tốt g6 ra khỏi hàng phòng thủ.'], ['Bxg5', 'Tượng c1 lấy tốt trên đường chéo mở.'], ['h6', 'Đen đuổi Tượng nhưng không lấy lại được tốt.'], ['Be3', 'Tượng rút, Trắng giữ tốt hơn.']]),
    ] }),
  ],
  sources: [source, { label: 'Chess.com · Pirc Defense', url: 'https://www.chess.com/openings/Pirc-Defense' }],
};

export default study;
