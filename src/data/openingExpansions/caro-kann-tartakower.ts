import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'caro-kann-tartakower';
const base = '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Nxf6+ exf6 6.c3 Bd6 7.Bd3 O-O 8.Qc2 h6';
const source = { label: 'Lichess · Caro-Kann Defense: Tartakower Variation, Perlis Line (B15)', url: 'https://github.com/lichess-org/chess-openings/blob/master/b.tsv#L353' };

const study: OpeningStudy = {
  id,
  intro: 'Tartakower cho Mã f6 đổi lấy Mã e4 rồi dùng tốt e ăn lại. Đen chấp nhận hai tốt trên cột f để có Tượng hoạt động và cột e mở. Trong nhánh Perlis, Bd3 và Qc2 của Trắng nhìn về cánh Vua, nhưng Đen đã nhập thành và vẫn có nhiều nguồn phòng thủ.',
  practicalUse: 'Bài học luyện cách đánh giá cấu trúc cùng hoạt động quân: tốt chồng không tự thua, và một bộ đôi Hậu–Tượng hướng về Vua cũng chưa đủ để thí quân. Cả hai phía cần hoàn tất phát triển trước khi mở thêm đường tấn công.',
  whitePlan: [
    'Phát triển Mã g1 bằng Ne2 hoặc Nf3. Sau Nf3 phải dự liệu ...Re8+ và có nước chặn chiếu như Be3.',
    'Dùng c3 bảo vệ d4, hoàn tất phát triển Tượng c1 và chọn nơi nhập thành. Đừng để việc nhắm h7 trì hoãn an toàn Vua.',
    'Đánh giá Bxh6 bằng số quân tham gia và đường vào thực tế; sau ...gxh6, Trắng không có một đòn chiếu hết tự động để hoàn lại Tượng.',
  ],
  blackPlan: [
    'Khai thác cột e bằng ...Re8 và đưa Mã b8 ra d7. Tốt f6 giữ e5 nhưng phải được bảo vệ khi trung tâm mở.',
    'Chuẩn bị ...c5 để thách thức d4 sau khi đủ quân hỗ trợ. Kiểm tra đường chéo Bd3–h7 và không tự mở vùng quanh Vua thiếu tính toán.',
    'Giữ Tượng d6 khi chưa có đòn tấn công cụ thể. ...Bxh2 không có Mã f6 phối hợp và có thể bị Xe h1 ăn ngay.',
  ],
  keyTakeaways: ['Đổi cấu trúc tốt lấy hoạt động quân là đánh đổi vị trí, không phải thắng thua tự động.', 'Ne2 chắn cột e; Nf3 để ...Re8 trở thành nước chiếu.', 'Một nước thí vào h6 hoặc h2 phải có tiếp diễn cụ thể, không chỉ dựa vào hình dạng tấn công quen thuộc.'],
  lines: [
    v(`${id}-accepted`, 'Ne2 và hoàn thành phát triển', 'accepted', base, 'Mã e2 giúp Trắng phối hợp quân mà không để Xe e8 chiếu ngay. Đen vẫn dùng cột e và phát triển Mã còn lại.', [
      ['Ne2', 'Mã phát triển, đồng thời che đường cột e tới Vua.'], ['Re8', 'Xe chiếm cột e mở.'], ['Be3', 'Tượng bảo vệ d4 và mở đường nhập thành.'], ['Nd7', 'Mã b8 đi vào trận.'], ['O-O', 'Trắng hoàn thành an toàn Vua.'], ['Nf8', 'Mã chuẩn bị tới g6 hoặc e6 tùy bố trí quân trắng.'],
    ]),
    v(`${id}-defense`, 'Đáp lại sức ép trên cột e', 'defense', `${base} 9.Nf3`, 'Nf3 vẫn là một lựa chọn chơi được, nhưng khác Ne2 ở nước chiếu trên cột e. Trắng cần giải quyết ghim trước khi di chuyển Tượng chặn đường.', [
      ['Re8+', 'Không có quân trắng trên e2 nên Xe chiếu dọc cột e.'], ['Be3', 'Tượng chặn chiếu và bảo vệ d4.'], ['Bf4', 'Tượng đen tăng sức ép lên Tượng e3 đang bị ghim vào Vua.'], ['O-O', 'Trắng đưa Vua khỏi cột e, giải phóng Tượng khỏi ghim.'], ['Bxe3', 'Đen đổi Tượng để giảm sức tấn công.'], ['fxe3', 'Trắng ăn lại; cấu trúc đổi nhưng vật chất vẫn cân bằng.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Phát triển trước khi thí vào h6', goal: 'plan', context: 'Trắng có Hậu c2 và Tượng d3 hướng về cánh Vua. Mã g1 và Tượng c1 vẫn chưa phát triển.', prompt: 'Chọn cách phát triển giữ đủ quân, có tính đến cột e của Đen.', takeaway: 'Hai quân nhìn vào Vua chưa phải là bằng chứng đủ cho một đòn thí.', choices: [
      a('Ne2: che cột e và phát triển', true, 'Mã e2 giữ nhiều lựa chọn cho trung tâm. Đen có ...Re8 nhưng đó không phải nước chiếu.', [['Ne2', 'Mã che cột e và hỗ trợ các ô trung tâm.'], ['Re8', 'Đen dùng cột e mở.'], ['Be3', 'Tượng ra để bảo vệ d4.'], ['Nd7', 'Đen phát triển Mã b8.']]),
      a('Nf3: phát triển, sẵn sàng đáp chiếu', true, 'Nf3 chơi được nếu Trắng tính trước ...Re8+. Be3 chặn chiếu; tiếp theo cần đưa Vua khỏi ghim trên cột e.', [['Nf3', 'Mã kiểm soát e5 và d4.'], ['Re8+', 'Xe dùng cột e đang mở để chiếu.'], ['Be3', 'Tượng chặn đường chiếu.'], ['Bf4', 'Đen gia tăng sức ép lên quân chặn e3.']]),
      a('Bxh6: thí Tượng mở Vua ngay', false, 'Đen có thể nhận Tượng. Trắng có hoạt động bù đắp nhưng chưa đủ để biện minh cho quân đã thí trong vị trí này; phát triển là lựa chọn chắc hơn.', [['Bxh6', 'Tượng c1 lấy tốt h6 và để đối phương nhận quân.'], ['gxh6', 'Đen ăn Tượng bằng tốt g.'], ['O-O-O', 'Trắng đưa Xe vào trung tâm để tìm bù đắp.'], ['f5', 'Đen chặn đường chéo d3–h7, tiếp tục chống đỡ.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} 9.Ne2 Re8 10.Be3 Nd7 11.O-O Nf8 12.Rae1`, title: 'Chuẩn bị ...c5 để không mất tốt', goal: 'plan', context: 'Tượng e3 của Trắng nhìn c5 qua d4. Nếu dxc5 mở đường đó, Đen phải tính cả lần đổi Tượng trên c5.', prompt: 'Chọn nước cải thiện thế trận có tính đến các lần ăn lại sau ...c5. Có hai phương án hợp lý.', takeaway: 'Trước đòn phá trung tâm, tính hết chuỗi ăn lại thay vì chỉ kiểm tra lần ăn đầu.', choices: [
      a('...Qc7: hỗ trợ Tượng và đòn ...c5', true, 'Hậu c7 bảo vệ Tượng d6 và có thể ăn lại trên c5 sau khi tốt c6 rời cột. Nhờ đó ...c5 được chuẩn bị tốt hơn.', [['Qc7', 'Hậu hỗ trợ Tượng và chuẩn bị các lần ăn lại.'], ['h3', 'Trắng tạo ô h2 và ngăn ...Bg4.'], ['c5', 'Đen thách thức d4 với Hậu đã sẵn sàng.'], ['dxc5', 'Trắng đổi tốt trung tâm.'], ['Bxc5', 'Tượng d6 ăn lại; nếu Bxc5 thì Hậu c7 có thể ăn Tượng.']]),
      a('...Be6: hoàn tất phát triển', true, 'Đưa Tượng c8 vào trận và giữ cấu trúc cũng là cách chơi lành mạnh. Đen có thêm quân kiểm soát các ô trung tâm trước khi quyết định phá tốt.', [['Be6', 'Tượng phát triển, kiểm soát d5 và c4.'], ['c4', 'Trắng lấy thêm không gian.'], ['Bg4', 'Tượng tạo sức ép lên Mã e2.'], ['Ng3', 'Mã cải thiện vị trí và rời đường Tượng.']]),
      a('...c5: bỏ qua bước chuẩn bị', false, 'Sau dxc5, ăn lại bằng Tượng sẽ gặp Bxc5 mà Hậu d8 không ăn lại được. Đen phải rút Tượng d6 đang bị tốt c5 đánh, để Trắng giữ thêm tốt.', [['c5', 'Đen mở trung tâm trước khi hỗ trợ các lần ăn lại.'], ['dxc5', 'Tốt trắng lấy c5 và tấn công Tượng d6.'], ['Bb8', 'Tượng rút để tránh chuỗi đổi mất quân.'], ['Ng3', 'Trắng cải thiện Mã trong thế hơn tốt.']]),
    ] }),
  ],
  sources: [source, { label: 'Chess.com · Caro-Kann Defense', url: 'https://www.chess.com/openings/Caro-Kann-Defense' }],
};

export default study;
