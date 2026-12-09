import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'vienna-gambit';
const base = '1.e4 e5 2.Nc3 Nf6 3.f4';
const source = SOURCES.vienna;
export const vienna: OpeningStudy = {
  id,
  intro: 'Vienna Gambit dùng f4 khi Mã đã ra c3. Trắng muốn thách thức e5 và mở cột f, nhưng khác Gambit Vua ở chỗ Mã đen đã đứng f6 và Mã c3 bảo vệ e4. Chính quan hệ này làm 3...exf4 gặp e5 có nhịp, còn ...d5 trở thành phản công trung tâm quan trọng.',
  practicalUse: 'Một lựa chọn chủ động có cơ sở hơn nhiều gambit thí Mã, phù hợp khi bạn thích trung tâm mở và triển khai nhanh. Đen biết ...d5 có thể đạt thế cân bằng; đừng xây toàn bộ tiết mục vào giả định đối phương sẽ nhận tốt f4. Tốt f đã đi cũng để lại trách nhiệm bảo vệ đường chéo tới Vua.',
  whitePlan: ['Nếu ...exf4, xét e5 đuổi Mã trước rồi Nf3 và d4; không vội lấy lại tốt mà bỏ nhịp phát triển.', 'Gặp ...d5, thường fxe5 rồi Nf3 để tranh Mã e4 và chuẩn bị d4. Tập trung vào thế sau trao đổi trung tâm, không chờ Đen đi vào bẫy.', 'Phòng ...Qh4+ khi Mã f6 rời đi; nhập thành đúng lúc và tránh đẩy g4/g5 khi quân chưa sẵn sàng.'],
  blackPlan: ['Đáp f4 bằng ...d5 để đánh trung tâm khi Trắng vừa dành một nhịp cho tốt cánh Vua.', 'Sau fxe5, ...Nxe4 đưa Mã vào trung tâm; hỗ trợ bằng phát triển Tượng, ...Nc6 hoặc ...c5 tùy cấu trúc.', 'Nếu đã ăn ...exf4, kiểm tra e5 trước khi tìm ...Nxe4: Mã c3 đang giữ e4. Sẵn sàng trả tốt để phát triển thay vì cố ôm f4.'],
  keyTakeaways: ['Thứ tự nước quyết định việc ăn một tốt có phải là tham ăn hay không.', 'Phản công ...d5 buộc Trắng có một kế hoạch chơi thật ngoài các bẫy.', 'Qf3 có thể là một cách chơi được; Nf3 thường phát triển gọn hơn, không phải mọi lựa chọn khác đều là sai lầm.'],
  lines: [
    v('vienna-accepted', 'Nhận f4: Trắng lấy nhịp trên Mã', 'accepted', base, 'Trắng khai thác vị trí Mã f6 để lấy trung tâm. Ưu thế phát triển phải được dùng để hoàn tất quân và đưa Vua an toàn.', [
      ['exf4', 'Đen nhận tốt nhưng để e5 xuất hiện với nhịp.'], ['e5', 'Tốt tấn công Mã f6.'], ['Ng8', 'Mã rút về, tránh mất quân.'], ['Nf3', 'Trắng phát triển và kiểm soát h4, e5.'], ['d6', 'Đen phản công tốt e5.'], ['d4', 'Trắng dựng trung tâm và mở đường Tượng c1.'],
    ]),
    v('vienna-defense', 'Đáp đúng lúc bằng ...d5', 'defense', base, 'Đen không bắt buộc nhận f4. Đánh trung tâm ngay giúp phát triển quân có nhịp và tránh bị đuổi Mã một chiều.', [
      ['d5', 'Tốt d đánh e4, phản công ngay.'], ['fxe5', 'Trắng lấy e5, tấn công Mã f6.'], ['Nxe4', 'Mã vào e4 thay vì lùi về.'], ['Nf3', 'Trắng phát triển, kiểm soát trung tâm.'], ['Bc5', 'Tượng đen nhắm f2 và tăng hoạt động.'], ['d4', 'Trắng đuổi Tượng, thiết lập trung tâm.'], ['Bb4', 'Tượng chuyển sang ghim Mã c3.'], ['Bd2', 'Trắng giải quyết ghim và phát triển quân.'],
    ]),
    v('vienna-sideline', 'Hậu f3: cách bố trí khác', 'sideline', `${base} d5 4.fxe5 Nxe4`, 'Qf3 là một lựa chọn có thể chơi, nhưng Hậu ra sớm cần tính các nhịp tấn công và ...Qh4+. Biến cho thấy nghĩa vụ phòng thủ của cả hai bên.', [
      ['Qf3', 'Hậu gây sức ép lên Mã e4 ở trung tâm.'], ['Nc6', 'Đen phát triển và tăng sức ép lên e5.'], ['Bb5', 'Tượng gây ghim Mã c6.'], ['Nxc3', 'Mã e4 đổi Mã c3, làm thay đổi cấu trúc.'], ['dxc3', 'Tốt d ăn lại, mở đường Tượng c1.'], ['Qh4+', 'Đen dùng đường chéo tới Vua để giành nhịp.'], ['g3', 'Trắng chặn chiếu và đuổi Hậu.'], ['Qe4+', 'Đen tìm đổi Hậu để giảm áp lực.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'vienna-punish', scenario: 'punish', setup: `${base} exf4`, title: 'Ăn tốt f4 đã tốn một nhịp', goal: 'plan', context: 'Mã đen ở f6; e4 được Mã c3 bảo vệ. Trắng có cơ hội lấy nhịp trước khi phát triển tiếp.', prompt: 'Chọn nước tốt chiếm trung tâm và tấn công Mã ngay, buộc Đen quyết định ô rút.', takeaway: 'Không chỉ nhìn tốt bị mất: kiểm tra khả năng giành thời gian trên quân đối phương.', choices: [
      a('e5: đuổi Mã trước', true, 'Đáp ứng mục tiêu: Mã phải tìm chỗ khác và Trắng phát triển bằng Nf3, d4. Ưu thế là hoạt động và trung tâm, không phải một chuỗi thắng cưỡng bức.', [['e5', 'Tốt đánh Mã f6 với nhịp.'], ['Ng8', 'Mã lùi về.'], ['Nf3', 'Trắng đưa quân vào, giữ h4.'], ['d6', 'Đen phản công trung tâm.'], ['d4', 'Trắng hỗ trợ e5.'], ['dxe5', 'Đen mở trung tâm; Trắng phải tiếp tục tính.']]),
      a('Bc4: phát triển ngay', false, 'Nước này chơi được nhưng chưa đuổi Mã f6. ...c6 và ...d5 cho Đen phản công; nó bỏ mục tiêu cụ thể lấy nhịp bằng tốt e.', [['Bc4', 'Tượng ra c4 nhưng Mã f6 không bị hỏi.'], ['c6', 'Đen chuẩn bị ...d5.'], ['d4', 'Trắng lấy trung tâm.'], ['d5', 'Đen phản công cả trung tâm lẫn Tượng.']]),
      a('d4: dựng trung tâm trước', false, 'Không phải mất quân ngay, nhưng cho Đen ...Bb4 ghim Mã c3. Thứ tự này không lấy được nhịp trực tiếp lên Mã f6 như e5.', [['d4', 'Tốt d chiếm trung tâm nhưng không đuổi Mã.'], ['Bb4', 'Đen ghim Mã bảo vệ e4.'], ['Bd3', 'Trắng thêm quân giữ trung tâm.'], ['d5', 'Đen phản công, giảm quyền chủ động của Trắng.']]),
    ] }),
    ex(id, source, { slug: 'vienna-defend', scenario: 'defend', setup: base, title: 'Tranh trung tâm trước khi nhận tốt', goal: 'defend', context: 'Trắng vừa đi f4 và muốn ...exf4 để đẩy e5 có nhịp.', prompt: 'Tìm phản công trung tâm đánh e4 ngay và cho Mã f6 đường vào e4 sau fxe5.', takeaway: 'Trong khai cuộc, phản công trung tâm có thể giải quyết đồng thời phòng thủ và phát triển.', choices: [
      a('...d5: phản công ngay', true, 'Đây là đáp án theo mục tiêu: e4 bị tấn công, và ...Nxe4 giúp Mã hoạt động sau fxe5. Đen có cơ sở đạt cân bằng.', [['d5', 'Tốt d tấn công e4.'], ['fxe5', 'Trắng lấy e5 và hỏi Mã.'], ['Nxe4', 'Mã đáp bằng một nước ăn ở trung tâm.'], ['Nf3', 'Trắng phát triển; Đen tiếp tục triển khai quân.']]),
      a('...d6: giữ e5', false, 'Một cách chơi được, không phải bẫy thua. Tuy nhiên, nó củng cố thay vì phản công e4 ngay, nên không đáp ứng nhiệm vụ đã nêu và cho Trắng dễ lấy d4 hơn.', [['d6', 'Đen giữ e5 nhưng chưa tranh e4.'], ['Nf3', 'Trắng phát triển tự nhiên.'], ['Be7', 'Đen chuẩn bị nhập thành.'], ['d4', 'Trắng chiếm thêm trung tâm.']]),
      a('...exf4: nhận tốt', false, 'Không thua ngay, nhưng e5 buộc Mã rút và cho Trắng thêm nhịp. Khác với ...d5, Đen chưa tạo được đối trọng ở trung tâm.', [['exf4', 'Đen lấy tốt cánh Vua.'], ['e5', 'Trắng đuổi Mã f6.'], ['Ng8', 'Mã lùi, mất thời gian.'], ['Nf3', 'Trắng phát triển và chuẩn bị d4.']]),
    ] }),
    ex(id, source, { slug: 'vienna-sideline', scenario: 'sideline', setup: `${base} d5 4.fxe5 Nxe4`, title: 'Đen tránh bẫy: xây thế cờ tiếp', goal: 'plan', context: 'Đen đã phản công đúng. Trắng cần bố trí quân quanh trung tâm mới.', prompt: 'Chọn cách phối hợp quân để tranh trung tâm. Có hai lựa chọn phù hợp; trước khi ăn d5, kiểm tra quân nào của Đen bảo vệ tốt này.', takeaway: 'Trước khi ăn tốt trung tâm, kiểm tra quân bảo vệ từ xa và tính nước ăn lại của đối phương.', choices: [
      a('Nf3: phát triển gọn', true, 'Đưa Mã cuối vào trận, chuẩn bị d4 và nhập thành. Đây là cách dễ phối hợp; vẫn phải giải quyết ghim nếu Tượng đen tới b4.', [['Nf3', 'Mã g1 phát triển và giữ h4.'], ['Bc5', 'Đen nhắm f2.'], ['d4', 'Trắng đuổi Tượng và dựng trung tâm.'], ['Bb4', 'Đen đổi sang ghim Mã c3.']]),
      a('Qf3: gây sức ép lên e4', true, 'Cũng chơi được và tạo sức ép lên Mã e4. Hậu ra sớm khiến Trắng phải tính ...Qh4+ sau các cuộc đổi, nên đây là lựa chọn khác chứ không phải nước miễn phí.', [['Qf3', 'Hậu nhắm Mã e4.'], ['Nc6', 'Đen tăng kiểm soát trung tâm.'], ['Bb5', 'Trắng tạo ghim Mã c6.'], ['Nxc3', 'Đen đổi Mã e4 lấy Mã c3.'], ['dxc3', 'Trắng ăn lại bằng tốt d.'], ['Qh4+', 'Đen thử khai thác đường chéo tới Vua.']]),
      a('Nxd5: lấy lại tốt trung tâm', false, 'Hậu d8 bảo vệ tốt d5 theo cột d. Sau ...Qxd5, Trắng đã mất một Mã để lấy một tốt và không có đòn thu hồi đủ vật chất.', [['Nxd5', 'Mã ăn tốt d5 mà bỏ sót quân bảo vệ từ xa.'], ['Qxd5', 'Hậu lấy Mã; Đen giành ưu thế vật chất rõ.'], ['c3', 'Trắng chuẩn bị d4 nhưng chưa lấy lại được quân.'], ['Be7', 'Đen phát triển và chuẩn bị đưa Vua an toàn.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
