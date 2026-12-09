import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'qgd-lasker';
const entry = '1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4';
const base = `${entry} Ne4 8.Bxe7 Qxe7 9.Qc2 Nf6 10.Bd3 dxc4 11.Bxc4 c5 12.O-O Nc6 13.Rfd1 Bd7`;
const source = { label: 'Lichess · Queen’s Gambit Declined: Lasker Defense, Russian Variation (D56)', url: 'https://github.com/lichess-org/chess-openings/blob/master/d.tsv#L516' };

const study: OpeningStudy = {
  id,
  intro: 'Phòng thủ Lasker dùng ...Ne4 để đề nghị đổi bớt quân nhẹ trước khi giải phóng trung tâm. Đen không chỉ chờ trong một thế chật: việc đổi Tượng, đưa Mã về f6 và chuẩn bị ...c5 tạo một cấu trúc có thể chơi chủ động. Trắng cần chọn các lần đổi theo hoạt động quân còn lại.',
  practicalUse: 'Bài học rèn hai kỹ năng: Đen chọn cách giảm sức ép mà vẫn giữ an toàn Vua, còn Trắng chuyển sức ép khai cuộc thành quyền kiểm soát cột trung tâm. Các ô trông có đòn chĩa phải được kiểm tra với tốt e6 trước khi Mã nhảy vào.',
  whitePlan: [
    'Sau ...Ne4, cân nhắc Bxe7 và hoàn tất phát triển. Việc đổi Tượng không kết thúc sức ép: cột c/d và trung tâm vẫn là nơi tranh chấp.',
    'Trong cấu trúc có tốt trắng d4 đối diện tốt đen c5–e6, có thể dxc5 rồi Ne4 để đổi quân, hoặc Rac1 tăng phối hợp trước khi quyết định đổi tốt.',
    'Đừng nhảy Nd5 chỉ vì Mã có thể chĩa Hậu e7 và Mã f6. Tốt e6 còn kiểm soát d5 và không bị ghim trong vị trí này.',
  ],
  blackPlan: [
    'Dùng ...Ne4 để đề nghị đổi Tượng e7 và giảm sức ép từ Tượng h4. Sau Bxe7, ăn lại bằng Hậu rồi hoàn thành phát triển.',
    '...Nbd7 là một cách chuẩn bị trung tâm khác cũng lành mạnh; không bắt buộc phải đổi quân bằng mọi giá nếu bố trí đối phương thay đổi.',
    'Giữ hàng tốt che Vua trong lúc tìm ...c5. ...g5 đuổi Tượng nhưng tạo điểm tiếp xúc cho h4 và không giúp giải phóng Tượng c8 ngay.',
  ],
  keyTakeaways: ['Đổi bớt quân có thể là một biện pháp phòng thủ chủ động.', 'Đánh giá lần đổi theo các cột và ô trung tâm còn lại, không chỉ số quân bị đổi.', 'Một đòn chĩa không có giá trị nếu quân thực hiện có thể bị tốt ăn ngay.'],
  lines: [
    v(`${id}-accepted`, 'Đổi ở c5 rồi đưa Mã vào e4', 'accepted', base, 'Sau khi Đen đã giải phóng bằng ...c5, Trắng có thể làm rõ cấu trúc và đổi Mã để tăng hoạt động Hậu.', [
      ['dxc5', 'Trắng đổi tốt d4 lấy tốt c5.'], ['Qxc5', 'Hậu đen thu hồi tốt.'], ['Ne4', 'Mã c3 tiến lên e4 với nhịp đánh Hậu c5.'], ['Nxe4', 'Mã f6 đổi lấy Mã e4.'], ['Qxe4', 'Hậu trắng ăn lại và hoạt động ở trung tâm.'], ['Rfd8', 'Xe f8 vào cột d mở để tranh chấp.'],
    ]),
    v(`${id}-defense`, 'Lasker: đổi Tượng để giảm sức ép', 'defense', entry, '...Ne4 đưa Mã khỏi đường Tượng h4 và đề nghị đổi Tượng e7. Đen vẫn phải tiếp tục chuẩn bị đòn phá trung tâm sau khi đổi.', [
      ['Ne4', 'Mã vào trung tâm, mở đường đổi Tượng h4 với Tượng e7.'], ['Bxe7', 'Trắng đổi Tượng trên e7.'], ['Qxe7', 'Đen ăn lại, giữ cân bằng vật chất.'], ['Qc2', 'Hậu trắng hỗ trợ trung tâm và nhìn cột c.'], ['Nf6', 'Mã trở về để giữ d5 và hỗ trợ phát triển.'], ['Bd3', 'Trắng đưa Tượng ra, chuẩn bị nhập thành.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'sideline', setup: base, title: 'Tranh trung tâm sau khi Đen đã chơi ...c5', goal: 'plan', context: 'Trắng đã nhập thành và đặt Xe d1. Đen có Hậu e7, Mã f6/c6 và tốt e6 còn kiểm soát d5.', prompt: 'Chọn cách tăng hoạt động hoặc làm rõ cấu trúc mà không bỏ quân ở d5.', takeaway: 'Trước đòn chĩa, kiểm tra mọi tốt có thể ăn ô đến của Mã.', choices: [
      a('Rac1: đưa Xe còn lại vào trận', true, 'Trắng tăng sức ép cột c và giữ quyền lựa chọn cấu trúc. Nếu Đen đổi ở d4, các quân trắng có thể ăn lại theo thứ tự.', [['Rac1', 'Xe a1 phối hợp với Xe d1.'], ['cxd4', 'Đen làm rõ căng thẳng trung tâm.'], ['Nxd4', 'Mã f3 ăn lại tốt d4.'], ['Nxd4', 'Mã c6 đổi Mã d4.'], ['Rxd4', 'Xe d1 ăn lại, hoạt động trên hàng tư.']]),
      a('dxc5: đổi tốt rồi dùng e4', true, 'Sau ...Qxc5, Ne4 đưa Mã vào trung tâm với nhịp đánh Hậu. Trắng có thể đổi Mã và giữ quân hoạt động.', [['dxc5', 'Trắng làm rõ cấu trúc.'], ['Qxc5', 'Hậu đen lấy lại tốt.'], ['Ne4', 'Mã c3 đánh Hậu c5.'], ['Nxe4', 'Đen đổi Mã.'], ['Qxe4', 'Hậu trắng trở nên hoạt động.']]),
      a('Nd5: chĩa Hậu và Mã ngay', false, 'Ô d5 vẫn bị tốt e6 kiểm soát. Tốt e6 không ghim vào Vua hay Hậu, nên ...exd5 lấy Mã và phá ý tưởng chĩa.', [['Nd5', 'Mã nhảy vào ô bị tốt e6 kiểm soát.'], ['exd5', 'Đen lấy Mã bằng tốt.'], ['Be2', 'Trắng giữ Tượng, tìm cách tổ chức lại quân.'], ['c4', 'Đen tiến tốt với lợi thế hơn quân nhẹ.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: entry, title: 'Giảm thế chật mà vẫn giữ hàng tốt che Vua', goal: 'plan', context: 'Tượng h4 nhìn qua Mã f6 tới Tượng e7. Đen có thể đổi bớt quân hoặc tăng hỗ trợ trung tâm trước khi giải phóng bằng ...c5.', prompt: 'Chọn cách cải thiện thế trận và giữ cấu trúc quanh Vua. Có hai kế hoạch lành mạnh.', takeaway: 'Đuổi một Tượng chưa chắc cải thiện thế trận nếu các tốt vừa tiến trở thành mục tiêu phản công.', choices: [
      a('...Ne4: đề nghị đổi Tượng', true, 'Mã rời f6 mở đường đổi Tượng, giúp Đen giảm số quân trong một thế ít không gian. Đây là ý tưởng của phòng thủ Lasker.', [['Ne4', 'Mã vào trung tâm và mở đường đổi Tượng.'], ['Bxe7', 'Trắng đổi Tượng e7.'], ['Qxe7', 'Hậu ăn lại.'], ['Qc2', 'Trắng tiếp tục sức ép trung tâm.']]),
      a('...Nbd7: thêm quân hỗ trợ trung tâm', true, 'Cũng là cách chơi vững. Đen giữ cấu trúc quanh Vua và thêm Mã hỗ trợ cho đòn phá ...c5.', [['Nbd7', 'Mã b8 phát triển, hỗ trợ các ô trung tâm.'], ['Rc1', 'Trắng đặt Xe lên cột c.'], ['c5', 'Đen thách thức trung tâm với các quân đã phát triển.'], ['cxd5', 'Trắng làm rõ cấu trúc.']]),
      a('...g5: đuổi Tượng bằng hàng tốt che Vua', false, 'Đen giành không gian nhưng làm yếu vùng trước Vua. Trắng rút Bg3 rồi dùng h4 tạo điểm tiếp xúc; nước này không đạt mục tiêu giảm sức ép mà vẫn giữ cấu trúc của bài.', [['g5', 'Đen đẩy tốt che Vua để đuổi Tượng.'], ['Bg3', 'Tượng rút và vẫn hoạt động trên đường chéo.'], ['c5', 'Đen tìm phản công ở trung tâm.'], ['h4', 'Trắng lập tức tấn công tốt g5 và có thể mở cột h.']]),
    ] }),
  ],
  sources: [source],
};

export default study;
