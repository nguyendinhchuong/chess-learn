import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, NOMENCLATURE } from '../openingStudies/helpers';

const id = 'italian-hungarian';
const base = '1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 4.d4 d6';
const developed = `${base} 5.Nc3 Nf6 6.O-O O-O`;
const source = { label: 'Lichess · Italian Game: Hungarian Defense; biến huấn luyện phân tích', url: 'https://github.com/lichess-org/chess-openings/blob/master/c.tsv#L845' };

export default {
  id,
  intro: 'Phòng thủ Hungary đưa Tượng vào e7 ngay ở nước 3. Đen nhường Trắng không gian với d4 nhưng giữ một thế quân gọn, bảo vệ e5 bằng ...d6 và chuẩn bị nhập thành. Trắng cần chuyển lợi thế không gian thành phát triển thuận lợi, không mặc định rằng Đen chơi chậm là có đòn thắng quân.',
  practicalUse: 'Phù hợp để luyện lựa chọn giữa đóng trung tâm bằng d5 và giữ căng thẳng bằng phát triển quân. Với Đen, bài học là tìm đúng thời điểm đổi ở d4 hoặc ghim Mã f3; đòn ...d5 cần được chuẩn bị theo vị trí cụ thể.',
  whitePlan: [
    'Dùng d4 và Nc3 chiếm trung tâm, nhập thành rồi cân nhắc d5 để đuổi Mã c6 và giành thêm không gian.',
    'Nếu giữ tốt ở d4, phát triển Tượng c1 và theo dõi cả e4 lẫn d4 trước ...exd4 hoặc ...Bg4. Một ghim vào Hậu có thể làm Mã f3 khó bảo vệ trung tâm.',
    'Không ăn e5 bằng Mã chỉ vì Tượng c4 nhìn f7: tốt d6 vẫn bảo vệ e5, và chưa có đòn cưỡng bức để thu hồi quân.',
  ],
  blackPlan: [
    'Giữ e5 bằng ...d6, hoàn tất ...Nf6 và nhập thành để các quân có thể phối hợp ở trung tâm.',
    'Gặp Re1, cân nhắc ...Bg4 tạo sức ép lên Mã f3 hoặc ...exd4 đổi bớt trung tâm; sau nước đổi phải tính cách Trắng ăn lại.',
    'Chỉ phá ...d5 khi đủ lực hỗ trợ. Nếu Trắng đẩy d5 trước, rút Mã c6 về ô an toàn rồi tổ chức lại, không để mất quân vì cố giữ nguyên đội hình.',
  ],
  keyTakeaways: ['Ít không gian chưa đồng nghĩa với thế thua: Đen cần phát triển và phản công đúng lúc.', 'd5 và phát triển Tượng đều là lựa chọn có cơ sở cho Trắng.', 'Kiểm tra số quân bảo vệ e5 trước mọi nước thí hoặc bắt tốt ở đó.'],
  lines: [
    v(`${id}-accepted`, 'Hai bên nhập thành, Trắng lấy không gian', 'accepted', base, 'Đội hình Hungary cho phép Trắng lựa chọn thời điểm đóng trung tâm. Sau d5, Mã c6 cần rút; Đen vẫn còn một thế phòng thủ để tổ chức tiếp.', [
      ['Nc3', 'Mã phát triển và bảo vệ e4, d5.'], ['Nf6', 'Đen phát triển, tăng sức ép lên e4.'], ['O-O', 'Trắng đưa Vua vào nơi an toàn.'], ['O-O', 'Đen hoàn tất nhập thành.'], ['d5', 'Tốt giành không gian và đánh Mã c6.'], ['Nb8', 'Mã rút, có thể trở lại qua d7 sau khi bố trí lại.'],
    ]),
    v(`${id}-defense`, 'Giữ trung tâm và đáp lại bằng ghim', 'defense', developed, 'Nếu Trắng chưa đóng trung tâm, Đen có thể gây sức ép lên Mã f3. Việc đổi tốt không tự xóa sức ép của Tượng g4.', [
      ['Re1', 'Xe tăng bảo vệ e4.'], ['Bg4', 'Tượng ghim tương đối Mã f3 vào Hậu d1.'], ['dxe5', 'Trắng giải quyết căng thẳng ở trung tâm.'], ['dxe5', 'Đen ăn lại và duy trì tốt e5.'], ['h3', 'Trắng hỏi Tượng sẽ đổi hay rút.'], ['Bxf3', 'Đen chọn đổi Tượng lấy Mã; Trắng phải quyết định cách ăn lại.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: developed, title: 'Có không gian: phát triển hay ăn tốt?', goal: 'plan', context: 'Hai Vua đã nhập thành. Tốt d6 của Đen bảo vệ e5, còn Mã c6 có thể bị tốt d đánh đuổi.', prompt: 'Chọn kế hoạch giữ thế thuận lợi mà không hy sinh quân thiếu bù đắp. Có hai lựa chọn phù hợp.', takeaway: 'Tận dụng không gian bằng phát triển hoặc đuổi quân, đồng thời tôn trọng quân bảo vệ trung tâm.', choices: [
      a('d5: giành không gian với nhịp', true, 'd5 đánh Mã c6 và hạn chế Đen. Đây là cách trực tiếp sử dụng trung tâm; Trắng vẫn cần hoàn tất phát triển sau khi Mã rút.', [['d5', 'Tốt đánh Mã c6.'], ['Nb8', 'Mã rút khỏi đòn tấn công.'], ['Qe2', 'Hậu hỗ trợ e4 và để Tượng c1 tiếp tục phát triển.'], ['Nbd7', 'Đen đưa Mã trở lại tham gia phòng thủ.']]),
      a('Be3: phát triển, giữ căng thẳng', true, 'Be3 là lựa chọn lành mạnh. Nếu ...Ng4 đuổi Tượng, Trắng có thể dùng Nd5 để tạo sức ép thay vì vội ăn e5.', [['Be3', 'Tượng c1 phát triển, hỗ trợ d4.'], ['Ng4', 'Đen đánh Tượng e3.'], ['Nd5', 'Mã chiếm ô trung tâm và gây sức ép lên e7.'], ['exd4', 'Đen đổi tốt, mở trung tâm để giải quyết sức ép.']]),
      a('Nxe5: lấy tốt trước khi Đen phản công', false, 'Tốt d6 lấy được Mã e5. Sau khi Trắng đổi tiếp tốt, Mã c6 còn có thể ăn e5; sức ép lên f7 không bù được quân đã mất.', [['Nxe5', 'Mã lấy e5 nhưng đi vào ô được tốt d6 bảo vệ.'], ['dxe5', 'Đen nhận Mã.'], ['dxe5', 'Trắng lấy lại tốt ở e5.'], ['Nxe5', 'Mã c6 lấy tốt, Đen giữ lợi thế vật chất rõ rệt.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${developed} 7.Re1`, title: 'Phản công trước trung tâm d4–e4', goal: 'defend', context: 'Xe trắng vừa tới e1. Đen cần chủ động đối phó trung tâm rộng nhưng chưa có đủ điều kiện cho mọi đòn phá tốt.', prompt: 'Chọn cách gây sức ép mà vẫn giữ thế vững. Có hai phương án phù hợp; đừng vội phá trung tâm bằng mọi giá.', takeaway: 'Trong thế ít không gian, đổi đúng một tốt hoặc ghim một quân thường hữu ích hơn một đòn phá thiếu chuẩn bị.', choices: [
      a('...Bg4: tăng sức ép lên Mã f3', true, 'Ghim Mã vào Hậu giúp Đen gây áp lực lên trung tâm. Sau đổi tốt, Đen tiếp tục phát triển hoặc xử lý Tượng khi bị h3 đuổi.', [['Bg4', 'Tượng c8 ghim Mã f3 vào Hậu.'], ['dxe5', 'Trắng đổi tốt trung tâm.'], ['dxe5', 'Đen lấy lại, giữ điểm e5.'], ['Be3', 'Trắng phát triển Tượng còn lại.']]),
      a('...exd4: giải tỏa căng thẳng', true, 'Đổi ở d4 là cách phòng thủ lành mạnh, dù Trắng vẫn có chút không gian. Đen có thể đưa Xe tới e8 để hoạt động trên cột trung tâm.', [['exd4', 'Đen đổi tốt e5 lấy tốt d4.'], ['Nxd4', 'Mã f3 lấy lại ở trung tâm.'], ['Re8', 'Xe tới cột e để gây sức ép lên e4.'], ['Bf4', 'Trắng hoàn tất phát triển Tượng.']]),
      a('...d5: phá ngay để giành thế chủ động', false, 'Đòn phá này quá sớm: Trắng ăn d5, rồi đổi tiếp để có Mã và Hậu hoạt động mạnh. Đen làm trung tâm dễ xử lý hơn cho Trắng và chịu thế kém rõ hơn hai phương án trên.', [['d5', 'Đen đẩy tốt d mà chưa giải quyết căng thẳng.'], ['exd5', 'Trắng nhận tốt và mở các đường trung tâm.'], ['exd4', 'Đen đổi tốt để tìm hoạt động.'], ['Nxd4', 'Trắng đưa Mã vào trung tâm với thế thuận lợi.']]),
    ] }),
  ],
  sources: [source, { label: 'Chess.com · Italian Game: Hungarian Defense', url: 'https://www.chess.com/openings/Italian-Game-Hungarian-Defense' }, NOMENCLATURE],
} satisfies OpeningStudy;
