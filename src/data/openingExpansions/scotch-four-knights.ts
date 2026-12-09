import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, NOMENCLATURE } from '../openingStudies/helpers';

const id = 'scotch-four-knights';
const base = '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4 exd4 5.Nxd4 Bb4 6.Nxc6 bxc6 7.Bd3 d5';
const castled = `${base} 8.exd5 O-O 9.O-O`;
const source = { label: 'Lichess · Four Knights Game: Scotch Variation Accepted, Main Line; biến huấn luyện phân tích', url: 'https://github.com/lichess-org/chess-openings/blob/master/c.tsv#L794' };

export default {
  id,
  intro: 'Scotland Bốn Mã phát triển Mã b1 lên c3 trước khi mở trung tâm bằng d4. Đen ghim Mã bằng ...Bb4, chấp nhận tốt chồng sau Nxc6 bxc6 rồi phản công với ...d5. Đổi tốt và nhập thành có thể biến thế tốt chồng thành một trung tâm linh hoạt.',
  practicalUse: 'Luyện đánh giá hoạt động quân trước khi kết luận từ cấu trúc tốt. Với Trắng, cần phân biệt tốt d5 có thể gây áp lực với tốt d5 có thể ăn ngay. Với Đen, quyết định ăn lại bằng tốt hay Mã ảnh hưởng trực tiếp tới trung tâm và đường phát triển.',
  whitePlan: [
    'Phát triển Bd3 và nhập thành để thoát ghim tuyệt đối trên đường b4–e1 trước khi dùng Mã c3 tự do.',
    'Sau ...cxd5, dùng Bg5 hoặc Re1 gây sức ép; tính đủ quân bảo vệ d5 trước khi lấy tốt bằng Mã.',
    'Theo dõi ...Bxc3 và ...d4. Đòn đẩy tốt có thể đánh quân ở c3 hoặc e3, còn đổi Tượng có thể làm thay đổi cấu trúc phòng thủ trước Vua.',
  ],
  blackPlan: [
    'Phản công bằng ...d5 và nhập thành; đừng chỉ cố giữ tốt chồng c6–c7 trong khi bỏ lỡ hoạt động quân.',
    'Sau exd5, có thể ăn lại bằng tốt c6 để có tốt trung tâm hoặc bằng Mã f6. Chọn theo việc Trắng sẽ đưa quân vào e4 và g5 ra sao.',
    'Giữ d5 đủ lực bảo vệ trước sức ép của Mã c3. Nếu bị Bg5 ghim Mã f6 vào Hậu, cân nhắc ...c6 bổ sung bảo vệ thay vì bỏ qua trung tâm.',
  ],
  keyTakeaways: ['Tốt chồng c6–c7 có thể chuyển thành tốt c7–d5 sau một lần ăn lại.', 'Nhập thành giải phóng Mã c3 khỏi ghim tuyệt đối.', 'Gây áp lực lên một tốt khác với có thể ăn tốt ấy ngay.'],
  lines: [
    v(`${id}-accepted`, 'Nhập thành trước khi lấy lại tốt', 'accepted', base, 'Đen ưu tiên an toàn Vua rồi lấy lại d5. Đây là cấu trúc năng động, nơi cả hai bên phát triển và gây sức ép vào trung tâm.', [
      ['exd5', 'Trắng đổi tốt e4 lấy tốt d5.'], ['O-O', 'Đen đưa Vua khỏi trung tâm trước khi ăn lại.'], ['O-O', 'Trắng cũng nhập thành, gỡ ghim tuyệt đối của Mã c3.'], ['cxd5', 'Tốt c6 lấy lại, tạo tốt trung tâm d5.'], ['Bg5', 'Tượng ghim tương đối Mã f6 vào Hậu d8.'], ['c6', 'Tốt c7 lên c6 để tăng bảo vệ d5.'],
    ]),
    v(`${id}-defense`, 'Ăn lại bằng Mã và đối phó Ne4', 'defense', castled, '...Nxd5 cũng là một cách chơi được. Đen đổi việc có tốt trung tâm lấy một Mã hoạt động; Trắng tìm ô e4 để gây sức ép.', [
      ['Nxd5', 'Mã f6 lấy tốt d5.'], ['Ne4', 'Mã c3 tiến vào e4, hướng tới các ô hoạt động.'], ['f5', 'Đen dùng tốt đuổi Mã e4.'], ['Ng5', 'Mã rút tới g5, tiếp tục gây sức ép.'], ['h6', 'Đen hỏi Mã g5 sẽ đi đâu.'], ['Nf3', 'Trắng đưa Mã về ô trung tâm an toàn.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: `${castled} 9...cxd5`, title: 'Tốt d5: gây áp lực hay ăn ngay?', goal: 'plan', context: 'Hai Vua đã nhập thành. Mã f6 và Hậu d8 cùng bảo vệ tốt d5; Trắng còn Tượng c1 chưa phát triển.', prompt: 'Chọn cách tăng hoạt động mà không mất quân khi tấn công d5. Có hai phương án hợp lý.', takeaway: 'Phát triển quân để tạo thêm sức ép trước khi biến sức ép thành nước bắt tốt.', choices: [
      a('Bg5: phát triển với ghim', true, 'Bg5 tăng hoạt động của Tượng và làm Mã f6 khó di chuyển tự do. Sau ...c6, Trắng có thể đưa Hậu tới f3 để tiếp tục phối hợp.', [['Bg5', 'Tượng ghim Mã f6 vào Hậu d8.'], ['c6', 'Đen thêm tốt bảo vệ d5.'], ['Qf3', 'Hậu tăng sức ép lên f6 và trung tâm.'], ['Be7', 'Đen đưa Tượng về e7, tăng bảo vệ Mã f6.']]),
      a('Re1: đặt Xe lên cột mở', true, 'Re1 cũng phát triển lành mạnh. Trắng chưa cần ăn d5; đặt Xe vào cuộc và phát triển Tượng c1 giúp chuẩn bị sức ép lâu dài.', [['Re1', 'Xe chiếm cột e đã mở.'], ['Re8', 'Đen tranh cột e.'], ['Bg5', 'Trắng hoàn tất phát triển Tượng.'], ['Be6', 'Đen phát triển Tượng và củng cố trung tâm.']]),
      a('Nxd5: lấy tốt trung tâm ngay', false, 'Mã f6 có thể ăn lại ở d5. Sau Bc4 để đuổi Mã, Đen còn ...Be6 bảo vệ; Trắng đã đổi một Mã lấy tốt mà không có đủ bù đắp.', [['Nxd5', 'Trắng lấy tốt nhưng bỏ qua Mã f6 đang bảo vệ.'], ['Nxd5', 'Đen nhận Mã ở d5.'], ['Bc4', 'Trắng phát triển Tượng với đòn đánh Mã.'], ['Be6', 'Tượng bảo vệ Mã d5; Đen giữ quân hơn.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: castled, title: 'Lấy lại d5 bằng quân nào?', goal: 'plan', context: 'Trắng vừa nhập thành, tạm hơn một tốt. Đen có thể lấy tốt d5 bằng tốt c6 hoặc Mã f6.', prompt: 'Chọn cách khôi phục trung tâm và duy trì thế chống đỡ tốt. Có hai phương án duy trì được thế chơi lành mạnh.', takeaway: 'Sửa cấu trúc tốt hay tăng hoạt động Mã là một lựa chọn thực tế; bỏ qua tốt trung tâm cần lý do cụ thể.', choices: [
      a('...cxd5: tạo tốt trung tâm', true, 'Tốt c6 lấy lại d5, bỏ cấu trúc tốt chồng và giữ một chỗ đứng ở trung tâm. Sau Bg5, ...c6 tăng bảo vệ tốt này.', [['cxd5', 'Đen lấy lại tốt bằng tốt c6.'], ['Bg5', 'Trắng ghim Mã f6 vào Hậu.'], ['c6', 'Tốt c7 hỗ trợ d5.'], ['Qf3', 'Trắng tiếp tục gây sức ép bằng Hậu.']]),
      a('...Nxd5: lấy lại bằng Mã', true, 'Cũng chơi được, dù Trắng có thể khai thác ô e4 để giành thêm hoạt động. Đen phải tiếp tục phát triển và tính việc đuổi Mã trắng bằng ...f5.', [['Nxd5', 'Mã f6 lấy lại tốt.'], ['Ne4', 'Trắng đưa Mã vào ô trung tâm.'], ['f5', 'Đen đuổi Mã e4.'], ['Ng5', 'Mã trắng giữ hoạt động ở cánh Vua.']]),
      a('...c5: giữ tốt d5 làm mục tiêu về sau', false, 'Đẩy qua d5 bỏ lỡ cơ hội lấy lại tốt thuận lợi. Trắng có Ne4, đổi Mã f6 rồi giữ tốt hơn với Tượng e4 hoạt động; Đen phải tìm bù đắp trong một thế kém hơn.', [['c5', 'Tốt c6 tiến thay vì ăn lại ở d5.'], ['Ne4', 'Trắng chủ động đưa Mã vào trung tâm.'], ['Nxe4', 'Đen đổi đôi Mã.'], ['Bxe4', 'Tượng trắng lấy lại, hoạt động mạnh và giữ tốt d5.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
} satisfies OpeningStudy;
