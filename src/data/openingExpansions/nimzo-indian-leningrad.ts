import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'nimzo-indian-leningrad';
const base = '1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Bg5 h6 5.Bh4 c5 6.d5 d6';
const source = { label: 'Lichess · Nimzo-Indian Defense: Leningrad Variation, Benoni Defense; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/e.tsv#L167' };

export default {
  id,
  intro: 'Leningrad ghim Mã f6 bằng Bg5, rồi giữ Tượng ở h4 sau ...h6. Khi Đen dùng ...c5 và ...d6, Trắng có không gian d5 nhưng Mã c3 vẫn bị Tượng b4 ghim vào Vua. Hai ghim khác nhau làm các nước ăn trung tâm cần được tính cẩn thận.',
  practicalUse: 'Phù hợp để luyện cách đổi ưu thế không gian lấy hoạt động và cấu trúc. Trắng có thể phải nhận tốt chồng c sau ...Bxc3+; Đen phải quyết định mở trung tâm bằng ...exd5 hay giữ kín bằng ...e5.',
  whitePlan: [
    'Phát triển bằng e3 để mở Tượng f1, hoặc Qc2 để phối hợp quanh trung tâm; hoàn tất an toàn Vua trước khi mở thêm đường.',
    'Sau ...Bxc3+ bxc3, dùng cặp Tượng và cột b nửa mở, đồng thời bảo vệ các tốt c3–c4 trước ...Qa5 hoặc ...b5.',
    'Giữ không gian d5, nhưng tính lại ghim Mã c3 khi định đẩy e4. Tượng h4 phải tránh ...g5; không trở về g5 khi tốt h6 đang kiểm soát ô đó.',
  ],
  blackPlan: [
    'Gây sức ép lên c3 và c4 bằng Tượng b4, ...c5 và quân phối hợp; quyết định thời điểm ...Bxc3+ theo cấu trúc muốn tạo.',
    'Dùng ...exd5 để có cột e nửa mở hoặc ...e5 để cố định trung tâm; sau mỗi lựa chọn phải bố trí lại Mã và chuẩn bị nhập thành.',
    'Nhớ Tượng h4 còn ghim Mã f6 vào Hậu d8. Trước ...Nxd5 hay ...Ne4, tính Bxd8 và các nước trung gian, không mặc định một tốt có thể bù Hậu.',
  ],
  keyTakeaways: [
    'Ghim Mã c3 vào Vua là ghim tuyệt đối; ghim Mã f6 vào Hậu vẫn cho phép đi nhưng có thể mất vật chất.',
    'Tốt chồng c đổi lấy cặp Tượng tạo một thế trận cần chơi tiếp, không tự chứng minh bên nào thắng.',
    'Mở bằng ...exd5 và đóng bằng ...e5 đều là quyết định cấu trúc có thể chơi; kế hoạch sau đó phải phù hợp với lựa chọn.',
  ],
  lines: [
    v('nimzo-indian-leningrad-accepted', 'Không gian d5 và hai đường ghim', 'accepted', '1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Bg5', 'Sau khi Trắng giữ Tượng trên đường chéo h4–d8, hai bên bước vào cấu trúc kiểu Benoni. Đổi ở c3 làm thay đổi giá trị không gian của Trắng.', [
      ['h6', 'Đen hỏi Tượng g5.'], ['Bh4', 'Tượng giữ đường ghim Mã f6 vào Hậu.'], ['c5', 'Đen thách thức d4 và gây áp lực lên cánh Hậu.'], ['d5', 'Trắng chiếm không gian.'], ['d6', 'Đen giữ e5, chuẩn bị chọn cách xử lý trung tâm.'], ['e3', 'Trắng mở đường Tượng f1.'], ['Bxc3+', 'Đen đổi Tượng lấy Mã với chiếu.'], ['bxc3', 'Trắng nhận tốt chồng và cặp Tượng.'],
    ]),
    v('nimzo-indian-leningrad-defense', 'Mở trung tâm rồi phát triển', 'defense', `${base} e3`, 'Đen có thể đổi ở d5 thay vì lập tức đổi Mã c3. Trắng giữ tốt tiến nhưng phải phát triển đủ nhanh để nó không trở thành mục tiêu.', [
      ['exd5', 'Đen đổi tốt e để mở cột e nửa mở cho mình.'], ['cxd5', 'Trắng giữ tốt d5, mở cột c nửa mở cho mình.'], ['Nbd7', 'Mã b8 phát triển để hỗ trợ trung tâm.'], ['Bd3', 'Trắng đưa Tượng tới đường chéo chủ động.'], ['O-O', 'Đen đưa Vua an toàn.'], ['Nf3', 'Trắng phát triển Mã và chuẩn bị nhập thành.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Phối hợp trước khi nhận tốt chồng', goal: 'plan', context: 'Tượng b4 còn ghim Mã c3, còn Tượng trắng ở h4 đang ghim Mã f6. Đen có thể đổi ở c3 rồi dùng ...g5 đuổi Tượng.', prompt: 'Chọn cách chuẩn bị phát triển và xử lý trung tâm, đồng thời giữ an toàn Tượng h4. Có hai phương án phù hợp.', takeaway: 'Đánh giá kế hoạch sau ...Bxc3+ quan trọng hơn việc cố giữ nguyên cấu trúc bằng mọi giá.', choices: [
      a('e3: mở đường cho Tượng f1', true, 'Phát triển có cơ sở ngay cả khi Đen đổi ở c3. Trắng chấp nhận tốt chồng, giữ cặp Tượng và cần phản ứng với ...g5 đúng lúc.', [['e3', 'Tốt e mở đường Tượng f1 và giữ d4.'], ['Bxc3+', 'Đen đổi Mã đang bị ghim.'], ['bxc3', 'Trắng giữ vật chất, nhận cấu trúc tốt chồng c.'], ['g5', 'Đen đuổi Tượng h4 và giải ghim Mã.'], ['Bg3', 'Tượng rút an toàn.'], ['e5', 'Đen cố định trung tâm trước khi bố trí tiếp.']]),
      a('Qc2: phối hợp quanh trung tâm', true, 'Cũng là cách chơi hợp lý. Hậu hỗ trợ e4; biến minh họa chọn bxc3 để giữ Hậu ở c2, chấp nhận cấu trúc tốt chồng và cặp Tượng.', [['Qc2', 'Hậu hỗ trợ e4 trước khi Trắng quyết định cấu trúc.'], ['Bxc3+', 'Đen đổi ở c3 với chiếu.'], ['bxc3', 'Trắng ăn lại và nhận cặp Tượng.'], ['e5', 'Đen đóng trung tâm, hạn chế Tượng.'], ['e3', 'Trắng chuẩn bị phát triển Tượng f1.'], ['O-O', 'Đen đưa Vua an toàn.']]),
      a('Bg5: đưa Tượng trở lại ô ghim ban đầu', false, 'Tốt đen đã lên h6, nên g5 không còn là ô an toàn. ...hxg5 lấy Tượng; đường ghim ban đầu không ngăn tốt h6 thực hiện nước ăn này.', [['Bg5', 'Tượng quay lại ô g5 mà bỏ sót tốt h6.'], ['hxg5', 'Đen lấy Tượng bằng tốt.'], ['e3', 'Trắng phát triển nhưng không thu hồi được quân đã mất.'], ['exd5', 'Đen mở trung tâm với quân hơn.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} e3`, title: 'Chọn cấu trúc khi Mã chưa tự do', goal: 'plan', context: 'Trắng vừa mở đường Tượng f1. Tốt e6 có thể đổi d5 hoặc tiến e5; Mã f6 vẫn đang che Hậu d8 khỏi Tượng h4.', prompt: 'Chọn cách xử lý trung tâm giữ được cân bằng vật chất. Cả mở và đóng bằng tốt đều có thể chơi; kiểm tra cái giá của ...Nxd5.', takeaway: 'Cùng tấn công d5, nhưng dùng tốt và dùng quân đang bị ghim dẫn tới những cuộc đổi hoàn toàn khác nhau.', choices: [
      a('...exd5: mở cột e', true, 'Đen làm rõ cấu trúc mà không mở đường Tượng h4 lấy Hậu. Sau cxd5, phát triển ...Nbd7 để gây sức ép và chuẩn bị nhập thành.', [['exd5', 'Đen dùng tốt e đổi tốt d5.'], ['cxd5', 'Trắng giữ tốt tiến, thay đổi cấu trúc cột c.'], ['Nbd7', 'Đen thêm quân hỗ trợ trung tâm.'], ['Bd3', 'Trắng phát triển Tượng và chuẩn bị an toàn Vua.']]),
      a('...e5: giữ trung tâm đóng', true, 'Cũng có thể chơi. Đen cố định d5 và tìm thêm không gian bằng ...g5; cần nhớ các tốt cánh Vua đã tiến sẽ phải được bảo vệ.', [['e5', 'Đen cố định trung tâm, giữ d4 và f4.'], ['Ne2', 'Trắng phát triển Mã g1, giữ linh hoạt cho tốt f.'], ['g5', 'Đen đuổi Tượng và giải ghim Mã f6.'], ['Bg3', 'Trắng rút Tượng, vẫn cần tìm cách mở đường cho cặp Tượng.']]),
      a('...Nxd5: dùng Mã lấy tốt', false, 'Mã rời f6 để lộ Hậu cho Bxd8. Đen có thể dùng các nước trung gian ở c3 để lấy bớt vật chất, nhưng đó không phải một nước ăn tốt an toàn và lượng bù không đủ.', [['Nxd5', 'Mã bỏ đường ghim để lấy tốt.'], ['Bxd8', 'Tượng h4 lấy Hậu d8.'], ['Nxc3', 'Đen dùng Mã ăn Mã c3 trước khi xử lý Tượng.'], ['bxc3', 'Trắng lấy lại Mã đen.'], ['Bxc3+', 'Đen tiếp tục ăn tốt với chiếu.'], ['Ke2', 'Trắng đưa Vua tránh chiếu; vẫn giữ ưu thế vật chất lớn.']]),
    ] }),
  ],
  sources: [source],
} satisfies OpeningStudy;
