import type { OpeningStudyMeta } from './openingStudyTypes';

export interface OpeningExpansionMeta extends OpeningStudyMeta {
  parentId: string;
  /** Researched defining sequence, used to guard coverage and move-order accuracy. */
  definingMoves: string;
}

// Lightweight navigation only; full lessons and exercises load on demand.
export const OPENING_EXPANSION_CATALOG: OpeningExpansionMeta[] = [
  {
    "id": "italian-hungarian",
    "title": "Phòng thủ Hungary (3...Be7)",
    "familyLabel": "Italian Game",
    "forSide": "white",
    "relatedOpeningIds": [
      "italian"
    ],
    "description": "Giành không gian trước ...Be7 và chọn thời điểm đổi hoặc đóng trung tâm.",
    "parentId": "italian",
    "definingMoves": "1.e4 e5 2.Nf3 Nc6 3.Bc4 Be7 4.d4 d6 5.Nc3 Nf6 6.O-O O-O"
  },
  {
    "id": "ruy-lopez-schliemann",
    "title": "Phản công Schliemann–Jaenisch (3...f5)",
    "familyLabel": "Ruy Lopez (Spanish Game)",
    "forSide": "black",
    "relatedOpeningIds": [
      "ruy-lopez"
    ],
    "description": "Đối phó ...f5, tính các đòn ...Qg5 và giữ Vua an toàn khi trung tâm mở.",
    "parentId": "ruy-lopez",
    "definingMoves": "1.e4 e5 2.Nf3 Nc6 3.Bb5 f5 4.Nc3 fxe4 5.Nxe4 d5 6.Nxe5 dxe4 7.Nxc6 Qg5"
  },
  {
    "id": "scotch-four-knights",
    "title": "Scotland Bốn Mã",
    "familyLabel": "Scotch Game",
    "forSide": "white",
    "relatedOpeningIds": [
      "scotch"
    ],
    "description": "Phối hợp quân trong thế Bốn Mã, xử lý ghim và các lần đổi ở trung tâm.",
    "parentId": "scotch",
    "definingMoves": "1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4 exd4 5.Nxd4 Bb4 6.Nxc6 bxc6 7.Bd3 d5 8.exd5 O-O 9.O-O"
  },
  {
    "id": "kings-gambit-bishop",
    "title": "Gambit Tượng (3.Bc4), phòng thủ Cổ điển",
    "familyLabel": "King's Gambit",
    "forSide": "white",
    "relatedOpeningIds": [
      "kings-gambit"
    ],
    "description": "Chơi khi Vua mất quyền nhập thành, khai thác nhịp phát triển và phòng thủ đường chéo yếu.",
    "parentId": "kings-gambit",
    "definingMoves": "1.e4 e5 2.f4 exf4 3.Bc4 Qh4+ 4.Kf1 Ne7 5.Nc3 g5 6.d4 Bg7"
  },
  {
    "id": "philidor-rellstab",
    "title": "Nimzowitsch: 4.dxe5 và 5.Qd5 (Rellstab)",
    "familyLabel": "Philidor Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "philidor"
    ],
    "description": "Tính các đòn Qd5 vào trung tâm và tìm cách phòng thủ trước sức ép lên Mã e4.",
    "parentId": "philidor",
    "definingMoves": "1.e4 e5 2.Nf3 d6 3.d4 Nf6 4.dxe5 Nxe4 5.Qd5"
  },
  {
    "id": "sicilian-moscow",
    "title": "Moscow với 5.c4 (Sokolsky)",
    "familyLabel": "Sicilian Defense",
    "forSide": "white",
    "relatedOpeningIds": [
      "sicilian"
    ],
    "description": "Kiềm chế ...d5 bằng c4, bố trí quân và nhận diện thời điểm phản công của Đen.",
    "parentId": "sicilian",
    "definingMoves": "1.e4 c5 2.Nf3 d6 3.Bb5+ Bd7 4.Bxd7+ Qxd7 5.c4"
  },
  {
    "id": "french-fort-knox",
    "title": "Rubinstein – hệ thống Fort Knox",
    "familyLabel": "French Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "french"
    ],
    "description": "Hóa giải sức ép của Tượng c6, đổi quân có mục đích và chuẩn bị đòn phá ...c5.",
    "parentId": "french",
    "definingMoves": "1.e4 e6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bd7 5.Nf3 Bc6"
  },
  {
    "id": "caro-kann-tartakower",
    "title": "Tartakower với 4...Nf6 và ...exf6",
    "familyLabel": "Caro-Kann Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "caro-kann"
    ],
    "description": "Cân bằng cấu trúc tốt f chồng với hoạt động quân và sức ép trên cột e.",
    "parentId": "caro-kann",
    "definingMoves": "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Nxf6+ exf6 6.c3 Bd6 7.Bd3 O-O 8.Qc2 h6"
  },
  {
    "id": "scandinavian-qd8",
    "title": "Hậu trở về d8 (Valencian)",
    "familyLabel": "Scandinavian Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "scandinavian"
    ],
    "description": "Tận dụng nhịp phát triển trước Hậu d8, đồng thời phòng các đòn ghim và phản công trung tâm.",
    "parentId": "scandinavian",
    "definingMoves": "1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 4.d4 Nf6 5.Nf3 Bg4"
  },
  {
    "id": "pirc-sveshnikov",
    "title": "Hệ thống Sveshnikov với 4.g3",
    "familyLabel": "Pirc Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "pirc"
    ],
    "description": "Bố trí Tượng g2, giữ trung tâm d4–e4 và ứng phó các đòn phá ...e5 hoặc ...c5.",
    "parentId": "pirc",
    "definingMoves": "1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.g3 Bg7 5.Bg2 O-O 6.Nge2 e5 7.O-O"
  },
  {
    "id": "london-pterodactyl",
    "title": "London trước ...c5 và ...Qa5+ (Pterodactyl)",
    "familyLabel": "London System",
    "forSide": "white",
    "relatedOpeningIds": [
      "london"
    ],
    "description": "Xử lý ...c5 và nước chiếu ...Qa5+ trước khi hoàn tất đội hình London.",
    "parentId": "london",
    "definingMoves": "1.d4 g6 2.Nf3 Bg7 3.Bf4 c5 4.c3 cxd4 5.cxd4 Qa5+"
  },
  {
    "id": "qgd-lasker",
    "title": "Phòng thủ Lasker (đổi quân bằng ...Ne4)",
    "familyLabel": "Queen's Gambit Declined",
    "forSide": "black",
    "relatedOpeningIds": [
      "queens-gambit-declined"
    ],
    "description": "Giảm áp lực bằng đổi quân, rồi tranh trung tâm thay vì phòng thủ thụ động.",
    "parentId": "queens-gambit-declined",
    "definingMoves": "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 h6 7.Bh4 Ne4 8.Bxe7 Qxe7 9.Qc2 Nf6 10.Bd3 dxc4 11.Bxc4 c5 12.O-O Nc6 13.Rfd1 Bd7"
  },
  {
    "id": "qga-mannheim",
    "title": "Biến Mannheim với 4.Qa4+",
    "familyLabel": "Queen's Gambit Accepted",
    "forSide": "black",
    "relatedOpeningIds": [
      "queens-gambit-accepted"
    ],
    "description": "Dùng Qa4+ để thu hồi tốt c4 và phát triển trong lúc Hậu có thể bị đuổi.",
    "parentId": "queens-gambit-accepted",
    "definingMoves": "1.d4 d5 2.c4 dxc4 3.Nf3 Nf6 4.Qa4+ c6 5.Qxc4 e6 6.Qc2"
  },
  {
    "id": "slav-schlechter",
    "title": "Biến Schlechter với 4...g6",
    "familyLabel": "Slav Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "slav"
    ],
    "description": "Chơi cấu trúc Slav với Tượng g7, tranh cột c và tính thời điểm phá trung tâm.",
    "parentId": "slav",
    "definingMoves": "1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 g6 5.cxd5 cxd5 6.Bf4 Bg7 7.e3 O-O"
  },
  {
    "id": "kings-indian-averbakh",
    "title": "Biến Averbakh với Be2–Bg5",
    "familyLabel": "King's Indian Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "kings-indian"
    ],
    "description": "Giữ không gian với Be2–Bg5 trước phản công ...c5 và ...e6.",
    "parentId": "kings-indian",
    "definingMoves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 c5 7.d5 e6"
  },
  {
    "id": "nimzo-indian-leningrad",
    "title": "Biến Leningrad với 4.Bg5",
    "familyLabel": "Nimzo-Indian Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "nimzo-indian"
    ],
    "description": "Khai thác ghim Mã f6, giữ trung tâm rộng và đề phòng sức ép lên c3/c4.",
    "parentId": "nimzo-indian",
    "definingMoves": "1.d4 Nf6 2.c4 e6 3.Nc3 Bb4 4.Bg5 h6 5.Bh4 c5 6.d5 d6"
  },
  {
    "id": "neo-grunfeld",
    "title": "Neo-Grünfeld: fianchetto và đổi d5 muộn",
    "familyLabel": "Grünfeld Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "grunfeld"
    ],
    "description": "Phối hợp Tượng g2 với trung tâm d4 trước các đòn phản công của Đen.",
    "parentId": "grunfeld",
    "definingMoves": "1.d4 Nf6 2.c4 g6 3.Nf3 Bg7 4.g3 O-O 5.Bg2 d5 6.cxd5 Nxd5 7.O-O Nb6"
  },
  {
    "id": "dutch-carlsbad",
    "title": "Leningrad với Nh3 (Carlsbad)",
    "familyLabel": "Dutch Defense",
    "forSide": "black",
    "relatedOpeningIds": [
      "dutch"
    ],
    "description": "Đưa Mã qua h3–f4, theo dõi các ô trắng và chống phản công trung tâm.",
    "parentId": "dutch",
    "definingMoves": "1.d4 f5 2.g3 g6 3.Bg2 Bg7 4.Nh3"
  },
  {
    "id": "english-hedgehog",
    "title": "Cấu trúc Con nhím (Hedgehog)",
    "familyLabel": "English Opening",
    "forSide": "white",
    "relatedOpeningIds": [
      "english"
    ],
    "description": "Dùng lợi thế không gian nhưng luôn tính hai đòn giải phóng ...b5 và ...d5.",
    "parentId": "english",
    "definingMoves": "1.c4 e6 2.Nf3 c5 3.Nc3 Nf6 4.g3 b6 5.Bg2 Bb7 6.O-O Be7 7.d4 cxd4 8.Qxd4 d6 9.Rd1 a6 10.b3 Nbd7"
  }
];

export const openingExpansionPath = (meta: OpeningExpansionMeta) => `/khai-cuoc/${meta.parentId}?bien=${meta.id}`;
