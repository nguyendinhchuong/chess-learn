import type { Lesson } from '../types';

// Original instructional synthesis. Middlegame diagrams use independently checked
// analysis from the cited games; they are not all the continuations played in them.
// The Vančura example and the rook exercises use exact tablebase verification.
export const ADVANCED_LESSONS: Lesson[] = [
  {
    id: 'nc-tinh-toan-chon-loc',
    category: 'chien-thuat',
    title: 'Tính toán chọn lọc: so sánh và bác bỏ',
    subtitle: 'Chọn nhánh cần tính, tìm nước đáp mạnh và đánh giá vị trí cuối biến',
    level: 5,
    icon: '🧠',
    minutes: 24,
    prerequisites: ['nm-tu-duy-kien-tuong', 'ct-nuoc-trung-gian', 'cl-danh-gia-the-co'],
    exerciseIds: ['nc-calc-tempo', 'nc-calc-refute', 'nc-calc-compare'],
    intro:
      'Em đã biết nhận ra đòn chiến thuật. Bước tiếp theo là quyết định nên tính điều gì và khi nào đã có đủ căn cứ để chọn nước. Bài này luyện ba việc: so sánh các ứng viên trên cùng tiêu chí, chủ động tìm cách bác bỏ ý tưởng của mình, và đánh giá thế cờ sau chuỗi nước bắt buộc.',
    sections: [
      {
        heading: 'Đặt câu hỏi trước khi mở cây biến',
        body: `Trước hết hãy xác định quyết định đang cần giải: tránh chiếu hết, giữ ưu thế, hay chọn cách đưa quân vào trận? Một nước có thể tốt nhưng không đáp ứng nhiệm vụ cấp bách.

- Kiểm tra đe dọa trực tiếp và các quân đang bị tấn công.
- Chọn vài ứng viên có chức năng khác nhau: đáp ứng đe dọa, tạo đe dọa mạnh hơn, hoặc cải thiện thế quân.
- Với mỗi ứng viên, dự đoán nước đáp khó chịu nhất trước khi tính dài.

Danh sách được phép thay đổi. Nếu một nhánh cho thấy ô hoặc đường tấn công mới, hãy bổ sung ứng viên thay vì cố bảo vệ lựa chọn ban đầu. Ưu tiên nước ép buộc giúp tiết kiệm thời gian; nó không loại bỏ nhu cầu tìm nước yên lặng.`,
        tip: 'Đặt tên ngắn cho mỗi ý tưởng: “ăn lại”, “đổi thứ tự”, “ngăn phản công”. Nhờ vậy em biết mình đang so sánh điều gì.',
      },
      {
        heading: 'So sánh thứ tự: ăn lại bây giờ hay giành nhịp trước?',
        body: `Trong thế từ Petrosian–Pachman, Đen vừa đưa Mã tới b3. Trắng có thể ăn lại bằng axb3, nhưng Mã e5 cũng đang chịu sức ép của Tượng g7.

**14.Nc4** giải quyết cả hai vấn đề: Mã rời đường chéo của Tượng và tấn công Hậu b6. Sau khi Hậu rút, Trắng mới ăn Mã b3. Nhánh bên cạnh dùng **14…Qd8**, một cách đáp cần tính; trong ván thực tế Đen chơi …Qb5.

So với **14.axb3 Bxe5 15.Bxe5**, thứ tự Nc4 trước giữ được Mã và đặt nó ở c4. Ăn lại ngay vẫn là lựa chọn chơi được; bài học là nhận ra lợi ích của một nhịp trung gian, không phải gắn dấu thua cho mọi cách khác.`,
        diagram: {
          fen: 'r1b2rk1/pp2npbp/1q2p1p1/2p1N3/5B2/1n1P2P1/PPP2PBP/R2QR1K1 w - - 0 14',
          moves: '14.Nc4 Qd8 15.axb3 Nf5 16.Ra5',
          notes: [
            'Mã tấn công Hậu b6, rời đường chéo g7–e5 và giành thời gian trước khi ăn lại ở b3.',
            'Đen giữ Hậu an toàn ở d8. Đây là nhánh phân tích, không phải nước …Qb5 đã chơi trong ván.',
            'Trắng lấy lại Mã b3. Tốt a rời cột a cũng mở đường hoạt động cho Xe a1.',
            'Đen cải thiện Mã e7 tới f5; đối phương vẫn có kế hoạch riêng sau chuỗi nước ép buộc.',
            'Xe tận dụng đường vừa mở để lên a5. Đánh giá bây giờ dựa vào hoạt động quân, không chỉ vào việc đã ăn lại được quân.',
          ],
          arrows: ['e5c4', 'c4b6:red', 'a2b3:blue'],
          highlights: ['e5:yellow', 'b3:red'],
          caption: 'Petrosian–Pachman, Bled 1961: nhánh phân tích minh họa lợi ích của việc đổi thứ tự.',
        },
      },
      {
        heading: 'Bác bỏ ứng viên bằng nước đáp mạnh nhất',
        body: `Khi thích một nước, hãy thử đóng vai đối thủ. Họ có thể bỏ quân đang bị tấn công, phản chiếu, đổi Hậu hoặc chặn đường tấn công bằng một nước yên lặng không?

Một nước đáp đủ mạnh để làm hỏng mục tiêu là lý do dừng nhánh ấy và xét ứng viên khác. Em không cần tính mọi cách đối phương thua sau một nước đã bị bác bỏ. Ngược lại, việc chưa tìm ra phản đòn chưa chứng minh nước của mình đúng.

Đặc biệt khi hai Vua cùng nguy hiểm, hãy tính phản công vào Vua mình trước các nước “tự nhiên” như ăn lại. Nếu nhánh chưa thể đánh giá, ghi nhận nó còn chưa rõ; đừng đổi “chưa thấy cách thắng” thành “chắc chắn hòa”.`,
        warning: 'Một biến đẹp với sự hợp tác của đối thủ chỉ là khả năng. Quyết định phải chịu được cách đáp mạnh mà em đã tìm thấy.',
      },
      {
        heading: 'Dùng khác biệt giữa hai ứng viên để rút ngắn tính toán',
        body: `Nếu hai thứ tự đều dẫn tới gần cùng một vị trí, đừng tính lại toàn bộ từ đầu. Hãy tìm đúng điểm khác nhau:

- Quân nào còn ở ô cũ để bảo vệ hoặc ghim một quân khác?
- Cột hoặc đường chéo nào mở sớm hơn một nhịp?
- Đối thủ có thêm nước trung gian khi chưa phải xử lý chiếu không?
- Cuộc đổi nào làm mất một quân tấn công hoặc quân phong tỏa quan trọng?

Chỉ gộp hai nhánh khi vị trí quân, lượt đi và các quyền liên quan thực sự giống nhau. Hai hình cờ trông giống nhau nhưng khác lượt đi có thể cho kết quả trái ngược. Nếu cả hai ứng viên đều đạt mục tiêu, em có thể chọn biến hiểu rõ hơn; không cần tưởng tượng một nước thắng duy nhất.`,
      },
      {
        heading: 'Dừng ở đâu để đánh giá không bị hụt một nhịp?',
        body: `Đừng dừng ngay sau khi mình ăn Hậu hoặc mở Vua đối phương. Hãy tính tiếp các nước chiếu, bắt quân và đe dọa trực tiếp còn làm thay đổi đánh giá. Vị trí có thể tạm đánh giá khi những phản ứng cấp bách đã được xử lý, không phải sau một số nước cố định.

Ở cuối biến, đếm lại vật chất rồi kiểm tra an toàn hai Vua, quân hoạt động, tốt thông và quyền chủ động. Phân biệt **hơn vật chất nhưng còn bị tấn công**, **có bù đắp**, **ưu thế bền vững** và **chưa rõ**.

Sau đó quay về vị trí ban đầu để kiểm tra lần cuối: nước đầu có bỏ sót một quân đang treo hoặc một nước chiếu không? Bước này tránh việc tính một nhánh sâu nhưng xuất phát từ hình cờ đã nhớ sai.`,
      },
      {
        heading: 'Bài luyện: quyết định kèm lý do có thể kiểm chứng',
        body: `Ở ba bài tập cuối, trước khi chọn đáp án hãy ghi ba dòng: mục tiêu của em; nước đáp mạnh nhất dự kiến; đánh giá ở cuối biến. Dùng một khoảng thời gian vừa sức, chẳng hạn 3–5 phút, rồi mới xem phản hồi.

Sau khi xem biến, phân loại lỗi: thiếu ứng viên, sai thứ tự, bỏ sót phản đòn, hay đánh giá sai vị trí cuối. Nếu nước đã chọn vẫn chơi được nhưng không đạt mục tiêu cụ thể, ghi rõ điều đó thay vì coi nó là sai lầm thua cờ.

Làm lại vị trí sau vài ngày mà không xem lời giải. Mục tiêu là tự dựng lại lý do lựa chọn; nhớ mỗi tên nước đi chưa đủ.`,
      },
    ],
    keyTakeaways: [
      'Chọn ứng viên theo nhiệm vụ của thế cờ và cập nhật danh sách khi có thông tin mới.',
      'Tìm nước đáp mạnh để thử bác bỏ ý tưởng của mình trước khi tin vào biến đẹp.',
      'So sánh khác biệt về thứ tự, đường mở và lượt đi; nhiều ứng viên có thể cùng đạt mục tiêu.',
      'Tính hết các phản ứng cấp bách rồi đánh giá vị trí cuối biến, không chỉ phần vật chất vừa thắng.',
    ],
    sources: [
      { label: 'Jacob Aagaard — Calculation: trích đoạn chính thức về phương pháp tính', url: 'https://www.qualitychess.co.uk/ebooks/CALCULATION-excerpt.pdf' },
      { label: 'Biên bản Petrosian–Pachman, Bled 1961', url: 'https://www.chessgames.com/perl/chessgame?gid=1104948' },
    ],
  },
  {
    id: 'nc-thoi-diem-dot-pha',
    category: 'chien-luoc',
    title: 'Căng thẳng tốt & thời điểm đột phá',
    subtitle: 'Giữ, đổi hay đẩy: chọn cấu trúc mà quân mình khai thác được',
    level: 5,
    icon: '⏳',
    minutes: 23,
    prerequisites: ['cl-cau-truc-tot', 'cl-loi-the-khong-gian', 'ct-dot-pha-tot'],
    exerciseIds: ['nc-pawn-center', 'nc-pawn-wing', 'nc-pawn-release'],
    intro:
      'Nhận ra một đột phá khả thi mới là bước đầu. Người chơi mạnh còn chọn đúng thời điểm: khi quân mình hưởng lợi từ đường mở, khi đối thủ khó tận dụng ô yếu để lại, và khi việc chờ thêm một nhịp có thể làm cơ hội biến mất. Bài này tập trung vào quyết định chuyển cấu trúc tốt, không học lại từng dạng cấu trúc.',
    sections: [
      {
        heading: 'Ba lựa chọn tạo ba thế cờ khác nhau',
        body: `Khi các tốt đối đầu hoặc có thể bắt nhau, hãy xét riêng **giữ căng thẳng**, **đổi tốt** và **đẩy vượt qua**. Mỗi lựa chọn thay đổi đường hoạt động của quân và những đột phá còn lại.

Giữ căng thẳng có giá trị nếu em cải thiện quân mà đối thủ vẫn phải tính nhiều cách mở thế cờ. Đổi tốt có lợi nếu đường vừa mở phục vụ quân em hoặc loại được một đột phá của đối thủ. Đẩy vượt qua có thể giành không gian nhưng cũng đóng một đường tấn công và để lại ô yếu.

Hãy mô tả thế cờ sau chuyển đổi trước khi chọn nước: “Xe mình có cột nào, quân nào của đối thủ được giải phóng, và mục tiêu nào còn tồn tại?”.`,
      },
      {
        heading: 'Kiểm tra độ sẵn sàng của đột phá',
        body: `Đếm quân kiểm soát ô đột phá chỉ là kiểm tra sơ bộ. Trước khi đẩy, em cần tính ba nhóm phản ứng: đối thủ bắt tốt, đẩy khóa cấu trúc, hoặc bỏ qua để phản công.

- **Quân hưởng lợi:** Xe nào dùng cột mới, Tượng nào được mở đường, Mã nào có ô vào?
- **Chi phí không đảo ngược:** tốt nào hết chỗ dựa, ô nào không còn tốt kiểm soát, Vua nào mất lá chắn?
- **Thứ tự:** có nước chiếu, ghim hoặc bắt trung gian nào khiến cách ăn lại dự kiến không thực hiện được?

Nếu phải thí tốt, hãy nêu phần bù cụ thể: hoạt động quân, nhịp tấn công hoặc tốt thông. “Mở thế cờ” chưa đủ nếu đối thủ mới là bên dùng được đường mở trước.`,
      },
      {
        heading: 'Botvinnik: đột phá chưa buộc đối thủ phải bắt',
        body: `Trong thế từ Botvinnik–Vidmar, Trắng đã đặt Mã ở e5, Tượng ở b3 và g5, Hậu ở h3. **18.f5** gây sức ép lên e6 trong khi các quân sẵn sàng khai thác cánh Vua.

Đừng chỉ tính **18…exf5 19.Rxf5**, như ván thực tế. Đen có thể giữ căng thẳng bằng **18…Qd6**. Nhánh bên cạnh cho thấy Trắng tiếp tục đưa Xe d1 tới e1, giữ Xe f1 cho cột f; đột phá là bước khởi đầu của hoạt động quân, chưa phải một đòn thắng ngay.

Nếu đổi **Bxf6** trước, Trắng cho Đen cơ hội đổi bớt một quân tấn công. Cách ấy vẫn chơi được, nhưng bỏ lỡ một phần sức ép của việc giữ quân và đẩy f5 ngay. Cần so sánh thế quân sau phản ứng tốt nhất, không chỉ đếm số quân nhắm vào e6.`,
        diagram: {
          fen: '2rq1rk1/pp2bppp/4pn2/3nN1B1/3P1P2/1B5Q/PP4PP/3R1RK1 w - - 1 18',
          moves: '18.f5 Qd6 19.Rde1 Rfe8',
          notes: [
            'Tốt f5 thách thức e6. Quân Trắng đã ở vị trí đủ hoạt động để khai thác những đường có thể mở.',
            'Đen không bắt tốt mà đưa Hậu tới d6, giữ lựa chọn thay đổi cấu trúc về sau. Đây là nhánh phân tích khác với ván thực tế.',
            'Trắng dùng Xe d1 để tăng lực lượng ở cột e, giữ Xe f1 sẵn sàng khai thác cột f nếu có đổi tốt.',
            'Đen cũng củng cố cột e. Căng thẳng chưa được giải tỏa; Trắng phải tiếp tục tính phản công và chọn thời điểm đổi tốt.',
          ],
          arrows: ['f4f5', 'f5e6:red', 'd1e1:blue'],
          highlights: ['e6:yellow', 'e5:green'],
          caption: 'Phân tích từ Botvinnik–Vidmar, Nottingham 1936: chuẩn bị quân để đột phá có ý nghĩa.',
        },
      },
      {
        heading: 'Khi nào nên giữ căng thẳng thêm?',
        body: `Chờ có ích khi em còn một nước cải thiện rõ ràng và đối phương chưa có cách giải tỏa thuận lợi. Ví dụ, đưa Xe tới cột sẽ mở có thể đáng giá hơn bắt tốt ngay rồi mới tìm ô cho Xe.

Nhưng khả năng đổi hoặc đẩy tốt là tài nguyên của cả hai bên. Trước khi chơi một nước chuẩn bị, hãy cho đối thủ một lượt giả định: họ có thể khóa cánh, đổi quân tấn công của em hoặc mở trung tâm trước không? Nếu có, giữ nguyên cấu trúc có thể làm mất thời cơ.

Một nước tốt tạo căng thẳng cũng không nhất thiết phải được tiếp nối bằng nước bắt ngay. Có thể duy trì cả hai lựa chọn và buộc đối thủ bố trí quân để chống chúng.`,
        tip: 'Đánh giá “chờ một nước” bằng một nước có ích cụ thể. Chờ không có mục đích chỉ trao thời gian cho đối thủ.',
      },
      {
        heading: 'Khi nào giải tỏa căng thẳng là đúng?',
        body: `Chủ động đổi tốt đáng xét khi em chiếm được cột mở, tạo tốt thông có hỗ trợ, giảm sức ép lên Vua, hoặc buộc một quân đối phương rời ô tốt để ăn lại.

Hãy kiểm tra cả mặt trái: quân bị nhốt nào của đối thủ vừa được giải phóng? Họ ăn lại bằng tốt hay bằng quân? Một chuỗi đổi có thể biến mục tiêu dễ tấn công thành tốt thông nguy hiểm. Đôi khi đối thủ có thể từ chối ăn lại để tạo đe dọa lớn hơn.

Vì vậy, trước nước đổi cuối cùng hãy đánh giá lại như một thế cờ mới. Một kế hoạch đúng trước khi mở cột có thể đã hoàn thành nhiệm vụ; không cần tiếp tục đẩy tốt chỉ vì đó là ý tưởng ban đầu.`,
      },
      {
        heading: 'Bài luyện: chọn thời điểm, không chấm điểm theo khẩu hiệu',
        body: `Ba bài tập yêu cầu các việc khác nhau: thách thức trung tâm, tạo căng thẳng ở đúng điểm mà vẫn giữ cấu trúc cần giữ, và mở đường khi quân đã sẵn sàng.

Trước khi chọn, viết cấu trúc dự kiến sau hai cách đáp hợp lý của đối thủ. Chỉ ra một quân của mình được lợi và một nguy cơ mới. Một nước như đẩy tốt ở cánh khác có thể vẫn tốt khách quan nhưng không thực hiện đúng nhiệm vụ đang xét.

Sau khi xem phản hồi, thử đổi thứ tự: nếu chuẩn bị thêm một nước, đối thủ làm gì? Nếu đổi tốt trước, quân nào đổi vị trí? Đây là cách biến kiến thức về cấu trúc thành kỹ năng chọn thời điểm.`,
      },
    ],
    keyTakeaways: [
      'So sánh giữ, đổi và đẩy tốt bằng thế quân sau chuyển đổi cấu trúc.',
      'Đột phá cần quân hưởng lợi và tính toán cụ thể; đếm người tấn công, phòng thủ chưa đủ.',
      'Chỉ trì hoãn khi có nước cải thiện và không để đối thủ giành quyền giải tỏa trước.',
      'Sau mỗi cuộc đổi tốt, đánh giá lại cột mở, ô yếu, tốt thông và an toàn Vua.',
    ],
    sources: [
      { label: 'Sam Shankland — Small Steps to Giant Improvement: trích đoạn về quyết định đi tốt', url: 'https://www.qualitychess.co.uk/ebooks/SmallStepstoGiantImprovement-excerpt.pdf' },
      { label: 'Biên bản Botvinnik–Vidmar, Nottingham 1936', url: 'https://www.chessgames.com/perl/chessgame?gid=1008258' },
    ],
  },
  {
    id: 'nc-phong-thu-thuc-chien',
    category: 'chien-luoc',
    title: 'Phòng thủ thực chiến: giữ cơ hội và chọn chuyển đổi',
    subtitle: 'Phản công, trả vật chất và nhận ra tàn cuộc có thể giữ hòa',
    level: 5,
    icon: '🛡️',
    minutes: 25,
    prerequisites: ['cl-an-toan-vua', 'cl-doi-quan', 'tc-doi-vua'],
    exerciseIds: ['nc-def-counter', 'nc-def-resist', 'nc-def-trade'],
    intro:
      'Bị tấn công không có nghĩa phải lùi mọi quân về Vua. Nhưng phản công cũng chỉ đúng khi chống được đe dọa trước mắt. Bài này luyện cách chọn giữa củng cố, tạo đe dọa, trả vật chất và đổi vào tàn cuộc; đồng thời phân biệt thế hòa có cơ sở với thế còn kém nhưng chống đỡ tốt hơn.',
    sections: [
      {
        heading: 'Chẩn đoán: đang bị đe dọa gì và còn bao nhiêu thời gian?',
        body: `Trước khi tìm kế hoạch phòng thủ, hãy viết ra nước đối thủ muốn đi nếu em bỏ lượt. Phân biệt chiếu hết trực tiếp, mất quân, mở thêm đường vào Vua và tăng sức ép lâu dài.

Nếu có đe dọa bắt buộc, mọi ứng viên phải xử lý nó bằng cách chặn, đổi quân, tạo ô thoát hoặc tạo đe dọa đủ mạnh. Nếu chưa có đòn quyết định, em có thể cải thiện quân phòng thủ hoặc chuẩn bị phản công.

Đếm quân ở gần Vua chưa đủ: một quân bị ghim hoặc bị quá tải có thể không làm được nhiệm vụ tưởng như đang làm. Hãy xác định ô xâm nhập quan trọng và quân nào thực sự kiểm soát nó sau chuỗi đổi.`,
      },
      {
        heading: 'Chủ động hay thụ động: kiểm tra độ bền của cách phòng thủ',
        body: `Phòng thủ thụ động có thể đúng khi hàng phòng thủ giữ được và đối thủ không có đường cải thiện. Nhưng nếu họ có thể tăng sức ép mà em chỉ đi chờ, cần tìm cách đổi tính chất thế cờ.

Phản công hữu ích khi buộc quân tấn công quay về, lấy đi một nhịp quyết định hoặc tạo đe dọa chiếu liên tục. Trước khi chọn, tính xem đối thủ có thể phớt lờ nó và kết thúc tấn công không. “Đánh trung tâm khi bị tấn công ở cánh” chỉ giúp nếu đột phá kịp thời.

Một nước củng cố cũng có thể là nước chủ động nếu nó giải phóng Xe khỏi nhiệm vụ bảo vệ hoặc chuẩn bị đổi quân tấn công. Chọn theo tác dụng, không theo vẻ mạnh bạo của nước đi.`,
      },
      {
        heading: 'Euwe: nhử Hậu để mở đường phản công',
        body: `Trong Geller–Euwe, Hậu Trắng ở h7 còn có thể bắt Xe nếu Đen vào c2 ngay. **22…Rh8** đổi hình học ấy: sau **23.Qxh8**, Hậu bị kéo khỏi đường chéo dẫn tới c2, và Xe còn lại xâm nhập.

Đây là một cách phòng thủ năng động; **22…Qd5** cũng là ứng viên có giá trị, nên không nên học …Rh8 như nước cứu duy nhất. Nhánh phân tích bên cạnh còn cho Trắng đáp chính xác hơn ván thực tế bằng **24.d5**, tấn công Hậu e6 và tạo nhịp để đưa Xe từ a1 tới d1.

Hai bên vẫn phải xử lý nguy hiểm cụ thể. Phân tích cho thấy Trắng còn tài nguyên chống đỡ; việc Euwe thắng ván thực tế sau 24.Rc1 không chứng minh mọi cách đáp của Trắng đều thua.`,
        diagram: {
          fen: '2r1nr2/pb1p1kpQ/4qp1B/1p6/3P3R/P5N1/6PP/R5K1 b - - 2 22',
          moves: '22...Rh8 23.Qxh8 Rc2 24.d5 Bxd5 25.Rd1 Rxg2+ 26.Kf1',
          notes: [
            'Đen đưa Xe f8 tới h8 để đổi vị trí Hậu Trắng, tạo điều kiện cho Xe c8 phản công.',
            'Hậu nhận Xe nhưng rời h7; từ h8 Hậu không còn bắt Xe c2 theo đường chéo h7–c2.',
            'Xe thứ hai xâm nhập hàng 2 và nhắm g2. Thứ tự …Rh8 trước làm đòn phản công có sức nặng.',
            'Trắng không chơi 24.Rc1 như trong ván. d5 tấn công Hậu e6 và buộc Đen xử lý trung tâm.',
            'Tượng b7 bắt tốt d5, giữ Hậu an toàn và thay đổi các đường trong trung tâm.',
            'Xe Trắng tận dụng cột d vừa thông để vào trận. Trắng tiếp tục chống đỡ bằng hoạt động quân.',
            'Đen ăn tốt g2 kèm chiếu. Nhánh chưa thể đánh giá chỉ bằng phần vật chất Trắng đã lấy ở h8.',
            'Vua tránh chiếu. Thế cờ vẫn phức tạp và cần tính tiếp; đây là minh họa tài nguyên phòng thủ của cả hai bên, không phải chứng minh hòa bắt buộc.',
          ],
          orientation: 'black',
          arrows: ['f8h8', 'c8c2:blue', 'd4d5:green'],
          highlights: ['h7:yellow', 'g2:red'],
          caption: 'Geller–Euwe, Zürich 1953: nhánh phân tích với 24.d5 thay cho 24.Rc1 của ván thực tế.',
        },
      },
      {
        heading: 'Trả vật chất phải mua được một điều cụ thể',
        body: `Có lúc giữ mọi tốt hoặc giữ chất lượng khiến quân không thể phối hợp. Hãy xét trả vật chất nếu đổi lại em loại được quân tấn công quan trọng, mở ô thoát cho Vua, tạo chiếu liên tục hoặc vào một tàn cuộc giữ được.

Trước khi hy sinh, mô tả thành quả: “sau cuộc đổi này Hậu đối phương rời Vua”, “Xe mình được chiếu từ phía sau”, hoặc “tốt cuối cùng bị loại”. Rồi thử cách đối thủ từ chối nhận vật chất.

Nếu không có phương án hòa rõ ràng, một nước vẫn có thể tạo sức chống đỡ tốt hơn bằng cách giữ quân hoạt động và buộc đối thủ giải quyết nhiều vấn đề. Hãy gọi đúng đó là **cơ hội thực chiến**, không phải kết luận đã cứu hòa.`,
      },
      {
        heading: 'Đổi vào thế hòa: tính vị trí sau cuộc đổi cuối',
        body: `Lời khuyên tránh đổi quân khi kém vật chất có ngoại lệ quan trọng: tàn cuộc còn lại có thể giữ hòa. Trước một cuộc đổi Xe, hãy xác định đúng vị trí Vua, tốt, lượt đi và khả năng chặn đường tiến của Vua đối phương.

Đừng chỉ nhận diện “Vua đứng trước tốt” hoặc “có đối Vua” bằng hình dáng. Tính nước ăn lại và ít nhất phản ứng tiếp theo: có mất một nhịp, có tốt thông phụ, hay đối phương có quyền chọn cách ăn lại khác không?

Bài tập đổi Xe cuối bài dùng một thế có kết quả hòa được xác nhận chính xác. Khi thi đấu, điều em cần tái tạo là cơ chế giữ hòa từ vị trí ấy. Một đánh giá máy gần cân bằng trong trung cuộc không thay thế cho cơ chế đó.`,
        warning: 'Phân biệt “đổi vào thế hòa đã kiểm chứng” với “đổi bớt quân vì hy vọng dễ thủ hơn”. Cách thứ hai vẫn cần đánh giá phần còn lại.',
      },
      {
        heading: 'Bài luyện: hòa, chống đỡ hay chỉ trì hoãn?',
        body: `Ba bài tập lần lượt yêu cầu tạo phản công, chọn cách chống đỡ tốt hơn trong thế còn bất lợi, và đổi vào tàn cuộc hòa. Đọc mục tiêu trước khi chọn: một nước chống đỡ tốt nhất trong các ứng viên vẫn có thể để bên mình kém.

Với mỗi đáp án, ghi một đe dọa đã được giải quyết và một vấn đề còn lại. Sau khi xem biến, thử chơi tiếp từ phía tấn công: họ có cách duy trì sức ép nào? Làm vậy giúp em tránh nhầm một đòn phản công đẹp với sự an toàn lâu dài.

Khi thời gian ít, ưu tiên kiểm tra chiếu hết, nước chiếu trung gian và cuộc đổi cuối cùng. Các quyết định không thể sửa lại xứng đáng nhận phần lớn thời gian còn lại.`,
      },
    ],
    keyTakeaways: [
      'Xác định đe dọa trực tiếp trước khi chọn củng cố, đổi quân hay phản công.',
      'Trả vật chất cần đem lại thành quả cụ thể và vẫn phải tính cách đối thủ từ chối.',
      'Nước chống đỡ tốt hơn có thể chỉ giữ cơ hội thực chiến, chưa biến thế kém thành hòa.',
      'Chỉ đổi vào tàn cuộc hòa sau khi kiểm tra đúng vị trí, lượt đi và cơ chế phòng thủ.',
    ],
    sources: [
      { label: 'Boris Gelfand — Technical Decision Making in Chess: trích đoạn về quyết định và chống đỡ', url: 'https://www.qualitychess.co.uk/ebooks/TechnicalDecisionMakinginChess-excerpt.pdf' },
      { label: 'Biên bản Geller–Euwe, Zürich 1953', url: 'https://www.chessgames.com/perl/chessgame?gid=1042835' },
    ],
  },
  {
    id: 'nc-tan-cuoc-xe',
    category: 'tan-cuoc',
    title: 'Tàn cuộc Xe: khoảng cách chiếu & chuyển thế phòng thủ',
    subtitle: 'Cánh ngắn, cánh dài và cơ chế Vančura với tốt cạnh',
    level: 5,
    icon: '🏰',
    minutes: 26,
    prerequisites: ['tc-the-lucena', 'tc-the-philidor', 'tc-xe-sau-tot-thong'],
    exerciseIds: ['nc-rook-vancura', 'nc-rook-short', 'nc-rook-distance'],
    intro:
      'Biết tên một thế hòa chưa đủ nếu một nước tốt làm hình cờ thay đổi. Bài này dạy em chọn vị trí cho Vua và Xe theo khoảng cách chiếu, nhận ra khi nào Xe phải chuyển nhiệm vụ, và giữ cơ chế phòng thủ qua từng bước tiến của tốt. Các bài nền tảng đã giải thích Lucena và Philidor; ở đây ta luyện những quyết định ngoài các mẫu đó.',
    sections: [
      {
        heading: 'Chẩn đoán trước khi chọn phương pháp',
        body: `Trong Xe và tốt chống Xe, hãy đọc bốn dữ kiện trước: tốt ở cột nào và hàng nào; Vua bên mạnh đứng đâu; Vua phòng thủ có chặn được trước tốt không; Xe phòng thủ có khoảng trống để chiếu không.

Nếu không giữ được Vua trước tốt, em có thể cần chiếu từ bên hoặc từ phía sau. Nếu Xe bên mạnh đứng trước tốt cạnh, hãy xét khả năng giữ nó bị ràng buộc bằng sức ép lên tốt. Không có một vị trí Xe đúng cho tất cả các trường hợp.

Sau mỗi nước tốt, kiểm tra lại phương pháp. Xe đang chiếu hiệu quả hôm trước có thể cần lập tức chuyển sang tấn công tốt hôm sau.`,
      },
      {
        heading: 'Khoảng cách chiếu: Vua có đuổi được Xe không?',
        body: `Chiếu ngang hiệu quả khi Xe đủ xa để Vua không vừa tiến về phía Xe vừa thoát chuỗi chiếu. Hãy kiểm tra đường Vua tiến về phía Xe và ô mà tốt hoặc Xe bên mạnh có thể che chắn.

Trong nhiều thế một tốt, **ba cột trống giữa Xe phòng thủ và cột của tốt** là mốc định hướng hữu ích, nhưng không phải chứng minh hòa. Cần tính nước Vua tiến tới, nước Xe chặn chiếu và thời điểm phong cấp. Tốt đã lên hàng 7 có thể khiến một nước chiếu ngay là bắt buộc.

Nếu định chuyển Xe gần hơn để ăn tốt, hãy kiểm tra mình có bỏ mất khoảng cách chiếu trước khi ăn được không. Đôi khi giữ áp lực từ xa là nhiệm vụ quan trọng hơn tấn công tốt trực tiếp.`,
      },
      {
        heading: 'Vua ở cánh ngắn, Xe dùng cánh dài',
        body: `Tốt chia bàn cờ thành hai phía. Với tốt e, phía f–h ngắn hơn phía a–d. Trong nhiều cách phòng thủ bằng chiếu ngang, Vua nên trú ở phía ngắn để dành khoảng rộng phía dài cho Xe.

Ý nghĩa không chỉ là “đứng bên phải hay bên trái”: hai quân cần tránh cản hoạt động của nhau. Vua trú sai phía có thể làm mất ô chiếu, tạo cơ hội che chắn hoặc tự bước vào lưới chiếu hết.

Tuy nhiên, một nước Vua trông đúng về hình học vẫn phải hợp lệ và chống được đe dọa ngay. Ở bài tập cánh ngắn, hãy so sánh cả độ an toàn của ô đến; đừng chỉ đếm cột rồi đi Vua theo thói quen.`,
        tip: 'Hãy nêu nhiệm vụ của cả hai quân trong một câu: “Vua trú ở đâu để Xe còn chiếu từ đâu?”.',
      },
      {
        heading: 'Vančura: ép tốt từ bên rồi chuyển ra phía sau',
        body: `Ở thế bên cạnh, Xe Trắng đứng trước tốt a6 còn Vua Trắng chưa tới che chở tốt. Xe Đen trên hàng 6 vừa gây sức ép vào a6, vừa giữ khả năng chiếu ngang khi Vua Trắng tiến tới. Vua Đen ở g7 tránh đòn xiên quen thuộc trên hàng 7.

**1…Rg6** duy trì cách bố trí đó. Nếu Trắng đẩy **2.a7**, Đen không tiếp tục đi Xe ngang máy móc mà chuyển sang **2…Ra6**: Xe ở sau tốt a7, giữ Xe Trắng bị ràng buộc ở a8. Đây là thay đổi nhiệm vụ đúng lúc trong cơ chế Vančura.

Chuỗi minh họa giữ kết quả hòa với phòng thủ chính xác. Những ô quân cụ thể rất quan trọng: thay vị trí Vua hoặc đẩy tốt ở thời điểm khác có thể làm một cách chiếu thất bại. Không suy ra hòa chỉ từ việc thấy tốt cạnh và Xe đứng trước nó.`,
        diagram: {
          fen: 'R7/6k1/P4r2/8/3K4/8/8/8 b - - 0 1',
          moves: '1...Rg6 2.a7 Ra6',
          notes: [
            'Xe giữ hàng 6, tiếp tục ép tốt a6 từ bên và giữ khoảng cách với Vua Trắng. Thế cờ vẫn hòa.',
            'Tốt rời hàng 6 để lên a7. Đen phải nhận ra rằng nhiệm vụ của Xe cần thay đổi.',
            'Xe chuyển ra sau tốt a7. Nếu Xe Trắng rời a8 mà chưa có hỗ trợ, tốt sẽ bị bắt; Vua Đen vẫn ở ô an toàn g7. Kết quả vẫn hòa.',
          ],
          orientation: 'black',
          arrows: ['f6g6', 'g6a6:blue', 'a6a7:green'],
          highlights: ['a8:yellow', 'g7:green'],
          caption: 'Một bố trí Vančura: duy trì sức ép ngang, rồi đổi sang phía sau khi tốt lên hàng 7.',
        },
      },
      {
        heading: 'Kiểm tra thời điểm chuyển thế và những ngoại lệ',
        body: `Trước mỗi nước chờ hoặc chiếu, thử lần lượt các ý định của bên mạnh: đưa Vua tới tốt, đẩy tốt, đưa Xe ra che chiếu, hoặc đổi Xe. Với mỗi ý định, em cần biết phản ứng tương ứng của mình.

Trong cơ chế Vančura, giữ sức ép lên tốt quan trọng vì Xe bên mạnh chưa được tự do. Khi tốt tiến, Xe phòng thủ phải kịp chiếm vị trí mới. Nếu Vua bên mạnh đã tới che chở hoặc Xe mình không còn ô chuyển an toàn, đừng áp dụng mẫu theo tên gọi.

Quy tắc Xe sau tốt thông vẫn hữu ích, nhưng có lúc sức ép từ bên giữ hòa còn việc về sau quá sớm để mất cơ chế chiếu. Hãy tính chuyển tiếp giữa hai bố trí, thay vì chỉ thuộc hình đầu và hình cuối.`,
        warning: 'Một nước chiếu có thể làm mất thế hòa nếu đưa Xe sang hàng hoặc cột không còn kiểm soát được tốt. Luôn kiểm tra nước đáp của Vua.',
      },
      {
        heading: 'Bài luyện: giữ cơ chế qua từng nước',
        body: `Ba bài tập yêu cầu giữ bố trí Vančura, chọn chỗ trú cho Vua ở cánh ngắn, và tìm nước chiếu đủ xa khi tốt sắp phong cấp. Kết quả thắng hoặc hòa của các thế ít quân này đã được đối chiếu bằng cơ sở dữ liệu tàn cuộc chính xác.

Trước khi xem đáp án, giải thích nước mình chọn giữ điều gì: sức ép lên tốt, khoảng cách chiếu hay ô trú cho Vua. Với phương án không giữ hòa, chỉ ra chính xác khả năng nào của đối thủ đã xuất hiện.

Sau đó chơi tiếp vài lượt từ cả hai phía. Thử đổi một ô của Vua hoặc lượt đi và phân tích lại; không mang nguyên kết luận của vị trí cũ sang vị trí mới. Mục tiêu là nhận ra điều kiện của cơ chế phòng thủ.`,
      },
    ],
    keyTakeaways: [
      'Chọn cách phòng thủ theo cột và hàng của tốt, vị trí hai Vua và hoạt động của Xe.',
      'Chiếu ngang cần đủ khoảng cách; cánh ngắn cho Vua thường để dành cánh dài cho Xe.',
      'Trong Vančura, gây sức ép từ bên và chuyển ra sau đúng lúc khi tốt tiến lên hàng 7.',
      'Tính cả bước chuyển giữa các bố trí; thay một ô hoặc lượt đi có thể đổi kết quả.',
    ],
    sources: [
      { label: 'Sam Shankland — Theoretical Rook Endgames: trích đọc chính thức', url: 'https://www.newinchess.com/media/wysiwyg/product_pdf/8903.pdf' },
      { label: 'GM Alex Fishbein — Vancura and Fellas, American Chess Magazine 43', url: 'https://chessjournalism.org/wp-content/uploads/2025/07/ACM_043_Column-2nd-example-Alex-Fishbein-Vancura-and-Fellas-4fa8bad18ecda52fdf3873da560a4557.pdf' },
    ],
  },
];
