// Hệ thống 4 Tầng Mây Tri Thức & Kho Học Liệu Chuyên Sâu cho 11 Công Trình
export const CLOUD_TIERS = [
  {
    tier: 1,
    key: 'tier1',
    shortLabel: 'Tầng 1 • Lớp 10',
    gradeLabel: 'Khối 10 • Tầng Mây 1',
    realmName: 'Tầng Mây 1: Bình Minh Khởi Nguồn',
    altitude: '1.000m',
    icon: '☁️',
    weatherLabel: 'Tầng Mây 1 (1.000m): Nắng sớm • Hoa xuân',
    accent: '#0ea5e9',
    badgeBg: '#e0f2fe',
    summary: 'Kiến thức nền tảng nhập môn THPT (Lớp 10) & phương pháp tư duy cốt lõi.'
  },
  {
    tier: 2,
    key: 'tier2',
    shortLabel: 'Tầng 2 • Lớp 11',
    gradeLabel: 'Khối 11 • Tầng Mây 2',
    realmName: 'Tầng Mây 2: Cầu Vồng Bứt Phá',
    altitude: '3.000m',
    icon: '🌈',
    weatherLabel: 'Tầng Mây 2 (3.000m): Sau cơn mưa • Cầu vồng đôi',
    accent: '#10b981',
    badgeBg: '#d1fae5',
    summary: 'Kiến thức chuyên sâu Lớp 11, liên kết bản chất tự nhiên - xã hội & thực nghiệm.'
  },
  {
    tier: 3,
    key: 'tier3',
    shortLabel: 'Tầng 3 • Lớp 12',
    gradeLabel: 'Khối 12 • Tầng Mây 3',
    realmName: 'Tầng Mây 3: Hoàng Kim Vũ Môn',
    altitude: '6.000m',
    icon: '🌅',
    weatherLabel: 'Tầng Mây 3 (6.000m): Hoàng kim Vũ Môn • Mùa thi',
    accent: '#f59e0b',
    badgeBg: '#fef3c7',
    summary: 'Tổng ôn trọng tâm Lớp 12, chinh phục kỳ thi Tốt nghiệp THPT & cánh cửa Đại học.'
  },
  {
    tier: 4,
    key: 'tier4',
    shortLabel: 'Tầng 4 • Mở rộng',
    gradeLabel: 'Bách khoa • Tầng Mây 4',
    realmName: 'Tầng Mây 4: Tinh Vân Bách Khoa Mở Rộng',
    altitude: '10.000m+',
    icon: '🌌',
    weatherLabel: 'Tầng Mây 4 (10.000m+): Cực quang Tinh vân • Bách khoa',
    accent: '#8b5cf6',
    badgeBg: '#ede9fe',
    summary: 'Tri thức rộng mở vượt ngoài SGK: Vũ trụ, AI, Tài chính, Văn minh nhân loại & Olympia.'
  }
];

export const KNOWLEDGE_HUB = {
  'toan-hoc': {
    labTitle: 'Bảng Vẽ Đồ Thị Hàm Số Tương Tác',
    lessons: {
      tier1: {
        topic: 'Toán 10: Hàm số bậc hai, Vectơ & Tổ hợp - Xác suất',
        core: 'Parabol y = ax² + bx + c có đỉnh I(-b/2a; -Δ/4a). Vectơ biểu diễn đại lượng có hướng và độ lớn; Quy tắc cộng và quy tắc nhân là nền móng của Tổ hợp.',
        example: 'Quỹ đạo ném bóng rổ hay tia nước đài phun ở Quảng trường Trung tâm chính là đường Parabol có hệ số a < 0.',
        worldExpand: '🌍 Mở rộng thực tế: Đèn pha ô tô và chảo thu sóng vệ tinh đều có mặt cắt hình Parabol vì mọi tia sáng đi từ tiêu điểm phản xạ ra đều song song tuyệt đối!'
      },
      tier2: {
        topic: 'Toán 11: Lượng giác, Dãy số, Giới hạn & Đạo hàm',
        core: 'Hàm tuần hoàn sin(x), cos(x) mô tả dao động sóng; Cấp số nhân uₙ = u₁·qⁿ⁻¹; Đạo hàm f\'(x₀) là hệ số góc tiếp tuyến và vận tốc tức thời của chuyển động.',
        example: 'Nếu quãng đường s(t) = 5t² (m) thì vận tốc tức thời tại giây thứ 3 là v(3) = s\'(3) = 10·3 = 30 m/s.',
        worldExpand: '🌍 Mở rộng thực tế: Định dạng nhạc MP3 và ảnh JPEG bạn dùng hằng ngày nén dữ liệu nhờ phép biến đổi Chuỗi Lượng giác (Fourier Transform)!'
      },
      tier3: {
        topic: 'Toán 12: Khảo sát hàm số, Nguyên hàm - Tích phân & Tọa độ Oxyz',
        core: 'Đạo hàm tìm cực trị tối ưu hóa chi phí/thể tích; Tích phân ∫f(x)dx tính diện tích hình phẳng và thể tích vật thể tròn xoay; Hệ trục Oxyz định vị mọi điểm trong không gian 3D.',
        example: 'Chính thế giới đảo bay 3D Three.js bạn đang xoay dùng tọa độ không gian Oxyz và ma trận chiếu phối cảnh để vẽ từng tòa nhà lên màn hình!',
        worldExpand: '🌍 Mở rộng thực tế: GPS trên điện thoại giải hệ phương trình mặt cầu trong không gian 3 chiều từ ít nhất 4 vệ tinh để định vị bạn chính xác tới vài mét.'
      },
      tier4: {
        topic: 'Toán học Mở rộng: Dãy Fibonacci, Tỷ lệ Vàng φ ≈ 1,618 & Mật mã RSA',
        core: 'Dãy Fibonacci (1, 1, 2, 3, 5, 8, 13, 21...) tiến dần tới Tỷ lệ Vàng φ = (1+√5)/2. Số nguyên tố cực lớn (hàng trăm chữ số) bảo vệ toàn bộ giao dịch ngân hàng Internet.',
        example: 'Số cánh hoa hướng dương, xoắn ốc vỏ ốc anh vũ và cơn bão xoáy đều tuân theo xoắn ốc tỷ lệ vàng Fibonacci để tối ưu không gian sinh trưởng.',
        worldExpand: '🌌 Bí ẩn thiên niên kỷ: Giả thuyết Riemann về sự phân bố các số nguyên tố vẫn đang treo giải thưởng 1 triệu USD từ Viện Toán học Clay!'
      }
    },
    flashcards: [
      { front: 'Đỉnh của Parabol y = ax² + bx + c nằm ở hoành độ nào?', back: 'x = -b / (2a). Nếu a > 0 bề lõm quay lên (cực tiểu), a < 0 bề lõm quay xuống (cực đại).' },
      { front: 'Ý nghĩa vật lý & hình học của Đạo hàm f\'(x₀)?', back: 'Hình học: Hệ số góc tiếp tuyến tại x₀. Vật lý: Tốc độ biến thiên tức thời (như vận tốc v = s\'(t)).' },
      { front: 'Công thức Newton - Leibniz tính tích phân xác định?', back: '∫[a→b] f(x)dx = F(b) - F(a), với F\'(x) = f(x).' },
      { front: 'Tỷ lệ vàng φ (Phi) xấp xỉ bằng bao nhiêu?', back: 'φ = (1 + √5)/2 ≈ 1,61803... Xuất hiện dày đặc trong tự nhiên, hội họa Phục Hưng và kiến trúc.' }
    ],
    quizzes: [
      { tier: 1, q: '[Lớp 10] Parabol y = x² - 4x + 5 đạt giá trị nhỏ nhất tại hoành độ x bằng bao nhiêu?', opts: ['x = -2', 'x = 2', 'x = 1', 'x = 4'], ans: 1, explain: 'Hoành độ đỉnh x = -b/(2a) = -(-4)/(2·1) = 2. Tại x = 2, giá trị nhỏ nhất y = 4 - 8 + 5 = 1.' },
      { tier: 2, q: '[Lớp 11] Một chất điểm chuyển động theo phương trình s(t) = t³ - 3t (m). Vận tốc tức thời tại t = 2 giây là:', opts: ['2 m/s', '9 m/s', '6 m/s', '12 m/s'], ans: 1, explain: 'Vận tốc tức thời v(t) = s\'(t) = 3t² - 3. Thay t = 2 ta được v(2) = 3·4 - 3 = 9 m/s.' },
      { tier: 3, q: '[Lớp 12] Trong không gian Oxyz, mặt cầu tâm I(1; -2; 3) bán kính R = 4 có phương trình là:', opts: ['(x-1)² + (y+2)² + (z-3)² = 16', '(x+1)² + (y-2)² + (z+3)² = 16', '(x-1)² + (y+2)² + (z-3)² = 4', 'x² + y² + z² = 16'], ans: 0, explain: 'Phương trình mặt cầu tâm I(a;b;c) bán kính R là (x-a)² + (y-b)² + (z-c)² = R² = 16.' },
      { tier: 4, q: '[Mở rộng] Trong dãy số Fibonacci: 1, 1, 2, 3, 5, 8, 13, 21, ... số hạng tiếp theo là số nào?', opts: ['29', '32', '34', '42'], ans: 2, explain: 'Mỗi số Fibonacci bằng tổng hai số liền trước: 13 + 21 = 34. Tỷ số 34/21 ≈ 1,619 rất gần Tỷ lệ vàng φ!' }
    ]
  },

  'tin-hoc': {
    labTitle: 'Mô Phỏng Tìm Kiếm Nhị Phân & Giải Mã Nhị Phân AI',
    lessons: {
      tier1: {
        topic: 'Tin học 10: Biểu diễn dữ liệu Nhị phân, Lập trình Python cơ bản & An toàn số',
        core: 'Máy tính lưu mọi văn bản, hình ảnh, âm thanh bằng dãy bit 0 và 1 (1 Byte = 8 bit). Python dùng cấu trúc rẽ nhánh if-else và vòng lặp for/while cực kỳ trực quan.',
        example: 'Chữ cái "A" có mã ASCII là 65, đổi sang hệ nhị phân 8-bit là 01000001.',
        worldExpand: '🌍 Mở rộng thực tế: Xác thực 2 lớp (2FA) và không bấm link lạ giả mạo tên miền giúp ngăn chặn hơn 95% các vụ tấn công Phishing đánh cắp tài khoản!'
      },
      tier2: {
        topic: 'Tin học 11: Cơ sở dữ liệu quan hệ (SQL) & Thiết kế thuật toán Sắp xếp - Tìm kiếm',
        core: 'Tìm kiếm tuần tự tốn tối đa n bước, trong khi Tìm kiếm nhị phân (Binary Search) chia đôi liên tục chỉ tốn tối đa log₂(n) bước trên danh sách đã sắp xếp!',
        example: 'Tìm 1 học sinh trong danh sách 1.000.000 người đã xếp theo mã số: Tìm tuần tự mất tới 1 triệu bước, còn Tìm nhị phân chỉ mất tối đa 20 bước!',
        worldExpand: '🌍 Mở rộng thực tế: Cơ sở dữ liệu của Google, Shopee hay ngân hàng dùng cấu trúc cây B-Tree (mở rộng của tìm kiếm nhị phân) để truy vấn hàng tỷ bản ghi trong vài mili-giây.'
      },
      tier3: {
        topic: 'Tin học 12: Trí tuệ nhân tạo (AI), Học máy (Machine Learning), Mạng máy tính & Web',
        core: 'AI học từ dữ liệu qua Học có giám sát, Học không giám sát và Học tăng cường. Giao thức TCP/IP và HTTPS (mã hóa TLS) vận hành toàn bộ mạng Internet toàn cầu.',
        example: 'Mạng nơ-ron nhân tạo nhận diện chữ viết tay bằng cách truyền tín hiệu qua nhiều lớp trọng số (weights) và tự hiệu chỉnh sai số.',
        worldExpand: '🌍 Mở rộng thực tế: AlphaFold của Google DeepMind đã dùng AI dự đoán cấu trúc 3D của hơn 200 triệu protein, rút ngắn hàng chục năm nghiên cứu y sinh học!'
      },
      tier4: {
        topic: 'Công nghệ Mở rộng: Mô hình Ngôn ngữ Lớn (LLM), Máy tính Lượng tử & Bán dẫn',
        core: 'Các mô hình AI tạo sinh hiện đại dùng kiến trúc Transformer (cơ chế Self-Attention) dự đoán token tiếp theo. Trong khi đó, máy tính lượng tử dùng Qubit có thể chồng chập cả 0 và 1 cùng lúc!',
        example: 'Một con chip bán dẫn 3nm hiện đại chứa hàng chục tỷ bóng bán dẫn (transistor) nhỏ hơn cả một con virus.',
        worldExpand: '🌌 Kỹ năng thời đại AI: "Prompt Engineering" & Tư duy kiểm chứng thông tin (Fact-checking) giúp con người làm chủ AI thay vì bị ảo giác AI (Hallucination) đánh lừa.'
      }
    },
    flashcards: [
      { front: '1 Byte gồm bao nhiêu Bit và biểu diễn được bao nhiêu trạng thái?', back: '1 Byte = 8 Bit, biểu diễn được 2⁸ = 256 giá trị khác nhau (từ 0 đến 255).' },
      { front: 'Điều kiện bắt buộc để áp dụng Tìm kiếm nhị phân (Binary Search)?', back: 'Dãy dữ liệu BẮT BUỘC phải được sắp xếp theo thứ tự (tăng dần hoặc giảm dần).' },
      { front: 'Sự khác biệt cốt lõi giữa HTTP và HTTPS là gì?', back: 'HTTPS bổ sung lớp mã hóa TLS/SSL bảo vệ dữ liệu truyền giữa trình duyệt và máy chủ không bị nghe lén.' },
      { front: 'Kiến trúc mạng nơ-ron nào đứng đằng sau cuộc cách mạng AI tạo sinh (ChatGPT, Gemini)?', back: 'Kiến trúc Transformer (ra đời năm 2017 với cơ chế Attention — "Attention Is All You Need").' }
    ],
    quizzes: [
      { tier: 1, q: '[Lớp 10] Số thập phân 13 khi biểu diễn sang hệ nhị phân (cơ số 2) là dãy nào?', opts: ['1011', '1101', '1110', '1001'], ans: 1, explain: '13 = 8 + 4 + 0 + 1 = 1·2³ + 1·2² + 0·2¹ + 1·2⁰ → viết sang nhị phân là 1101.' },
      { tier: 2, q: '[Lớp 11] Với mảng 1.024 phần tử đã sắp xếp tăng dần, thuật toán Tìm kiếm nhị phân cần tối đa khoảng bao nhiêu lần so sánh?', opts: ['1.024 lần', '512 lần', 'Khoảng 10–11 lần', '100 lần'], ans: 2, explain: 'Vì log₂(1024) = 10 nên mỗi bước chia đôi không gian tìm kiếm chỉ mất tối đa 10–11 lần so sánh!' },
      { tier: 3, q: '[Lớp 12] Hệ thống gợi ý video học tập dựa trên lịch sử xem của học sinh thuộc nhánh công nghệ nào?', opts: ['Học máy (Machine Learning) & Hệ gợi ý AI', 'Phần cứng cơ khí thuần túy', 'Trình soạn thảo văn bản tĩnh', 'Định dạng ổ cứng vật lý'], ans: 0, explain: 'Các hệ thống gợi ý (Recommendation Systems) sử dụng Machine Learning phân tích hành vi để cá nhân hóa nội dung.' },
      { tier: 4, q: '[Mở rộng] Đơn vị cơ bản của thông tin lượng tử trong Máy tính lượng tử được gọi là gì?', opts: ['Megabyte', 'Qubit (Quantum Bit)', 'Pixel', 'Transistor cơ học'], ans: 1, explain: 'Qubit có thể ở trạng thái chồng chập (superposition) của cả |0⟩ và |1⟩ đồng thời, tạo sức mạnh tính toán đột phá.' }
    ]
  },

  'ly-hoa-sinh': {
    labTitle: 'Phòng Thí Nghiệm Phản Ứng Hóa Học & Ghép Mạch ADN',
    lessons: {
      tier1: {
        topic: 'KHTN 10: Định luật Bảo toàn Năng lượng, Cấu tạo Nguyên tử & Tế bào học',
        core: 'Lý: Động năng + Thế năng bảo toàn trong hệ kín. Hóa: Bảng tuần hoàn sắp xếp theo điện tích hạt nhân Z. Sinh: Tế bào là đơn vị cơ sở của sự sống (Ti thể là "nhà máy năng lượng" tạo ATP).',
        example: 'Thác nước trên đảo bay chuyển hóa Thế năng hấp dẫn ở độ cao thành Động năng dòng nước chảy xiết và bụi sương.',
        worldExpand: '🌍 Mở rộng thực tế: Pin Lithium-ion trong điện thoại hoạt động nhờ nguyên tử Li (Z = 3, kim loại nhẹ nhất) di chuyển qua lại giữa hai điện cực!'
      },
      tier2: {
        topic: 'KHTN 11: Sóng điện từ - Giao thoa, Cân bằng Hóa học (pH) & Quang hợp - Hô hấp',
        core: 'Lý: Ánh sáng khả kiến có bước sóng 380nm (tím) đến 760nm (đỏ). Hóa: Thang pH đo độ acid/base (pH < 7 acid, pH > 7 kiềm). Sinh: Diệp lục hấp thụ quang năng tổng hợp chất hữu cơ và giải phóng O₂.',
        example: 'Cầu vồng phụ bên ngoài của Cầu vồng đôi có thứ tự màu ĐẢO NGƯỢC vì tia sáng phản xạ 2 lần bên trong giọt nước mưa!',
        worldExpand: '🌍 Mở rộng thực tế: Máu người luôn duy trì hệ đệm pH cực kỳ chặt chẽ ở mức 7,35 – 7,45; chỉ lệch nhẹ cũng ảnh hưởng nghiêm trọng đến enzyme sinh học.'
      },
      tier3: {
        topic: 'KHTN 12: Vật lý Hạt nhân, Hóa học Ester - Polymer & Cơ chế Di truyền ADN → Protein',
        core: 'Lý: Hệ thức Einstein E = mc² giải thích năng lượng nhiệt hạch Mặt Trời. Hóa: Ester tạo hương thơm trái cây chín. Sinh: ADN nhân đôi, phiên mã sang mARN rồi dịch mã tại Ribosome theo nguyên tắc bổ sung A-T(U), G-X.',
        example: 'Isoamyl acetate có mùi chuối chín; Geranyl acetate tạo hương hoa hồng tự nhiên.',
        worldExpand: '🌍 Mở rộng thực tế: Công nghệ vaccine mARN và "kéo cắt gen" CRISPR-Cas9 (Nobel Hóa học 2020) cho phép điều trị tận gốc nhiều bệnh di truyền hiếm gặp!'
      },
      tier4: {
        topic: 'Khoa học Mở rộng: Hố đen Vũ trụ, Năng lượng Nhiệt hạch & Sinh học Vũ trụ',
        core: 'Hố đen có trường hấp dẫn mạnh đến mức ánh sáng không thoát ra khỏi Chân trời sự kiện (Event Horizon) và làm thời gian trôi chậm lại theo Thuyết Tương đối Rộng.',
        example: 'Ánh sáng Mặt Trời mất khoảng 8 phút 20 giây để du hành 150 triệu km tới Trái Đất.',
        worldExpand: '🌌 Tương lai nhân loại: Các lò phản ứng nhiệt hạch (như dự án ITER) đang nỗ lực tái tạo "Mặt Trời nhân tạo" tạo năng lượng sạch vô tận từ đồng vị Hydro trong nước biển!'
      }
    },
    flashcards: [
      { front: 'Nguyên tắc bổ sung giữa hai mạch của phân tử ADN là gì?', back: 'A (Adenine) liên kết với T (Thymine) bằng 2 liên kết hydro; G (Guanine) liên kết với X/C (Cytosine) bằng 3 liên kết hydro.' },
      { front: 'Vì sao bầu trời có màu xanh lam vào ban ngày?', back: 'Do tán xạ Rayleigh: Ánh sáng xanh có bước sóng ngắn bị các phân tử khí quyển tán xạ mạnh gấp nhiều lần ánh sáng đỏ.' },
      { front: 'Nhỏ dung dịch NaOH vào dung dịch CuSO₄ xuất hiện hiện tượng gì?', back: 'Xuất hiện kết tủa màu xanh lam đặc trưng của Đồng(II) hydroxide: Cu(OH)₂↓.' },
      { front: 'Bào quan nào được mệnh danh là "nhà máy phát điện" của tế bào nhân thực?', back: 'Ti thể (Mitochondria) — nơi thực hiện hô hấp tế bào tạo ra phân tử năng lượng ATP.' }
    ],
    quizzes: [
      { tier: 1, q: '[Lớp 10] Trong tế bào nhân thực, bào quan nào đóng vai trò tổng hợp năng lượng ATP qua hô hấp tế bào?', opts: ['Ti thể', 'Bộ máy Golgi', 'Không bào', 'Thành tế bào'], ans: 0, explain: 'Ti thể chuyển hóa năng lượng trong glucose thành ATP cung cấp cho mọi hoạt động sống của tế bào.' },
      { tier: 2, q: '[Lớp 11] Vì sao cầu vồng thứ cấp (vòng cung bên ngoài của cầu vồng đôi) lại có thứ tự màu đảo ngược so với cầu vồng chính?', opts: ['Do ánh sáng phản xạ 2 lần bên trong giọt nước mưa', 'Do mây che khuất tia tím', 'Do gió thổi cong tia sáng', 'Do phản chiếu từ mặt đất xanh'], ans: 0, explain: 'Cầu vồng chính do 1 lần phản xạ nội tại trong giọt nước; cầu vồng phụ do 2 lần phản xạ nên dải quang phổ bị đảo thứ tự (đỏ ở trong, tím ở ngoài).' },
      { tier: 3, q: '[Lớp 12] Một đoạn mạch gốc ADN có trình tự 3\' - T A X G G A - 5\'. Mạch mARN được phiên mã tương ứng là:', opts: ['5\' - A U G X X U - 3\'', '5\' - A T G X X T - 3\'', '5\' - U A X G G A - 3\'', '5\' - G X A U U G - 3\''], ans: 0, explain: 'Trong phiên mã tạo ARN: T gốc → A; A gốc → U (Uracil thay cho Thymine); X gốc → G; G gốc → X.' },
      { tier: 4, q: '[Mở rộng] Theo Thuyết Tương đối Rộng của Albert Einstein, đồng hồ đặt ở nơi có trường hấp dẫn cực mạnh (như gần Hố đen) sẽ chạy thế nào so với ở xa?', opts: ['Chạy chậm hơn (Giãn nở thời gian do hấp dẫn)', 'Chạy nhanh gấp đôi', 'Ngừng hẳn ở mọi nơi trong vũ trụ', 'Không hề thay đổi'], ans: 0, explain: 'Hiệu ứng Giãn nở thời gian hấp dẫn (Gravitational Time Dilation) đã được kiểm chứng thực nghiệm — ngay cả vệ tinh GPS trên cao cũng phải hiệu chỉnh sai lệch micro-giây này mỗi ngày!' }
    ]
  },

  'van-hoc': {
    labTitle: 'Đàn Âm Nhạc Tương Tác (Web Audio) & Xưởng Phối Màu Hội Họa',
    lessons: {
      tier1: {
        topic: 'Văn học & Nghệ thuật 10: Thần thoại, Sử thi, Thơ Đường luật & Văn học Dân gian',
        core: 'Văn học dân gian (Sử thi Đăm Săn, ca dao, truyện cổ) kết tinh tâm hồn dân tộc. Nguyễn Trãi với "Bình Ngô đại cáo" khẳng định tư tưởng nhân nghĩa ("Việc nhân nghĩa cốt ở yên dân").',
        example: '"Đem đại nghĩa để thắng hung tàn / Lấy chí nhân để thay cường bạo" — áng thiên cổ hùng văn của dân tộc.',
        worldExpand: '🌍 Mở rộng Nghệ thuật: Ba màu cơ bản trong hội họa (Đỏ - Vàng - Lam) khi phối theo vòng tuần hoàn màu sắc tạo nên mọi sắc thái cảm xúc ấm - lạnh trong tranh!'
      },
      tier2: {
        topic: 'Văn học & Nghệ thuật 11: Truyện Kiều (Nguyễn Du), Thơ Mới & Văn xuôi Hiện thực 1930–1945',
        core: 'Đại thi hào Nguyễn Du nâng nghệ thuật thơ lục bát và tả cảnh ngụ tình lên đỉnh cao trong "Truyện Kiều". Giai đoạn 1930–1945 bùng nổ cả Thơ Mới lãng mạn (Xuân Diệu, Hàn Mặc Tử, Huy Cận) lẫn Hiện thực phê phán (Nam Cao, Vũ Trọng Phụng).',
        example: '"Cảnh nào cảnh chẳng đeo sầu / Người buồn cảnh có vui đâu bao giờ!" — quy luật tâm lý thẩm mỹ bất hủ.',
        worldExpand: '🌍 Mở rộng Âm nhạc: Quãng tám âm nhạc phương Tây gồm 7 nốt cơ bản (Đô-Rê-Mi-Fa-Sol-La-Si), trong khi âm nhạc cổ truyền Việt Nam dùng ngũ cung (Hò-Xự-Xang-Xê-Cống) đầy chiều sâu!'
      },
      tier3: {
        topic: 'Văn học & Nghệ thuật 12: Văn học Hiện đại Việt Nam (1945–nay) & Phong cách Nghị luận Sáng tạo',
        core: 'Từ "Tuyên ngôn Độc lập" sắc bén lập luận của Hồ Chí Minh, chất sử thi hào hùng (Tây Tiến, Việt Bắc, Đất Nước) đến chiều sâu nhân bản thời kỳ Đổi mới (Nguyễn Minh Châu, Nguyễn Huy Thiệp).',
        example: 'Hình tượng "Đất Nước" của Nguyễn Khoa Điềm bình dị mà thiêng liêng: Đất Nước bắt đầu từ miếng trầu bà ăn, từ hạt gạo một nắng hai sương.',
        worldExpand: '🌍 Mở rộng Văn chương: Kỹ năng viết luận phản biện (Critical Essay) không nằm ở văn mẫu sáo rỗng mà ở Luận điểm rõ - Dẫn chứng sống động - Góc nhìn nhân văn riêng.'
      },
      tier4: {
        topic: 'Tinh hoa Thế giới: Giải Nobel Văn chương, Hội họa Ấn tượng & Giao hưởng Cổ điển',
        core: 'Từ nguyên lý "Tảng băng trôi" của Ernest Hemingway (1 phần nổi câu chữ, 7 phần chìm hàm ngôn), chủ nghĩa hiện thực huyền ảo của Gabriel García Márquez đến bức "Đêm đầy sao" (Starry Night) của Vincent van Gogh.',
        example: 'Ludwig van Beethoven sáng tác Bản giao hưởng số 9 ("Ode to Joy" — Khải hoàn ca nhân loại) khi ông đã hoàn toàn mất thính giác!',
        worldExpand: '🌌 Nghệ thuật & Khoa học: Các nhà vật lý phát hiện những vòng xoáy mây trên bức tranh "Starry Night" của Van Gogh khớp đáng kinh ngạc với phương trình dòng chảy rối Kolmogorov trong cơ học chất lưu!'
      }
    },
    flashcards: [
      { front: 'Nguyên lý "Tảng băng trôi" trong văn chương là của nhà văn nào?', back: 'Ernest Hemingway (Nobel Văn học 1954): Tác phẩm chỉ phô bày 1 phần nổi ngôn từ, để người đọc tự cảm nhận 7 phần chìm ý nghĩa.' },
      { front: 'Bút pháp "Tả cảnh ngụ tình" trong Truyện Kiều là gì?', back: 'Mượn cảnh vật thiên nhiên bên ngoài để gửi gắm, khắc họa tinh tế tâm trạng nhân vật bên trong.' },
      { front: '3 màu gốc (Primary Colors) trong pha màu hội họa truyền thống là gì?', back: 'Đỏ (Red) - Vàng (Yellow) - Lam (Blue). Đỏ + Vàng = Cam; Vàng + Lam = Lục; Đỏ + Lam = Tím.' },
      { front: 'Tần số chuẩn quốc tế của nốt La trung (A4) dùng để lên dây nhạc cụ là bao nhiêu?', back: '440 Hz (dao động 440 lần mỗi giây).' }
    ],
    quizzes: [
      { tier: 1, q: '[Lớp 10] Tư tưởng cốt lõi xuyên suốt tác phẩm "Bình Ngô đại cáo" của Nguyễn Trãi là gì?', opts: ['Tư tưởng Nhân nghĩa gắn liền với yêu nước, thương dân và độc lập dân tộc', 'Tư tưởng ẩn dật xa lánh cuộc đời', 'Chỉ miêu tả phong cảnh bốn mùa', 'Triết lý siêu hình thuần túy'], ans: 0, explain: '"Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo" — Nguyễn Trãi gắn nhân nghĩa trực tiếp với quyền sống yên bình của nhân dân và chủ quyền quốc gia.' },
      { tier: 2, q: '[Lớp 11] Nhà văn nào là tác giả truyện ngắn "Chí Phèo" và "Đời thừa" — kiệt tác trào lưu hiện thực Việt Nam trước 1945?', opts: ['Nam Cao', 'Thạch Lam', 'Xuân Diệu', 'Nguyễn Tuân'], ans: 0, explain: 'Nam Cao nổi tiếng với chủ nghĩa hiện thực tâm lý sắc sảo và tấm lòng nhân đạo sâu sắc đối với người nông dân, trí thức nghèo.' },
      { tier: 3, q: '[Lớp 12] Mở đầu bản "Tuyên ngôn Độc lập" (2/9/1945), Chủ tịch Hồ Chí Minh đã trích dẫn hai văn kiện nổi tiếng nào của thế giới để tạo lập luận đanh thép?', opts: ['Tuyên ngôn Độc lập Mỹ (1776) & Tuyên ngôn Nhân quyền và Dân quyền Pháp (1791)', 'Hiến chương Liên Hợp Quốc & Hiệp ước Versailles', 'Luật Hồng Đức & Hoàng Việt luật lệ', 'Tuyên ngôn Văn nghệ Phục Hưng'], ans: 0, explain: 'Nghệ thuật lập luận "gậy ông đập lưng ông" vừa tôn vinh giá trị nhân loại phổ quát, vừa khẳng định đanh thép quyền độc lập tự do của dân tộc Việt Nam.' },
      { tier: 4, q: '[Mở rộng] Danh họa nào là tác giả kiệt tác "Đêm đầy sao" (The Starry Night - 1889) với những vòng xoáy bầu trời đầy cảm xúc?', opts: ['Vincent van Gogh', 'Leonardo da Vinci', 'Pablo Picasso', 'Claude Monet'], ans: 0, explain: 'Vincent van Gogh (trường phái Hậu Ấn tượng Hà Lan) vẽ "The Starry Night" năm 1889 với bút pháp cọ xoáy mãnh liệt trở thành biểu tượng nghệ thuật nhân loại.' }
    ]
  },

  'su-dia-gdkt': {
    labTitle: 'Trục Thời Gian Lịch Sử & Máy Tính Lãi Kép Tài Chính Cá Nhân',
    lessons: {
      tier1: {
        topic: 'Khối 10: Văn minh Cổ - Trung đại, Trái Đất - Khí quyển & Nguyên lý Kinh tế Thị trường',
        core: 'Sử: Văn minh sông Hồng (Trống đồng Đông Sơn) cùng các nền văn minh Ai Cập, Lưỡng Hà, Hy-La. Địa: Kiến tạo mảng & Gió mùa châu Á. GDKT: Quy luật Cung - Cầu định hình giá cả thị trường.',
        example: 'Khi cầu vượt cung (hàng hiếm nhiều người mua), giá tăng kích thích mở rộng sản xuất; ngược lại cung vượt cầu thì giá giảm.',
        worldExpand: '🌍 Mở rộng Địa lý: Vành đai lửa Thái Bình Dương chiếm tới ~90% các trận động đất trên thế giới do sự va chạm của các mảng kiến tạo thạch quyển!'
      },
      tier2: {
        topic: 'Khối 11: Chiến tranh Bảo vệ Tổ quốc trong lịch sử, Kinh tế Khu vực (ASEAN, EU) & Lạm phát',
        core: 'Sử: Nghệ thuật quân sự Bạch Đằng (938, 1288), Chi Lăng, Rạch Gầm - Xoài Mút, Quang Trung đại phá quân Thanh (1789). Địa: ASEAN năng động với hơn 680 triệu dân. GDKT: Kiểm soát Lạm phát, Thất nghiệp & Quyền công dân.',
        example: 'Ngô Quyền lợi dụng thủy triều sông Bạch Đằng năm 938 kết thúc hơn 1.000 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ lâu dài.',
        worldExpand: '🌍 Mở rộng Tài chính: Nếu lạm phát 4%/năm mà bạn cất tiền mặt không sinh lời, sau 18 năm sức mua thực tế của số tiền đó giảm đi một nửa!'
      },
      tier3: {
        topic: 'Khối 12: Lịch sử Việt Nam Hiện đại (1945–nay), Địa lý Các Vùng Kinh tế & Pháp luật - Hội nhập',
        core: 'Sử: Cách mạng Tháng Tám 1945, Điện Biên Phủ 1954, Đại thắng Mùa Xuân 1975, Công cuộc Đổi mới 1986 & Ngoại giao đa phương. Địa: Kinh tế biển đảo (Hoàng Sa, Trường Sa) & Chuyển dịch cơ cấu xanh.',
        example: 'Việt Nam có đường bờ biển dài hơn 3.260 km và vùng đặc quyền kinh tế biển rộng khoảng 1 triệu km² giàu tiềm năng hàng hải, năng lượng gió ngoài khơi.',
        worldExpand: '🌍 Mở rộng Pháp luật: Hiến pháp là đạo luật gốc có hiệu lực pháp lý cao nhất; nắm vững Luật An ninh mạng & Luật Giao thông là hành trang công dân tuổi 18.'
      },
      tier4: {
        topic: 'Bách khoa Xã hội: Kỳ quan Lãi Kép, Con đường Tơ lụa Mới & Phát triển Bền vững Net-Zero',
        core: 'Albert Einstein từng gọi Lãi kép A = P(1 + r)ⁿ là "kỳ quan thứ 8 của thế giới". Thế kỷ 21 chứng kiến cuộc chuyển dịch toàn cầu sang Kinh tế Tuần hoàn và cam kết trung hòa carbon (Net-Zero 2050).',
        example: 'Theo "Quy tắc 72" trong tài chính: Lấy 72 chia cho lãi suất %/năm sẽ ra số năm tiền đầu tư của bạn tự nhân đôi (ví dụ lãi 8%/năm → chỉ sau 72/8 = 9 năm vốn tăng gấp đôi!).',
        worldExpand: '🌌 Góc nhìn Toàn cầu: Hiểu kết nối liên ngành Lịch sử - Địa chính trị - Kinh tế giúp bạn đọc hiểu mọi biến động giá vàng, năng lượng và chuỗi cung ứng chip thế giới!'
      }
    },
    flashcards: [
      { front: 'Chiến thắng Bạch Đằng năm 938 của Ngô Quyền mang ý nghĩa lịch sử trọng đại gì?', back: 'Chấm dứt hơn 1.000 năm Bắc thuộc, mở ra thời kỳ độc lập tự chủ lâu dài cho dân tộc Việt Nam.' },
      { front: '"Quy tắc 72" trong tài chính cá nhân dùng để tính nhanh điều gì?', back: 'Số năm để khoản tiết kiệm/đầu tư tăng GẤP ĐÔI theo lãi kép: Số năm ≈ 72 / (lãi suất %/năm).' },
      { front: 'Hiện tượng El Niño ảnh hưởng tới thời tiết khu vực Đông Nam Á & Việt Nam như thế nào?', back: 'Thường gây nắng nóng kỷ lục, lượng mưa thiếu hụt, hạn hán và xâm nhập mặn nghiêm trọng hơn bình thường.' },
      { front: 'Văn bản pháp luật nào có hiệu lực pháp lý tối cao trong hệ thống pháp luật Việt Nam?', back: 'Hiến pháp nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.' }
    ],
    quizzes: [
      { tier: 1, q: '[Lớp 10] Cổ vật tiêu biểu nhất kết tinh đỉnh cao kỹ thuật đúc đồng và văn hóa cư dân Văn Lang - Âu Lạc là:', opts: ['Trống đồng Đông Sơn (Ngọc Lũ)', 'Tháp Eiffel', 'La bàn từ tính thời Tống', 'Máy hơi nước James Watt'], ans: 0, explain: 'Trống đồng Đông Sơn với ngôi sao mặt trời ở tâm và hình chim Lạc là biểu tượng rực rỡ của nền văn minh sông Hồng.' },
      { tier: 2, q: '[Lớp 11] Trong kinh tế học, hiện tượng mức giá chung của hàng hóa và dịch vụ tăng liên tục theo thời gian làm đồng tiền mất giá gọi là:', opts: ['Lạm phát (Inflation)', 'Giảm phát', 'Cân bằng ngân sách', 'Tỷ giá cố định'], ans: 0, explain: 'Lạm phát đo tốc độ tăng mức giá chung; lạm phát vừa phải kích thích kinh tế, nhưng phi mã sẽ làm xói mòn thu nhập thực tế.' },
      { tier: 3, q: '[Lớp 12] Công cuộc Đổi mới toàn diện đất nước đưa Việt Nam hội nhập và phát triển mạnh mẽ được khởi xướng tại Đại hội VI vào năm nào?', opts: ['Năm 1976', 'Năm 1986', 'Năm 1995', 'Năm 2007'], ans: 1, explain: 'Tháng 12/1986, công cuộc Đổi mới chuyển nền kinh tế sang cơ chế thị trường định hướng XHCN, mở rộng hội nhập quốc tế.' },
      { tier: 4, q: '[Mở rộng] Theo "Quy tắc 72" của lãi kép, nếu một khoản tiết kiệm hưởng lãi kép 9%/năm thì mất khoảng bao nhiêu năm để số tiền TỰ NHÂN ĐÔI?', opts: ['4 năm', '8 năm', '12 năm', '18 năm'], ans: 1, explain: 'Áp dụng Quy tắc 72: 72 / 9 = 8 năm! Và sau 16 năm khoản tiền sẽ nhân 4 lần mà chưa cần gửi thêm vốn!' }
    ]
  },

  'tieng-anh': {
    labTitle: 'Phòng Luyện Phát Âm Bản Ngữ (TTS) & Ghép Thành Ngữ Quốc Tế',
    lessons: {
      tier1: {
        topic: 'English 10: Family Life, Environment (Green Living), Passive Voice & Relative Clauses',
        core: 'Nắm chắc Mệnh đề quan hệ (who, whom, which, that, whose) và Câu bị động (be + V3/ed). Mở rộng vốn từ vựng chủ đề Bảo vệ môi trường (Carbon footprint, Sustainable, Eco-friendly).',
        example: '"The floating campus WHICH we are exploring is powered by clean solar energy."',
        worldExpand: '🌍 Global Culture: Tiếng Anh là ngôn ngữ chung (Lingua Franca) của hơn 1,5 tỷ người và hơn 80% tài liệu nghiên cứu khoa học - công nghệ trên Internet!'
      },
      tier2: {
        topic: 'English 11: Generation Gap, ASEAN, Global Warming, Perfect Participles & Cleft Sentences',
        core: 'Câu chẻ nhấn mạnh (It is/was ... that ...), Danh động từ hoàn thành (Having + V3/ed) diễn tả hành động xảy ra trước: "Having finished the experiment, the students saw a double rainbow."',
        example: 'Collocations học thuật ăn điểm cao: "Bridge the generation gap", "Raise public awareness", "Preserve cultural heritage".',
        worldExpand: '🌍 Global Idiom: "Every cloud has a silver lining" (Trong cái rủi có cái may — sau mỗi đám mây đen đều có viền nắng bạc!).'
      },
      tier3: {
        topic: 'English 12: Lifelong Learning, AI & Future Jobs, Inversion (Đảo ngữ) & Subjunctive',
        core: 'Đảo ngữ nâng cao tạo sắc thái học thuật mạnh mẽ: "Not only does AI transform education, but it also personalizes learning." Ôn luyện chiến thuật Đọc hiểu suy luận (Inference) cho kỳ thi THPT & IELTS.',
        example: '"Had it not been for the rain, the double rainbow would not have appeared." (Đảo ngữ câu điều kiện loại 3).',
        worldExpand: '🌍 Academic Tip: Phương pháp Shadowing (nghe và nhại lại đồng thời theo ngữ điệu người bản xứ 10 phút/ngày) cải thiện phản xạ Speaking & Listening nhanh gấp 3 lần học vẹt từ đơn lẻ!'
      },
      tier4: {
        topic: 'Global English & World Horizons: IELTS/SAT Academic Vocabulary, Latin Roots & Cross-Cultural Etiquette',
        core: 'Học gốc từ Hy Lạp - Latin giúp đoán nghĩa hàng nghìn từ học thuật: "Bio-" (sự sống), "Geo-" (Trái Đất), "Chron-" (thời gian → Chronology, Synchronize), "Poly-" (nhiều → Polygon, Polyglot).',
        example: 'Một "Polyglot" là người thông thạo nhiều ngôn ngữ; "Ephemeral" chỉ vẻ đẹp thoáng qua như cầu vồng sau cơn mưa!',
        worldExpand: '🌌 Cánh cửa Thế giới: Sở hữu ngoại ngữ vững giúp bạn tiếp cận trực tiếp các khóa học miễn phí từ MIT, Harvard, Stanford (edX, Coursera) ngay từ khi còn ngồi trên ghế THPT!'
      }
    },
    flashcards: [
      { front: 'Idiom: "Every cloud has a silver lining" nghĩa là gì?', back: 'Trong cái rủi có cái may / Sau cơn mưa trời lại sáng (luôn có tia hy vọng tích cực sau khó khăn).' },
      { front: 'Cấu trúc Đảo ngữ với "Not only ... but also ..."?', back: 'Not only + Trợ động từ + S + V, but S + also + V. (VD: Not only did she win Xu, she also earned 10 Stars).' },
      { front: 'Academic Collocation: "Carbon footprint" là gì?', back: 'Dấu chân carbon — tổng lượng khí nhà kính phát thải do hoạt động của một cá nhân hay tổ chức.' },
      { front: 'Gốc từ "Chron-" (như Chronology, Synchronize, Chronic) mang nghĩa gốc là gì?', back: 'Thời gian (Time) — bắt nguồn từ tiếng Hy Lạp cổ "khronos".' }
    ],
    quizzes: [
      { tier: 1, q: '[Grade 10] Reducing single-use plastic is an effective way to lower our carbon _______.', opts: ['footprint', 'handprint', 'headache', 'landmark'], ans: 0, explain: '"Carbon footprint" (dấu chân carbon) là cụm từ cố định (collocation) chỉ lượng khí thải nhà kính tạo ra.' },
      { tier: 2, q: '[Grade 11] _______ all the daily quests on the island, Minh unlocked the Golden Star badge.', opts: ['Having completed', 'Complete', 'To completing', 'Completed by'], ans: 0, explain: '"Having + V3/ed" (Perfect Participle) nhấn mạnh hành động đã hoàn tất trước một hành động khác trong quá khứ.' },
      { tier: 3, q: '[Grade 12] Not only _______ English open doors to global universities, but it also broadens our worldview.', opts: ['do', 'does', 'is', 'has'], ans: 1, explain: 'Khi "Not only" đứng đầu câu, mệnh đề đầu phải ĐẢO NGỮ: với chủ ngữ số ít "English" và động từ thường "open", ta mượn trợ động từ "does".' },
      { tier: 4, q: '[Expanded] What does the English idiom "Once in a blue moon" mean?', opts: ['Very rarely (Hiếm khi xảy ra)', 'Every single night', 'Under heavy rain', 'On another planet'], ans: 0, explain: '"Blue moon" là trăng tròn thứ hai xuất hiện trong cùng một tháng dương lịch (khoảng 2–3 năm mới có 1 lần), nên "once in a blue moon" nghĩa là rất hiếm khi!' }
    ]
  },

  'huong-nghiep': {
    labTitle: 'Trắc Nghiệm Mật Mã Nghề Nghiệp Holland (RIASEC)',
    lessons: {
      tier1: {
        topic: 'Hướng nghiệp Lớp 10: Thấu hiểu Bản thân & Chiến lược Chọn Tổ hợp Môn THPT',
        core: 'Tam giác vàng chọn hướng đi tuổi 15–16: (1) Đam mê - Sở thích (Tôi thích làm gì?) ∩ (2) Năng lực sở trường (Tôi làm tốt gì?) ∩ (3) Nhu cầu xã hội tương lai (Thế giới cần gì?).',
        example: 'Yêu thích Toán - Lý - Tin mở rộng sang Kỹ thuật Phần mềm, Bán dẫn, Tự động hóa; mạnh Văn - Anh - GDKT thuận lợi cho Truyền thông, Luật, Kinh doanh quốc tế.',
        worldExpand: '🌍 Mở rộng: Mô hình Ikigai của Nhật Bản khuyên con người tìm điểm giao thoa giữa Đam mê, Sứ mệnh, Chuyên môn và Giá trị kinh tế bền vững.'
      },
      tier2: {
        topic: 'Hướng nghiệp Lớp 11: Khám phá 6 Nhóm Tính cách Holland & Rèn Kỹ năng Thế kỷ 21',
        core: 'Lý thuyết John Holland chia thiên hướng nghề nghiệp thành 6 nhóm RIASEC: Thực tế (R), Nghiên cứu (I), Nghệ thuật (A), Xã hội (S), Quản lý - Kinh doanh (E) và Nghiệp vụ (C).',
        example: 'Một kỹ sư thiết kế game 3D như dự án Đảo Bay này là sự kết hợp tuyệt đẹp giữa nhóm I (Nghiên cứu lập trình) + A (Nghệ thuật thẩm mỹ)!',
        worldExpand: '🌍 Bộ kỹ năng 4C thế kỷ 21: Tư duy phản biện (Critical Thinking), Sáng tạo (Creativity), Giao tiếp (Communication) và Hợp tác (Collaboration).'
      },
      tier3: {
        topic: 'Hướng nghiệp Lớp 12: Bản đồ Ngành học Đại học, Phương thức Tuyển sinh & Hồ sơ Cá nhân',
        core: 'Tìm hiểu sâu chương trình đào tạo thực tế (khác với tên ngành hào nhoáng!), cơ hội thực tập, chuẩn đầu ra ngoại ngữ và đa dạng hóa lộ trình (Thi Tốt nghiệp THPT, Đánh giá năng lực, Đánh giá tư duy, Học nghề chất lượng cao).',
        example: 'Trước khi chọn ngành, hãy đọc "Khung chương trình 4 năm Đại học" trên website trường để biết chính xác mình sẽ học những môn chuyên ngành nào.',
        worldExpand: '🌍 Chiến lược bền vững: Tinh thần Học tập suốt đời (Lifelong Learning) quan trọng hơn bất kỳ tấm bằng đơn lẻ nào vì 50% kỹ năng công nghệ thay đổi sau mỗi 5 năm!'
      },
      tier4: {
        topic: 'Xu hướng Nghề nghiệp Toàn cầu 2026–2035: Kỷ nguyên AI, Chip Bán dẫn, Y sinh & Kinh tế Xanh',
        core: 'Các lĩnh vực tăng trưởng bùng nổ thập kỷ tới: Kỹ sư AI & Dữ liệu, Thiết kế Vi mạch Bán dẫn (IC Design), Năng lượng Tái tạo & Tín chỉ Carbon, Công nghệ Y sinh - Sức khỏe tinh thần, Sáng tạo Nội dung Số 3D/XR.',
        example: 'AI không lấy đi công việc của con người — chính những người biết sử dụng AI thành thạo sẽ thay thế những người từ chối học công cụ mới!',
        worldExpand: '🌌 Tư duy Công dân Toàn cầu: Làm việc từ xa xuyên biên giới (Remote Global Teams) cho phép kỹ sư, nhà thiết kế tại Việt Nam tham gia dự án toàn thế giới.'
      }
    },
    flashcards: [
      { front: '6 chữ cái RIASEC trong mô hình hướng nghiệp Holland đại diện cho 6 nhóm nào?', back: 'R: Kỹ thuật/Thực tế • I: Nghiên cứu • A: Nghệ thuật • S: Xã hội • E: Quản lý/Kinh doanh • C: Nghiệp vụ/Quy trình.' },
      { front: 'Khái niệm "Ikigai" của Nhật Bản trong định hướng cuộc sống là gì?', back: 'Điểm giao thoa hài hòa giữa 4 vòng tròn: Việc bạn yêu thích, Việc bạn giỏi, Việc thế giới cần và Việc mang lại thu nhập.' },
      { front: 'Bộ kỹ năng "4C" cốt lõi của thế kỷ 21 gồm những gì?', back: 'Critical Thinking (Phản biện), Creativity (Sáng tạo), Communication (Giao tiếp), Collaboration (Hợp tác).' },
      { front: 'Cách tốt nhất để kiểm tra xem mình có thực sự hợp với một ngành Đại học hay không?', back: 'Xem danh mục môn học chi tiết của ngành đó, trò chuyện với anh chị trong ngành và làm thử một dự án nhỏ liên quan.' }
    ],
    quizzes: [
      { tier: 1, q: '[Lớp 10] Khi chọn tổ hợp môn học ở đầu cấp THPT, cách tiếp cận nào khoa học và hiệu quả nhất?', opts: ['Đối chiếu năng lực - sở thích bản thân với nhóm ngành dự kiến theo đuổi', 'Chọn ngẫu nhiên không cần xem môn chuyên đề', 'Chỉ chọn theo bạn thân dù trái ngược sở trường', 'Bỏ qua hoàn toàn các môn ngoại ngữ và tin học'], ans: 0, explain: 'Tổ hợp môn lựa chọn gắn bó suốt 3 năm THPT và quyết định nền tảng xét tuyển Đại học/nghề nghiệp sau này.' },
      { tier: 2, q: '[Lớp 11] Trong trắc nghiệm Holland, học sinh thích tìm tòi nguyên lý khoa học, giải toán khó, lập trình và làm thí nghiệm nổi trội ở nhóm nào?', opts: ['Nhóm I — Investigative (Nghiên cứu)', 'Nhóm C — Conventional (Văn phòng quy trình)', 'Nhóm E — Enterprising (Bán hàng)', 'Không thuộc nhóm nào'], ans: 0, explain: 'Nhóm Investigative (Nghiên cứu) yêu thích quan sát, phân tích dữ liệu, giải quyết các bài toán khoa học - công nghệ.' },
      { tier: 3, q: '[Lớp 12] Hành động nào giúp học sinh Lớp 12 tránh "vỡ mộng" vì hiểu sai tên ngành Đại học trước khi đăng ký nguyện vọng?', opts: ['Tìm đọc khung chương trình đào tạo chi tiết các môn học 4 năm và chuẩn đầu ra của ngành đó', 'Chỉ nghe tên ngành thấy hay là đặt nguyện vọng 1', 'Đợi vào học năm 3 mới xem ngành đó dạy gì', 'Không cần tìm hiểu nhu cầu tuyển dụng'], ans: 0, explain: 'Đọc khung chương trình đào tạo giúp biết rõ tỷ lệ Toán, Lập trình, Kinh tế hay Thực hành thực tế của ngành.' },
      { tier: 4, q: '[Mở rộng] Nhóm ngành công nghệ mũi nhọn nào chuyên thiết kế chip xử lý cho điện thoại, máy tính và trung tâm dữ liệu AI?', opts: ['Thiết kế Vi mạch Bán dẫn (Semiconductor / IC Design)', 'Khai thác than truyền thống', 'In ấn thủ công', 'Đánh máy văn phòng'], ans: 0, explain: 'Công nghiệp Vi mạch Bán dẫn là "trái tim" của kỷ nguyên số và đang là ngành chiến lược thu hút nhân lực chất lượng cao tại Việt Nam và thế giới.' }
    ]
  },

  'dau-truong': {
    labTitle: 'Đấu Trường Leo Tháp Olympia Liên Môn Tính Giờ',
    lessons: {
      tier1: {
        topic: 'Chiến thuật Đấu trường Khối 10: Tư duy Loại trừ & Phản xạ Liên môn',
        core: 'Trong các cuộc thi tốc độ kiểu "Khởi động & Vượt chướng ngại vật", hãy gạch ngay các phương án mâu thuẫn đơn vị/niên đại và nắm chắc từ khóa cốt lõi của câu hỏi.',
        example: 'Thấy từ khóa "bào quan quang hợp" → nghĩ ngay Lục lạp; thấy "1954" → Điện Biên Phủ & Hiệp định Genève.',
        worldExpand: '🌍 Tinh thần Olympia: Kiến thức không nằm rời rạc ở từng ngăn kéo — một hiện tượng cầu vồng vừa là Quang học Vật lý, vừa là Tỉ số lượng giác Toán, vừa là thi hứng Văn chương!'
      },
      tier2: {
        topic: 'Chiến thuật Đấu trường Khối 11: Suy luận Bậc hai & Kết nối Nguyên nhân - Hệ quả',
        core: 'Các câu hỏi phân loại cao luôn hỏi "VÌ SAO" hoặc "BẢN CHẤT". Hãy luyện thói quen đặt câu hỏi truy ngược 5 lần (5 Whys) để nhớ kiến thức lâu gấp 5 lần học thuộc lòng.',
        example: 'Không chỉ nhớ công thức lãi kép, mà hiểu vì sao tiền lãi của kỳ trước cộng gộp vào gốc tạo ra hàm mũ tăng trưởng aˣ.',
        worldExpand: '🌍 Kỷ lục Não bộ: Bộ não con người có khoảng 86 tỷ tế bào nơ-ron với hàng trăm nghìn tỷ khớp nối synapse — càng kết nối liên môn, mạng lưới trí nhớ càng bền vững!'
      },
      tier3: {
        topic: 'Chiến thuật Đấu trường Khối 12: Tâm lý Phòng thi & Quản trị Thời gian Vàng',
        core: 'Quy tắc 2 lượt làm bài thi trắc nghiệm: Lượt 1 giải gọn toàn bộ câu nhận biết - thông hiểu chắc chắn 100% điểm nền; Lượt 2 phân bổ thời gian tối đa cho nhóm câu vận dụng cao, tuyệt đối không sa lầy quá 4 phút ở 1 câu đơn lẻ.',
        example: 'Kiểm tra đặc biệt (thử giá trị biên x = 0, x = 1, kiểm tra thứ nguyên đơn vị) giúp phát hiện lỗi tính nhầm trong tích tắc!',
        worldExpand: '🌍 Khoa học Tâm lý Thi cử: Hít thở hộp 4-4-4-4 (hít 4s - giữ 4s - thở 4s - nghỉ 4s) kích hoạt hệ thần kinh đối giao cảm giúp tim đập bình tĩnh và trí óc sáng suốt ngay lập tức.'
      },
      tier4: {
        topic: 'Đỉnh Olympia Bách Khoa Toàn Thư: Những Kỷ lục & Khám phá Kỳ thú của Nhân loại',
        core: 'Tổng hợp tinh hoa Tự nhiên - Vũ trụ - Văn minh - Phát minh: Từ Kim tự tháp Giza, Thư viện Alexandria, Định luật Kepler đến Trạm Vũ trụ Quốc tế ISS bay quanh Trái Đất mỗi 90 phút!',
        example: 'Các phi hành gia trên Trạm ISS nhìn thấy tới 16 lần Mặt Trời mọc và lặn chỉ trong vòng 24 giờ!',
        worldExpand: '🌌 Hãy chuyển sang tab "🔬 Phòng Tương tác" ngay bên cạnh để bước vào thử thách LEO THÁP OLYMPIA TÍNH GIỜ với chuỗi Combo nhân đôi phần thưởng!'
      }
    },
    flashcards: [
      { front: 'Hành tinh nào lớn nhất và hành tinh nào nóng nhất trong Hệ Mặt Trời?', back: 'Lớn nhất: Sao Mộc (Jupiter). Nóng nhất: Sao Kim (Venus ~465°C do hiệu ứng nhà kính khí CO₂ cực dày, nóng hơn cả Sao Thủy!).' },
      { front: 'Nguyên tố hóa học nào phổ biến nhất trong Vũ trụ và nguyên tố nào nhiều nhất trong khí quyển Trái Đất?', back: 'Trong Vũ trụ: Hydro (~75%). Trong khí quyển Trái Đất: Nitơ (N₂ chiếm ~78%, O₂ chiếm ~21%).' },
      { front: 'Kỹ thuật thở hộp "Box Breathing 4-4-4-4" giúp bình tĩnh trước giờ thi thực hiện thế nào?', back: 'Hít vào 4 giây → Giữ hơi 4 giây → Thở ra chậm 4 giây → Nghỉ 4 giây (lặp lại 3–4 chu kỳ).' },
      { front: 'Di sản thiên nhiên thế giới đầu tiên của Việt Nam được UNESCO công nhận (1994) là gì?', back: 'Vịnh Hạ Long (Quảng Ninh).' }
    ],
    quizzes: [
      { tier: 1, q: '[Đấu trường Tầng 1] Khí nào chiếm tỷ lệ thể tích lớn nhất (~78%) trong bầu khí quyển Trái Đất?', opts: ['Khí Oxy (O₂)', 'Khí Nitơ (N₂)', 'Khí Carbonic (CO₂)', 'Khí Argon (Ar)'], ans: 1, explain: 'Không khí khô gồm ~78% Nitơ (N₂), ~21% Oxy (O₂) và ~1% Argon, CO₂ cùng các khí hiếm khác.' },
      { tier: 2, q: '[Đấu trường Tầng 2] Hành tinh nào có nhiệt độ bề mặt trung bình NÓNG NHẤT trong Hệ Mặt Trời?', opts: ['Sao Thủy (gần Mặt Trời nhất)', 'Sao Kim (Venus)', 'Sao Hỏa (Mars)', 'Sao Thổ (Saturn)'], ans: 1, explain: 'Dù Sao Thủy gần Mặt Trời nhất nhưng không có khí quyển giữ nhiệt; Sao Kim có bầu khí quyển CO₂ siêu đặc gây hiệu ứng nhà kính làm bề mặt nóng tới ~465°C!' },
      { tier: 3, q: '[Đấu trường Tầng 3] Kim loại nào dẫn điện tốt nhất trong tất cả các kim loại ở điều kiện thường?', opts: ['Vàng (Au)', 'Đồng (Cu)', 'Bạc (Ag)', 'Nhôm (Al)'], ans: 2, explain: 'Thứ tự dẫn điện giảm dần là: Bạc (Ag) > Đồng (Cu) > Vàng (Au) > Nhôm (Al) > Sắt (Fe). Dây điện dùng Đồng/Nhôm vì kinh tế và nhẹ hơn Bạc.' },
      { tier: 4, q: '[Đấu trường Bách khoa] Đại dương nào có diện tích lớn nhất và chứa rãnh Mariana sâu nhất (~11.000m) trên Trái Đất?', opts: ['Đại Tây Dương', 'Thái Bình Dương', 'Ấn Độ Dương', 'Bắc Băng Dương'], ans: 1, explain: 'Thái Bình Dương rộng hơn 165 triệu km² (lớn hơn tổng diện tích toàn bộ lục địa trên Trái Đất cộng lại!).' }
    ]
  },

  'goc-giao-vien': {
    labTitle: 'Trình Biên Tập Học Liệu Sống & Thống Kê Tiến Độ Toàn Đảo',
    lessons: {
      tier1: {
        topic: 'Sư phạm Số Khối 10: Khơi gợi Tò mò & Cá nhân hóa Nhịp độ Học tập',
        core: 'Chuyển đổi từ "dạy đọc - chép thụ động" sang "học qua khám phá trực quan (Active & Game-based Learning)" giúp học sinh đầu cấp THPT chủ động yêu thích tri thức.',
        example: 'Mỗi tòa nhà trên đảo bay gắn với một biểu tượng 3D trực quan giúp kích hoạt trí nhớ không gian (Spatial Memory — Phương pháp Cung điện Trí nhớ!).',
        worldExpand: '🌍 Khoa học Giáo dục: Tháp học tập Edgar Dale chỉ ra học sinh nhớ lâu vượt trội khi được Tương tác thực hành và Giảng giải lại cho người khác.'
      },
      tier2: {
        topic: 'Sư phạm Số Khối 11: Thiết kế Câu hỏi Đánh giá Năng lực & Phản hồi Tức thì',
        core: 'Một câu hỏi trắc nghiệm tốt không phải để "bẫy" học sinh, mà có các phương án nhiễu phản ánh đúng lỗi sai tư duy phổ biến kèm LỜI GIẢI THÍCH TỨC THÌ ngay khi làm xong.',
        example: 'Tại tab "🔬 Phòng Tương tác" của Góc Giáo viên này, thầy cô hoặc chính bạn có thể tự soạn thêm câu hỏi mới cho bất kỳ tòa nhà và tầng mây nào!',
        worldExpand: '🌍 Phương pháp Spaced Repetition: Ôn lặp lại ngắt quãng sau 1 ngày → 3 ngày → 7 ngày → 21 ngày giúp chuyển kiến thức từ trí nhớ ngắn hạn sang dài hạn.'
      },
      tier3: {
        topic: 'Sư phạm Số Khối 12: Đồng hành Tâm lý Mùa thi & Phân hóa Mục tiêu',
        core: 'Kết hợp dữ liệu thống kê điểm mạnh/yếu từng chuyên đề để học sinh ôn đúng trọng tâm, tiết kiệm thời gian và giữ vững sức khỏe tinh thần trước kỳ thi quan trọng.',
        example: 'Theo dõi chỉ số Thông thạo (Mastery) trên 11 công trình giúp nhận ra môn nào đang cân bằng, môn nào cần bồi đắp thêm.',
        worldExpand: '🌍 Tư duy Tăng trưởng (Growth Mindset — Carol Dweck): Trí thông minh không cố định bẩm sinh; mỗi câu làm sai có đọc lời giải thích là một lần não bộ mọc thêm kết nối mới!'
      },
      tier4: {
        topic: 'Tương lai Giáo dục Mở: Trường Học Trên Mây, AI Gia sư & Học tập Suốt đời',
        core: 'Mô hình lớp học đảo ngược (Flipped Classroom) và không gian 3D Metaverse giáo dục biến người thầy thành Nhà thiết kế trải nghiệm & Người truyền cảm hứng nhân văn mà máy móc không bao giờ thay thế được.',
        example: 'Bạn hãy thử mở tab "🔬 Phòng Tương tác" bên cạnh để tự tạo câu hỏi của riêng lớp mình — câu hỏi sẽ xuất hiện thật ngay trong tòa nhà bạn chọn!',
        worldExpand: '🌌 Triết lý Giáo dục UNESCO: 4 trụ cột học tập thế kỷ 21 — Học để biết, Học để làm, Học để chung sống và Học để tự khẳng định mình.'
      }
    },
    flashcards: [
      { front: '4 trụ cột giáo dục thế kỷ 21 của UNESCO là gì?', back: 'Học để biết • Học để làm • Học để chung sống • Học để tự khẳng định mình.' },
      { front: 'Phương pháp "Active Recall" (Chủ động gợi nhớ) là gì?', back: 'Tự gấp sách lại và đặt câu hỏi/lật Flashcard kiểm tra trí nhớ thay vì chỉ đọc đi đọc lại thụ động.' },
      { front: 'Phương pháp "Cung điện Trí nhớ" (Memory Palace) tận dụng thế mạnh nào của não?', back: 'Trí nhớ không gian 3D: Gắn từng mảng kiến thức vào các địa điểm/công trình trực quan trên một bản đồ quen thuộc!' }
    ],
    quizzes: [
      { tier: 1, q: '[Sư phạm] Phương pháp học tập nào đã được khoa học thần kinh chứng minh hiệu quả ghi nhớ cao nhất?', opts: ['Chủ động gợi nhớ (Active Recall) kết hợp Lặp lại ngắt quãng (Spaced Repetition)', 'Chỉ đọc lướt sách nhiều lần trong đêm trước ngày thi', 'Vừa học vừa lướt mạng xã hội liên tục', 'Học vẹt không cần hiểu bản chất'], ans: 0, explain: 'Active Recall buộc não truy xuất thông tin chủ động, củng cố đường dẫn thần kinh mạnh gấp nhiều lần việc đọc lại thụ động.' },
      { tier: 4, q: '[Tư duy Tăng trưởng] Theo giáo sư tâm lý học Carol Dweck, học sinh có "Tư duy tăng trưởng" (Growth Mindset) nhìn nhận một câu trả lời sai như thế nào?', opts: ['Là tín hiệu chỉ ra điểm cần học thêm để não bộ phát triển mạnh hơn', 'Là bằng chứng mình không có năng khiếu bẩm sinh nên bỏ cuộc', 'Là điều cần giấu giếm không bao giờ xem lại lời giải', 'Không liên quan tới việc học'], ans: 0, explain: 'Mỗi khi phát hiện và sửa một lỗi sai, não bộ tạo ra tín hiệu điện thế ERN thúc đẩy tái cấu trúc synapse thông minh hơn!' }
    ]
  },

  'khu-giai-tri': {
    labTitle: 'Sảnh 8 Game Trí Tuệ (Lv.1–10 • Đấu Online) & Pomodoro',
    lessons: {
      tier1: {
        topic: 'Khoa học Học đường 10: Nhịp Sinh học Giấc ngủ & Vận động Thể chất Tạo BDNF',
        core: 'Khi vận động thể thao (chạy bộ, bóng rổ, leo núi), cơ thể tiết ra protein BDNF (Brain-Derived Neurotrophic Factor) — được ví như "phân bón thần kỳ" giúp tế bào thần kinh vùng Hồi hải mã (trung tâm trí nhớ) sinh trưởng!',
        example: '20 phút vận động ngoài trời sau giờ học giúp khả năng tập trung buổi tối tăng lên rõ rệt.',
        worldExpand: '🌍 Sự thật Não bộ: Trong lúc ngủ sâu (REM & Non-REM), não bộ không nghỉ hẳn mà đang "sao lưu" kiến thức học ban ngày từ bộ nhớ tạm sang vỏ não dài hạn!'
      },
      tier2: {
        topic: 'Khoa học Học đường 11: Kỹ thuật Pomodoro & Trạng thái Dòng chảy (Flow State)',
        core: 'Não người giảm hiệu suất nếu ép ngồi lì 3–4 tiếng liên tục. Chu kỳ Pomodoro (25 phút tập trung tuyệt đối không xao nhãng + 5 phút đứng dậy vươn vai, nhìn xa 20m thư giãn mắt) giữ năng lượng bền bỉ cả ngày.',
        example: 'Quy tắc bảo vệ mắt 20-20-20: Sau 20 phút nhìn màn hình, hãy nhìn ra xa 20 feet (~6m) trong 20 giây.',
        worldExpand: '🌍 Tâm lý học Tích cực: Giáo sư Mihaly Csikszentmihalyi gọi trạng thái đắm chìm say mê khi thử thách vừa tầm năng lực là "Flow State" (Dòng chảy hạnh phúc).'
      },
      tier3: {
        topic: 'Khoa học Học đường 12: Quản trị Căng thẳng Mùa thi, Dinh dưỡng Não bộ & Phục hồi Năng lượng',
        core: 'Não chỉ chiếm ~2% trọng lượng cơ thể nhưng tiêu thụ tới ~20% tổng năng lượng và oxy! Uống đủ nước, bổ sung Omega-3, các loại hạt, trái cây tươi và tránh thức trắng đêm trước ngày thi.',
        example: 'Mất nước nhẹ chỉ 2% cơ thể đã làm giảm 15–20% tốc độ xử lý thông tin và trí nhớ làm việc (Working Memory).',
        worldExpand: '🌍 Nghệ thuật Cân bằng: Một vận động viên marathon không bao giờ chạy nước rút 100% sức từ km đầu tiên — ôn thi cuối cấp cũng cần nhịp học - nghỉ khoa học!'
      },
      tier4: {
        topic: 'Khoa học Mở rộng: Cờ vua, Âm nhạc, Thiền Chánh niệm & Thần kinh Khả biến (Neuroplasticity)',
        core: 'Tính khả biến thần kinh (Neuroplasticity) khẳng định não bộ con người có khả năng tự thay đổi cấu trúc suốt cả cuộc đời thông qua trò chơi trí tuệ, thể thao, âm nhạc và trải nghiệm mới.',
        example: 'Hãy mở ngay tab "🔬 Phòng Tương tác" để bấm chạy Đồng hồ Pomodoro hoặc chơi ván Lật thẻ Trí nhớ Bách khoa hồi 100% Năng lượng!',
        worldExpand: '🌌 Bí quyết các nhà vô địch trí nhớ: Kết hợp vận động thể chất đều đặn + giấc ngủ đủ 7–8 tiếng + trò chơi rèn trí nhớ trực quan.'
      }
    },
    flashcards: [
      { front: 'Não bộ chiếm ~2% khối lượng cơ thể nhưng tiêu thụ bao nhiêu % năng lượng toàn cơ thể?', back: 'Khoảng 20% tổng năng lượng và lượng oxy của cơ thể!' },
      { front: 'Quy tắc 20-20-20 bảo vệ mắt khi học trên máy tính là gì?', back: 'Mỗi 20 phút làm việc, nhìn ra xa khoảng 20 feet (~6 mét) trong ít nhất 20 giây.' },
      { front: 'Chu kỳ học tập Pomodoro tiêu chuẩn gồm bao nhiêu phút?', back: '25 phút tập trung sâu 100% + 5 phút nghỉ giải lao vận động nhẹ (sau 4 phiên nghỉ dài 15–20 phút).' }
    ],
    quizzes: [
      { tier: 1, q: '[Khoa học Sức khỏe] Hoạt động nào diễn ra trong giấc ngủ sâu giúp việc thức trắng đêm học bài trở nên phản tác dụng?', opts: ['Não bộ củng cố, sắp xếp và chuyển kiến thức vừa học sang trí nhớ dài hạn', 'Não xóa sạch mọi dữ liệu cũ', 'Tim ngừng bơm máu lên não', 'Thị lực tăng gấp đôi khi thiếu ngủ'], ans: 0, explain: 'Ngủ đủ giấc sau khi học giúp vùng Hồi hải mã (Hippocampus) phát lại và lưu trữ bền vững ký ức lên vỏ não.' },
      { tier: 2, q: '[Phương pháp Học] Theo kỹ thuật Pomodoro chuẩn, một phiên tập trung sâu kéo dài bao lâu trước khi nghỉ ngắn 5 phút?', opts: ['25 phút', '180 phút liên tục không nghỉ', '3 phút', '8 tiếng'], ans: 0, explain: '25 phút là khoảng thời gian tối ưu để duy trì sự tập trung cao độ mà không gây quá tải nhận thức.' }
    ]
  },

  'cua-hang': {
    labTitle: 'Hiệu Sách Bến Cảng & Tủ Cẩm Nang Bí Kíp Bách Khoa',
    lessons: {
      tier1: {
        topic: 'Văn hóa Đọc & Quản lý Nguồn lực Học tập',
        core: 'Đầu tư thông minh nhất là đầu tư vào Tri thức. Tại Cửa hàng Bến cảng, Xu và Sao bạn kiếm được từ các thử thách học thuật dùng để mở khóa các "Cẩm nang Bí kíp" đọc được ngay và phụ kiện nâng cấp hiệu suất.',
        example: 'Mỗi cuốn sách hay là một cuộc trò chuyện xuyên thời gian với những bộ óc vĩ đại nhất nhân loại.',
        worldExpand: '🌍 Kỹ thuật Đọc SQ3R: Survey (Đọc lướt mục lục) → Question (Đặt câu hỏi) → Read (Đọc sâu) → Recite (Tóm tắt bằng lời của mình) → Review (Ôn tập).'
      },
      tier2: {
        topic: 'Sơ đồ Tư duy (Mindmap) & Ghi chép Cornell của Sinh viên Top Đại học Thế giới',
        core: 'Phương pháp ghi chép Cornell chia trang vở làm 3 phần: Cột từ khóa/câu hỏi bên trái (30%), Cột nội dung chính bên phải (70%) và Ô tóm tắt 3 dòng ở cuối trang.',
        example: 'Chỉ cần che cột phải và nhìn cột câu hỏi bên trái để tự trả lời — bạn đã biến cuốn vở thành bộ Flashcard hoàn hảo!',
        worldExpand: '🌍 Mở ngay tab "🔬 Phòng Tương tác (Hiệu sách & Vật phẩm)" để đổi Xu lấy phụ kiện và mở đọc trọn vẹn các Cẩm nang Bí kíp THPT!'
      },
      tier3: {
        topic: 'Xây dựng Thư viện Cá nhân ("Second Brain" — Bộ não Thứ hai)',
        core: 'Tổ chức kiến thức theo dự án và liên kết chéo giữa các môn học giúp bạn tra cứu lại mọi công thức, dẫn chứng văn học, từ vựng tiếng Anh chỉ trong vài giây.',
        example: 'Ghi chép bằng sơ đồ, biểu tượng màu sắc kích hoạt đồng thời cả bán cầu não trái (logic) và bán cầu não phải (hình ảnh).',
        worldExpand: '🌍 Kỹ thuật Feynman (của nhà vật lý Nobel Richard Feynman): Nếu bạn có thể giải thích một khái niệm phức tạp thật đơn giản cho một em học sinh lớp 6 hiểu được, tức là bạn đã thực sự làm chủ nó!'
      },
      tier4: {
        topic: 'Kho Tàng Tri Thức Nhân Loại: Từ Thư viện Cổ Alexandria đến Tri thức Mở Toàn cầu',
        core: 'Ngày nay một học sinh ngồi trước màn hình có quyền truy cập kho tri thức lớn hơn cả các bậc đế vương thời cổ đại. Điều tạo nên khác biệt là Sự tò mò và Kỷ luật tự học mỗi ngày.',
        example: 'Bấm sang tab "🔬 Hiệu sách & Vật phẩm" bên cạnh để sắm Cẩm nang & Vật phẩm trên Bến cảng nhé!',
        worldExpand: '🌌 Danh ngôn Benjamin Franklin: "Đầu tư vào tri thức luôn mang lại khoản lãi suất cao nhất!"'
      }
    },
    flashcards: [
      { front: 'Kỹ thuật học tập Feynman gồm 4 bước cốt lõi nào?', back: '1. Chọn khái niệm → 2. Giảng giải lại thật đơn giản như dạy cho người mới → 3. Phát hiện chỗ còn vấp để đọc lại nguồn → 4. Đơn giản hóa & lấy ví dụ thực tế.' },
      { front: '3 vùng trên một trang giấy ghi chép theo phương pháp Cornell là gì?', back: 'Cột Từ khóa/Câu hỏi (trái) • Cột Ghi chép chi tiết (phải) • Khung Tóm tắt cốt lõi (dưới cùng).' }
    ],
    quizzes: [
      { tier: 1, q: '[Phương pháp Tự học] Theo Kỹ thuật Feynman, dấu hiệu rõ nhất chứng tỏ bạn đã thực sự hiểu sâu một kiến thức khó là gì?', opts: ['Bạn diễn đạt và lấy ví dụ giải thích lại thật đơn giản, dễ hiểu cho người khác', 'Bạn chép nguyên văn định nghĩa dài mà không hiểu nghĩa các từ', 'Bạn chỉ nhớ số trang sách chứa bài đó', 'Bạn tránh không bao giờ nhắc tới khái niệm đó'], ans: 0, explain: 'Richard Feynman chỉ ra rằng thuật ngữ phức tạp thường che giấu sự chưa hiểu rõ; giải thích càng giản dị, tư duy càng sáng rõ!' }
    ]
  }
};

export const HARBOR_EBOOKS = [
  {
    id: 'eb1',
    title: 'Sổ Tay Công Thức Vàng Toán - Lý - Hóa',
    price: 600,
    icon: '📗',
    desc: 'Tổng hợp tinh gọn công thức & mẹo kiểm tra nhanh kết quả KHTN',
    content: `
      <h4>📐 Toán học Cốt lõi</h4>
      <ul>
        <li><strong>Đỉnh Parabol:</strong> I(-b/2a; -Δ/4a) • <strong>Đạo hàm mũ - loga:</strong> (eᵘ)' = u'·eᵘ; (ln u)' = u'/u.</li>
        <li><strong>Thể tích khối chóp:</strong> V = (1/3)·S_đáy·h • <strong>Khối lăng trụ:</strong> V = S_đáy·h • <strong>Khối cầu:</strong> V = (4/3)πR³.</li>
      </ul>
      <h4>⚡ Vật lý & Hóa học Nhớ nhanh</h4>
      <ul>
        <li><strong>Bảo toàn năng lượng & Hạt nhân:</strong> W = Wđ + Wt; E = mc²; Chu kỳ con lắc đơn T = 2π√(l/g).</li>
        <li><strong>Số mol chuẩn (đkc 25°C, 1 bar):</strong> n = V / 24,79 • <strong>pH:</strong> pH = -log[H⁺].</li>
      </ul>
    `
  },
  {
    id: 'eb2',
    title: 'Bí Kíp Siêu Trí Nhớ & Chiến Thuật Phòng Thi',
    price: 550,
    icon: '📙',
    desc: 'Active Recall, Feynman, Cornell & quản lý thời gian thi THPT',
    content: `
      <h4>🧠 3 Tuyệt chiêu Ghi nhớ Khoa học</h4>
      <ul>
        <li><strong>Active Recall:</strong> Đọc xong 1 trang hãy gấp sách lại, tự tóm tắt 3 ý chính bằng lời của mình.</li>
        <li><strong>Spaced Repetition:</strong> Ôn lại sau 1 ngày → 3 ngày → 7 ngày → 21 ngày để khóa chặt trí nhớ dài hạn.</li>
        <li><strong>Chiến thuật 2 vòng làm đề:</strong> Vòng 1 giải nhanh câu chắc chắn ăn trọn điểm nền; Vòng 2 dồn trí lực xử lý câu phân loại cao, luôn dành 5 phút cuối rà soát tô đáp án!</li>
      </ul>
    `
  },
  {
    id: 'eb3',
    title: 'Bản Đồ Bách Khoa Thế Giới & 15 Idioms Đắt Giá',
    price: 700,
    icon: '📘',
    desc: 'Kiến thức văn minh nhân loại, tài chính cá nhân & thành ngữ Tiếng Anh',
    content: `
      <h4>🌍 Idioms Học thuật & Giao tiếp Quốc tế</h4>
      <ul>
        <li><em>Every cloud has a silver lining:</em> Sau cơn mưa trời lại sáng.</li>
        <li><em>Hit the books:</em> Học tập chăm chỉ • <em>Think outside the box:</em> Tư duy đột phá sáng tạo.</li>
        <li><em>Burn the midnight oil:</em> Thức khuya miệt mài nghiên cứu.</li>
      </ul>
      <h4>💰 Quy tắc Tài chính Tuổi Học Trò</h4>
      <ul>
        <li><strong>Quy tắc 50/30/20:</strong> 50% Nhu cầu thiết yếu • 30% Trải nghiệm & Học tập mở rộng • 20% Tiết kiệm tích lũy.</li>
      </ul>
    `
  }
];

