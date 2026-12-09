import type { DecisionChoice, DecisionExercise } from './decisionTypes';

const checkedAt = '2026-12-08';
const stockfish = { method: 'stockfish' as const, checkedAt, description: 'Stockfish 18 lite, 1 luồng, độ sâu 18 cho từng nước ứng viên. Điểm máy là ước lượng; biến minh họa không phải chuỗi bắt buộc.' };
const tablebase = { method: 'tablebase' as const, checkedAt, description: 'Lichess Syzygy, tra cứu chính xác thế 5 quân và các vị trí trong biến. Kết quả hòa giả định hai bên đi đúng; không suy ra từ điểm máy bằng 0.' };
const choice = (id: string, move: string, label: string, accepted: boolean, feedback: string, line: string, notes: string[]): DecisionChoice => ({ id, move, label, accepted, feedback, line, notes });
const game = (label: string, gameId: string, ply: number, gid: number) => ({ label, gameId, ply, url: `https://www.chessgames.com/perl/chessgame?gid=${gid}` });
const tbSource = (fen: string) => ({ label: 'Thế huấn luyện lý thuyết · Lichess tablebase', url: `https://tablebase.lichess.ovh/standard?fen=${encodeURIComponent(fen)}` });
const vancura = 'R7/6k1/P4r2/8/3K4/8/8/8 b - - 0 1';
const shortSide = '5k2/7R/4K3/4P3/8/8/8/r7 b - - 0 1';
const distance = '4K3/4P1k1/8/8/8/8/5R2/r7 b - - 0 1';
const trade = '8/8/8/4k3/8/4P3/5K2/r3R3 b - - 0 1';

export const DECISION_EXERCISES: DecisionExercise[] = [
  {
    id: 'nc-calc-tempo', lessonId: 'nc-tinh-toan-chon-loc', title: 'Ăn lại ngay hay đổi thứ tự?', goal: 'calculate',
    fen: 'r1b2rk1/pp2npbp/1q2p1p1/2p1N3/5B2/1n1P2P1/PPP2PBP/R2QR1K1 w - - 0 14',
    context: 'Petrosian – Pachman, Bled 1961, trước nước 14 của Trắng. Đen vừa ăn Mã ở b3.',
    prompt: 'Tìm thứ tự vừa đuổi Hậu, vừa giữ khả năng ăn lại Mã b3. Kiểm tra xem có mất Xe a1 trong lúc trì hoãn hay không.',
    takeaway: 'Nước trung gian chỉ có giá trị nếu đối phương thật sự phải đáp và bạn vẫn thu hồi được quân sau đó.',
    source: game('Petrosian – Pachman, 1961', 'petrosian-pachman-1961', 26, 1104948), verification: stockfish,
    choices: [
      choice('a', 'axb3', 'Ăn lại Mã trước', false, 'Vẫn chơi được, nhưng bỏ cơ hội giành nhịp trên Hậu. Đây không phải nước thua: máy vẫn đánh giá Trắng nhỉnh hơn. Nhiệm vụ yêu cầu khai thác thứ tự có lợi hơn.', 'axb3 Bxe5 Bxe5 f6', ['Thu hồi Mã ngay, không tạo đe dọa lên Hậu.', 'Đen đổi Mã e5 trước khi bị đuổi.', 'Tượng ăn lại; Trắng không mất quân.', 'Đen giành nhịp đuổi Tượng, giảm sức ép.']),
      choice('b', 'Nc4', 'Đuổi Hậu rồi mới ăn lại', true, 'Mã c4 tấn công Hậu b6. Sau khi Hậu rút, axb3 vẫn còn. Nếu Đen bỏ qua đe dọa và ăn Xe, Trắng có thể ăn Hậu.', 'Nc4 Qd8 axb3 Nf5', ['Đưa Mã khỏi e5 với nhịp tấn công Hậu.', 'Một cách rút Hậu hợp lý; trong ván thật Đen đi Qb5.', 'Bây giờ mới ăn Mã b3, hoàn tất thứ tự.', 'Đen củng cố; Trắng có thế dễ chơi hơn, chưa có thắng cưỡng bức.']),
      choice('c', 'Qe2', 'Phát triển Hậu trước khi ăn lại', false, 'Không tạo đe dọa đủ mạnh. Đen có thời gian ăn Xe a1; đổi thứ tự mà không có nhịp cưỡng bức sẽ mất vật chất.', 'Qe2 Nxa1 Nc4 Qd8', ['Hậu không ép Đen phải đáp ngay.', 'Mã ăn Xe a1.', 'Lúc này đuổi Hậu đã muộn.', 'Hậu rút; Đen đã thu lợi về vật chất.']),
    ],
  },
  {
    id: 'nc-calc-refute', lessonId: 'nc-tinh-toan-chon-loc', title: 'Tìm phản biện cho nước phòng thủ tự nhiên', goal: 'calculate',
    fen: '4n2Q/pb1p1kp1/4qp1B/1p6/3P3R/P5N1/2r3PP/R5K1 w - - 1 24',
    context: 'Geller – Euwe, Zürich 1953. Trắng hơn Xe nhưng Vua g1 và tốt g2 đang chịu sức ép.',
    prompt: 'So sánh ba cách xử lý đe dọa ở g2. Hãy tính phản công mạnh nhất của Đen trước khi chọn.',
    takeaway: 'Nước chặn đường phối hợp có thể phòng thủ tốt hơn nước đuổi quân đang tấn công.',
    source: game('Geller – Euwe, 1953', 'geller-euwe-1953', 46, 1042835), verification: stockfish,
    choices: [
      choice('a', 'Rc1', 'Đuổi Xe c2 bằng Xe a1', false, 'Nước trong ván thật bỏ lọt ...Rxg2+! và ...Qb3. Đen dùng chiếu để giữ nhịp, không cần cứu Xe c2 theo cách thông thường.', 'Rc1 Rxg2+ Kf1 Qb3', ['Tấn công Xe nhưng chưa phá mạng phối hợp của Đen.', 'Xe ăn g2 với chiếu, ép Vua di chuyển.', 'Vua chạy; Hậu trắng vẫn xa vùng phòng thủ.', 'Hậu hướng tới f3 và tạo đe dọa quyết định.']),
      choice('b', 'Rb1', 'Đặt Xe lên cột b', false, 'Không cắt đường phối hợp b7–g2. Máy tìm thấy chiếu hết cưỡng bức sau ...Rxg2+; biến ngắn ở đây chỉ cho thấy cách Hậu nhập cuộc.', 'Rb1 Rxg2+ Kf1 Qc4+', ['Trắng chưa giải quyết nguy cơ trực tiếp.', 'Đen mở tuyến bằng một nước chiếu.', 'Vua bị đẩy khỏi chỗ trú.', 'Hậu tiếp tục chiếu, không cho Trắng kịp phòng thủ.']),
      choice('c', 'd5', 'Can thiệp vào đường phối hợp', true, '24.d5! tấn công Hậu e6 và chặn đường chéo b7–g2. Sau ...Bxd5, Trắng có Rd1 tạo đối trọng. Máy đánh giá gần cân bằng; đây chưa phải chứng minh hòa tuyệt đối.', 'd5 Bxd5 Rd1 Rxg2+ Kf1', ['Đẩy tốt với nhịp, cắt phối hợp Tượng–Xe.', 'Tượng rời b7 để ăn tốt và mở lại đường.', 'Xe vào d1, tấn công Tượng d5 và tăng phòng thủ.', 'Đen vẫn có chiếu; phải tính tiếp, không dừng sau d5.', 'Vua thoát; Trắng có hoạt động để chống đỡ.']),
    ],
  },
  {
    id: 'nc-calc-compare', lessonId: 'nc-tinh-toan-chon-loc', title: 'Hai thứ tự đều tốt: tính đến điểm ổn định', goal: 'calculate',
    fen: '2r2rk1/pp2bppp/3q1n2/3nNRB1/3P4/1B5Q/PP4PP/3R2K1 w - - 1 20',
    context: 'Botvinnik – Vidmar, Nottingham 1936. Đen vừa đi ...Qd6. Đừng mặc định chỉ nước trong biên bản mới đúng.',
    prompt: 'Chọn một biến cưỡng bức duy trì ưu thế thắng rõ rệt. Có thể có hơn một đáp án đạt yêu cầu.',
    takeaway: 'So sánh vị trí cuối biến và phản ứng mạnh của đối phương; đừng đồng nhất “nước khác biên bản” với “nước sai”.',
    source: game('Botvinnik – Vidmar, 1936', 'botvinnik-vidmar-1936', 38, 1008258), verification: stockfish,
    choices: [
      choice('a', 'Nxf7', 'Thí Mã trước', true, 'Đúng. Sau ...Rxf7, Bxf6 và Rxd5 thu hồi vật chất. Tượng b3 bảo vệ d5 nên Hậu d6 không thể ăn Xe d5 miễn phí. Máy đánh giá khoảng +5 tốt cho Trắng.', 'Nxf7 Rxf7 Bxf6 Bxf6 Rxd5 Qc6', ['Thí Mã để kéo Xe f8 ra f7.', 'Đen nhận Mã; chưa thể dừng tính tại đây.', 'Tượng loại Mã f6.', 'Đen ăn lại Tượng.', 'Xe ăn Mã d5, được Tượng b3 bảo vệ.', 'Hậu tránh bị ăn; Trắng có ưu thế vật chất và thế chủ động.']),
      choice('b', 'Bxf6', 'Đổi trên f6 trước', true, 'Cũng đúng. ...Nxf6 gặp Nxf7 và Rxf6, rồi Qxc8+; máy đánh giá gần tương đương Nxf7 ngay. Bài này chủ ý chấp nhận hai thứ tự.', 'Bxf6 Nxf6 Nxf7 Rxf7 Rxf6 gxf6 Qxc8+', ['Loại Mã f6 trước khi thí vào f7.', 'Mã d5 ăn lại; đây là nhánh chính máy đề xuất.', 'Mã e5 nhảy vào f7.', 'Xe nhận Mã.', 'Xe f5 ăn Mã f6.', 'Tốt g7 ăn Xe; Xe f5 đã rời đường chéo h3–c8, mở đường cho Hậu trắng.', 'Hậu ăn Xe c8 kèm chiếu; Trắng thu lợi sau chuỗi đổi.']),
      choice('c', 'Rdf1', 'Chồng Xe, chưa biến đổi thế cờ', false, 'Vẫn có ưu thế, nhưng giảm sức ép so với hai biến cưỡng bức. Không gọi đây là nước thua: máy còn đánh giá Trắng hơn, khoảng +1,8 thay vì khoảng +5.', 'Rdf1 Rcd8', ['Tăng sức ép cột f nhưng cho đối phương một nhịp.', 'Đen tăng cường cột d và chống đỡ tốt hơn.']),
    ],
  },
  {
    id: 'nc-pawn-center', lessonId: 'nc-thoi-diem-dot-pha', title: 'Phá trung tâm khi quân đã sẵn sàng', goal: 'plan',
    fen: '4r1k1/p1pq2pp/1p1ppr2/n4p2/P1PP1P2/2PBPQ2/6PP/R3R1K1 w - - 2 19',
    context: 'Capablanca – Tartakower, New York 1924. Xe trắng đã ở e1; Tượng d3 và Hậu f3 hỗ trợ trung tâm.',
    prompt: 'Chọn đột phá khai thác quân đã triển khai ở trung tâm. Đánh giá cả trường hợp Đen giữ sức căng và trường hợp Đen ăn tốt.',
    takeaway: 'Đột phá tốt phải được nối với tuyến hoạt động của quân, không chỉ với số tốt ở trung tâm.',
    source: game('Capablanca – Tartakower, 1924', 'capablanca-tartakower-1924', 36, 1102104), verification: stockfish,
    choices: [
      choice('a', 'h4', 'Bắt đầu đẩy tốt cánh Vua', false, 'Có thể chơi, nhưng cho Đen cơ hội ...d5 phản công trung tâm. Nhiệm vụ ở đây là tận dụng Xe e1, Tượng d3, Hậu f3 đang phối hợp.', 'h4 d5 Qe2', ['Cam kết một nhịp ở cánh trước khi xử lý trung tâm.', 'Đen mở phản công ở d5.', 'Hậu phải sắp xếp lại; Trắng không khai thác ngay bố trí ban đầu.']),
      choice('b', 'e4', 'Tạo sức căng trên e4–f5', true, '19.e4 kết nối cấu trúc tốt với Xe e1 và Hậu f3. Đen không buộc ăn: ...g6 giữ sức căng là một lựa chọn tốt. Biến minh họa dùng ...fxe4 trong ván thật.', 'e4 fxe4 Qxe4 g6', ['Đặt câu hỏi cho tốt f5 và mở khả năng hoạt động trên cột e.', 'Trong ván thật Đen giải tỏa sức căng bằng cách ăn.', 'Hậu tái chiếm ô trung tâm; tính cả quân ăn lại.', 'Đen củng cố; thế cờ vẫn cần xử lý, không phải đột phá là thắng ngay.']),
      choice('c', 'd5', 'Khóa hoặc đổi ngay trên d5', false, 'Đây là lựa chọn cấu trúc khác, không tận dụng trực tiếp cột e như nhiệm vụ đặt ra. Phải tính ...e5 hoặc ...exd5 rồi quân nào hưởng lợi; không kết luận cứ đẩy sâu là mạnh.', 'd5 e5', ['Tốt d4 cam kết sang d5; quyền lựa chọn cấu trúc của Trắng thay đổi.', 'Đen khóa cấu trúc bằng e5; máy đánh giá Đen có ưu thế, khác với e4 ngay.']),
    ],
  },
  {
    id: 'nc-pawn-wing', lessonId: 'nc-thoi-diem-dot-pha', title: 'Tạo sức căng nhưng giữ tốt che Vua', goal: 'plan',
    fen: 'r1rnb1k1/B1n1qpbp/3p2p1/1p1Pp3/1Pp1P3/2P4P/R2QNPPN/RB4K1 w - - 14 30',
    context: 'Karpov – Unzicker, Nice 1974. Trung tâm đã khóa và cánh Hậu hạn chế phản công của Đen.',
    prompt: 'Chọn nước tạo tiếp xúc với tốt e5 mà vẫn để tốt g2 che Vua. Sau đó phải xét cả ...exf4 và ...f6.',
    takeaway: 'Giữ sức căng cho phép chọn cấu trúc sau khi thấy phản ứng của đối phương. Đừng chỉ học một nhánh thuận lợi.',
    source: game('Karpov – Unzicker, 1974', 'karpov-unzicker-1974', 58, 1067846), verification: stockfish,
    choices: [
      choice('a', 'g4', 'Đẩy tốt g để lấy thêm không gian', false, 'Vẫn là phương án chơi được theo máy. Tuy nhiên nó thay đổi lá chắn g2 và chưa tạo tiếp xúc trực tiếp với e5, nên không đáp ứng mục tiêu cụ thể của bài.', 'g4 f6', ['Lấy không gian nhưng để lại thay đổi không đảo ngược quanh Vua.', 'Đen củng cố e5; Trắng phải đánh giá lại điểm đột phá.']),
      choice('b', 'Bc5', 'Thí Tượng để mở đường ngay', false, 'Tốt d6 có thể ăn Tượng. Biến đổi cấu trúc thiếu cơ sở chiến thuật làm mất ưu thế và có thể thua.', 'Bc5 dxc5 d6', ['Đưa Tượng vào ô đối phương có thể ăn.', 'Đen nhận Tượng.', 'Đẩy tốt không tự động bù được quân đã thí.']),
      choice('c', 'f4', 'Tạo tiếp xúc f4–e5', true, 'Đáp ứng nhiệm vụ. Nếu ...exf4 thì Nxf4 đưa Mã vào hoạt động; nếu ...f6 như ván thật, Trắng có thể chọn f5 để khóa cấu trúc có lợi. Hai phản ứng cần hai kế hoạch khác nhau.', 'f4 exf4 Nxf4 f6', ['Tạo sức căng mà giữ nguyên tốt g2.', 'Đen có thể giải tỏa tiếp xúc, không buộc phải đi như ván thật.', 'Mã tái chiếm f4 với hoạt động tốt.', 'Đen củng cố; Trắng đánh giá các ô và quân sau cuộc đổi.']),
    ],
  },
  {
    id: 'nc-pawn-release', lessonId: 'nc-thoi-diem-dot-pha', title: 'Đổi quân trước hay phá tốt trước?', goal: 'plan',
    fen: '2rq1rk1/pp2bppp/4pn2/3nN1B1/3P1P2/1B5Q/PP4PP/3R1RK1 w - - 1 18',
    context: 'Botvinnik – Vidmar, trước nước 18. Xe f1 chờ một cột hoạt động; Tượng g5 còn gây sức ép lên Mã f6.',
    prompt: 'Chọn thứ tự khai thác Xe f1 và giữ áp lực của Tượng g5 trước khi đổi quân.',
    takeaway: 'Trước khi giải tỏa sức căng, hỏi quân nào sẽ ăn lại và đường nào vừa được mở; thứ tự đổi quân có thể làm giảm lực đột phá.',
    source: game('Botvinnik – Vidmar, 1936', 'botvinnik-vidmar-1936', 34, 1008258), verification: stockfish,
    choices: [
      choice('a', 'f5', 'Phá tốt khi còn áp lực lên f6', true, '18.f5 tạo đe dọa trên e6 và cơ hội đưa Xe vào f5. Đen không bắt buộc ăn; ...Qd6 là cách chống đỡ. Biến minh họa dùng ...exf5 trong ván thật.', 'f5 exf5 Rxf5', ['Tăng sức căng, tận dụng bố trí hiện có.', 'Đen giải tỏa bằng cách ăn tốt.', 'Xe trở nên tích cực; Trắng đã dự tính quân ăn lại.']),
      choice('b', 'Bxf6', 'Đổi Tượng lấy Mã trước', false, 'Không thua ngay, nhưng cho Đen dùng Tượng tái chiếm f6. Sau đó f5 kém mạnh hơn vì đã đổi một quân tạo áp lực. Máy vẫn cho Trắng ưu thế nhỏ.', 'Bxf6 Bxf6 f5 Qd6', ['Loại Mã nhưng cũng bỏ Tượng g5 đang gây sức ép.', 'Tượng đen vào f6 thay cho Mã.', 'Đột phá diễn ra trong tương quan quân khác.', 'Hậu phối hợp phòng thủ tốt hơn.']),
      choice('c', 'a3', 'Chờ thêm một nước ở cánh Hậu', false, 'Vẫn giữ được thế tốt, nhưng cho Đen thời gian tăng phòng thủ hàng bảy. Đây là mất thời cơ tăng sức ép, không phải sai lầm chiến thuật trực tiếp.', 'a3 Rc7', ['Chuẩn bị ở cánh Hậu nhưng chưa tăng sức ép cánh Vua.', 'Đen đưa Xe sang hàng bảy để hỗ trợ phòng thủ.']),
    ],
  },
  {
    id: 'nc-def-counter', lessonId: 'nc-phong-thu-thuc-chien', title: 'Bỏ vật chất để giành nhịp phòng thủ', goal: 'defend',
    fen: '2r1nr2/pb1p1kpQ/4qp1B/1p6/3P3R/P5N1/6PP/R5K1 b - - 2 22',
    context: 'Geller – Euwe, trước nước 22... của Đen. Hậu h7 và Tượng h6 áp sát Vua đen.',
    prompt: 'Chọn một phương án phòng thủ đạt mức gần cân bằng theo phân tích. Có hai cách hợp lệ; hãy giải thích được cơ chế của cách bạn chọn.',
    takeaway: 'Phản công phải đủ nhịp. Việc đối phương ăn quân thí không phải giả định bắt buộc; vẫn cần xét cách từ chối.',
    source: game('Geller – Euwe, 1953', 'geller-euwe-1953', 43, 1042835), verification: stockfish,
    choices: [
      choice('a', 'Rc2', 'Phản công hàng hai ngay', false, 'Sai thứ tự: Hậu h7 còn nhìn theo đường chéo h7–c2 nên có Qxc2. Muốn phản công cần làm lệch Hậu trước hoặc tạo nhịp khác.', 'Rc2 Qxc2', ['Xe vào c2 khi Hậu trắng còn khống chế ô này.', 'Hậu ăn Xe; ý tưởng chủ động cần được kiểm tra bằng nước bắt cụ thể.']),
      choice('b', 'Rh8', 'Mời Hậu ăn Xe rồi phản công', true, 'Phương án nổi tiếng trong ván thật. Sau Qxh8, Hậu rời đường chéo h7–c2, cho phép ...Rc2. Nhưng 24.d5! vẫn giúp Trắng chống đỡ: không gọi đòn thí này là thắng cưỡng bức.', 'Rh8 Qxh8 Rc2 d5', ['Tấn công Hậu bằng Xe, tạo đề nghị thí quân có nhịp.', 'Trắng nhận Xe; Hậu bị kéo khỏi đường chéo quan trọng.', 'Bây giờ Xe c2 an toàn hơn và phối hợp nhắm g2.', 'Phản biện tốt của Trắng: cắt đường Tượng và gây sức ép lên Hậu e6.']),
      choice('c', 'Qd5', 'Tập trung Hậu vào trung tâm', true, 'Cũng được chấp nhận. Hậu đe dọa phối hợp với Tượng b7 trên g2, buộc Trắng phải phòng thủ; máy đánh giá gần cân bằng. Phòng thủ tốt không nhất thiết phải đi đúng nước nổi tiếng.', 'Qd5 Re4 Rc6', ['Hậu và Tượng nhắm g2, buộc đối phương chú ý phản công.', 'Xe trắng chặn đường phối hợp và giữ các ô phòng thủ.', 'Xe đen chuẩn bị tham gia qua hàng sáu.']),
    ],
  },
  {
    id: 'nc-def-resist', lessonId: 'nc-phong-thu-thuc-chien', title: 'Thế kém: chọn cách chống đỡ bền hơn', goal: 'defend',
    fen: '2rq1rk1/pp2bppp/5n2/3nNRB1/3P4/1B5Q/PP4PP/3R2K1 b - - 0 19',
    context: 'Botvinnik – Vidmar, trước 19... của Đen. Trắng đã có ưu thế; mục tiêu không phải tìm một lời hứa hòa.',
    prompt: 'Trong ba ứng viên, chọn nước duy trì phối hợp phòng thủ tốt nhất và giảm tác dụng của đòn Nxf7.',
    takeaway: 'Ở thế kém, phân biệt “kháng cự tốt nhất trong các lựa chọn” với “cứu hòa”. Đừng làm yếu thêm Vua chỉ để đuổi một quân.',
    source: game('Botvinnik – Vidmar, 1936', 'botvinnik-vidmar-1936', 37, 1008258), verification: stockfish,
    choices: [
      choice('a', 'Rc7', 'Tăng cường hàng bảy', true, 'Tốt hơn rõ rệt so với hai lựa chọn còn lại: Xe hỗ trợ hàng bảy và tạo khả năng hoạt động. Máy vẫn đánh giá Đen kém khoảng 2 tốt; không khẳng định giữ hòa.', 'Rc7 Rdf1 Nb4 Qh4', ['Xe bổ sung phòng thủ hàng bảy.', 'Trắng có thể chồng Xe để tiếp tục ép.', 'Mã tạo hoạt động và nhắm c2.', 'Hậu trắng đổi vị trí; Đen buộc đối thủ phải tiếp tục giải quyết bài toán.']),
      choice('b', 'Qd6', 'Tập trung Hậu trước Xe', false, 'Nước trong ván thật cho phép Nxf7 với ưu thế lớn cho Trắng. Hậu d6 dễ bị các nước Rxd5/Rd6 khai thác nhịp.', 'Qd6 Nxf7 Rxf7 Bxf6', ['Hậu đứng ở tuyến Xe trắng có thể tấn công.', 'Trắng phá phối hợp f7–f6.', 'Xe phải tham gia chuỗi đổi bất lợi.', 'Trắng loại thêm Mã phòng thủ; cần tính hết chuỗi thu hồi vật chất.']),
      choice('c', 'h6', 'Đuổi Tượng g5 ngay', false, 'Làm yếu thêm ô quanh Vua. Bxh6 có thể nhận tốt vì các quân trắng đủ sức khai thác tuyến vừa mở; đuổi quân không đồng nghĩa giải được áp lực.', 'h6 Bxh6 g6', ['Đẩy tốt sát Vua trong lúc quân đang quá tải.', 'Trắng có thể ăn tốt và duy trì đe dọa.', 'Đen phải đẩy thêm tốt, tiếp tục tạo điểm yếu.']),
    ],
  },
  {
    id: 'nc-def-trade', lessonId: 'nc-phong-thu-thuc-chien', title: 'Đổi sang tàn cuộc đã biết kết quả', goal: 'draw', fen: trade,
    context: 'Thế huấn luyện 5 quân. Đen kém một tốt nhưng có thể chuyển ngay sang tàn cuộc tốt hòa.',
    prompt: 'Chọn nước đổi Xe có kiểm chứng. Tính vị trí Vua sau khi ăn lại; đừng từ chối đổi chỉ vì đang kém tốt.',
    takeaway: 'Trước khi đổi quân, đặt lại bàn cờ trong đầu tại vị trí cuối biến và kiểm tra kết quả của tàn cuộc đó.',
    source: tbSource(trade), verification: tablebase,
    choices: [
      choice('a', 'Rc1', 'Giữ Xe, tránh mọi cuộc đổi', false, 'Xe c1 không được Vua bảo vệ. Rxc1 chuyển sang tàn cuộc Xe thắng cho Trắng. Giữ quân chỉ có ích nếu giữ được phối hợp.', 'Rc1 Rxc1', ['Đen giữ Xe nhưng đặt vào ô có thể bị ăn.', 'Trắng thu Xe và thắng theo bảng tàn cuộc.']),
      choice('b', 'Rxe1', 'Đổi Xe để vào tàn cuộc tốt hòa', true, 'Sau Kxe1 Ke4, Vua đen chặn đường tiến của Vua trắng. Bảng tàn cuộc xác nhận hòa từ vị trí đầu và xuyên suốt biến minh họa.', 'Rxe1 Kxe1 Ke4 Kd2', ['Đổi Xe khi đã tính vị trí Vua sau cuộc đổi.', 'Vua trắng bị kéo về e1, chưa chiếm được ô then chốt.', 'Vua đen chặn trước tốt, thiết lập thế hòa.', 'Trắng tiếp cận nhưng Đen vẫn có thể chặn Vua và giữ hòa nếu phòng thủ đúng.']),
      choice('c', 'Ke4', 'Đưa Vua lên trước rồi mới đổi', false, 'Sai thứ tự: Rxa1 lấy Xe đang không được bảo vệ. Quy tắc Vua hoạt động không thay thế kiểm tra quân đang bị treo.', 'Ke4 Rxa1', ['Vua tiến lên nhưng bỏ mặc Xe a1.', 'Trắng ăn Xe; thế hòa biến thành thua.']),
    ],
  },
  {
    id: 'nc-rook-vancura', lessonId: 'nc-tan-cuoc-xe', title: 'Vančura: giữ hàng ngang hay chiếu ngay?', goal: 'draw', fen: vancura,
    context: 'Đen đi. Tốt a6 chưa lên hàng bảy; Xe a8 bị ràng buộc bảo vệ tốt. Vua đen ở g7 an toàn.',
    prompt: 'Giữ hòa bằng cách bảo toàn cơ chế đánh ngang vào tốt. Đừng chiếu chỉ vì có nước chiếu.',
    takeaway: 'Vančura phụ thuộc vào vị trí cả hai Vua, Xe và hàng của tốt; không phải mọi thế Xe trước tốt biên đều hòa.',
    source: tbSource(vancura), verification: tablebase,
    choices: [
      choice('a', 'Rf4+', 'Chiếu ngang ngay lập tức', false, 'Bảng tàn cuộc xác nhận thua: Xe bỏ hàng 6 và bỏ áp lực lên a6 quá sớm. Vua trắng có thời gian tiến; dấu chiếu không bảo đảm đúng kỹ thuật.', 'Rf4+ Ke5', ['Chiếu nhưng phá bố trí phòng thủ đang giữ hòa.', 'Vua tiến; thế này đã là thắng cho Trắng theo bảng tàn cuộc.']),
      choice('b', 'Kf7', 'Đưa Vua lại gần tốt hơn', false, 'Thua theo bảng tàn cuộc. Vua rời vùng g7–h7, cho Trắng thời cơ đẩy tốt mà vẫn được Xe bảo vệ; phải tính vị trí cụ thể thay vì chỉ đo khoảng cách tới tốt.', 'Kf7 a7', ['Vua đổi ô, làm mất điều kiện của bố trí hòa.', 'Tốt lên hàng bảy với thế thắng; khác biệt chỉ một ô Vua là quyết định.']),
      choice('c', 'Rg6', 'Giữ áp lực ngang hàng sáu', true, 'Hòa. Rg6 vẫn nhìn vào a6. Nếu a7 thì ...Ra6 đưa Xe ra sau tốt; Vua trắng còn xa. Rg6 không phải nước hòa duy nhất, nhưng là lựa chọn hòa trong ba ứng viên.', 'Rg6 a7 Ra6', ['Giữ áp lực lên a6 và khoảng cách chiếu.', 'Trắng đẩy tốt, tạm cắt liên hệ ngang.', 'Xe ra sau tốt; Vua g7 còn an toàn nên Đen giữ hòa.']),
    ],
  },
  {
    id: 'nc-rook-short', lessonId: 'nc-tan-cuoc-xe', title: 'Vua ở phía ngắn, Xe chiếu từ phía dài', goal: 'draw', fen: shortSide,
    context: 'Tốt e5 chia bàn cờ: phía f–h ngắn hơn phía a–d. Đen đi; Xe a1 có không gian chiếu từ cánh Hậu.',
    prompt: 'Trong ba ứng viên, chọn cách giữ hòa và chừa khoảng cách chiếu cho Xe.',
    takeaway: '“Phía ngắn” chỉ là điểm xuất phát của phân tích; phải kiểm tra ô chặn, nhịp chiếu và đường Vua thoát.',
    source: tbSource(shortSide), verification: tablebase,
    choices: [
      choice('a', 'Kg8', 'Đưa Vua sang phía ngắn', true, 'Hòa. Vua đi về g8, chừa cánh dài cho Xe. Trắng cần giữ an toàn cho Xe h7; sau Rh5, Đen có ...Ra6+ chiếu từ cánh dài.', 'Kg8 Rh5 Ra6+ Ke7', ['Vua nhường phía dài cho Xe hoạt động và tấn công Xe h7.', 'Trắng đưa Xe tới ô an toàn, tiếp tục giữ tốt e5.', 'Xe chiếu ngang từ cánh dài, giữ khoảng cách với Vua trắng.', 'Vua rời hàng sáu; Đen tiếp tục có cơ chế chiếu và đánh tốt để giữ hòa.']),
      choice('b', 'Rd1', 'Đưa Xe gần tốt hơn', false, 'Thua theo bảng tàn cuộc. Đưa Xe vào gần cột tốt làm giảm khoảng cách chiếu hữu dụng. Phải kiểm tra cả nước tiến tốt của Trắng, không chỉ đếm số cột.', 'Rd1', ['Xe rút ngắn khoảng cách; vị trí chuyển thành thắng cho Trắng theo bảng tàn cuộc.']),
      choice('c', 'Ra5', 'Gây áp lực lên tốt e5 ngay', false, 'Thua theo bảng tàn cuộc. Tốt e5 được Vua e6 bảo vệ; đặt Xe cùng hàng để nhìn vào tốt không tạo được đe dọa hữu hiệu và bỏ lỡ nhịp phòng thủ.', 'Ra5', ['Xe nhìn vào tốt đã được bảo vệ, trong khi Đen cần giữ cơ chế chiếu và vị trí Vua.']),
    ],
  },
  {
    id: 'nc-rook-distance', lessonId: 'nc-tan-cuoc-xe', title: 'Khoảng cách chiếu và nhịp phòng thủ', goal: 'draw', fen: distance,
    context: 'Tốt e7 chỉ còn một bước phong cấp. Vua trắng ở e8 đang tự chắn tốt, nhưng chỉ cần một nhịp để rời ô.',
    prompt: 'Tìm nước duy nhất giữ hòa ở vị trí này. Xét chiếu từ cánh dài trước khi đưa Vua tới gần.',
    takeaway: 'Khoảng cách phải đi kèm nhịp chiếu: một nước chờ có thể cho Vua thoát và mất cơ chế hòa.',
    source: tbSource(distance), verification: tablebase,
    choices: [
      choice('a', 'Kg6', 'Đưa Vua lại gần trước', false, 'Thua: không tạo chiếu nên Trắng có thể đưa Vua khỏi e8 và chuẩn bị phong cấp. Bảng tàn cuộc chỉ cho đúng một nước hòa ở thế đầu.', 'Kg6', ['Một nhịp không chiếu làm mất cơ hội giữ Vua trắng trên hàng tám.']),
      choice('b', 'Ra8+', 'Chiếu từ đầu xa của hàng tám', true, 'Đây là nước hòa duy nhất theo bảng tàn cuộc. Sau Kd7, ...Ra7+ vẫn chiếu từ xa. Nếu Vua tiến gần Xe thì tốt e7 mất sự hỗ trợ hoặc bị Xe tấn công.', 'Ra8+ Kd7 Ra7+ Kd6', ['Xe ở cánh dài chiếu Vua trước khi tốt phong cấp.', 'Vua rời e8 nhưng vẫn chưa thoát chiếu ngang.', 'Tiếp tục chiếu từ khoảng cách đủ xa.', 'Vua rời hàng bảy; Đen vẫn có cơ chế đánh tốt và giữ hòa.']),
      choice('c', 'Rh1', 'Chuyển Xe sang cánh bên kia', false, 'Thua theo bảng tàn cuộc. Không chiếu ngay, lại giảm khoảng cách hữu dụng; việc đổi cánh tự nó không đủ để phòng thủ.', 'Rh1', ['Xe bỏ thời cơ chiếu bắt buộc và để Trắng tổ chức phong cấp.']),
    ],
  },
];
