import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'scandinavian-qd8';
const base = '1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 4.d4 Nf6 5.Nf3 Bg4';
const source = { label: 'Lichess · Scandinavian Defense: Valencian Variation, Main Line (B01)', url: 'https://github.com/lichess-org/chess-openings/blob/master/b.tsv#L128' };

const study: OpeningStudy = {
  id,
  intro: 'Trong hệ thống Hậu về d8, Đen trả lại một nhịp để Hậu tránh bị săn tiếp. Trắng có thời gian chiếm d4 và phát triển; Đen đưa Tượng c8 ra g4 trước khi dựng hàng tốt e6–c6. Thứ tự đi quân quyết định lúc nào Mã f3 thực sự bị ghim vào Hậu.',
  practicalUse: 'Đây là bài luyện chuyển lợi thế thời gian thành sức ép có tổ chức. Trắng cần giữ trung tâm và phối hợp quân; Đen cần hoàn tất phát triển và xử lý Tượng g4 khi bị đuổi, rồi mới tìm đòn giải phóng trung tâm.',
  whitePlan: [
    'Phát triển Be2 và nhập thành để giảm ảnh hưởng của đường g4–d1. Khi e2 còn trống và Hậu vẫn ở d1, Mã f3 không thể bỏ đường chéo tùy tiện.',
    'Dùng Ne5 khi Mã không còn ghim vào Hậu, hoặc Qd2 để nối Xe và chuẩn bị đưa Xe ra cột trung tâm. Giữ tốt d4 cho tới khi việc đổi hoặc thí tốt có lý do cụ thể.',
    'Sau h3 và ...Bxf3, Qxf3 giữ trung tâm; phát triển Tượng c1 và kiểm tra cả hai cánh nhập thành trước khi cam kết Vua.',
  ],
  blackPlan: [
    'Đưa Tượng ra g4 trước ...e6 để tránh bị nhốt; khi h3 xuất hiện, rút ...Bh5 hoặc đổi ...Bxf3, không bỏ Tượng để phát triển quân khác.',
    'Dùng ...e6, ...Be7 và nhập thành để hoàn tất phát triển. Chấp nhận ít không gian trong lúc chuẩn bị ...c5 hoặc ...e5 có đủ hỗ trợ.',
    'Sau ...Bxf3 Qxf3, ...c6 củng cố các ô trung tâm. Đừng tưởng Hậu đã về d8 là mọi nguy cơ chiến thuật đều biến mất: d4 và cột d vẫn phải được theo dõi.',
  ],
  keyTakeaways: ['Lợi thế thời gian cần được chuyển thành phát triển và sức ép lên trung tâm.', 'Đường ghim thay đổi ngay khi Tượng tới e2 hoặc Hậu rời d1.', 'Đẩy tốt trung tâm không tự tạo ưu thế nếu đối phương có thể lấy tốt và hoàn thành phát triển.'],
  lines: [
    v(`${id}-accepted`, 'Be2 và nhập thành', 'accepted', base, 'Trắng phát triển nhanh, đồng thời đặt Tượng lên đường ghim. Đen dựng cấu trúc chắc và tìm chỗ rút cho Tượng g4.', [
      ['Be2', 'Tượng chặn đường g4–d1 và hỗ trợ Mã f3.'], ['e6', 'Đen mở đường cho Tượng f8.'], ['O-O', 'Trắng đưa Vua khỏi trung tâm.'], ['Be7', 'Đen chuẩn bị nhập thành.'], ['h3', 'Trắng hỏi Tượng g4.'], ['Bh5', 'Tượng rút, tiếp tục gây sức ép lên f3.'],
    ]),
    v(`${id}-defense`, 'Đổi Tượng khi bị h3 đuổi', 'defense', `${base} 6.h3`, 'Đen có thể giảm sức ép bằng một lần đổi quân. Trắng ăn lại bằng Hậu rồi hoàn thành phát triển; nhập thành dài là một lựa chọn trong bố trí cụ thể này.', [
      ['Bxf3', 'Đen đổi Tượng lấy Mã thay vì để tốt h lấy Tượng.'], ['Qxf3', 'Hậu ăn lại và hoạt động trên cột f.'], ['c6', 'Đen củng cố trung tâm.'], ['Bf4', 'Tượng trắng phát triển, mở đường nhập thành dài.'], ['e6', 'Đen giải phóng Tượng f8.'], ['O-O-O', 'Trắng đưa Xe lên cột d, nhưng phải theo dõi phản công cánh Hậu.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'sideline', setup: `${base} 6.Be2 e6 7.O-O Be7 8.h3 Bh5 9.Be3 O-O`, title: 'Chuyển phát triển thành sức ép trung tâm', goal: 'plan', context: 'Hai bên đã nhập thành. Tượng e2 chắn đường ghim tới Hậu d1, nên Mã f3 có thể hoạt động; Trắng vẫn cần giữ tốt d4.', prompt: 'Chọn kế hoạch giữ trung tâm và cải thiện phối hợp quân, không thí tốt d khi chưa có tiếp diễn cụ thể.', takeaway: 'Kiểm tra đường ghim hiện tại và chuỗi ăn lại trước khi dùng một nước đẩy tốt để mở thế trận.', choices: [
      a('Ne5: dùng ô trung tâm', true, 'Mã f3 được phép tới e5 vì Tượng e2 đã chắn đường tới Hậu. Trắng giữ d4 và có thể tăng sức ép bằng Xe.', [['Ne5', 'Mã chiếm ô trung tâm mà không để Hậu bị ăn.'], ['Bxe2', 'Đen đổi Tượng h5 lấy Tượng e2.'], ['Qxe2', 'Hậu trắng ăn lại.'], ['Nbd7', 'Đen tăng sức ép lên Mã e5.']]),
      a('Qd2: nối Xe và phối hợp quân', true, 'Một lựa chọn bình tĩnh, vẫn giữ ưu thế phát triển. Hậu rời d1 và các Xe có thể cùng tham gia trung tâm.', [['Qd2', 'Hậu nối hai Xe và hỗ trợ Tượng e3.'], ['Nbd7', 'Đen phát triển Mã còn lại.'], ['Rfe1', 'Xe hỗ trợ Tượng e2 và các ô trung tâm.'], ['c6', 'Đen củng cố trước khi phá tốt.']]),
      a('d5: mở trung tâm bằng cách thí tốt', false, 'd5 là một quyết định thí tốt có thể dẫn tới cuộc chơi phức tạp, nhưng không đạt mục tiêu giữ trung tâm của bài. Sau ...exd5, Trắng chưa lấy lại tốt được và phải tìm bù đắp bằng cánh Vua.', [['d5', 'Trắng đẩy tốt d vào ô Đen có thể ăn.'], ['exd5', 'Đen nhận tốt; Mã f6 bảo vệ d5.'], ['g4', 'Trắng dùng tốt cánh Vua để tìm hoạt động bù đắp.'], ['Bg6', 'Đen rút Tượng, giữ tốt hơn và tiếp tục phòng thủ.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} 6.h3`, title: 'Giữ Tượng khi Trắng hỏi bằng h3', goal: 'defend', context: 'Tượng g4 đang ghim Mã f3 vào Hậu d1, nhưng cũng bị tốt h3 tấn công. Đen chưa thể bỏ qua việc này để dựng cấu trúc.', prompt: 'Chọn cách giải quyết đòn đánh Tượng mà vẫn giữ đủ vật chất.', takeaway: 'Một quân đang ghim đối phương vẫn có thể bị tốt ăn; ghim không miễn trừ nhiệm vụ bảo vệ quân.', choices: [
      a('...Bh5: duy trì đường ghim', true, 'Tượng rút an toàn. Nếu Trắng tiếp tục g4, Đen lại phải rút Tượng và cân nhắc phản công trung tâm.', [['Bh5', 'Tượng tránh tốt h3.'], ['g4', 'Trắng dùng thêm một nhịp tốt để đuổi.'], ['Bg6', 'Đen giữ Tượng.'], ['Ne5', 'Tượng g6 đã rời đường ghim, nên Mã f3 có thể chiếm e5.']]),
      a('...Bxf3: đổi trước khi bị ăn', true, 'Đổi Tượng lấy Mã giảm một quân kiểm soát trung tâm của Trắng. Hậu ăn lại cho Trắng hoạt động, nhưng Đen giữ vật chất.', [['Bxf3', 'Tượng đổi lấy Mã f3.'], ['Qxf3', 'Hậu trắng ăn lại.'], ['c6', 'Đen củng cố các ô trung tâm.'], ['Bf4', 'Trắng phát triển Tượng c1.']]),
      a('...e6: phát triển mà bỏ Tượng', false, 'h3 đã tạo một đe dọa thật. hxg4 lấy Tượng; dù Mã f6 ăn lại tốt g4, Đen vẫn đổi một Tượng lấy một tốt.', [['e6', 'Đen mở đường Tượng f8 nhưng bỏ Tượng g4.'], ['hxg4', 'Trắng lấy Tượng.'], ['Nxg4', 'Mã chỉ lấy lại được một tốt.'], ['Bb5+', 'Trắng phát triển với chiếu trong thế hơn quân.']]),
    ] }),
  ],
  sources: [source, { label: 'Chess.com · Scandinavian Defense', url: 'https://www.chess.com/openings/Scandinavian-Defense' }],
};

export default study;
