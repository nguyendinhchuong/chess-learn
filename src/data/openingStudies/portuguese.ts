import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'portuguese-gambit';
const base = '1.e4 d5 2.exd5 Nf6 3.d4 Bg4';
const source = SOURCES.portuguese;
export const portuguese: OpeningStudy = {
  id,
  intro: 'Portuguese trong Scandinavian bắt đầu khi Đen đưa Tượng ra g4 thay vì vội lấy lại tốt d5. Tượng gây áp lực dọc đường g4–f3–e2–d1, khiến Trắng phải chú ý vị trí Hậu và thứ tự phát triển. Nhánh Bb5+ c6 còn mời Trắng nhận thêm một tốt để Đen đưa Mã b8 ra bằng nhịp.',
  practicalUse: 'Đen tìm hoạt động quân và những quyết định khó ngay từ khai cuộc. Tuy vậy, Trắng có các cách giữ ưu thế hoặc đơn giản hóa; đặc biệt f3 rồi g4 có thể đuổi Tượng và giữ trung tâm. Đen cần biết rút Tượng đúng lúc, không coi mọi tốt bị đẩy là lý do để thí thêm quân.',
  whitePlan: [
    'Trước mỗi nước phát triển, kiểm tra đường chéo Tượng g4 tới Hậu d1. Khi f3 và e2 còn trống, Hậu đang bị Tượng nhìn trực tiếp.',
    'f3 và g4 đuổi Tượng, nhưng cũng dùng thời gian và làm tốt cánh Vua tiến cao. Nối tiếp bằng c4, Nc3 và đưa Vua tới nơi an toàn.',
    'Be2 cho phép đổi Tượng g4. Sau ...Bxe2, ăn lại bằng Hậu hoặc Mã rồi phát triển; không bỏ qua Tượng đang đe dọa Hậu d1.',
  ],
  blackPlan: [
    'Khai thác sự phối hợp của Tượng g4 và Mã f6. Trong nhánh ...c6 dxc6 Nxc6, các nước chiếu của Hậu có thể đồng thời đánh Tượng b5.',
    'Khi f3, ...Bf5 và g4 xuất hiện, rút ...Bg6 để giữ quân. Chỉ thí Tượng khi đã tính được bù đắp cụ thể.',
    'Chống Be2 bằng cách đổi Tượng và lấy lại d5 khi thuận lợi. Hoàn thành ...e6, phát triển Tượng f8 và nhập thành thay vì cố giữ thế bẫy.',
  ],
  keyTakeaways: ['Đường g4–d1 là dấu hiệu chiến thuật phải kiểm tra ở cả hai phía.', 'Đen có hoạt động quân, nhưng ...Bxg4 không tự động đúng khi bị đuổi Tượng.', 'Be2 và ăn lại trên e2 là cách chuyển sang một ván cờ phát triển thông thường.'],
  lines: [
    v('portuguese-accepted', 'Nhận tốt c6: phát triển có phòng bị', 'accepted', `${base} 4.Bb5+ c6 5.dxc6`, 'Trắng nhận thêm tốt nhưng phải đưa quân ra có thứ tự. Nf3 chặn đường Tượng g4 tới Hậu d1, cho phép nhập thành mà không bỏ Hậu.', [
      ['Nxc6', 'Đen lấy lại tốt c6 bằng cách phát triển Mã.'], ['Nf3', 'Mã chắn đường g4–d1, dù đang bị ghim tương đối vào Hậu.'], ['e6', 'Đen mở đường Tượng f8.'], ['O-O', 'Trắng đưa Vua về cánh Vua.'], ['Bd6', 'Tượng hướng về h2.'], ['h3', 'Trắng hỏi Tượng g4 trước khi mở thêm trung tâm.'], ['Bh5', 'Tượng rút và giữ đường chéo về f3.'], ['c3', 'Trắng củng cố d4, chuẩn bị phát triển Mã b1.'],
    ]),
    v('portuguese-defense', 'Bị f3–g4 đuổi: bảo toàn Tượng', 'defense', `${base} 4.f3 Bf5 5.g4`, 'Đen phải chấp nhận rằng Trắng đã giành không gian. Giữ Tượng và đánh trung tâm bằng ...e6 tốt hơn việc thí quân theo cảm giác.', [
      ['Bg6', 'Rút Tượng khỏi đòn tốt g4.'], ['c4', 'Trắng giữ d5 và tăng không gian trung tâm.'], ['e6', 'Đen đánh d5 thay vì tiếp tục đẩy tốt cánh Vua.'], ['Nc3', 'Trắng phát triển Mã.'], ['exd5', 'Đen đổi tốt để giảm trung tâm của Trắng.'], ['g5', 'Tốt g đuổi Mã f6.'], ['Nfd7', 'Mã f6 lùi, giữ quân.'], ['Nxd5', 'Trắng lấy lại tốt d5 với một Mã hoạt động.'],
    ]),
    v('portuguese-sideline', 'Be2: đổi Tượng và phát triển', 'sideline', `${base} 4.Be2`, 'Trắng có thể giảm sắc thái chiến thuật bằng cách đề nghị đổi Tượng. Đen lấy lại d5, còn Trắng dùng các nước phát triển để gây sức ép lên Hậu.', [
      ['Bxe2', 'Đen đổi Tượng chủ động.'], ['Qxe2', 'Hậu ăn lại, giải phóng d1.'], ['Qxd5', 'Đen lấy lại tốt d5.'], ['Nf3', 'Mã phát triển và chuẩn bị nhập thành.'], ['e6', 'Đen mở đường Tượng f8.'], ['Nc3', 'Mã phát triển với nhịp đánh Hậu.'], ['Qa5', 'Hậu tránh đòn Mã.'], ['O-O', 'Trắng hoàn tất an toàn Vua.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'portuguese-punish', scenario: 'punish', setup: `${base} 4.Bb5+ c6 5.dxc6 Nxc6 6.Be3`, title: 'Trắng phát triển mà quên Hậu', goal: 'calculate', context: 'Trắng vừa đi Be3. f3 và e2 đều trống; Tượng g4 vẫn hướng tới Hậu d1.', prompt: 'Tìm cách giành lợi thế vật chất lớn ngay. Có hai đòn chiến thuật phù hợp trong các lựa chọn.', takeaway: 'Phát triển quân chỉ tốt khi không bỏ một quân khác trên đường tấn công.', choices: [
      a('...Bxd1: lấy Hậu ngay', true, 'Đường g4–f3–e2–d1 trống. Đen lấy Hậu bằng Tượng; dù Vua ăn lại, phần vật chất thu được vẫn rất lớn.', [['Bxd1', 'Tượng lấy Hậu trên đường chéo mở.'], ['Kxd1', 'Vua ăn lại nhưng mất quyền nhập thành.'], ['e6', 'Đen tiếp tục phát triển, không cần thí thêm.'], ['a4', 'Trắng tìm hoạt động cánh Hậu trong thế thiếu vật chất.']]),
      a('...Qa5+: chiếu rồi lấy Tượng b5', true, 'Đây cũng là đòn thắng vật chất: Hậu vừa chiếu Vua trên đường a5–e1 vừa đánh Tượng b5. Lấy Hậu trực tiếp mạnh hơn, nhưng đòn chĩa này vẫn đạt mục tiêu.', [['Qa5+', 'Hậu chiếu và tấn công Tượng b5.'], ['Qd2', 'Trắng dùng Hậu che đường chiếu.'], ['Qxb5', 'Đen lấy Tượng.'], ['Nc3', 'Mã ra với nhịp đánh Hậu.'], ['Qa6', 'Hậu rút, giữ quân hơn.'], ['f3', 'Trắng tiếp tục đuổi Tượng g4 để phát triển.']]),
      a('...Qb6: nhắm b2', false, 'Qb6 bỏ qua hai đòn thắng vật chất. Trắng kịp đổi Mã c6 bằng chiếu rồi dùng Nf3 chắn đường tới Hậu; Đen mất cơ hội đang có.', [['Qb6', 'Hậu đi tìm tốt b2.'], ['Bxc6+', 'Trắng đổi Mã c6 với chiếu.'], ['bxc6', 'Đen ăn lại.'], ['Nf3', 'Mã chắn đường Tượng g4 tới Hậu d1.']]),
    ] }),
    ex(id, source, { slug: 'portuguese-defend', scenario: 'defend', setup: `${base} 4.f3 Bf5 5.g4`, title: 'Tượng f5 bị đuổi lần nữa', goal: 'defend', context: 'Trắng dùng f3 rồi g4 để lấy không gian. Đen cần giữ quân và tìm phản công trung tâm.', prompt: 'Chọn cách phòng thủ giữ Tượng, tránh thí quân không đủ bù đắp.', takeaway: 'Không phải mọi nước đẩy tốt quanh Vua đều có thể bị trừng phạt bằng một đòn thí.', choices: [
      a('...Bg6: rút Tượng và đánh d5 sau', true, 'Giữ Tượng là phương án đúng. Đen có thể tiếp tục ...e6 để đánh trung tâm; Trắng vẫn có không gian và một thế thuận lợi hơn.', [['Bg6', 'Tượng rời ô bị tốt g4 tấn công.'], ['c4', 'Trắng củng cố d5.'], ['e6', 'Đen phản công trung tâm.'], ['Nc3', 'Trắng phát triển thêm quân.']]),
      a('...Bxg4: thí Tượng lấy tốt', false, 'Sau fxg4, Đen thiếu Tượng mà chưa có đòn buộc đủ mạnh vào Vua. Lấy lại d5 không bù được quân đã mất.', [['Bxg4', 'Đen đổi Tượng lấy tốt g4.'], ['fxg4', 'Trắng nhận quân thí.'], ['Nxd5', 'Mã lấy lại tốt d5.'], ['Nf3', 'Trắng phát triển để củng cố quân hơn.']]),
      a('...Bxc2: ăn tốt c2 bằng Tượng', false, 'Tượng đi qua e4 và d3 để lấy c2, nhưng Hậu d1 có thể ăn lại. Đen đã đổi một quân lấy tốt mà không tạo ra đòn tấn công tương xứng.', [['Bxc2', 'Tượng lấy c2 nhưng nằm trong tầm Hậu.'], ['Qxc2', 'Trắng ăn Tượng.'], ['Nxd5', 'Đen thu hồi tốt d5.'], ['Nc3', 'Trắng phát triển và thách thức Mã d5.']]),
    ] }),
    ex(id, source, { slug: 'portuguese-sideline', scenario: 'sideline', setup: `${base} 4.Be2 Bxe2`, title: 'Trắng chọn cách ăn lại trên e2', goal: 'plan', context: 'Đen đã đổi Tượng g4 lấy Tượng e2. Tượng đen hiện trên e2 còn nhìn Hậu d1.', prompt: 'Ăn lại Tượng để giữ vật chất và chuẩn bị phát triển. Cả Hậu lẫn Mã đều có thể làm nhiệm vụ.', takeaway: 'Đơn giản hóa chỉ có tác dụng khi hoàn tất trao đổi quân trước khi đi việc khác.', choices: [
      a('Qxe2: ăn lại bằng Hậu', true, 'Cách tự nhiên: Hậu ăn Tượng, rồi Nf3 và Nc3 giúp Trắng phát triển. Đen có thể lấy lại d5 nhưng không có chiến thuật thắng Hậu.', [['Qxe2', 'Hậu hoàn tất trao đổi Tượng.'], ['Qxd5', 'Đen lấy lại tốt trung tâm.'], ['Nf3', 'Trắng chuẩn bị nhập thành.'], ['e6', 'Đen mở đường Tượng f8.']]),
      a('Nxe2: phát triển Mã bằng nước ăn', true, 'Cũng là lựa chọn lành mạnh. Mã g1 ra e2, Trắng có thể nhập thành ngay sau khi Đen lấy d5.', [['Nxe2', 'Mã g1 phát triển và lấy lại Tượng.'], ['Qxd5', 'Đen thu hồi tốt.'], ['O-O', 'Trắng đưa Vua về an toàn.'], ['Nc6', 'Đen tiếp tục phát triển.']]),
      a('Nc3: phát triển Mã còn lại trước', false, 'Bỏ Tượng ở e2 cho phép ...Bxd1 lấy Hậu. Một nước phát triển không thể thay cho việc giải quyết đe dọa trực tiếp.', [['Nc3', 'Trắng bỏ qua Tượng đang nhìn Hậu d1.'], ['Bxd1', 'Đen lấy Hậu.'], ['Nxd1', 'Mã ăn lại Tượng nhưng không bù được Hậu đã mất.'], ['Na6', 'Đen tiếp tục phát triển với lợi thế vật chất lớn.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
