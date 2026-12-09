import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v } from '../openingStudies/helpers';

const id = 'london-pterodactyl';
const base = '1.d4 g6 2.Nf3 Bg7 3.Bf4 c5 4.c3 cxd4 5.cxd4 Qa5+';
const source = { label: 'Lichess · Queen’s Pawn Game: London System, Pterodactyl Variation (D02)', url: 'https://github.com/lichess-org/chess-openings/blob/master/d.tsv#L97' };

const study: OpeningStudy = {
  id,
  intro: 'Pterodactyl gặp London bằng fianchetto, ...c5 và một nước chiếu sớm trên a5. Trắng phải đáp chiếu trên đường a5–e1 trong khi vẫn bảo vệ d4. Đây là thời điểm một hệ thống khai cuộc quen thuộc cần được điều chỉnh theo đe dọa cụ thể.',
  practicalUse: 'Bài học tập trung vào hai quyết định thực chiến: dùng quân nào để chặn chiếu mà không bỏ trung tâm, và khi nào Đen có thể mở trung tâm sau khi phát triển. Những nước “trông giống London” không thay thế việc tính ô d4 và các nhịp đánh Hậu.',
  whitePlan: [
    'Đáp ...Qa5+ bằng một nước phát triển phù hợp như Nc3 hoặc Bd2. Trước khi dùng một Mã tới d2, kiểm tra Mã nào đang bảo vệ d4.',
    'Giữ Mã f3 nếu cần nó bảo vệ d4; Tượng g7 có thể ăn tốt này khi đường g7–d4 thông và Hậu d1 bị quân mình chặn.',
    'Tiếp tục e3, Bd3 và nhập thành. Khi ...Nd5 đánh Tượng f4 và Mã c3, tính cả nước ...Nxc3 có thể đồng thời đe dọa Hậu d1.',
  ],
  blackPlan: [
    'Dùng nước chiếu a5 để tạo vấn đề phát triển thật, rồi đưa Mã ra f6 và bảo vệ trung tâm bằng ...d6 hoặc ...d5 theo vị trí.',
    'Khai thác ...Nd5 khi nó cùng lúc đánh Tượng f4 và Mã c3; trước mỗi lần đổi ở c3, kiểm tra đường ăn lại của tốt b2 và vị trí Hậu trắng.',
    'Nhập thành trước khi tự mở đường vào Vua. Đừng đẩy ...e5 theo thói quen khi dxe5 dxe5 cho Mã f3 lấy e5 mà không thể ăn lại.',
  ],
  keyTakeaways: ['Chặn được một nước chiếu chưa có nghĩa là mọi quân và tốt khác đã an toàn.', 'Hai Mã cùng có thể tới d2 nhưng không bỏ lại cùng một nhiệm vụ phòng thủ.', 'Một đòn phá trung tâm phải được kiểm tra tới lần ăn lại cuối cùng.'],
  lines: [
    v(`${id}-accepted`, 'Nc3 chặn chiếu và giữ d4', 'accepted', base, 'Trắng phát triển Mã b1 để chặn chiếu, giữ Mã f3 bảo vệ d4. Sau đó hai bên có thể hoàn thành phát triển bình thường.', [
      ['Nc3', 'Mã b1 chặn đường a5–e1.'], ['Nf6', 'Đen phát triển Mã và tăng kiểm soát e4.'], ['e3', 'Trắng mở đường Tượng f1.'], ['d6', 'Đen bảo vệ e5 và giải phóng Tượng c8.'], ['Bd3', 'Tượng trắng phát triển, chuẩn bị nhập thành.'], ['O-O', 'Đen đưa Vua khỏi trung tâm.'],
    ]),
    v(`${id}-defense`, 'Phản công bằng quân trước khi phá tốt', 'defense', `${base} 6.Nc3 d6 7.e3 Nf6 8.Bd3`, 'Đen có thể đưa Mã lên d5 với sức ép lên hai quân nhẹ. Trắng phải quan sát cả đòn đánh Hậu sau khi Mã đen đổi ở c3.', [
      ['Nd5', 'Mã tấn công Tượng f4 và Mã c3.'], ['Bg3', 'Trắng giữ Tượng trên đường chéo hoạt động.'], ['Nxc3', 'Mã lấy Mã c3, đồng thời tấn công Hậu d1.'], ['Qd2', 'Hậu rời d1 và ghim Mã c3 vào Hậu a5 trên đường d2–c3–b4–a5. Ăn bxc3 ngay cho phép ...Qxc3+ vừa chiếu vừa nhắm Xe a1.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: `expansion-${id}-white`, scenario: 'defend', setup: base, title: 'Chặn chiếu mà vẫn bảo vệ d4', goal: 'defend', context: 'Hậu a5 chiếu dọc đường a5–b4–c3–d2–e1. Tượng g7 cũng nhìn tốt d4 qua f6 và e5 đang trống.', prompt: 'Chọn cách đáp chiếu giữ trung tâm và phát triển quân. Có hai phương án phù hợp trong các lựa chọn.', takeaway: 'Trước khi dùng quân chặn chiếu, kiểm tra nhiệm vụ phòng thủ mà nó vừa bỏ lại.', choices: [
      a('Nc3: phát triển Mã b1', true, 'Mã c3 chặn chiếu, còn Mã f3 vẫn bảo vệ d4. Trắng có thể tiếp tục e3 và phát triển Tượng f1.', [['Nc3', 'Mã b1 che đường chiếu.'], ['Nf6', 'Đen phát triển Mã.'], ['e3', 'Trắng mở đường Tượng.'], ['d5', 'Đen thách thức trung tâm bằng một cấu trúc khác.']]),
      a('Bd2: chặn chiếu bằng Tượng', true, 'Tượng f4 lùi qua e3 tới d2, chặn chiếu và đồng thời đánh Hậu a5 qua c3–b4. Trắng giữ Mã f3 làm nhiệm vụ bảo vệ d4.', [['Bd2', 'Tượng chặn đường chiếu và tấn công Hậu a5.'], ['Qf5', 'Hậu rút, tiếp tục gây sức ép các ô trung tâm.'], ['Nc3', 'Trắng phát triển Mã b1.'], ['Nf6', 'Đen đưa Mã vào trận.']]),
      a('Nfd2: dùng Mã f3 để chặn', false, 'Nước này hợp lệ nhưng bỏ nhiệm vụ giữ d4: Mã rời f3, còn Mã mới ở d2 lại chắn Hậu d1. ...Bxd4 lấy tốt trung tâm; Trắng phải tìm hoạt động để bù tốt mất.', [['Nfd2', 'Mã f3 chặn chiếu nhưng không còn bảo vệ d4.'], ['Bxd4', 'Tượng g7 lấy tốt d4 trên đường chéo đã thông.'], ['Qb3', 'Trắng tìm sức ép lên b7 và tránh bị gò bó.'], ['Nf6', 'Đen phát triển, giữ tốt hơn.']]),
    ] }),
    ex(id, source, { slug: `expansion-${id}-black`, scenario: 'defend', setup: `${base} 6.Nc3 d6 7.e3 Nf6 8.Bd3`, title: 'Phản công bằng quân hay mở trung tâm?', goal: 'plan', context: 'Đen chưa nhập thành. Mã f6 có thể tới d5, còn một đòn ...e5 ngay sẽ mở chuỗi đổi tốt mà Đen phải tính đến hết.', prompt: 'Chọn cách chủ động chơi mà không để mất tốt trung tâm vô ích.', takeaway: 'Đưa quân vào ô tốt hoặc nhập thành có thể chuẩn bị đòn phá hiệu quả hơn một nước đẩy tốt vội.', choices: [
      a('...Nd5: tạo sức ép lên hai quân', true, 'Mã d5 đánh Tượng f4 và Mã c3. Sau ...Nxc3, Đen còn tạo nhịp tấn công Hậu d1.', [['Nd5', 'Mã gây sức ép lên Tượng và Mã trắng.'], ['Bg3', 'Trắng rút Tượng.'], ['Nxc3', 'Đen đổi Mã c3 và tấn công Hậu d1.'], ['Qd2', 'Hậu vừa tránh Mã vừa ghim nó vào Hậu a5; bxc3 ngay cho phép ...Qxc3+ chiếu và nhắm Xe a1.']]),
      a('...O-O: hoàn thành an toàn Vua', true, 'Nhập thành là lựa chọn vững và giữ đủ kế hoạch trung tâm. Đen có thể thêm ...Nc6 trước khi quyết định ...e5.', [['O-O', 'Vua rời trung tâm.'], ['O-O', 'Trắng cũng nhập thành.'], ['Nc6', 'Đen thêm một quân kiểm soát d4 và e5.'], ['h3', 'Trắng chuẩn bị chỗ rút cho Tượng f4.']]),
      a('...e5: phá ngay khi chưa đủ hỗ trợ', false, 'Sau dxe5 dxe5, Mã f3 lấy e5. Mã đen f6 và Hậu a5 không bảo vệ e5, nên chuỗi này nhường một tốt cho Trắng.', [['e5', 'Đen mở trung tâm ngay.'], ['dxe5', 'Trắng đổi tốt d4 lấy tốt e5.'], ['dxe5', 'Đen dùng tốt d6 ăn lại.'], ['Nxe5', 'Mã f3 lấy tốt e5; Đen phải tìm bù đắp bằng hoạt động quân.']]),
    ] }),
  ],
  sources: [source],
};

export default study;
