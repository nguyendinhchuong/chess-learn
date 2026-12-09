import type { OpeningStudy } from '../openingStudyTypes';
import { answer as a, exercise as ex, variation as v, SOURCES, NOMENCLATURE } from './helpers';
const id = 'halloween-gambit';
const base = '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6';
const accepted = `${base} 4.Nxe5 Nxe5 5.d4`;
const source = SOURCES.halloween;
export const halloween: OpeningStudy = {
  id,
  intro: 'Halloween thí Mã bằng 4.Nxe5 trong thế Bốn mã. Sau ...Nxe5, d4 và e5 dùng tốt đuổi Mã đen để lấy trung tâm và thời gian. Đây là gambit đã có từ lâu, không phải phát minh mới; giá trị luyện tập nằm ở cách đánh giá không gian so với một quân nhẹ.',
  practicalUse: 'Có thể gây khó trong cờ nhanh vì bên nhận quân phải chọn đúng ô rút Mã. Tuy nhiên, một trung tâm tốt lớn chưa đủ bù quân nếu Đen phản công chính xác. Nên học cả cách Đen giữ quân bằng ...Ng6 và cách trả lại quân có chọn lọc với ...Bb4.',
  whitePlan: ['Đuổi Mã bằng tốt khi có nhịp thực: d4, e5 phải làm quân đen mất thời gian, không chỉ tạo một chuỗi tốt dễ bị phá.', 'Phát triển Bc4, kiểm tra f7 và đưa Vua đi nhập thành. Chỉ đẩy d6 khi đã tính ...cxd6 cùng điểm đến của Hậu đen.', 'Đề phòng ...d5 mở trung tâm và ...Bb4 ghim Mã c3. Nếu Đen trả quân, tính cả ...Nxe4 trước khi cho rằng mình đã thắng vật chất.'],
  blackPlan: ['Sau d4, ...Ng6 giữ Mã trên ô có đường rút; nếu e5 thì ...Ng8 có thể hợp lý vì Đen vẫn hơn quân.', 'Tìm ...d5 để tranh trung tâm khi thời cơ đến. Đừng chỉ rút các quân mãi rồi cho Trắng phát triển miễn phí.', 'Trước ...dxe5, kiểm tra đường Tượng c4–f7 và Hậu f3–f7. Khi cần, trả quân để phá trung tâm và phát triển có nhịp.'],
  keyTakeaways: ['Không gian chỉ có giá trị nếu biến thành phát triển và những đe dọa cụ thể.', 'Một Mã lùi về g8 có thể vẫn là quyết định tốt trong thế hơn quân.', 'Nhận lại quân thí không có nghĩa lấy lại toàn bộ ưu thế: ...Nxe4 có thể đổi cấu trúc ngay sau đó.'],
  lines: [
    v('halloween-accepted', 'Đuổi Mã và phát triển cùng lúc', 'accepted', base, 'Chuỗi tốt chiếm trung tâm là điều Trắng mua bằng một Mã. Đen không nên hoảng vì phải lùi quân, nhưng cần chuẩn bị phản công trung tâm.', [
      ['Nxe5', 'Mã lấy tốt e5 và chấp nhận bị ăn.'], ['Nxe5', 'Mã c6 nhận quân thí.'], ['d4', 'Tốt d4 đánh Mã e5, lấy thêm không gian.'], ['Ng6', 'Mã rút khỏi tầm tốt d4, vẫn ở gần cánh Vua.'], ['e5', 'Tốt tiếp tục đuổi Mã f6.'], ['Ng8', 'Mã f6 lùi về g8; Đen chấp nhận mất nhịp để giữ quân.'], ['Bc4', 'Tượng nhắm f7, biến không gian thành áp lực.'], ['d5', 'Đen đánh vào Tượng và trung tâm ngay khi có thể.'],
    ]),
    v('halloween-defense', 'Tranh trung tâm sau khi giữ quân', 'defense', `${accepted} Ng6 6.e5 Ng8 7.Bc4`, '...d5 không phải “quên cứu Vua”: nó đuổi Tượng và tạo lối phát triển. Trắng phải tính quân ăn lại trước khi mở đường.', [
      ['d5', 'Tốt d5 tấn công Tượng c4 và tranh ô e4.'], ['Bxd5', 'Tượng lấy tốt, giữ sức ép.'], ['N8e7', 'Mã g8 phát triển trở lại, đánh Tượng d5.'], ['Be4', 'Tượng rút về ô tích cực.'], ['c5', 'Đen tăng sức ép lên d4.'], ['e6', 'Trắng thử phá cấu trúc trước khi Đen hoàn tất phát triển.'],
    ]),
    v('halloween-sideline', 'Đen trả Mã bằng ...Bb4', 'sideline', `${accepted} Nc6 6.d5`, '...Bb4 cho phép dxc6 nhưng đổi lại dùng ...Nxe4. Cả hai bên phải đếm vật chất sau toàn bộ chuỗi, không dừng ở lần ăn Mã đầu tiên.', [
      ['Bb4', 'Tượng phát triển và ghim Mã c3 vào Vua e1.'], ['dxc6', 'Trắng lấy Mã c6, thu hồi quân đã thí.'], ['Nxe4', 'Mã f6 lấy e4; Mã c3 đang bị ghim nên không thể ăn lại ngay.'], ['Qd4', 'Hậu đánh Mã e4 và tăng hoạt động.'], ['Qe7', 'Đen bảo vệ Mã và chuẩn bị nhập thành.'], ['Be3', 'Trắng phát triển, sắp hoàn thành phối hợp.'],
    ]),
  ],
  exercises: [
    ex(id, source, { slug: 'halloween-punish', scenario: 'punish', setup: `${accepted} Ng6 6.e5 Ng8 7.Bc4 d6 8.Qf3 dxe5`, title: 'Đen ăn trung tâm nhưng bỏ quên f7', goal: 'calculate', context: 'Hậu f3 và Tượng c4 cùng nhìn vào f7. ...dxe5 không giải quyết mối đe dọa đó.', prompt: 'Chiếu hết ngay trong một nước. Chỉ làm thế cờ tốt hơn chưa hoàn thành mục tiêu.', takeaway: 'Trước mỗi nước ăn trung tâm, kiểm tra đe dọa trực tiếp lên Vua.', choices: [
      a('Qxf7#: Hậu vào ô được Tượng giữ', true, 'Tượng c4 bảo vệ f7 nên Vua không thể ăn Hậu. Các ô thoát còn lại cũng bị chiếm hoặc bị khống chế.', [['Qxf7#', 'Hậu ăn f7 được Tượng c4 bảo vệ và chiếu hết ngay.']]),
      a('Bxf7+: dùng Tượng trước', false, 'Trắng vẫn có ưu thế lớn, nhưng Vua đen chạy được về d7. Đây là bỏ lỡ chiếu hết một nước, không phải nước tự làm thua.', [['Bxf7+', 'Tượng chiếu nhưng không phủ các ô như Hậu f7.'], ['Kd7', 'Vua thoát qua d7 đã được tốt d mở.'], ['dxe5', 'Trắng mở thêm đường tấn công.'], ['Nxe5', 'Mã g6 ăn lại; ván đấu chưa kết thúc.']]),
      a('O-O: đưa Vua mình an toàn', false, 'Bỏ lỡ chiếu hết và cho Đen thời gian chơi ...Qf6 để phòng thủ, đổi Hậu nếu thuận lợi. Lúc này phát triển theo nguyên tắc không thay được tính chiến thuật.', [['O-O', 'Trắng bỏ qua đe dọa kết thúc ván.'], ['Qf6', 'Hậu đen chặn đường Hậu trắng tới f7 và đề nghị đổi.'], ['Qe4', 'Hậu trắng tránh đổi.'], ['Qf5', 'Đen tiếp tục tìm đổi Hậu để giảm cuộc tấn công.']]),
    ] }),
    ex(id, source, { slug: 'halloween-defend', scenario: 'defend', setup: accepted, title: 'Hơn Mã: lùi vào ô nào?', goal: 'defend', context: 'd4 vừa đánh Mã e5. Đen cần chọn cách giữ quân hơn và không bị tốt đuổi liên tiếp quá dễ.', prompt: 'Chọn đường rút Mã được kiểm chứng là giữ ưu thế rõ nhất trong ba lựa chọn; so sánh ...Ng6 với việc quay lại c6.', takeaway: 'Một nước rút quân tốt dự tính cả nước đuổi tốt tiếp theo.', choices: [
      a('...Ng6: giữ Mã ngoài tầm d5', true, 'Sau e5, Mã f6 có thể lùi g8, rồi ...d5 giải phóng thế cờ. Đen vẫn giữ được ưu thế dù hình thức phát triển trông chậm.', [['Ng6', 'Mã e5 ra khỏi tầm đuổi của tốt d.'], ['e5', 'Trắng chuyển sang đuổi Mã f6.'], ['Ng8', 'Mã f6 lùi mà không mất vật chất.'], ['Bc4', 'Trắng nhắm f7; Đen phải tính phản công ...d5.']]),
      a('...Nc6: quay về ô xuất phát', false, 'Vẫn chơi được và không mất quân ngay, nhưng d5 lại đuổi đúng Mã này. Đen cho Trắng thêm nhịp và giảm đáng kể ưu thế so với ...Ng6.', [['Nc6', 'Mã trở lại ô dễ bị tốt d đuổi.'], ['d5', 'Trắng lấy thêm không gian với nhịp.'], ['Ne5', 'Mã quay lại e5.'], ['f4', 'Một tốt khác lại đánh Mã; Trắng đã được thêm thời gian.']]),
      a('...Nxe4: ăn thêm bằng Mã f6', false, 'Đổi sai trọng tâm: Trắng có thể ăn Mã e4 bằng Mã c3. Đen không giữ được ưu thế quân như cách ...Ng6.', [['Nxe4', 'Mã f6 lấy tốt e4, để hai Mã cùng chịu sức ép.'], ['Nxe4', 'Mã c3 ăn Mã e4.'], ['Ng6', 'Mã e5 phải rút khỏi tốt d4.'], ['Bd3', 'Trắng phát triển với thế cân đối hơn trước.']]),
    ] }),
    ex(id, source, { slug: 'halloween-sideline', scenario: 'sideline', setup: `${accepted} Nc6 6.d5 Bb4`, title: 'Nhận quân được trả, rồi tính nước tiếp', goal: 'calculate', context: 'Đen không cứu Mã c6 mà ghim Mã c3 bằng Tượng b4.', prompt: 'Chọn cách thu hồi quân mà vẫn có phương án sau ...Nxe4. Đừng giả định Mã c3 có thể di chuyển ngay.', takeaway: 'Khi ăn quân, tính cả đòn trung gian và quân đang bị ghim của mình.', choices: [
      a('dxc6: nhận Mã và chuẩn bị Qd4', true, 'Trắng thu hồi quân, rồi dùng Hậu xử lý Mã e4. Thế cờ vẫn còn phức tạp; đây không phải thắng quân miễn phí.', [['dxc6', 'Tốt d5 ăn Mã c6.'], ['Nxe4', 'Đen khai thác ghim để lấy e4.'], ['Qd4', 'Hậu gây áp lực lên Mã e4.'], ['Qe7', 'Đen bảo vệ Mã.'], ['Be3', 'Trắng phát triển, chuẩn bị an toàn Vua.'], ['O-O', 'Đen đưa Vua về an toàn.']]),
      a('Bd2: gỡ ghim trước', false, 'Tốt d5 đang tấn công Mã c6; bỏ nhịp đó cho phép ...Ne7 cứu quân. Đen giữ thêm Mã và ưu thế rõ hơn.', [['Bd2', 'Trắng ưu tiên tháo ghim.'], ['Ne7', 'Mã c6 thoát khỏi tốt d5.'], ['a3', 'Trắng hỏi Tượng b4.'], ['Bc5', 'Tượng giữ đường hoạt động, Đen giữ quân hơn.']]),
      a('a3: đuổi Tượng trước', false, 'Sau ...Bxc3+, Trắng phải đáp chiếu; nếu chọn bxc3 thì ...Ne5 cứu Mã c6. Thứ tự này bỏ cơ hội lấy lại quân thí ngay.', [['a3', 'Tấn công Tượng thay vì ăn Mã.'], ['Bxc3+', 'Tượng đổi Mã với chiếu.'], ['bxc3', 'Trắng chọn ăn lại để đáp chiếu; đây không phải cách đáp chiếu duy nhất.'], ['Ne5', 'Mã c6 thoát; Đen vẫn hơn quân.']]),
    ] }),
  ], sources: [source, NOMENCLATURE],
};
