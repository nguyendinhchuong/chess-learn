import type { OpeningStudyCardMeta } from './openingStudyTypes';

export const OPENING_STUDY_CATALOG: OpeningStudyCardMeta[] = [
  { id: 'alien-gambit', previewMoves: '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7', title: 'Alien Gambit', familyLabel: 'Caro–Kann', forSide: 'white', relatedOpeningIds: ['caro-kann'], description: 'Thí mã ở f7, phát triển kèm đe dọa và chống phản công trung tâm.' },
  { id: 'martian-gambit', previewMoves: '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng5 Bg6 6.N1f3 h6 7.Ne6', title: 'Martian Gambit', familyLabel: 'Caro–Kann · 4…Bf5', forSide: 'white', relatedOpeningIds: ['caro-kann'], description: 'Thí mã ở e6, khai thác ô yếu và tổ chức phòng thủ khi hơn quân.' },
  { id: 'halloween-gambit', previewMoves: '1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Nxe5', title: 'Halloween Gambit', familyLabel: 'Four Knights · Bốn mã', forSide: 'white', relatedOpeningIds: [], description: 'Đánh giá trung tâm tốt, nhịp phát triển và thời điểm trả lại quân.' },
  { id: 'vienna-gambit', previewMoves: '1.e4 e5 2.Nc3 Nf6 3.f4', title: 'Vienna Gambit', familyLabel: 'Vienna · 1.e4 e5 2.Nc3', forSide: 'white', relatedOpeningIds: [], description: 'Chủ động với f4 và xử lý phản công đúng lúc bằng …d5.' },
  { id: 'smith-morra-gambit', previewMoves: '1.e4 c5 2.d4 cxd4 3.c3', title: 'Smith–Morra Gambit', familyLabel: 'Sicilian', forSide: 'white', relatedOpeningIds: ['sicilian'], description: 'Dùng tốc độ phát triển, cột mở và chơi tiếp khi Đen từ chối gambit.' },
  { id: 'portuguese-gambit', previewMoves: '1.e4 d5 2.exd5 Nf6 3.d4 Bg4', title: 'Portuguese Gambit', familyLabel: 'Scandinavian', forSide: 'black', relatedOpeningIds: ['scandinavian'], description: 'Ghim quân, tạo sức ép và xử lý cách Trắng củng cố trung tâm.' },
  { id: 'nakhmanson-gambit', previewMoves: '1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.d4 exd4 5.O-O Nxe4 6.Nc3', title: 'Nakhmanson Gambit', familyLabel: 'Italian / Scotch Gambit', forSide: 'white', relatedOpeningIds: ['italian', 'scotch'], description: 'Tính chuỗi chiếu, thu hồi vật chất và ứng phó khi Đen tránh nhận quân.' },
  { id: 'stafford-gambit', previewMoves: '1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nc6', title: 'Stafford Gambit', familyLabel: 'Petrov', forSide: 'black', relatedOpeningIds: [], description: 'Nhận diện phối hợp tấn công và cách Trắng giữ tốt hơn một cách an toàn.' },
];
