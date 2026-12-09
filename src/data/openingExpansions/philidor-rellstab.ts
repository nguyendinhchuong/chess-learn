import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, NOMENCLATURE } from '../openingStudies/helpers';

const id = 'philidor-rellstab';
const base = '1.e4 e5 2.Nf3 d6 3.d4 Nf6 4.dxe5 Nxe4';
const queen = `${base} 5.Qd5`;
const source = { label: 'Lichess · Philidor Defense: Nimzowitsch Variation, Rellstab Variation; biến huấn luyện phân tích', url: 'https://github.com/lichess-org/chess-openings/blob/master/c.tsv#L631' };

export default {
  id,
  intro: 'Biến Rellstab trả lời trình tự Philidor 3...Nf6 bằng dxe5 rồi Qd5. Hậu trắng gây sức ép lên Mã e4 và điểm f7, trong khi tốt e5 kiểm soát f6. Đen phải giải quyết các vấn đề cụ thể này trước khi xây một đội hình phát triển thông thường.',
  practicalUse: 'Hữu ích để luyện nhận diện đòn đánh kép của Hậu và cách rút Mã theo ô do tốt đối thủ kiểm soát. Bài học cho Trắng là dùng hoạt động Hậu để phát triển tiếp; lặp lại nhiều nước Hậu hoặc phát triển mà bỏ qua ...Be6 có thể đánh mất thế chủ động.',
  whitePlan: [
    'Dùng Qd5 đánh Mã e4 đồng thời nhìn f7, rồi tranh thủ phát triển Tượng c1 bằng Bg5 khi Đen rút Mã c5.',
    'Cân nhắc exd6 để giải quyết trung tâm và mở đường cho các quân. Đừng xem tốt e5 là tốt phải giữ bằng mọi giá.',
    'Theo dõi ...Be6 đánh Hậu d5. Nếu đưa Tượng tới c4, đừng mặc định sức ép f7 sẽ mạnh hơn nhịp phát triển mà Đen có được khi đuổi Hậu.',
  ],
  blackPlan: [
    'Giải quyết Mã e4 trước: ...Nc5 vừa rút khỏi đòn đánh của Hậu vừa đưa Mã tới ô không bị tốt e5 kiểm soát.',
    'Không rút ...Nf6 theo thói quen vì tốt e5 có thể lấy Mã. Cũng đừng dùng ...Be6 đánh Hậu trong khi Hậu có thể lấy Mã e4 rồi thoát đòn đánh.',
    'Sau khi cứu Mã, phát triển Tượng và bảo vệ Vua. Gặp Bg5 tấn công Hậu d8, cân nhắc ...Be7 hoặc di chuyển Hậu; kiểm tra các nước chiếu trước khi đổi quân.',
  ],
  keyTakeaways: ['Qd5 buộc Đen xử lý thế quân cụ thể, chưa thể mặc định vào bố trí Hanham.', 'Tốt e5 làm f6 thành ô rút nguy hiểm cho Mã.', 'Hậu ra sớm cần được chuyển thành nhịp phát triển, nếu không đối thủ sẽ đuổi Hậu để bắt kịp.'],
  lines: [
    v(`${id}-accepted`, 'Hậu d5 và nước rút ...Nc5', 'accepted', base, 'Trắng dùng Hậu tích cực để buộc Mã rút rồi phát triển Tượng. Đen có thể ngăn sức ép trên đường chéo g5–d8 và chuẩn bị hoàn tất phát triển.', [
      ['Qd5', 'Hậu đánh Mã e4 và nhìn điểm f7.'], ['Nc5', 'Mã rút khỏi e4, tránh tốt e5 đang kiểm soát f6.'], ['Bg5', 'Tượng phát triển, tấn công Hậu d8 theo đường chéo.'], ['Be7', 'Tượng f8 chặn đường chéo tới Hậu.'], ['exd6', 'Trắng đổi tốt e5 lấy tốt d6.'], ['Qxd6', 'Hậu lấy lại, hướng tới việc đổi Hậu nếu phù hợp.'],
    ]),
    v(`${id}-defense`, 'Giải quyết trung tâm rồi phát triển', 'defense', `${queen} 5...Nc5`, 'Trắng cũng có thể đổi ở d6 ngay. Đen dùng Tượng ăn lại và đưa Vua vào nơi an toàn, còn Trắng tiếp tục phát triển các quân cánh Hậu.', [
      ['exd6', 'Trắng đổi tốt trung tâm.'], ['Bxd6', 'Tượng phát triển bằng một nước ăn lại.'], ['Nc3', 'Mã b1 phát triển, bảo vệ Hậu d5.'], ['O-O', 'Đen nhập thành để bảo vệ Vua.'], ['Be3', 'Tượng trắng phát triển và tấn công Mã c5.'], ['Nbd7', 'Mã b8 ra d7 để hỗ trợ Mã c5.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: `${queen} 5...Nc5`, title: 'Chuyển hoạt động Hậu thành phát triển', goal: 'plan', context: 'Mã đen đã rút tới c5. Trắng còn tốt e5, Hậu ở d5 và hai Tượng chưa phát triển; Đen có ý tưởng ...Be6 đuổi Hậu.', prompt: 'Chọn cách giữ thế thuận lợi bằng phát triển có nhịp hoặc giải quyết trung tâm. Có hai lựa chọn phù hợp.', takeaway: 'Một Tượng nhắm f7 chưa chắc tạo đe dọa đủ mạnh để ngăn đối thủ phát triển với nhịp đuổi Hậu.', choices: [
      a('Bg5: phát triển để gây sức ép lên Hậu', true, 'Bg5 buộc Đen chú ý đường chéo tới Hậu d8. Sau ...Be7, Trắng có thể đổi trung tâm và tiếp tục phát triển.', [['Bg5', 'Tượng tấn công Hậu d8 theo đường chéo.'], ['Be7', 'Đen chặn đường chéo bằng Tượng.'], ['exd6', 'Trắng giải quyết căng thẳng trung tâm.'], ['Qxd6', 'Đen lấy lại bằng Hậu.']]),
      a('exd6: đổi tốt rồi phát triển Mã', true, 'Đổi ở d6 cũng giữ một thế lành mạnh. Sau ...Bxd6, Nc3 phát triển và bảo vệ Hậu; Trắng không cần cố giữ tốt e5.', [['exd6', 'Trắng đổi tốt e5 lấy d6.'], ['Bxd6', 'Đen phát triển Tượng bằng nước ăn lại.'], ['Nc3', 'Mã phát triển và bảo vệ Hậu d5.'], ['O-O', 'Đen đưa Vua vào nơi an toàn.']]),
      a('Bc4: dồn ngay sức ép lên f7', false, 'Bc4 không mất quân ngay, nhưng ...Be6 phát triển với nhịp đánh Hậu. Trắng phải dời Hậu, Đen tiếp tục ...Nc6 và có thế tốt hơn so với hai cách giữ chủ động ở trên.', [['Bc4', 'Tượng nhắm f7 nhưng chưa tạo đòn cưỡng bức.'], ['Be6', 'Đen phát triển Tượng và đánh Hậu d5.'], ['Qd4', 'Hậu rút khỏi đòn đánh.'], ['Nc6', 'Mã b8 phát triển, lại tấn công Hậu d4.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: queen, title: 'Cứu Mã e4 trước đòn Hậu', goal: 'defend', context: 'Hậu trắng ở d5 đánh Mã e4; tốt trắng e5 kiểm soát f6. Đen không thể chỉ chọn một nước phát triển theo thói quen.', prompt: 'Chọn cách giữ quân và duy trì khả năng phòng thủ. Chỉ một lựa chọn xử lý đủ các đe dọa cụ thể.', takeaway: 'Trước một nước rút hoặc phản công, kiểm tra xem quân bị đánh có thật sự được cứu hay không.', choices: [
      a('...Nc5: rút Mã tới ô an toàn', true, 'Nc5 tránh cả Hậu d5 lẫn tốt e5. Trắng vẫn có sức ép nhưng Đen giữ quân và có thể tiếp tục phát triển.', [['Nc5', 'Mã rời e4 tới c5.'], ['Bg5', 'Trắng phát triển Tượng với sức ép lên Hậu d8.'], ['Be7', 'Đen chặn đường chéo.'], ['exd6', 'Trắng chọn đổi tốt trung tâm.']]),
      a('...Be6: đuổi Hậu trước', false, 'Hậu có thể lấy Mã e4 và đồng thời thoát đòn của Tượng e6. Đen không có cách thu hồi đủ quân sau chuỗi này.', [['Be6', 'Tượng phát triển và đánh Hậu d5.'], ['Qxe4', 'Hậu lấy Mã, rời ô đang bị tấn công.'], ['dxe5', 'Đen lấy tốt e5 để tìm hoạt động.'], ['Nc3', 'Trắng phát triển với lợi thế vật chất.']]),
      a('...Nf6: đưa Mã về ô phát triển quen thuộc', false, 'Tốt trắng ở e5 đang kiểm soát f6. exf6 lấy Mã; Hậu đen chỉ lấy lại được tốt, không thu hồi được quân đã mất.', [['Nf6', 'Mã đi vào ô do tốt e5 bảo vệ.'], ['exf6', 'Trắng lấy Mã bằng tốt.'], ['Qxf6', 'Đen lấy lại tốt.'], ['Nc3', 'Trắng phát triển và giữ quân hơn.']]),
    ] }),
  ], sources: [source, { label: 'Chess.com · Philidor Defense', url: 'https://www.chess.com/openings/Philidor-Defense' }, NOMENCLATURE],
} satisfies OpeningStudy;
