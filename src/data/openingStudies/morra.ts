import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'smith-morra-gambit';
const base = '1.e4 c5 2.d4 cxd4 3.c3';
const developed = `${base} dxc3 4.Nxc3 Nc6 5.Nf3 d6 6.Bc4 e6 7.O-O Nf6 8.Qe2 Be7 9.Rd1 O-O`;
const source = SOURCES.morra;
export const morra: OpeningStudy = {
  id,
  intro: 'Trong Smith–Morra, Trắng đổi một tốt lấy phát triển nhanh và các cột c, d thông thoáng. Sau ...dxc3 và Nxc3, kế hoạch quen thuộc là Bc4, nhập thành, Qe2 rồi Rd1. Giá trị của cách bố trí này nằm ở những đòn mở trung tâm đúng lúc; nó không tự tạo ra đòn chiếu hết.',
  practicalUse: 'Một lựa chọn thực chiến để đưa Sicilian vào thế quân hoạt động sớm. Đen có thể giữ thế tốt nếu phát triển cẩn thận và tránh mở cột cho Xe trắng với nhịp. Trắng cần hiểu các nhánh từ chối như ...Nf6 vì đối thủ không bắt buộc nhận tốt c3.',
  whitePlan: [
    'Đưa Mã b1 lên c3 bằng nước ăn lại, rồi phát triển Nf3 và Bc4. Dùng thời gian đã mua để nhập thành trước khi mở thêm đường.',
    'Qe2 giải phóng d1 cho Xe. Khi Hậu đen còn trên d8, luôn kiểm tra việc dời tốt d6 có để lộ Hậu dọc cột d hay không.',
    'Tính e5 theo vị trí cụ thể: nó có thể đuổi Mã f6 và ép Đen chọn cách xử lý trung tâm. Nếu Đen từ chối bằng ...Nf6, e5 còn dẫn sang cấu trúc gần với Alapin.',
  ],
  blackPlan: [
    'Dùng ...Nc6, ...e6 và ...d6 để phát triển chắc chắn, nhưng vẫn phải xét các đòn trên cột d trước mỗi nước ăn tốt.',
    'Gặp e5 khi Xe trắng đã ở d1, kiểm tra ...Ne8 hoặc ...Nd7 trước khi tự động ...dxe5. Mã rút không mở đường tới Hậu d8.',
    'Có thể từ chối gambit bằng ...Nf6, đánh e4 và buộc Trắng đổi kế hoạch. Khi hơn tốt, hoàn thành phát triển quan trọng hơn việc giữ mọi tốt bằng mọi giá.',
  ],
  keyTakeaways: ['Bố trí Qe2–Rd1 tạo sức ép cụ thể lên cột d.', 'Trước khi ...dxe5, hãy nhìn toàn bộ đường từ Xe d1 đến Hậu d8.', 'Đen từ chối gambit thì Trắng chuyển sang chơi trung tâm; không cần cố thí lại một tốt.'],
  lines: [
    v('morra-accepted', 'Nhận tốt: phát triển bằng nhịp', 'accepted', `${base} dxc3`, 'Đây là bộ khung để hiểu Morra. Trắng có hoạt động quân, Đen có tốt hơn; cuộc đấu nằm ở khả năng hoàn tất phát triển và mở trung tâm đúng thời điểm.', [
      ['Nxc3', 'Lấy lại tốt c3 và đưa Mã ra trận trong cùng một nước.'], ['Nc6', 'Đen tăng kiểm soát d4 và e5.'], ['Nf3', 'Mã hỗ trợ trung tâm, chuẩn bị nhập thành.'], ['d6', 'Đen giữ e5 và mở đường cho Tượng c8.'], ['Bc4', 'Tượng hướng về f7.'], ['e6', 'Đen chặn đường chéo của Tượng c4 và mở đường Tượng f8.'], ['O-O', 'Vua an toàn trước khi Trắng đưa Xe ra cột mở.'], ['Nf6', 'Đen phát triển và gây sức ép lên e4.'],
    ]),
    v('morra-defense', 'Gặp e5: giữ kín cột d', 'defense', `${developed} 10.e5`, 'Đen đã cho Trắng tạo áp lực. Rút Mã giữ được thế chống đỡ; ăn e5 bằng tốt d6 sẽ bỏ Hậu d8 trên cột Xe trắng đang chiếm.', [
      ['Ne8', 'Rút Mã bị tốt e5 tấn công, giữ tốt d6 chắn cột d.'], ['exd6', 'Trắng đổi tốt e để mở trung tâm.'], ['Bxd6', 'Tượng e7 ăn lại, tiếp tục chắn cột d.'], ['Nb5', 'Mã c3 đánh Tượng d6.'], ['Qe7', 'Hậu bảo vệ Tượng và rời cột d.'], ['Bg5', 'Trắng phát triển Tượng với nhịp đánh Hậu e7.'], ['f6', 'Đen che đường chéo g5–e7.'], ['Be3', 'Tượng lùi, Trắng giữ quân hoạt động.'],
    ]),
    v('morra-sideline', '...Nf6: chuyển sang trung tâm Alapin', 'sideline', `${base} Nf6`, 'Đen chưa ăn c3. Trắng dùng e5 lấy không gian và đuổi Mã, sau đó lấy lại d4; trận đấu không còn theo bộ khung Morra đã nhận.', [
      ['e5', 'Tốt tiến với nhịp tấn công Mã f6.'], ['Nd5', 'Mã chiếm ô trung tâm.'], ['Nf3', 'Trắng phát triển trước khi giải quyết d4.'], ['Nc6', 'Đen đưa Mã còn lại ra.'], ['cxd4', 'Trắng lấy lại tốt d4, xây cặp tốt d4–e5.'], ['d6', 'Đen thách thức e5.'], ['Bc4', 'Tượng ra ô hoạt động, chuẩn bị nhập thành.'], ['Nb6', 'Mã d5 đuổi Tượng c4.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'morra-punish', scenario: 'punish', setup: `${developed} 10.e5 dxe5`, title: 'Tốt d6 vừa rời cột', goal: 'calculate', context: 'Hậu đen ở d8, Xe trắng ở d1. Đen vừa ăn tốt e5 bằng tốt d6.', prompt: 'Tận dụng ngay cột d đã mở để giành ưu thế vật chất rõ rệt.', takeaway: 'Khi một tốt rời cột, kiểm tra quân nặng phía sau trước khi nghĩ đến ăn lại tốt.', choices: [
      a('Rxd8: đổi Xe lấy Hậu', true, 'Không còn quân chắn giữa d1 và d8. Rxd8 lấy Hậu; dù Đen ăn lại Xe, Trắng vẫn lời vật chất lớn.', [['Rxd8', 'Xe lấy Hậu trên cột vừa mở.'], ['Rxd8', 'Xe f8 ăn lại.'], ['Bb5', 'Trắng chuyển Tượng sang đánh Mã c6.'], ['e4', 'Đen tạo nhịp bằng cách đánh Mã f3.'], ['Bxc6', 'Trắng đổi Tượng lấy Mã.'], ['bxc6', 'Đen ăn lại, nhưng vẫn thiếu Hậu so với Xe đã đổi.']]),
      a('Nxe5: lấy lại tốt trung tâm', false, 'Ăn lại tốt là hợp lệ, nhưng bỏ lỡ việc đổi Xe lấy Hậu. Đen kịp đưa Hậu khỏi d8 và thế cờ trở lại gần cân bằng.', [['Nxe5', 'Mã lấy tốt nhưng để Hậu đen sống.'], ['Qa5', 'Hậu rời cột d, đồng thời đánh Mã e5.'], ['Nxc6', 'Trắng đổi Mã trước khi bị ăn.'], ['bxc6', 'Đen ăn lại; cơ hội thắng Hậu đã qua.']]),
      a('Bf4: phát triển thêm Tượng', false, 'Bf4 vẫn chơi được, nhưng một nước phát triển không đủ thay cho chiến thuật đang có. ...Qa5 cứu Hậu và Trắng đã bỏ lợi thế lớn.', [['Bf4', 'Tượng phát triển và nhìn e5.'], ['Qa5', 'Đen đưa Hậu khỏi cột d.'], ['Nxe5', 'Trắng mới lấy lại tốt.'], ['Nxe5', 'Mã c6 đổi quân trên e5; Hậu đen đã an toàn.']]),
    ] }),
    ex(id, source, { slug: 'morra-defend', scenario: 'defend', setup: `${developed} 10.e5`, title: 'Đen phải xử lý e5', goal: 'defend', context: 'Tốt e5 đang đánh Mã f6. Hậu d8 và Xe d1 cùng nằm trên cột d, chỉ còn tốt d6 chắn giữa.', prompt: 'Chọn cách giữ vật chất và tiếp tục chống đỡ. Hai nước rút Mã đều có thể dùng, dù mức độ thoải mái khác nhau.', takeaway: 'Rút quân có thể là phòng thủ tích cực khi nó tránh một đường tấn công vừa sắp mở.', choices: [
      a('...Ne8: rút Mã, giữ cột d kín', true, 'Cách chống đỡ chắc hơn trong các lựa chọn. Đen chưa cân bằng hoàn toàn, nhưng không mất Hậu và có thể dùng Tượng ăn lại d6.', [['Ne8', 'Mã thoát đòn tốt mà không dời tốt d6.'], ['exd6', 'Trắng mở trung tâm.'], ['Bxd6', 'Tượng e7 ăn lại và chắn cột d.'], ['Nb5', 'Trắng tiếp tục gây sức ép lên Tượng.']]),
      a('...Nd7: rút Mã về d7', true, 'Cũng tránh mất Hậu và còn chống đỡ được. Đen chịu sức ép lớn hơn so với ...Ne8; đáp án này được chấp nhận vì mục tiêu là giữ vật chất, không phải chứng minh đã cân bằng.', [['Nd7', 'Mã rút và thêm một quân chắn cột d.'], ['exd6', 'Trắng lấy tốt d6.'], ['Bf6', 'Tượng e7 gây sức ép lên Mã c3; nhắm b2 nếu Mã rời đường chéo.'], ['Ne4', 'Trắng tập trung thêm quân và đánh Tượng f6.']]),
      a('...dxe5: ăn tốt đang tấn công', false, 'Ăn tốt giải quyết đòn đánh Mã nhưng mở cột d cho Xe lấy Hậu. Đây là sai lầm chiến thuật, không phải cách đơn giản hóa.', [['dxe5', 'Tốt d6 rời cột của Hậu.'], ['Rxd8', 'Trắng lấy Hậu.'], ['Rxd8', 'Đen chỉ nhận lại được Xe.'], ['Bb5', 'Trắng tiếp tục phát triển với lợi thế vật chất.']]),
    ] }),
    ex(id, source, { slug: 'morra-sideline', scenario: 'sideline', setup: `${base} Nf6`, title: 'Đen từ chối nhận c3', goal: 'plan', context: 'Đen chọn ...Nf6, đánh tốt e4 thay vì ăn tốt c3.', prompt: 'Tìm nước tốt lấy không gian trung tâm với nhịp tấn công Mã f6, rồi chuẩn bị lấy lại d4.', takeaway: 'Một nhánh từ chối có thể đổi hẳn cấu trúc; hãy nhận ra nước tạo nhịp ở vị trí mới.', choices: [
      a('e5: đuổi Mã trước', true, 'e5 đúng mục tiêu: đẩy Mã f6 đi rồi phát triển Nf3, cxd4. Trắng giữ một trung tâm có không gian thay vì cố tái tạo gambit.', [['e5', 'Tốt tấn công Mã f6.'], ['Nd5', 'Mã tiến vào trung tâm.'], ['Nf3', 'Trắng phát triển quân.'], ['Nc6', 'Đen tiếp tục phát triển.'], ['cxd4', 'Trắng lấy lại d4 và dựng trung tâm.'], ['d6', 'Đen bắt đầu gây áp lực lên e5.']]),
      a('Bd3: giữ tốt e4', false, 'Bd3 là phương án có thể chơi, nhưng không đuổi Mã và không đáp ứng mục tiêu lấy không gian bằng tốt. Đen còn có thể nhận gambit ở c3.', [['Bd3', 'Tượng bảo vệ e4.'], ['dxc3', 'Đen chuyển sang nhận tốt.'], ['Nxc3', 'Trắng phát triển Mã bằng nước ăn lại.'], ['Nc6', 'Đen phát triển, chưa phải di chuyển Mã f6.']]),
      a('Qxd4: thu hồi tốt ngay', false, 'Qxd4 không thua ngay, nhưng không tạo nhịp đánh Mã. Hậu ra sớm còn cho ...Nc6 một nước phát triển có đe dọa.', [['Qxd4', 'Hậu lấy tốt d4.'], ['Nc6', 'Mã phát triển và tấn công Hậu.'], ['Qd3', 'Hậu phải di chuyển lần nữa.'], ['e5', 'Đen giành không gian trung tâm.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
