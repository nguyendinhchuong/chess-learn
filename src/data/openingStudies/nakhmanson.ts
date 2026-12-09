import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'nakhmanson-gambit';
const base = '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d4 exd4 5.O-O Nxe4 6.Nc3';
const checked = `${base} dxc3 7.Bxf7+ Kxf7 8.Qd5+`;
const source = SOURCES.nakhmanson;
export const nakhmanson: OpeningStudy = {
  id,
  intro: 'Nakhmanson đưa Mã lên c3 khi tốt đen đang ở d4. Nếu Đen ăn Mã bằng tốt, Trắng còn có Bxf7+ để kéo Vua ra rồi Qd5+. Trắng đầu tư rất nhiều vật chất, nên từng nước chiếu, đường Xe và quân bị ghim đều phải được tính cụ thể.',
  practicalUse: 'Đây là lựa chọn nhiều rủi ro, phù hợp để luyện tính toán trong thế Vua hở. Đen có thể giảm nguy hiểm bằng ...Nxc3 thay vì nhận thêm quân qua ...dxc3. Ngay cả khi nhận, Vua đen vẫn có đường phòng thủ; đừng đồng nhất vẻ nguy hiểm với một đòn thắng cưỡng bức.',
  whitePlan: [
    'Sau ...dxc3, tính Bxf7+ và Qd5+ như một chuỗi phối hợp. Kiểm tra từng ô rút Vua trước khi dùng thêm tốt g hoặc h.',
    'Nếu Vua về e8, Re1 ghim Mã e4 theo cột e. Nếu Vua tới g6, Qxe4+ lấy Mã với chiếu và có thể nối bằng Ng5+.',
    'Khi Đen chọn ...Nxc3, ưu tiên bxc3 để thu hồi Mã, hoặc Re1+ rồi mới ăn lại. Không bỏ Mã c3 đang tấn công Hậu d1.',
  ],
  blackPlan: [
    'Có thể chọn ...Nxc3, đổi một đôi Mã và giảm số quân tấn công. Sau khi Trắng ăn lại, dùng ...d5 hoặc phát triển rồi nhập thành.',
    'Nếu nhận ...dxc3 và đối mặt Qd5+, tính ...Ke8 và ...Kf6 cụ thể. ...Kg6 để Qxe4+ đến với nhịp và làm Vua khó chống đỡ hơn nhiều.',
    'Sẵn sàng trả vật chất để chặn các đường tấn công. Vua an toàn và quân phối hợp có giá trị hơn việc cố giữ nguyên mọi quân đã ăn.',
  ],
  keyTakeaways: ['Hai quân thí chỉ có ý nghĩa khi các nước tiếp theo tạo nhịp thật.', 'Vua về e8 và Vua đi g6 tạo hai bài toán khác nhau trên cột e và đường chéo e4–g6.', '...Nxc3 là một nhánh riêng: Trắng cần ăn lại, không áp dụng máy móc đòn Bxf7+.'],
  lines: [
    v('nakhmanson-accepted', 'Nhận Mã: kéo Vua ra bằng chiếu', 'accepted', base, 'Biến này giải thích cơ chế tấn công, không khẳng định Trắng thắng. Sau các quân thí, Đen còn phòng thủ được nếu chọn đường Vua và trả vật chất đúng lúc.', [
      ['dxc3', 'Đen ăn Mã bằng tốt, chấp nhận để Trắng mở đợt chiếu.'], ['Bxf7+', 'Tượng lấy f7 với chiếu, mời Vua ra khỏi e8.'], ['Kxf7', 'Vua nhận Tượng và mất quyền nhập thành.'], ['Qd5+', 'Hậu chiếu theo đường chéo d5–e6–f7.'], ['Ke8', 'Vua quay về e8, tránh đi xa sang cánh Vua.'], ['Re1', 'Xe ghim Mã e4 vào Vua e8 trên cột e.'], ['Qf6', 'Đen đưa Hậu ra, chuẩn bị phối hợp với ...Be7.'], ['Bg5', 'Tượng phát triển bằng nhịp tấn công Hậu f6.'],
    ]),
    v('nakhmanson-defense', 'Vua về e8: trả vật chất để phối hợp', 'defense', checked, 'Đen không giữ quân bằng mọi giá. Biến minh họa cho thấy có thể nhường Hậu để nhận thêm quân tấn công, tạo một thế vật chất mất cân đối nhưng còn chống đỡ được.', [
      ['Ke8', 'Vua trở về; các đòn trên cột e phải được tính tiếp.'], ['Re1', 'Trắng ghim Mã e4.'], ['Qf6', 'Hậu ra f6 để phối hợp phòng thủ.'], ['Bg5', 'Tượng tấn công Hậu.'], ['Be7', 'Đen phát triển Tượng và chặn cột e phía trước Vua.'], ['Bxf6', 'Trắng lấy Hậu.'], ['Nxf6', 'Mã e4 không còn bị ghim, ăn lại Tượng.'], ['Qd3', 'Trắng giữ Hậu để tiếp tục gây sức ép; cán cân quân cần đánh giá lại.'],
    ]),
    v('nakhmanson-sideline', '...Nxc3: đổi Mã thay vì nhận quân thí', 'sideline', base, 'Đen dùng Mã e4 đổi Mã c3, giữ một thế có thể phát triển bình thường. Trắng lấy lại quân và dùng tốt c để thách thức trung tâm.', [
      ['Nxc3', 'Đổi đôi Mã thay vì ăn bằng tốt d4.'], ['bxc3', 'Trắng thu hồi Mã và mở cột b.'], ['d5', 'Đen chiếm trung tâm với nhịp đánh Tượng c4.'], ['Bb5', 'Tượng giữ hoạt động trên đường chéo b5–e8.'], ['Be7', 'Đen chuẩn bị nhập thành.'], ['Ne5', 'Mã trắng tiến vào trung tâm.'], ['Bd7', 'Đen phát triển Tượng c8 và thêm quân bảo vệ c6.'], ['Nxd7', 'Trắng chọn đổi quân để giảm lực lượng phòng thủ.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'nakhmanson-punish', scenario: 'punish', setup: `${checked} Kg6`, title: 'Vua g6 đứng trên đường chéo', goal: 'calculate', context: 'Đen vừa rút Vua từ f7 sang g6. Mã đen ở e4 có thể bị Hậu d5 ăn.', prompt: 'Tìm nước bắt quân kèm chiếu ngay, để thu hồi Mã và nối đợt tấn công bằng nhịp.', takeaway: 'Ăn quân với chiếu có thể kết hợp thu hồi vật chất và giữ quyền chủ động.', choices: [
      a('Qxe4+: lấy Mã với chiếu', true, 'Hậu e4 vừa lấy Mã vừa chiếu Vua g6 qua f5. Sau khi Vua rút, Ng5+ đưa thêm quân vào; đây là cách trực tiếp đạt mục tiêu.', [['Qxe4+', 'Hậu lấy Mã và chiếu trên đường e4–f5–g6.'], ['Kf7', 'Vua quay về f7.'], ['Ng5+', 'Mã f3 tham gia bằng chiếu.'], ['Qxg5', 'Đen dùng Hậu lấy Mã để giảm sức ép.'], ['Bxg5', 'Tượng c1 lấy Hậu qua đường chéo d2–e3–f4–g5.'], ['h6', 'Đen đuổi Tượng để tìm hoạt động trong thế thiếu vật chất.']]),
      a('g4: chặn các ô quanh Vua', false, 'g4 cũng là một nước tấn công mạnh và có thể giữ ưu thế lớn, nhưng không bắt quân kèm chiếu ngay nên không đáp ứng yêu cầu cụ thể. Đừng hiểu lựa chọn này là một nước thua.', [['g4', 'Tốt kiểm soát f5 và h5, nhưng chưa chiếu.'], ['d6', 'Đen mở đường Tượng c8.'], ['Qxe4+', 'Trắng vẫn cần lấy Mã bằng chiếu.'], ['Kf7', 'Vua lùi, Trắng tiếp tục tính Ng5+.']]),
      a('h4: đẩy tốt trước', false, 'h4 chưa thu hồi quân và cho Đen thời gian đưa Hậu e8 vào phòng thủ. Đòn tấn công không còn mạnh như việc lấy e4 ngay.', [['h4', 'Trắng đẩy tốt nhưng chưa tạo chiếu.'], ['Qe8', 'Hậu đen thêm kiểm soát vào các đường quanh Vua.'], ['h5+', 'Tốt tiến tới h5 mới chiếu Vua g6.'], ['Kf6', 'Vua rút về, Trắng vẫn phải tìm bù đắp cho quân thí.']]),
    ] }),
    ex(id, source, { slug: 'nakhmanson-defend', scenario: 'defend', setup: checked, title: 'Đen chọn đường rút Vua', goal: 'defend', context: 'Sau hai quân thí của Trắng, Qd5+ đang chiếu Vua f7. Đen hơn vật chất nhưng phải giải quyết thế tấn công.', prompt: 'Chọn ô Vua giữ được khả năng phòng thủ. Có hai đáp án; ô trông xa quân trắng hơn chưa chắc an toàn hơn.', takeaway: 'Đánh giá ô rút Vua bằng các nước chiếu tiếp theo, không chỉ khoảng cách tới quân đối phương.', choices: [
      a('...Ke8: trở về e8', true, 'Đen còn phòng thủ được dù cột e trở thành mục tiêu. Cần chuẩn bị ...Be7 để giảm đòn ghim và sẵn sàng trả vật chất khi cần.', [['Ke8', 'Vua quay về hàng cuối.'], ['Re1', 'Xe ghim Mã e4.'], ['Qf6', 'Hậu tham gia phối hợp.'], ['Bg5', 'Trắng phát triển với nhịp đánh Hậu; Đen vẫn phải tính tiếp.']]),
      a('...Kf6: đứng ở f6 và tính cụ thể', true, 'Dáng Vua có vẻ mạo hiểm, nhưng đây cũng là đường chống đỡ được. Qxe4 không có chiếu lên Vua f6, nên Đen có thời gian phát triển và đánh trung tâm.', [['Kf6', 'Vua rời đường chéo của Hậu d5.'], ['Qxe4', 'Trắng thu hồi Mã nhưng không có chiếu.'], ['Be7', 'Đen đưa Tượng vào phối hợp.'], ['Re1', 'Trắng tập trung Xe vào trung tâm.'], ['d5', 'Đen tấn công Hậu e4 bằng tốt d.'], ['Qf4+', 'Hậu giữ nhịp bằng chiếu; phòng thủ vẫn cần chính xác.']]),
      a('...Kg6: đi xa hơn về cánh Vua', false, 'Vua g6 nằm trên đường chéo e4–g6. Qxe4+ thu hồi Mã với chiếu, cho Trắng thêm nhịp và ưu thế lớn.', [['Kg6', 'Vua bước lên đường chéo có thể bị Hậu chiếm.'], ['Qxe4+', 'Trắng lấy Mã kèm chiếu.'], ['Kf7', 'Vua bị đẩy trở lại f7.'], ['Ng5+', 'Mã tham gia bằng chiếu, sức ép tiếp tục tăng.']]),
    ] }),
    ex(id, source, { slug: 'nakhmanson-sideline', scenario: 'sideline', setup: `${base} Nxc3`, title: 'Đen đã dùng Mã để đổi', goal: 'plan', context: 'Mã đen từ e4 lấy Mã c3, và hiện tấn công Hậu d1. Nhánh nhận quân bằng tốt không xuất hiện.', prompt: 'Giữ vật chất và tiếp tục phát triển. Có thể ăn lại ngay hoặc dùng một nước chiếu trước khi ăn lại.', takeaway: 'Nhận ra quân nào đã ăn trên c3 quyết định toàn bộ kế hoạch tiếp theo.', choices: [
      a('bxc3: ăn lại ngay', true, 'Trắng thu hồi Mã và mở cột b, rồi xử lý ...d5 đánh Tượng. Đây là cách đơn giản để giữ một thế chơi được.', [['bxc3', 'Tốt b2 ăn lại Mã.'], ['d5', 'Đen đánh Tượng c4 bằng tốt.'], ['Bb5', 'Tượng rút về ô hoạt động.'], ['Be7', 'Đen chuẩn bị nhập thành.']]),
      a('Re1+: thêm một nước có nhịp', true, 'Cũng hợp lý: chiếu buộc Đen xử lý Vua trước khi ăn Hậu, rồi Trắng mới bxc3. Điều kiện là phải ăn lại sau khi đối thủ chặn chiếu.', [['Re1+', 'Xe chiếu trên cột e đã trống.'], ['Be7', 'Tượng chặn đường chiếu.'], ['bxc3', 'Trắng thu hồi Mã đúng lúc.'], ['O-O', 'Đen đưa Vua về an toàn.']]),
      a('h3: ngăn ...Bg4 trước', false, 'Nước tốt không xử lý Mã c3 đang tấn công Hậu. Đen lấy Hậu bằng ...Nxd1, khiến Trắng mất vật chất lớn.', [['h3', 'Trắng dành một nhịp cho cánh Vua.'], ['Nxd1', 'Mã lấy Hậu d1.'], ['Rxd1', 'Xe f1 ăn lại Mã.'], ['Be7', 'Đen tiếp tục phát triển với lợi thế vật chất.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
