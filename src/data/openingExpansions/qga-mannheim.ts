import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'qga-mannheim';
const base = '1.d4 d5 2.c4 dxc4 3.Nf3 Nf6 4.Qa4+ c6 5.Qxc4 e6 6.Qc2';
const source = { label: 'Lichess · Queen’s Gambit Accepted: Mannheim Variation; phân tích huấn luyện', url: 'https://github.com/lichess-org/chess-openings/blob/master/d.tsv#L258' };

export default {
  id,
  intro: 'Mannheim lấy lại tốt c4 bằng Qa4+ và Qxc4, rồi thường đưa Hậu về c2. Trắng giữ hai tốt trung tâm d–e nhưng đã dùng nhiều nhịp cho Hậu. Đen có thể dùng thời gian đó để phát triển và đánh d4 bằng ...c5.',
  practicalUse: 'Phù hợp để học sự đánh đổi giữa lấy lại vật chất ngay và tốc độ phát triển. Sau khi Hậu về c2, ưu tiên phối hợp quân và an toàn Vua; tiếp tục săn tốt thường giúp đối phương mở trung tâm có lợi.',
  whitePlan: [
    'Sau Qxc4–Qc2, phát triển bằng e3 và Tượng f1, hoặc g3–Bg2; đưa Vua ra khỏi trung tâm trước khi mở thêm cột.',
    'Gặp ...c5, tính cả dxc5 lẫn giữ căng thẳng. Nếu ...cxd4, Nxd4 thường đưa Mã vào trung tâm nhưng phải kiểm tra ...e5 đuổi Mã.',
    'Bảo vệ d4 và theo dõi nhịp ...Nc6, ...Nb4 tấn công Hậu c2. Không ăn c5 bằng Hậu khi Tượng f8 có thể lấy lại.',
  ],
  blackPlan: [
    'Sau Qa4+, ...c6 chặn đường chiếu; chấp nhận Trắng lấy lại c4 để tiếp tục ...e6 và phát triển quân.',
    'Dùng ...c5 tranh d4 hoặc chuẩn bị bằng ...Nbd7. Khi đổi ở c5, kiểm tra có thể lấy lại bằng Tượng thay vì cố giữ tốt hơn.',
    'Nhập thành và phối hợp quân trước khi săn tốt. Tốt d4 được Mã f3 bảo vệ, nên ...Qxd4 không phải một nước ăn miễn phí.',
  ],
  keyTakeaways: [
    'Hậu lấy lại tốt được, nhưng các nhịp đi Hậu làm nghĩa vụ phát triển cấp bách hơn.',
    'Cột và đường chéo mở quyết định việc một tốt có thực sự bị bỏ rơi hay không.',
    'Cả e3 và g3 đều là kế hoạch phát triển có thể chơi; lựa chọn cần đi kèm cách bảo vệ d4 và đưa Vua an toàn.',
  ],
  lines: [
    v('qga-mannheim-accepted', 'Lấy lại c4 rồi hoàn tất phát triển', 'accepted', '1.d4 d5 2.c4 dxc4 3.Nf3 Nf6 4.Qa4+', 'Hậu hoàn thành nhiệm vụ lấy lại tốt rồi nhường thời gian cho quân nhẹ. Phản công ...c5 buộc Trắng quan tâm d4.', [
      ['c6', 'Tốt chặn đường chéo a4–e8 đang chiếu Vua.'], ['Qxc4', 'Trắng lấy lại tốt bằng Hậu.'], ['e6', 'Đen mở đường cho Tượng f8 và giữ các ô trung tâm.'], ['Qc2', 'Hậu rút về, tránh đứng lâu ở c4 trước các nhịp phát triển.'], ['c5', 'Đen dùng nhịp của mình để đánh d4.'], ['e3', 'Trắng củng cố d4 và mở đường Tượng f1.'], ['Nc6', 'Đen phát triển, tăng sức ép lên d4.'], ['Bb5', 'Trắng phát triển Tượng và ghim Mã c6 vào Vua.'],
    ]),
    v('qga-mannheim-defense', 'Chuẩn bị phản công bằng quân nhẹ', 'defense', base, 'Đen cũng có thể chuẩn bị ...c5 bằng ...Nbd7. Hai bên tiếp tục phát triển, thay vì coi việc hơn tốt tạm thời là mục tiêu duy nhất.', [
      ['Nbd7', 'Mã b8 phát triển, hỗ trợ ...c5 và e5.'], ['g3', 'Trắng chuẩn bị Tượng g2 và nhập thành.'], ['c5', 'Đen thách thức d4 khi quân đã phối hợp hơn.'], ['Bg2', 'Tượng vào đường chéo dài; Mã f3 vẫn chắn một phần đường đi.'], ['cxd4', 'Đen đổi tốt để làm rõ cấu trúc.'], ['Nxd4', 'Mã lấy lại tốt, tăng hoạt động trung tâm.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: `${base} c5`, title: 'Hậu đã đi nhiều: giải quyết d4', goal: 'plan', context: 'Đen vừa dùng ...c5 đánh d4. Hậu c2 nhìn thấy tốt c5, còn Trắng chưa đưa Tượng f1 và Vua vào vị trí an toàn.', prompt: 'Chọn kế hoạch phát triển giữ được phối hợp trung tâm. Có hai đáp án; kiểm tra quân bảo vệ c5 trước khi dùng Hậu ăn tốt.', takeaway: 'Lấy lại tốt khai cuộc xong, hãy chuyển nhịp cho quân nhẹ và kiểm tra các đường bảo vệ từ xa.', choices: [
      a('e3: củng cố d4 và mở Tượng', true, 'Một cách phát triển chắc chắn: d4 có thêm tốt bảo vệ, và sau đổi ở d4 Mã có thể ăn lại. ...e5 vẫn có thể đuổi Mã nên Trắng phải tiếp tục phối hợp.', [['e3', 'Tốt e hỗ trợ d4 và mở Tượng f1.'], ['cxd4', 'Đen đổi ở điểm đang gây áp lực.'], ['Nxd4', 'Mã lấy lại, giữ cân bằng vật chất.'], ['e5', 'Đen dùng tốt trung tâm đuổi Mã.'], ['Nf3', 'Mã trở về ô phát triển an toàn.'], ['Nc6', 'Đen phát triển và giữ e5.']]),
      a('g3: chuẩn bị Tượng g2', true, 'Cũng là kế hoạch có thể chơi. Trắng chọn fianchetto thay cho e3; sau khi Mã ăn lại d4, Tượng g2 sẽ có đường chéo thông hơn. Đen vẫn có phản công.', [['g3', 'Trắng chuẩn bị fianchetto.'], ['cxd4', 'Đen làm rõ căng thẳng trung tâm.'], ['Nxd4', 'Mã lấy lại tốt và rời đường chéo của Tượng tương lai.'], ['Nc6', 'Đen đưa thêm quân đánh d4.'], ['Nxc6', 'Trắng đổi Mã để giảm áp lực.'], ['bxc6', 'Đen ăn lại, nhận cấu trúc khác và cột b nửa mở.']]),
      a('Qxc5: lấy tốt bằng Hậu lần nữa', false, 'Tượng f8 bảo vệ c5 qua e7 và d6. Sau ...Bxc5, dxc5 chỉ thu lại một Tượng để đổi lấy Hậu; đây là mất vật chất rõ rệt.', [['Qxc5', 'Hậu ăn vào ô được Tượng f8 bảo vệ.'], ['Bxc5', 'Tượng lấy Hậu theo đường chéo đã mở.'], ['dxc5', 'Trắng chỉ thu lại Tượng, không bù được Hậu.'], ['O-O', 'Đen đưa Vua an toàn với ưu thế vật chất.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: base, title: 'Dùng nhịp Hậu để phản công', goal: 'plan', context: 'Trắng đã lấy lại c4 rồi rút Hậu về c2. Đen muốn phản công trước khi Trắng phát triển xong, nhưng e5 chưa được quân nào bảo vệ.', prompt: 'Chọn cách phát triển hoặc thách thức d4 mà chưa phải thí tốt. Có hai lựa chọn phù hợp; so sánh điều kiện thực hiện ...c5 và ...e5.', takeaway: 'Cùng là phá trung tâm, nhưng ...c5 được Tượng f8 hỗ trợ còn ...e5 cần thêm chuẩn bị.', choices: [
      a('...c5: đánh d4 bằng tốt', true, 'Phản công trực tiếp, không cần đặt Hậu vào nguy hiểm. Nếu Trắng đổi ở c5, Đen có thể lấy lại bằng Tượng và phát triển cùng lúc.', [['c5', 'Tốt c tấn công d4.'], ['dxc5', 'Trắng giải quyết căng thẳng bằng trao đổi.'], ['Bxc5', 'Tượng phát triển bằng nước ăn lại.'], ['e3', 'Trắng mở Tượng f1 và củng cố thế trận.']]),
      a('...Nbd7: phát triển để hỗ trợ ...c5', true, 'Cũng phù hợp: Mã chuẩn bị phản công và giữ các ô trung tâm. Trắng có thêm một nhịp bố trí quân, nên Đen vẫn cần sớm tranh d4.', [['Nbd7', 'Mã hỗ trợ c5 và e5.'], ['g3', 'Trắng chuẩn bị Tượng g2.'], ['c5', 'Đen thực hiện phản công trung tâm.'], ['Bg2', 'Trắng hoàn tất fianchetto.']]),
      a('...e5: phá trung tâm ngay bằng tốt e', false, '...e5 chưa được hỗ trợ: dxe5 lấy tốt mà Đen không ăn lại được ngay. Đen có thể tìm hoạt động bằng ...Nd5 và ...Bg4, nhưng phải chấp nhận thí tốt và thế kém thuận lợi hơn; nước này không đáp ứng nhiệm vụ hiện tại.', [['e5', 'Đen đẩy tốt vào trung tâm trước khi có quân giữ e5.'], ['dxe5', 'Trắng lấy tốt và tấn công Mã f6.'], ['Nd5', 'Mã tìm ô trung tâm để bù thời gian.'], ['a3', 'Trắng giữ b4, hạn chế quân đen vào gây rối.'], ['Bg4', 'Tượng tấn công Mã f3; đây không phải ghim vì Hậu trắng đã ở c2.'], ['e3', 'Trắng chuẩn bị Tượng f1 và giữ tốt hơn.']]),
    ] }),
  ],
  sources: [source],
} satisfies OpeningStudy;
