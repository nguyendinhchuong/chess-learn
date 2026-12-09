import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'alien-gambit';
const base = '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5';
const accepted = `${base} h6 6.Nxf7 Kxf7 7.Nf3`;
const source = SOURCES.alien;
export const alien: OpeningStudy = {
  id,
  intro: 'Alien xuất hiện trong Caro–Kann khi Trắng đáp ...h6 bằng Nxf7. Mã đổi lấy tốt f7 và quyền nhập thành của Vua đen; Trắng phải nối những nước chiếu với phát triển quân. Nếu chỉ săn Vua bằng một Hậu hoặc tiếp tục đẩy tốt, quân thí thường không được bù đủ.',
  practicalUse: 'Phù hợp để luyện nhịp tấn công và tạo bài toán thực chiến trong cờ nhanh. Đánh giá khách quan nghiêng về Đen nếu phòng thủ chính xác; Vua mất quyền nhập thành không đồng nghĩa với Vua sắp bị chiếu hết. Hãy học cả ...c5 và cách Trắng chơi bình thường khi Đen chưa đi ...h6.',
  whitePlan: [
    'Sau khi thí, ưu tiên Nf3, Bc4+ hoặc Ne5+ để đưa quân vào trận bằng nhịp; tính chỗ rút Vua trước khi chọn thứ tự.',
    'Nhập thành và đưa Xe vào cột e khi có điều kiện. Mỗi nước g4 hay h4 phải có mục tiêu cụ thể và không được bỏ mặc trung tâm d4.',
    'Đề phòng ...c5 phá d4 và mở đường cho Hậu, Tượng đen. Nếu đòn tấn công hết nhịp, tìm cách thu hồi quân hoặc đổi sang thế có hoạt động, đừng thí tiếp theo quán tính.',
  ],
  blackPlan: [
    'Hơn quân thì cần phát triển: ...c5 đánh d4, ...Nc6 tăng kiểm soát trung tâm, Tượng ra ô an toàn trước khi nối Xe.',
    'Tính các nước chiếu Ne5+ và Bc4+; không đặt Tượng ở g4 khi Ne5+ sẽ vừa chiếu Vua vừa đánh Tượng.',
    'Có thể dùng ...e6 rồi đưa Vua về g8. Chỉ giữ quân hơn nếu không bỏ lọt đòn mở đường; trả một phần vật chất để đổi Hậu cũng có thể là quyết định tốt.',
  ],
  keyTakeaways: ['Thí f7 đổi vật chất lấy thời gian; thời gian mất đi sau mỗi nước không tạo đe dọa.', 'Phản công trung tâm ...c5 là nhiệm vụ phòng thủ, không phải bỏ mặc Vua.', 'Không có ...h6 thì không cần cố tạo Alien: Bd3 hoặc Qd3 giữ thế phát triển lành mạnh.'],
  lines: [
    v('alien-accepted', 'Nhận Mã: dựng thế tấn công có phối hợp', 'accepted', `${base} h6`, 'Trong nhánh minh họa, Trắng thí Mã để phối hợp các quân tấn công. Sau ...Kxf7, Đen hơn quân và có nhiều cách phòng thủ; hai nước chiếu chưa tạo ra thắng lợi cưỡng bức.', [
      ['Nxf7', 'Mã lấy f7, chấp nhận bị Vua ăn để làm mất quyền nhập thành.'], ['Kxf7', 'Đen nhận quân; từ đây phải tính an toàn Vua từng nước.'], ['Nf3', 'Mã còn lại phát triển, chuẩn bị Ne5+.'], ['e6', 'Đen che đường chéo và mở đường cho Tượng f8.'], ['Ne5+', 'Chiếu bằng quân đang phát triển, ép Vua quyết định chỗ đứng.'], ['Kg8', 'Vua lùi về sau hàng tốt; không thể nhập thành nữa.'], ['Bc4', 'Tượng tăng sức ép lên e6, phối hợp cùng Mã.'], ['c5', 'Đen đánh d4 để giảm quyền kiểm soát trung tâm của Trắng.'],
    ]),
    v('alien-defense', 'Phòng thủ chủ động bằng ...c5', 'defense', accepted, 'Đen cần làm cho quân thêm trở thành quân hữu ích. ...c5 buộc Trắng giải quyết trung tâm trong lúc tìm cách áp sát Vua.', [
      ['c5', 'Đánh d4 ngay, không cho Trắng tự do xây dựng đòn tấn công.'], ['Bc4+', 'Trắng phát triển Tượng với chiếu.'], ['e6', 'Chặn đường chiếu và chuẩn bị phát triển Tượng f8.'], ['Ne5+', 'Mã tiếp tục tạo nhịp, nhưng phải tính nơi Vua rút.'], ['Kg8', 'Vua chọn vùng có tốt che chắn.'], ['Be3', 'Trắng đưa quân cuối cánh Hậu vào cuộc và bảo vệ d4.'],
    ]),
    v('alien-sideline', 'Không có ...h6: chuyển sang phát triển', 'sideline', `${base} e6`, 'Alien không phải một chuỗi bắt buộc. Khi Đen phát triển chắc chắn, Trắng có thể giữ nguyên lực lượng và gây sức ép bằng quân.', [
      ['Bd3', 'Tượng hướng về h7, phối hợp với Mã g5.'], ['h6', 'Bây giờ Đen mới hỏi vị trí Mã.'], ['N5f3', 'Mã g5 trở về; không tự động thí f7 trong cấu trúc mới.'], ['c5', 'Đen tranh trung tâm như trong nhiều biến Caro–Kann.'], ['Ne2', 'Mã g1 phát triển, chuẩn bị nhập thành.'], ['Nc6', 'Hai bên tiếp tục trận đấu vị trí với lực lượng đầy đủ.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'alien-punish', scenario: 'punish', setup: `${accepted} Bg4`, title: 'Tượng g4 đã đứng sai chỗ', goal: 'calculate', context: 'Đen vừa phát triển Tượng với ý định ghim Mã f3, nhưng Vua vẫn ở f7.', prompt: 'Tìm nước chiếu đồng thời tấn công Tượng, thu hồi quân thí và giành ưu thế rõ rệt.', takeaway: 'Một nước phát triển có thể là sai lầm nếu quân vừa ra nằm trong đòn chĩa có chiếu.', choices: [
      a('Chiếu và đánh Tượng bằng Ne5+', true, 'Ne5+ buộc Vua đáp rồi Nxg4 lấy Tượng. Đây là cách cụ thể để biến Vua hở thành vật chất; không chỉ tiếp tục “tấn công cho đẹp”.', [['Ne5+', 'Mã chiếu Vua f7 và tấn công Tượng g4.'], ['Ke8', 'Vua rút khỏi chiếu.'], ['Nxg4', 'Trắng thu hồi quân đã thí.'], ['Qd5', 'Đen phản công trung tâm để tìm hoạt động.'], ['Ne3', 'Mã thoát khỏi g4 và đánh Hậu, giữ nhịp.'], ['Qf7', 'Hậu rút; Trắng đã cải thiện cả vật chất lẫn vị trí.']]),
      a('Phát triển với Bc4+', false, 'Nước chiếu này bỏ qua cơ hội chĩa Vua–Tượng. Vẫn có thể chơi, nhưng Đen có thời gian củng cố; nó không đạt mục tiêu thu hồi quân ngay.', [['Bc4+', 'Tượng chiếu nhưng chưa đánh Tượng g4.'], ['Ke8', 'Vua rút.'], ['O-O', 'Trắng đưa Vua về an toàn.'], ['Nbd7', 'Đen thêm quân phòng thủ; cơ hội ban đầu đã giảm.']]),
      a('Dựng Tượng bằng Bd3', false, 'Không có chiếu nên Đen kịp đổi Tượng lấy Mã rồi ăn d4. Ghép các nước phát triển thông thường không đủ khi đang thiếu quân.', [['Bd3', 'Trắng không buộc Vua đen phải đáp.'], ['Bxf3', 'Đen loại Mã có thể gây đòn chĩa.'], ['Qxf3', 'Hậu ăn lại.'], ['Qxd4', 'Đen lấy thêm tốt trung tâm và giữ quân hơn.']]),
    ] }),
    ex(id, source, { slug: 'alien-defend', scenario: 'defend', setup: accepted, title: 'Đen hơn quân: chọn cách tổ chức', goal: 'defend', context: 'Trắng vừa phát triển Mã f3. Đen có quân hơn nhưng Vua ở f7.', prompt: 'Chọn một phương án giữ ưu thế và tổ chức phòng thủ. Cả phản công trung tâm lẫn che Vua đều có thể đạt yêu cầu.', takeaway: 'Phòng thủ đúng có thể có nhiều hình thức; đánh giá độ phối hợp, không chỉ vẻ kín đáo của nước đi.', choices: [
      a('Phản công d4 bằng ...c5', true, 'Phương án chủ động rất tốt: đánh vào trung tâm trước khi Trắng tập hợp đủ quân. Sau các nước chiếu vẫn phải chọn ô rút Vua chính xác.', [['c5', 'Gây sức ép trực tiếp lên d4.'], ['Bc4+', 'Trắng đưa Tượng vào bằng chiếu.'], ['e6', 'Đen chặn đường chiếu.'], ['Qe2', 'Hậu tăng sức ép lên e6; phòng thủ chưa kết thúc.']]),
      a('Che Vua bằng ...e6', true, 'Cũng giữ được ưu thế. ...e6 mở đường cho Tượng f8 và chuẩn bị đưa Vua về g8; đây là cách phòng thủ hợp lệ chứ không phải đáp án sai vì thiếu ...c5 ngay.', [['e6', 'Che đường chéo và giải phóng Tượng.'], ['Bd3', 'Trắng phát triển quân tấn công.'], ['Kg8', 'Vua về sau hàng tốt.'], ['Qe2', 'Trắng gây thêm sức ép; Đen tiếp tục phát triển.']]),
      a('Đẩy ...g5 để giành không gian', false, 'Chưa thua ngay, nhưng làm lá chắn Vua kém linh hoạt và cho Trắng dùng hai quân với nhịp. So với ...c5 hoặc ...e6, Đen đánh rơi một phần đáng kể ưu thế.', [['g5', 'Cam kết tốt che Vua trước khi phát triển xong.'], ['Ne5+', 'Mã chiếm ô mạnh với chiếu.'], ['Kg7', 'Vua phải đứng ngoài hàng tốt.'], ['Bc4', 'Tượng tham gia; Trắng có mục tiêu cụ thể quanh Vua.']]),
    ] }),
    ex(id, source, { slug: 'alien-sideline', scenario: 'sideline', setup: `${base} e6`, title: 'Đen không hỏi Mã bằng ...h6', goal: 'plan', context: 'Đen chọn ...e6. Cấu trúc phòng thủ đã khác nhánh thí f7 thường thấy.', prompt: 'Giữ lực lượng và chuẩn bị phát triển hài hòa. Có hai cách phù hợp; tránh thí f7 chỉ vì đã học Alien.', takeaway: 'Tên khai cuộc không quyết định nước đi: phải nhận ra điều kiện tạo ra đòn thí đã thay đổi.', choices: [
      a('Bd3: phát triển và nhắm h7', true, 'Tượng d3 cùng Mã g5 nhắm h7, tạo đường nhập thành và phối hợp vào cánh Vua. Trắng có thể rút Mã khi ...h6 đến.', [['Bd3', 'Phát triển Tượng, cùng Mã g5 gây sức ép lên h7.'], ['h6', 'Đen mới bắt đầu đuổi Mã.'], ['N5f3', 'Mã rút về mà không mất vật chất.'], ['c5', 'Đen thách thức d4; chuyển sang chơi trung tâm.']]),
      a('Qd3: hỗ trợ và giữ lựa chọn', true, 'Một cách bố trí khác vẫn giữ thế chơi được. Hậu cùng Mã g5 nhắm h7; sau đó phải phát triển Mã g1 và Tượng c1, tránh đi Hậu nhiều lần.', [['Qd3', 'Hậu hướng về h7 trên đường chéo d3–h7.'], ['Be7', 'Đen phát triển quân.'], ['N1f3', 'Mã g1 ra trận, chuẩn bị nhập thành.'], ['Nbd7', 'Đen tăng kiểm soát e5 và trung tâm.']]),
      a('Nxf7: vẫn thực hiện đòn thí', false, 'Đen đã có ...e6, Tượng f8 dễ phát triển và Vua có đường rút. Đòn thí thiếu sự hỗ trợ; không đáp ứng nhiệm vụ giữ một thế lành mạnh.', [['Nxf7', 'Thí Mã trong cấu trúc đã được củng cố.'], ['Kxf7', 'Vua nhận quân.'], ['Nf3', 'Trắng mới bắt đầu đưa Mã còn lại vào.'], ['Bd6', 'Đen phát triển thêm một quân để giữ quân hơn.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
