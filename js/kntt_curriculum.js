// Mục lục Chương & Bài chuẩn Bộ SGK "Kết nối tri thức với cuộc sống" (Lớp 10 - 11 - 12) + Tầng 4 Mở rộng
// Hỗ trợ tách riêng từng môn độc lập & đủ 3 dạng câu hỏi chuẩn thi THPT mới: 'mcq' | 'tf' | 'short'

export const BUILDING_SUBJECT_MAP = {
  'ly-hoa-sinh': ['vat-li', 'hoa-hoc', 'sinh-hoc'],
  'su-dia-gdkt': ['lich-su', 'dia-li', 'gdkt-pl'],
  'van-hoc': ['ngu-van', 'nghe-thuat'],
  'toan-hoc': ['toan-dai', 'toan-hinh'],
  'tin-hoc': ['tin-cs', 'tin-ict'],
  'tieng-anh': ['tieng-anh-gs'],
  'huong-nghiep': ['hdtn-hn', 'cong-nghe']
};

export const KNTT_SUBJECTS = {
  // ===========================================================================
  // KHU KHOA HỌC TỰ NHIÊN (TÁCH RIÊNG 3 MÔN: VẬT LÍ | HÓA HỌC | SINH HỌC)
  // ===========================================================================
  'vat-li': {
    id: 'vat-li',
    name: 'Môn Vật lí',
    shortName: 'Vật lí',
    icon: '⚡',
    color: '#0284c7',
    bg: '#e0f2fe',
    bookName: 'SGK Vật lí — Kết nối tri thức với cuộc sống',
    labMode: 'vat-li',
    labName: 'Phòng Thí nghiệm Vật lí (Dao động, Quang học & Con lắc)',
    grades: {
      1: [
        {
          id: 'vl10-c2',
          title: 'Chương II: Động học',
          lessons: [
            { id: 'vl10-b4', title: 'Bài 4: Độ dịch chuyển và quãng đường đi được', keyPoint: 'Độ dịch chuyển là đại lượng vectơ nối vị trí đầu tới vị trí cuối; quãng đường là đại lượng vô hướng không âm.' },
            { id: 'vl10-b5', title: 'Bài 5: Tốc độ và vận tốc', keyPoint: 'Tốc độ trung bình v = s/t; vận tốc trung bình là đại lượng vectơ v⃗ = d⃗/Δt.' },
            { id: 'vl10-b8', title: 'Bài 8: Chuyển động biến đổi. Gia tốc', keyPoint: 'Gia tốc a = Δv/Δt đặc trưng cho độ nhanh chậm của sự biến thiên vận tốc (đơn vị m/s²).' },
            { id: 'vl10-b10', title: 'Bài 10: Sự rơi tự do', keyPoint: 'Sự rơi tự do là chuyển động thẳng nhanh dần đều không vận tốc đầu với gia tốc g ≈ 9,8 m/s²; v = gt, s = ½gt².' }
          ]
        },
        {
          id: 'vl10-c3',
          title: 'Chương III: Động lực học',
          lessons: [
            { id: 'vl10-b14', title: 'Bài 14: Định luật 1 Newton', keyPoint: 'Quán tính là tính chất bảo toàn trạng thái đứng yên hoặc chuyển động thẳng đều của vật khi hợp lực bằng 0.' },
            { id: 'vl10-b15', title: 'Bài 15: Định luật 2 Newton', keyPoint: 'Gia tốc cùng hướng với hợp lực và tỉ lệ nghịch với khối lượng: a⃗ = F⃗/m hay F = m·a.' },
            { id: 'vl10-b16', title: 'Bài 16: Định luật 3 Newton', keyPoint: 'Trong mọi trường hợp, khi A tác dụng lên B một lực thì B cũng tác dụng lại A lực cùng giá, cùng độ lớn, ngược chiều.' }
          ]
        },
        {
          id: 'vl10-c4',
          title: 'Chương IV: Năng lượng, Công, Công suất',
          lessons: [
            { id: 'vl10-b23', title: 'Bài 23: Năng lượng. Công cơ học', keyPoint: 'Công cơ học A = F·s·cosα (đơn vị Joule - J).' },
            { id: 'vl10-b25', title: 'Bài 25: Động năng, Thế năng', keyPoint: 'Động năng Wđ = ½mv²; Thế năng trọng trường Wt = mgh.' },
            { id: 'vl10-b26', title: 'Bài 26: Cơ năng và định luật bảo toàn cơ năng', keyPoint: 'Khi vật chỉ chịu tác dụng của trọng lực (bỏ qua ma sát), cơ năng W = Wđ + Wt được bảo toàn.' }
          ]
        }
      ],
      2: [
        {
          id: 'vl11-c1',
          title: 'Chương I: Dao động',
          lessons: [
            { id: 'vl11-b1', title: 'Bài 1: Dao động điều hòa', keyPoint: 'Phương trình x = A·cos(ωt + φ), biên độ A, tần số góc ω = 2π/T = 2πf.' },
            { id: 'vl11-b3', title: 'Bài 3: Vận tốc, gia tốc trong dao động điều hòa', keyPoint: 'Gia tốc a = -ω²x luôn hướng về vị trí cân bằng; v_max = ωA ở VTCB.' },
            { id: 'vl11-b5', title: 'Bài 5: Động năng. Thế năng. Sự chuyển hóa năng lượng', keyPoint: 'Con lắc đơn có chu kì T = 2π√(l/g) phụ thuộc chiều dài dây và gia tốc trọng trường.' }
          ]
        },
        {
          id: 'vl11-c2',
          title: 'Chương II: Sóng',
          lessons: [
            { id: 'vl11-b8', title: 'Bài 8: Mô tả sóng', keyPoint: 'Bước sóng λ = v·T = v/f là quãng đường sóng truyền đi trong một chu kì.' },
            { id: 'vl11-b11', title: 'Bài 11: Sóng điện từ', keyPoint: 'Sóng điện từ truyền được trong chân không với tốc độ c ≈ 3·10⁸ m/s, bao gồm sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại, tia X, tia gamma.' },
            { id: 'vl11-b12', title: 'Bài 12: Giao thoa sóng ánh sáng', keyPoint: 'Khoảng vân giao thoa khe Young: i = λD/a chứng minh bản chất sóng của ánh sáng.' }
          ]
        },
        {
          id: 'vl11-c3',
          title: 'Chương III & IV: Điện trường và Dòng điện',
          lessons: [
            { id: 'vl11-b16', title: 'Bài 16: Định luật Coulomb', keyPoint: 'Lực tương tác tĩnh điện F = k·|q₁q₂|/(ε·r²).' },
            { id: 'vl11-b23', title: 'Bài 23: Điện trở. Định luật Ohm', keyPoint: 'Cường độ dòng điện I = U/R; điện trở kim loại tăng khi nhiệt độ tăng.' }
          ]
        }
      ],
      3: [
        {
          id: 'vl12-c1',
          title: 'Chương I & II: Vật lí nhiệt & Khí lí tưởng',
          lessons: [
            { id: 'vl12-b2', title: 'Bài 2: Nội năng. Định luật 1 của nhiệt động lực học', keyPoint: 'Độ biến thiên nội năng ΔU = A + Q (hệ nhận công và nhận nhiệt).' },
            { id: 'vl12-b4', title: 'Bài 4: Nhiệt dung riêng, Nhiệt nóng chảy riêng, Nhiệt hóa hơi', keyPoint: 'Nhiệt lượng thu vào để tăng nhiệt độ: Q = m·c·ΔT.' },
            { id: 'vl12-b10', title: 'Bài 10: Phương trình trạng thái của khí lí tưởng', keyPoint: 'p·V / T = hằng số (trong đó T(K) = t(°C) + 273).' }
          ]
        },
        {
          id: 'vl12-c3',
          title: 'Chương III: Từ trường',
          lessons: [
            { id: 'vl12-b15', title: 'Bài 15: Lực từ tác dụng lên dây dẫn mang dòng điện', keyPoint: 'Độ lớn lực từ F = B·I·L·sinα xác định chiều theo quy tắc bàn tay trái.' },
            { id: 'vl12-b16', title: 'Bài 16: Từ thông. Hiện tượng cảm ứng điện từ', keyPoint: 'Định luật Faraday: Suất điện động cảm ứng tỉ lệ với tốc độ biến thiên từ thông qua mạch kín.' }
          ]
        },
        {
          id: 'vl12-c4',
          title: 'Chương IV: Vật lí hạt nhân',
          lessons: [
            { id: 'vl12-b21', title: 'Bài 21: Cấu trúc hạt nhân', keyPoint: 'Hạt nhân AZX gồm Z proton và (A - Z) neutron.' },
            { id: 'vl12-b22', title: 'Bài 22: Năng lượng liên kết. Phản ứng hạt nhân', keyPoint: 'Độ hụt khối Δm = [Z·mp + (A-Z)·mn - mX]; Năng lượng liên kết Wlk = Δm·c².' },
            { id: 'vl12-b23', title: 'Bài 23: Hiện tượng phóng xạ', keyPoint: 'Định luật phóng xạ N(t) = N₀·2^(-t/T) với T là chu kì bán rã.' }
          ]
        }
      ],
      4: [
        {
          id: 'vl-ext',
          title: 'Chuyên đề Mở rộng: Thiên văn học, Lượng tử & Tương đối tính',
          lessons: [
            { id: 'vl-ext1', title: 'Chuyên đề 1: Quang học khí quyển & Giải mã Cầu vồng đôi', keyPoint: 'Cầu vồng chính tạo bởi 1 lần phản xạ nội bộ trong giọt mưa (góc ~42°), cầu vồng phụ do 2 lần phản xạ (góc ~51°) làm đảo thứ tự màu.' },
            { id: 'vl-ext2', title: 'Chuyên đề 2: Thuyết tương đối Einstein, Sóng hấp dẫn & Hố đen', keyPoint: 'Không-thời gian bị uốn cong bởi khối lượng lớn; sóng hấp dẫn được đài LIGO thu nhận trực tiếp lần đầu năm 2015.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'vl10-c2', lessonId: 'vl10-b4', type: 'mcq', q: 'Một học sinh đi từ Tháp Toán học hướng thẳng về Quảng trường 40m rồi quay ngược lại 15m. Quãng đường đi được và độ lớn độ dịch chuyển lần lượt là:', opts: ['55m và 25m', '25m và 55m', '55m và 55m', '40m và 15m'], ans: 0, explain: 'Quãng đường s = 40 + 15 = 55m; Độ dịch chuyển tính từ điểm đầu tới điểm cuối d = 40 - 15 = 25m.' },
      { grade: 1, chapterId: 'vl10-c3', lessonId: 'vl10-b15', type: 'short', q: 'Tác dụng hợp lực F = 12 N lên vật có khối lượng m = 3 kg đang đứng yên trên mặt nhẵn. Gia tốc của vật bằng bao nhiêu m/s²?', accepted: ['4', '4.0', '4,0'], unit: 'm/s²', explain: 'Áp dụng Định luật 2 Newton (Bài 15 SGK Vật lí 10 KNTT): a = F / m = 12 / 3 = 4 m/s².' },
      { grade: 1, chapterId: 'vl10-c4', lessonId: 'vl10-b26', type: 'tf', q: 'Xét một giọt nước thác trên Đảo Bay rơi từ đỉnh vách đá xuống (bỏ qua lực cản không khí). Xét tính Đúng/Sai của các nhận định:', statements: [
        { text: 'a) Trong quá trình rơi xuống, thế năng trọng trường giảm dần và động năng tăng dần.', ans: true },
        { text: 'b) Cơ năng toàn phần của giọt nước được bảo toàn ở mọi vị trí trên quỹ đạo rơi.', ans: true },
        { text: 'c) Tại vị trí cao nhất vừa bắt đầu rơi (v = 0), động năng đạt giá trị cực đại.', ans: false },
        { text: 'd) Gia tốc rơi tự do hướng thẳng đứng từ trên xuống dưới.', ans: true }
      ], explain: 'Tại vị trí bắt đầu rơi v = 0 nên Động năng bằng 0 và Thế năng cực đại (ý c Sai; các ý a, b, d Đúng).' },
      { grade: 2, chapterId: 'vl11-c1', lessonId: 'vl11-b1', type: 'mcq', q: 'Một vật dao động điều hòa theo phương trình x = 6cos(4πt) (cm). Tần số dao động f của vật là:', opts: ['2 Hz', '4 Hz', '0,5 Hz', '6 Hz'], ans: 0, explain: 'Ta có ω = 4π rad/s → Tần số f = ω / (2π) = 4π / (2π) = 2 Hz.' },
      { grade: 2, chapterId: 'vl11-c2', lessonId: 'vl11-b8', type: 'short', q: 'Sóng cơ truyền với tốc độ v = 12 m/s và tần số f = 3 Hz. Bước sóng λ bằng bao nhiêu mét?', accepted: ['4', '4.0', '4,0'], unit: 'm', explain: 'Theo Bài 8 SGK Vật lí 11 KNTT: Bước sóng λ = v / f = 12 / 3 = 4 m.' },
      { grade: 3, chapterId: 'vl12-c4', lessonId: 'vl12-b21', type: 'short', q: 'Hạt nhân Uranium ²³⁵₉₂U có bao nhiêu hạt neutron bên trong hạt nhân?', accepted: ['143'], unit: 'neutron', explain: 'Số neutron N = A - Z = 235 - 92 = 143 hạt.' },
      { grade: 3, chapterId: 'vl12-c1', lessonId: 'vl12-b10', type: 'tf', q: 'Xét một lượng khí lí tưởng xác định biến đổi trạng thái (Bài 10 SGK Vật lí 12 KNTT):', statements: [
        { text: 'a) Nhiệt độ tuyệt đối T (Kelvin) liên hệ với nhiệt độ Celsius theo công thức T = t + 273.', ans: true },
        { text: 'b) Trong quá trình đẳng nhiệt, áp suất p tỉ lệ thuận với thể tích V.', ans: false },
        { text: 'c) Biểu thức pV / T không đổi đối với một khối lượng khí lí tưởng xác định.', ans: true },
        { text: 'd) Ở 27°C, nhiệt độ tuyệt đối của khối khí là 300 K.', ans: true }
      ], explain: 'Theo định luật Boyle, khi đẳng nhiệt thì áp suất p tỉ lệ NGHỊCH với thể tích V (p·V = const), nên ý b Sai.' },
      { grade: 4, chapterId: 'vl-ext', lessonId: 'vl-ext1', type: 'mcq', q: 'Góc lệch tia sáng đỏ phản xạ 1 lần tạo ra cầu vồng chính trên bầu trời xấp xỉ khoảng bao nhiêu độ so với hướng tia nắng tới?', opts: ['Khoảng 42°', 'Khoảng 90°', 'Khoảng 5°', 'Khoảng 180°'], ans: 0, explain: 'Descartes chứng minh tia sáng mặt trời khúc xạ - phản xạ 1 lần trong giọt nước tập trung cường độ cực đại quanh góc ~42° (tia đỏ) và ~40° (tia tím).' }
    ]
  },

  'hoa-hoc': {
    id: 'hoa-hoc',
    name: 'Môn Hóa học',
    shortName: 'Hóa học',
    icon: '⚗️',
    color: '#059669',
    bg: '#d1fae5',
    bookName: 'SGK Hóa học — Kết nối tri thức với cuộc sống',
    labMode: 'hoa-hoc',
    labName: 'Phòng Thí nghiệm Hóa học (Phản ứng, Kết tủa & Chỉ thị pH)',
    grades: {
      1: [
        {
          id: 'hh10-c1',
          title: 'Chương 1 & 2: Cấu tạo nguyên tử & Bảng tuần hoàn',
          lessons: [
            { id: 'hh10-b2', title: 'Bài 2: Nguyên tố hóa học', keyPoint: 'Nguyên tố hóa học là tập hợp các nguyên tử có cùng số đơn vị điện tích hạt nhân Z; các đồng vị cùng Z nhưng khác số khối A.' },
            { id: 'hh10-b5', title: 'Bài 5: Cấu tạo của bảng tuần hoàn các nguyên tố hóa học', keyPoint: 'Số thứ tự chu kì bằng số lớp electron; số thứ tự nhóm A bằng số electron lớp ngoài cùng.' },
            { id: 'hh10-b8', title: 'Bài 8: Định luật tuần hoàn. Ý nghĩa của bảng tuần hoàn', keyPoint: 'Trong một chu kì (Z tăng), tính kim loại giảm dần, độ âm điện và tính phi kim tăng dần.' }
          ]
        },
        {
          id: 'hh10-c4',
          title: 'Chương 4 & 5: Phản ứng oxi hóa - khử & Năng lượng hóa học',
          lessons: [
            { id: 'hh10-b15', title: 'Bài 15: Phản ứng oxi hóa - khử', keyPoint: 'Chất khử nhường electron (số oxi hóa tăng); Chất oxi hóa nhận electron (số oxi hóa giảm) — "Khử cho - O nhận".' },
            { id: 'hh10-b17', title: 'Bài 17: Biến thiên enthalpy trong các phản ứng hóa học', keyPoint: 'ΔrH°₂₉₈ < 0 là phản ứng tỏa nhiệt; ΔrH°₂₉₈ > 0 là phản ứng thu nhiệt.' }
          ]
        },
        {
          id: 'hh10-c7',
          title: 'Chương 7: Nguyên tố nhóm VIIA (Halogen)',
          lessons: [
            { id: 'hh10-b21', title: 'Bài 21: Nhóm halogen', keyPoint: 'Gồm F₂, Cl₂, Br₂, I₂; tính oxi hóa giảm dần từ Fluorine đến Iodine.' },
            { id: 'hh10-b22', title: 'Bài 22: Hydrogen halide. Muối halide', keyPoint: 'Nhận biết ion Cl⁻, Br⁻, I⁻ bằng dung dịch AgNO₃ tạo kết tủa AgCl (trắng), AgBr (vàng nhạt), AgI (vàng đậm).' }
          ]
        }
      ],
      2: [
        {
          id: 'hh11-c1',
          title: 'Chương 1 & 2: Cân bằng hóa học & Nitrogen - Sulfur',
          lessons: [
            { id: 'hh11-b1', title: 'Bài 1: Khái niệm về cân bằng hóa học', keyPoint: 'Nguyên lí chuyển dịch cân bằng Le Chatelier: Khi tác động nồng độ, nhiệt độ, áp suất, cân bằng chuyển dịch theo chiều chống lại tác động đó.' },
            { id: 'hh11-b2', title: 'Bài 2: Cân bằng trong dung dịch nước (Thang pH)', keyPoint: 'pH = -log[H⁺]. Dung dịch acid pH < 7, trung tính pH = 7, base (kiềm) pH > 7.' },
            { id: 'hh11-b8', title: 'Bài 8: Sulfuric acid và muối sulfate', keyPoint: 'Khi pha loãng H₂SO₄ đặc BẮT BUỘC rót từ từ acid vào nước và khuấy nhẹ, tuyệt đối không làm ngược lại!' }
          ]
        },
        {
          id: 'hh11-c4',
          title: 'Chương 4, 5, 6: Hóa học Hữu cơ (Hydrocarbon, Alcohol, Carbonyl)',
          lessons: [
            { id: 'hh11-b15', title: 'Bài 15: Alkane', keyPoint: 'Hydrocarbon no mạch hở CₙH₂ₙ₊₂ (n ≥ 1), phản ứng đặc trưng là phản ứng thế halogen và cracking.' },
            { id: 'hh11-b16', title: 'Bài 16: Hydrocarbon không no (Alkene, Alkyne)', keyPoint: 'Có liên kết đôi C=C hoặc ba C≡C, làm mất màu nước bromine ở điều kiện thường.' },
            { id: 'hh11-b24', title: 'Bài 24: Carboxylic acid', keyPoint: 'Chứa nhóm chức -COOH (như CH₃COOH trong giấm ăn), làm quỳ tím hóa đỏ và tác dụng với alcohol tạo ester.' }
          ]
        }
      ],
      3: [
        {
          id: 'hh12-c1',
          title: 'Chương 1 & 2: Ester - Lipid & Carbohydrate',
          lessons: [
            { id: 'hh12-b1', title: 'Bài 1: Ester - Lipid', keyPoint: 'Thủy phân ester RCOOR\' trong dung dịch kiềm NaOH (phản ứng xà phòng hóa) thu được muối RCOONa và alcohol/ẩn tương ứng.' },
            { id: 'hh12-b4', title: 'Bài 4: Giới thiệu về carbohydrate. Glucose và fructose', keyPoint: 'Glucose C₆H₁₂O₆ hòa tan Cu(OH)₂ tạo dung dịch xanh lam và tham gia phản ứng tráng bạc với thuốc thử Tollens.' },
            { id: 'hh12-b6', title: 'Bài 6: Tinh bột và cellulose', keyPoint: 'Hồ tinh bột gặp dung dịch Iodine (I₂) chuyển màu xanh tím đặc trưng.' }
          ]
        },
        {
          id: 'hh12-c4',
          title: 'Chương 4 & 5: Polymer & Pin điện - Điện phân',
          lessons: [
            { id: 'hh12-b12', title: 'Bài 12: Đại cương về polymer', keyPoint: 'Polymer tổng hợp bằng phản ứng trùng hợp (PE, PVC, PP) hoặc trùng ngưng (Nylon-6,6).' },
            { id: 'hh12-b15', title: 'Bài 15: Thế điện cực và nguồn điện hóa học', keyPoint: 'Trong pin Galvani, anode là cực âm (xảy ra sự oxi hóa kim loại mạnh hơn), cathode là cực dương.' }
          ]
        },
        {
          id: 'hh12-c6',
          title: 'Chương 6, 7, 8: Đại cương Kim loại & Nguyên tố nhóm IA, IIA',
          lessons: [
            { id: 'hh12-b20', title: 'Bài 20: Kim loại trong tự nhiên và phương pháp tách kim loại', keyPoint: 'Kim loại mạnh (K, Na, Ca, Mg, Al) điều chế bằng điện phân nóng chảy; kim loại trung bình - yếu dùng nhiệt luyện hoặc thủy luyện.' },
            { id: 'hh12-b25', title: 'Bài 25: Nguyên tố nhóm IIA (Nước cứng)', keyPoint: 'Nước cứng chứa nhiều ion Ca²⁺ và Mg²⁺; làm mềm toàn phần bằng Na₂CO₃ hoặc Na₃PO₄.' }
          ]
        }
      ],
      4: [
        {
          id: 'hh-ext',
          title: 'Hóa học Mở rộng: Hóa học Xanh, Pin Xe điện & Hóa học Ẩm thực',
          lessons: [
            { id: 'hh-ext1', title: 'Chuyên đề: Phản ứng Maillard trong ẩm thực & Hương thơm tự nhiên', keyPoint: 'Phản ứng Maillard giữa amino acid và đường khử ở ~140–165°C tạo nên màu vàng nâu và hương thơm quyến rũ của bánh mì nướng!' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'hh10-c4', lessonId: 'hh10-b17', type: 'mcq', q: 'Phản ứng đốt cháy khí methane (CH₄) tỏa nhiều nhiệt có giá trị biến thiên enthalpy chuẩn ΔrH°₂₉₈ mang dấu gì?', opts: ['ΔrH°₂₉₈ < 0 (âm)', 'ΔrH°₂₉₈ > 0 (dương)', 'ΔrH°₂₉₈ = 0', 'Không xác định được'], ans: 0, explain: 'Theo quy ước Bài 17 SGK Hóa 10 KNTT: Phản ứng tỏa nhiệt có ΔrH°₂₉₈ < 0; phản ứng thu nhiệt có ΔrH°₂₉₈ > 0.' },
      { grade: 1, chapterId: 'hh10-c7', lessonId: 'hh10-b22', type: 'mcq', q: 'Nhỏ vài giọt dung dịch AgNO₃ vào ống nghiệm đựng dung dịch NaCl sẽ xuất hiện hiện tượng gì?', opts: ['Kết tủa màu trắng AgCl', 'Kết tủa màu xanh lam', 'Sủi bọt khí không màu', 'Dung dịch hóa đỏ'], ans: 0, explain: 'Ag⁺ + Cl⁻ → AgCl↓ (kết tủa trắng đặc trưng dùng nhận biết ion chloride).' },
      { grade: 2, chapterId: 'hh11-c1', lessonId: 'hh11-b2', type: 'short', q: 'Dung dịch HCl có nồng độ [H⁺] = 10⁻² M thì có giá trị pH bằng bao nhiêu?', accepted: ['2', '2.0', '2,0'], unit: 'pH', explain: 'Ta có pH = -log[H⁺] = -log(10⁻²) = 2.' },
      { grade: 3, chapterId: 'hh12-c1', lessonId: 'hh12-b1', type: 'tf', q: 'Xét hợp chất ethyl acetate (CH₃COOC₂H₅ — Bài 1 SGK Hóa học 12 KNTT). Xét tính Đúng/Sai:', statements: [
        { text: 'a) Ethyl acetate là ester có mùi thơm dễ chịu, ít tan trong nước và nhẹ hơn nước.', ans: true },
        { text: 'b) Thủy phân ethyl acetate trong dung dịch NaOH đun nóng là phản ứng một chiều (xà phòng hóa).', ans: true },
        { text: 'c) Sản phẩm của phản ứng giữa CH₃COOC₂H₅ với NaOH là sodium acetate và methanol.', ans: false },
        { text: 'd) Phân tử khối của CH₃COOC₂H₅ bằng 88 amu.', ans: true }
      ], explain: 'CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH (ethanol chứ không phải methanol CH₃OH), nên ý c Sai!' }
    ]
  },

  'sinh-hoc': {
    id: 'sinh-hoc',
    name: 'Môn Sinh học',
    shortName: 'Sinh học',
    icon: '🧬',
    color: '#16a34a',
    bg: '#dcfce7',
    bookName: 'SGK Sinh học — Kết nối tri thức với cuộc sống',
    labMode: 'sinh-hoc',
    labName: 'Phòng Lab Sinh học Phân tử (Nhân đôi ADN & Phiên mã mARN)',
    grades: {
      1: [
        {
          id: 'sh10-c2',
          title: 'Phần 1 & 2: Thành phần hóa học và Cấu trúc Tế bào',
          lessons: [
            { id: 'sh10-b6', title: 'Bài 6: Các phân tử sinh học trong tế bào (Carbohydrate, Lipid, Protein, Nucleic acid)', keyPoint: 'ADN cấu tạo theo nguyên tắc đa phân (đơn phân là 4 loại nucleotide A, T, G, C) gồm 2 mạch xoắn kép song song ngược chiều.' },
            { id: 'sh10-b8', title: 'Bài 8: Tế bào nhân thực', keyPoint: 'Ti thể hô hấp tạo ATP; Lục lạp quang hợp ở thực vật; Ribosome là nơi tổng hợp protein.' },
            { id: 'sh10-b13', title: 'Bài 13: Khái quát về chuyển hóa vật chất và năng lượng (ATP & Enzyme)', keyPoint: 'ATP là "đồng tiền năng lượng" của tế bào; Enzyme là chất xúc tác sinh học có tính đặc hiệu cao.' }
          ]
        },
        {
          id: 'sh10-c3',
          title: 'Phần 3: Chu kì tế bào, Phân bào & Vi sinh vật - Virus',
          lessons: [
            { id: 'sh10-b16', title: 'Bài 16 & 17: Chu kì tế bào, Nguyên phân và Giảm phân', keyPoint: 'Nguyên phân tạo 2 tế bào con giống hệt mẹ (2n); Giảm phân tạo giao tử đơn bội (n) tạo biến dị tổ hợp.' },
            { id: 'sh10-b24', title: 'Bài 24: Khái quát về virus', keyPoint: 'Virus chưa có cấu tạo tế bào, sống kí sinh nội bào bắt buộc (gồm lõi nucleic acid và vỏ capsid).' }
          ]
        }
      ],
      2: [
        {
          id: 'sh11-c1',
          title: 'Chương 1: Trao đổi chất và chuyển hóa năng lượng ở sinh vật',
          lessons: [
            { id: 'sh11-b4', title: 'Bài 4: Quang hợp ở thực vật', keyPoint: 'Gồm pha sáng (tại thylakoid giải phóng O₂, tạo ATP, NADPH) và pha tối (chu trình Calvin/C4/CAM cố định CO₂ tại chất nền stroma).' },
            { id: 'sh11-b6', title: 'Bài 6: Hô hấp ở thực vật', keyPoint: 'Phân giải chất hữu cơ giải phóng năng lượng ATP và nhiệt cho hoạt động sống.' },
            { id: 'sh11-b10', title: 'Bài 10: Tuần hoàn ở động vật', keyPoint: 'Hệ tuần hoàn kép ở chim và thú giúp máu giàu O₂ đi nuôi cơ thể dưới áp lực cao.' }
          ]
        },
        {
          id: 'sh11-c2',
          title: 'Chương 2, 3, 4: Cảm ứng, Sinh trưởng & Sinh sản ở sinh vật',
          lessons: [
            { id: 'sh11-b15', title: 'Bài 15: Cảm ứng ở thực vật (Hướng động & Ứng động)', keyPoint: 'Hướng sáng dương của ngọn cây do hormone Auxin phân bố nhiều hơn ở phía tối kích thích tế bào dãn dài.' },
            { id: 'sh11-b17', title: 'Bài 17: Cảm ứng ở động vật (Truyền tin qua Synapse)', keyPoint: 'Xung thần kinh truyền một chiều qua synapse hóa học nhờ chất trung gian hóa học (như Acetylcholine).' }
          ]
        }
      ],
      3: [
        {
          id: 'sh12-c1',
          title: 'Phần 5 — Chương 1 & 2: Di truyền phân tử và Di truyền Nhiễm sắc thể',
          lessons: [
            { id: 'sh12-b1', title: 'Bài 1: DNA và cơ chế tái bản DNA', keyPoint: 'DNA tái bản theo nguyên tắc bổ sung (A-T, G-C) và nguyên tắc bán bảo toàn nhờ enzyme DNA polymerase.' },
            { id: 'sh12-b2', title: 'Bài 2: Gene, quá trình truyền đạt thông tin di truyền và hệ gene', keyPoint: 'Dòng thông tin di truyền: DNA --(Phiên mã)--> mRNA --(Dịch mã tại Ribosome)--> Chuỗi polypeptide (Protein).' },
            { id: 'sh12-b4', title: 'Bài 4: Đột biến gene', keyPoint: 'Đột biến điểm gồm thay thế, thêm hoặc mất 1 cặp nucleotide.' },
            { id: 'sh12-b8', title: 'Bài 8: Học thuyết di truyền của Mendel', keyPoint: 'Quy luật phân li và phân li độc lập giải thích sự xuất hiện biến dị tổ hợp phong phú.' }
          ]
        },
        {
          id: 'sh12-c3',
          title: 'Phần 6 & 7: Tiến hóa và Sinh thái học - Môi trường',
          lessons: [
            { id: 'sh12-b16', title: 'Bài 16 & 17: Các nhân tố tiến hóa và Học thuyết tiến hóa tổng hợp hiện đại', keyPoint: 'Đột biến cung cấp nguyên liệu sơ cấp; Chọn lọc tự nhiên định hướng sự tiến hóa thích nghi.' },
            { id: 'sh12-b23', title: 'Bài 23: Hệ sinh thái và Chuỗi - Lưới thức ăn', keyPoint: 'Hiệu suất sinh thái qua mỗi bậc dinh dưỡng chỉ đạt khoảng 10% (90% năng lượng thất thoát chủ yếu qua hô hấp và nhiệt).' }
          ]
        }
      ],
      4: [
        {
          id: 'sh-ext',
          title: 'Sinh học Mở rộng: Công nghệ Chỉnh sửa Gen CRISPR & Giải trình tự Hệ Gen Người',
          lessons: [
            { id: 'sh-ext1', title: 'Chuyên đề: Kéo cắt phân tử CRISPR-Cas9 & Y học Cá thể hóa', keyPoint: 'CRISPR-Cas9 cho phép định vị và sửa chữa chính xác đoạn DNA lỗi gây bệnh hồng cầu hình liềm và ung thư.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'sh10-c2', lessonId: 'sh10-b6', type: 'short', q: 'Một đoạn phân tử DNA mạch kép có 300 nucleotide loại Adenine (A) và 200 nucleotide loại Guanine (G). Tổng số liên kết hydrogen (2A + 3G) của đoạn DNA này là bao nhiêu?', accepted: ['1200', '1.200'], unit: 'liên kết', explain: 'Số liên kết hydrogen H = 2A + 3G = 2·300 + 3·200 = 600 + 600 = 1200 liên kết.' },
      { grade: 2, chapterId: 'sh11-c1', lessonId: 'sh11-b4', type: 'mcq', q: 'Khí oxygen (O₂) giải phóng ra bầu khí quyển trong quá trình quang hợp ở cây xanh có nguồn gốc trực tiếp từ phân tử nào?', opts: ['Từ quá trình quang phân li nước (H₂O) ở pha sáng', 'Từ phân tử khí CO₂ ở pha tối', 'Từ phân tử glucose', 'Từ diệp lục bị phân hủy'], ans: 0, explain: 'Trong pha sáng tại màng thylakoid: 2H₂O → 4H⁺ + 4e⁻ + O₂↑ (Bài 4 SGK Sinh 11 KNTT).' },
      { grade: 3, chapterId: 'sh12-c1', lessonId: 'sh12-b1', type: 'tf', q: 'Xét quá trình tái bản DNA ở sinh vật nhân thực (Bài 1 SGK Sinh học 12 KNTT):', statements: [
        { text: 'a) Quá trình tái bản diễn ra theo nguyên tắc bổ sung (A liên kết T, G liên kết C) và nguyên tắc bán bảo toàn.', ans: true },
        { text: 'b) Enzyme DNA polymerase chỉ tổng hợp mạch mới theo chiều 5\' → 3\'.', ans: true },
        { text: 'c) Từ 1 phân tử DNA mẹ sau 3 lần tái bản liên tiếp tạo ra 6 phân tử DNA con.', ans: false },
        { text: 'd) Trong mỗi phân tử DNA con đều giữ lại 1 mạch của DNA mẹ ban đầu.', ans: true }
      ], explain: 'Từ 1 phân tử DNA mẹ sau k = 3 lần tái bản tạo ra 2³ = 8 phân tử DNA con (chứ không phải 6), nên ý c Sai!' }
    ]
  },

  // ===========================================================================
  // KHU KHOA HỌC XÃ HỘI (TÁCH RIÊNG 3 MÔN: LỊCH SỬ | ĐỊA LÍ | GDKT & PHÁP LUẬT)
  // ===========================================================================
  'lich-su': {
    id: 'lich-su',
    name: 'Môn Lịch sử',
    shortName: 'Lịch sử',
    icon: '📜',
    color: '#b45309',
    bg: '#ffedd5',
    bookName: 'SGK Lịch sử — Kết nối tri thức với cuộc sống',
    labMode: 'lich-su',
    labName: 'Sa Bàn Trục Thời Gian Lịch Sử Việt Nam & Thế Giới',
    grades: {
      1: [
        {
          id: 'ls10-c3',
          title: 'Chủ đề 3 & 4: Một số nền văn minh thế giới & các cuộc cách mạng công nghiệp',
          lessons: [
            { id: 'ls10-b6', title: 'Bài 6: Một số nền văn minh phương Đông (Ai Cập, Lưỡng Hà, Ấn Độ, Trung Hoa)', keyPoint: 'Hình thành bên lưu vực các dòng sông lớn, phát minh chữ viết, lịch pháp, toán học và kiến trúc đồ sộ.' },
            { id: 'ls10-b7', title: 'Bài 7: Một số nền văn minh phương Tây (Hy Lạp - La Mã & Phục Hưng)', keyPoint: 'Đặt nền móng cho dân chủ cổ đại, triết học, định lý hình học, Thế vận hội Olympic và chủ nghĩa nhân văn.' }
          ]
        },
        {
          id: 'ls10-c5',
          title: 'Chủ đề 5 & 6: Văn minh Đông Nam Á và Văn minh trên đất nước Việt Nam',
          lessons: [
            { id: 'ls10-b12', title: 'Bài 12: Văn minh Văn Lang - Âu Lạc', keyPoint: 'Nền văn minh nông nghiệp lúa nước đầu tiên với đỉnh cao đúc Trống đồng Đông Sơn, thành Cổ Loa và tín ngưỡng thờ cúng tổ tiên.' },
            { id: 'ls10-b14', title: 'Bài 14: Văn minh Đại Việt', keyPoint: 'Phát triển rực rỡ qua các triều đại Lý - Trần - Lê sơ với Quốc Tử Giám, hào khí Đông A và bộ luật Hồng Đức.' }
          ]
        }
      ],
      2: [
        {
          id: 'ls11-c4',
          title: 'Chủ đề 4 & 5: Chiến tranh bảo vệ Tổ quốc & Cải cách trong lịch sử Việt Nam',
          lessons: [
            { id: 'ls11-b7', title: 'Bài 7: Khái quát về chiến tranh bảo vệ Tổ quốc trong lịch sử Việt Nam', keyPoint: 'Các chiến thắng tiêu biểu: Bạch Đằng (938, 1288), Như Nguyệt (1077), Rạch Gầm - Xoài Mút (1785), Ngọc Hồi - Đống Đa (1789).' },
            { id: 'ls11-b10', title: 'Bài 10: Cuộc cải cách của Hồ Quý Ly và Lê Thánh Tông (thế kỉ XV)', keyPoint: 'Cải cách hành chính trung ương tập quyền, ban hành Quốc triều hình luật (Luật Hồng Đức) và vẽ Bản đồ Hồng Đức.' }
          ]
        },
        {
          id: 'ls11-c6',
          title: 'Chủ đề 6: Lịch sử bảo vệ chủ quyền biển, đảo Việt Nam',
          lessons: [
            { id: 'ls11-b12', title: 'Bài 12 & 13: Vị trí Biển Đông và Chủ quyền Việt Nam đối với Hoàng Sa, Trường Sa', keyPoint: 'Việt Nam đã xác lập và thực thi chủ quyền liên tục, hòa bình tại quần đảo Hoàng Sa và Trường Sa từ ít nhất thế kỉ XVII (đội Hoàng Sa, Bắc Hải).' }
          ]
        }
      ],
      3: [
        {
          id: 'ls12-c1',
          title: 'Chủ đề 1 & 2: Thế giới trong và sau Chiến tranh lạnh & ASEAN',
          lessons: [
            { id: 'ls12-b1', title: 'Bài 1: Liên hợp quốc', keyPoint: 'Thành lập năm 1945 nhằm duy trì hòa bình và an ninh quốc tế; Việt Nam là thành viên thứ 149 (năm 1977).' },
            { id: 'ls12-b4', title: 'Bài 4: Sự ra đời và phát triển của Hiệp hội các quốc gia Đông Nam Á (ASEAN)', keyPoint: 'Thành lập ngày 8/8/1967 tại Bangkok; Cộng đồng ASEAN chính thức hình thành năm 2015.' }
          ]
        },
        {
          id: 'ls12-c3',
          title: 'Chủ đề 3 & 4: Cách mạng Tháng Tám 1945, Kháng chiến (1945–1975) & Đổi mới',
          lessons: [
            { id: 'ls12-b6', title: 'Bài 6: Cách mạng tháng Tám năm 1945', keyPoint: 'Chớp thời cơ ngàn năm có một giành chính quyền trên toàn quốc và khai sinh nước Việt Nam Dân chủ Cộng hòa (2/9/1945).' },
            { id: 'ls12-b7', title: 'Bài 7: Cuộc kháng chiến chống thực dân Pháp (1945 - 1954)', keyPoint: 'Đỉnh cao là chiến dịch Điện Biên Phủ toàn thắng ngày 7/5/1954 buộc Pháp kí Hiệp định Genève.' },
            { id: 'ls12-b8', title: 'Bài 8: Cuộc kháng chiến chống Mỹ, cứu nước (1954 - 1975)', keyPoint: 'Chiến dịch Hồ Chí Minh lịch sử toàn thắng ngày 30/4/1975 hoàn thành thống nhất Tổ quốc.' },
            { id: 'ls12-b10', title: 'Bài 10: Khái quát về công cuộc Đổi mới từ năm 1986 đến nay', keyPoint: 'Đổi mới toàn diện lấy đổi mới kinh tế làm trọng tâm, hội nhập quốc tế sâu rộng.' }
          ]
        }
      ],
      4: [
        {
          id: 'ls-ext',
          title: 'Lịch sử Mở rộng: Di sản Thế giới UNESCO & Bước ngoặt Văn minh Nhân loại',
          lessons: [
            { id: 'ls-ext1', title: 'Chuyên đề: Các cuộc Cách mạng Công nghiệp 1.0 → 4.0', keyPoint: 'Từ máy hơi nước (1.0), điện khí hóa (2.0), máy tính - Internet (3.0) đến Trí tuệ nhân tạo - IoT - Sinh học số (4.0).' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'ls10-c5', lessonId: 'ls10-b12', type: 'mcq', q: 'Thành tựu tiêu biểu nhất phản ánh trình độ kĩ thuật luyện kim đồng thau bậc thầy của cư dân Văn Lang - Âu Lạc là:', opts: ['Trống đồng Đông Sơn và thạp đồng', 'Máy in chữ rời', 'La bàn hàng hải', 'Đầu máy hơi nước'], ans: 0, explain: 'Trống đồng Đông Sơn là biểu tượng đỉnh cao kỹ thuật đúc đồng và đời sống tinh thần của cư dân Việt cổ (Bài 12 SGK Sử 10 KNTT).' },
      { grade: 2, chapterId: 'ls11-c4', lessonId: 'ls11-b7', type: 'short', q: 'Chiến thắng Bạch Đằng của Ngô Quyền kết thúc hơn một thiên niên kỉ Bắc thuộc diễn ra vào năm nào?', accepted: ['938'], unit: 'năm', explain: 'Năm 938, Ngô Quyền đánh tan quân Nam Hán trên sông Bạch Đằng, mở ra thời đại độc lập tự chủ lâu dài.' },
      { grade: 3, chapterId: 'ls12-c3', lessonId: 'ls12-b7', type: 'tf', q: 'Đọc các nhận định về Chiến dịch Điện Biên Phủ năm 1954 (Bài 7 SGK Lịch sử 12 KNTT):', statements: [
        { text: 'a) Chiến dịch Điện Biên Phủ giành thắng lợi hoàn toàn vào ngày 7/5/1954.', ans: true },
        { text: 'b) Phương châm tác chiến của ta được chuyển từ "Đánh nhanh, thắng nhanh" sang "Đánh chắc, tiến chắc".', ans: true },
        { text: 'c) Thắng lợi Điện Biên Phủ dẫn trực tiếp đến việc kí kết Hiệp định Paris năm 1973.', ans: false },
        { text: 'd) Đây là thắng lợi quân sự quyết định kết thúc cuộc kháng chiến chống thực dân Pháp (1945–1954).', ans: true }
      ], explain: 'Thắng lợi Điện Biên Phủ 1954 dẫn trực tiếp tới việc kí kết Hiệp định Genève (21/7/1954), còn Hiệp định Paris 1973 thuộc kháng chiến chống Mỹ (ý c Sai).' }
    ]
  },

  'dia-li': {
    id: 'dia-li',
    name: 'Môn Địa lí',
    shortName: 'Địa lí',
    icon: '🌏',
    color: '#0d9488',
    bg: '#ccfbf1',
    bookName: 'SGK Địa lí — Kết nối tri thức với cuộc sống',
    labMode: 'dia-li',
    labName: 'Sa Bàn Khí Hậu, Vùng Kinh Tế & Biến Đổi Địa Cầu',
    grades: {
      1: [
        {
          id: 'dl10-c1',
          title: 'Phần Địa lí Tự nhiên & Địa lí Kinh tế - Xã hội đại cương',
          lessons: [
            { id: 'dl10-b5', title: 'Bài 5: Hệ quả địa lí các chuyển động của Trái Đất', keyPoint: 'Tự quay quanh trục sinh ra ngày đêm luân phiên và giờ múi; chuyển động quanh Mặt Trời với trục nghiêng sinh ra các mùa.' },
            { id: 'dl10-b10', title: 'Bài 10 & 11: Khí quyển, Khí áp, Gió và Mưa', keyPoint: 'Việt Nam nằm trong vùng hoạt động điển hình của Gió mùa châu Á với hai mùa gió rõ rệt.' },
            { id: 'dl10-b23', title: 'Bài 23: Cơ cấu nền kinh tế và các tiêu chí đánh giá (GDP, GNI)', keyPoint: 'GDP đo tổng sản phẩm trong phạm vi lãnh thổ quốc gia; GNI tính theo quyền sở hữu của công dân quốc gia đó.' }
          ]
        }
      ],
      2: [
        {
          id: 'dl11-c1',
          title: 'Địa lí Khu vực và Quốc gia (Mỹ La-tinh, EU, Đông Nam Á, Hoa Kỳ, Nhật Bản, Trung Quốc)',
          lessons: [
            { id: 'dl11-b9', title: 'Bài 9: Liên minh châu Âu (EU)', keyPoint: 'Thị trường chung thống nhất lớn hàng đầu thế giới với tự do lưu thông hàng hóa, con người, dịch vụ và tiền vốn.' },
            { id: 'dl11-b11', title: 'Bài 11 & 12: Khu vực Đông Nam Á và Hiệp hội ASEAN', keyPoint: 'Nằm ở ngã tư đường hàng hải quốc tế nối Ấn Độ Dương và Thái Bình Dương, khí hậu nhiệt đới gió mùa ẩm.' }
          ]
        }
      ],
      3: [
        {
          id: 'dl12-c1',
          title: 'Địa lí Tự nhiên, Dân cư, Ngành kinh tế & Các vùng kinh tế Việt Nam',
          lessons: [
            { id: 'dl12-b2', title: 'Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa', keyPoint: 'Tính chất nhiệt đới ẩm gió mùa và phân hóa đa dạng Bắc - Nam, Đông - Tây, theo độ cao là đặc điểm nổi bật nhất của thiên nhiên Việt Nam.' },
            { id: 'dl12-b24', title: 'Bài 24: Phát triển kinh tế - xã hội ở Duyên hải Nam Trung Bộ & Kinh tế biển đảo', keyPoint: 'Tổng hợp 4 trụ cột kinh tế biển: Thủy sản, Du lịch biển, Giao thông vận tải cảng biển và Khai thác khoáng sản/năng lượng gió ngoài khơi.' },
            { id: 'dl12-b28', title: 'Bài 28: Đồng bằng sông Cửu Long', keyPoint: 'Vùng trọng điểm sản xuất lương thực, thủy sản và cây ăn quả lớn nhất cả nước; đang thích ứng thông minh với biến đổi khí hậu & xâm nhập mặn.' }
          ]
        }
      ],
      4: [
        {
          id: 'dl-ext',
          title: 'Địa lí Mở rộng: Kiến tạo mảng, Chuyển dịch Năng lượng Xanh & Đô thị Thông minh',
          lessons: [
            { id: 'dl-ext1', title: 'Chuyên đề: Hiện tượng ENSO (El Niño - La Niña) và Cam kết Net-Zero 2050', keyPoint: 'Chuyển dịch sang điện gió, điện mặt trời và bảo vệ rừng ngập mặn giúp giảm phát thải khí nhà kính toàn cầu.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'dl10-c1', lessonId: 'dl10-b5', type: 'short', q: 'Bề mặt Trái Đất được chia thành bao nhiêu múi giờ chuẩn (mỗi múi giờ rộng 15° kinh tuyến)?', accepted: ['24'], unit: 'múi giờ', explain: '360° / 15° = 24 múi giờ chuẩn trên toàn cầu; Việt Nam nằm ở múi giờ GMT+7.' },
      { grade: 3, chapterId: 'dl12-c1', lessonId: 'dl12-b2', type: 'mcq', q: 'Đặc điểm nổi bật bao trùm nhất của thiên nhiên nước ta do vị trí địa lí quy định (Bài 2 SGK Địa lí 12 KNTT) là:', opts: ['Thiên nhiên nhiệt đới ẩm gió mùa', 'Thiên nhiên ôn đới lục địa khô hạn', 'Thiên nhiên hàn đới băng tuyết', 'Thiên nhiên hoang mạc cận nhiệt'], ans: 0, explain: 'Việt Nam nằm hoàn toàn trong nội chí tuyến bán cầu Bắc, tiếp giáp Biển Đông rộng lớn và chịu tác động của gió mùa châu Á nên mang tính chất nhiệt đới ẩm gió mùa điển hình.' }
    ]
  },

  'gdkt-pl': {
    id: 'gdkt-pl',
    name: 'Giáo dục Kinh tế & Pháp luật',
    shortName: 'GDKT & PL',
    icon: '⚖️',
    color: '#7c3aed',
    bg: '#ede9fe',
    bookName: 'SGK Giáo dục Kinh tế và Pháp luật — Kết nối tri thức',
    labMode: 'gdkt-pl',
    labName: 'Mô Phỏng Tài Chính Lãi Kép & Ngân Sách Cá Nhân',
    grades: {
      1: [
        {
          id: 'kt10-c1',
          title: 'Phần Kinh tế & Pháp luật Lớp 10 (Cơ chế thị trường, Ngân sách, Hiến pháp)',
          lessons: [
            { id: 'kt10-b3', title: 'Bài 3 & 4: Thị trường và Cơ chế thị trường (Giá cả, Cung - Cầu)', keyPoint: 'Cơ chế thị trường điều tiết sản xuất và lưu thông hàng hóa thông qua quy luật giá trị, cung - cầu và cạnh tranh.' },
            { id: 'kt10-b8', title: 'Bài 8: Tín dụng và vai trò của tín dụng', keyPoint: 'Tín dụng dựa trên sự tin tưởng, có hoàn trả cả gốc và lãi đúng kì hạn.' },
            { id: 'kt10-b13', title: 'Bài 13: Hiến pháp nước Cộng hòa Xã hội Chủ nghĩa Việt Nam', keyPoint: 'Hiến pháp là luật cơ bản của Nhà nước, có hiệu lực pháp lí cao nhất.' }
          ]
        }
      ],
      2: [
        {
          id: 'kt11-c1',
          title: 'Phần Kinh tế & Pháp luật Lớp 11 (Cạnh tranh, Lạm phát, Thất nghiệp & Quyền dân chủ)',
          lessons: [
            { id: 'kt11-b2', title: 'Bài 2: Cung - cầu trong kinh tế thị trường', keyPoint: 'Giá tăng làm lượng cung tăng, lượng cầu giảm và ngược lại.' },
            { id: 'kt11-b3', title: 'Bài 3: Lạm phát', keyPoint: 'Lạm phát vừa phải (<10%) kích thích phát triển; lạm phát phi mã và siêu lạm phát gây bất ổn kinh tế - xã hội.' },
            { id: 'kt11-b11', title: 'Bài 11: Quyền bình đẳng của công dân trước pháp luật', keyPoint: 'Mọi công dân không phân biệt dân tộc, giới tính, tôn giáo, thành phần xã hội đều bình đẳng về quyền, nghĩa vụ và trách nhiệm pháp lí.' }
          ]
        }
      ],
      3: [
        {
          id: 'kt12-c1',
          title: 'Phần Kinh tế & Pháp luật Lớp 12 (Tăng trưởng bền vững, Bảo hiểm, Quản lý thu chi & Hội nhập)',
          lessons: [
            { id: 'kt12-b1', title: 'Bài 1: Tăng trưởng và phát triển kinh tế', keyPoint: 'Phát triển kinh tế bền vững kết chặt tăng trưởng kinh tế với tiến bộ xã hội và bảo vệ môi trường.' },
            { id: 'kt12-b7', title: 'Bài 7: Quản lí thu, chi trong gia đình', keyPoint: 'Lập kế hoạch thu - chi hợp lí (như quy tắc 50/30/20) giúp chủ động tài chính và có quỹ dự phòng rủi ro.' },
            { id: 'kt12-b9', title: 'Bài 9: Quyền và nghĩa vụ của công dân về kinh doanh và nộp thuế', keyPoint: 'Công dân có quyền tự do kinh doanh những ngành nghề pháp luật không cấm và có nghĩa vụ nộp thuế trung thực.' }
          ]
        }
      ],
      4: [
        {
          id: 'kt-ext',
          title: 'Tài chính Mở rộng: Lãi kép, Phòng chống Lừa đảo Tài chính Số & Khởi nghiệp Xanh',
          lessons: [
            { id: 'kt-ext1', title: 'Chuyên đề: Sức mạnh Lãi kép & Nhận diện bẫy đầu tư lãi suất ảo', keyPoint: 'Lãi kép làm tài sản tăng trưởng bền vững theo thời gian; mọi lời mời chào cam kết lãi 30–50%/tháng không rủi ro đều là bẫy lừa đảo Ponzi!' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'kt10-c1', lessonId: 'kt10-b13', type: 'mcq', q: 'Trong hệ thống pháp luật Việt Nam, văn bản nào là đạo luật cơ bản có hiệu lực pháp lí cao nhất, mọi văn bản khác không được trái với nó?', opts: ['Hiến pháp', 'Nghị định', 'Thông tư', 'Nội quy cơ quan'], ans: 0, explain: 'Theo Bài 13 SGK GDKT&PL 10 KNTT: Hiến pháp là luật cơ bản của Nhà nước, có hiệu lực pháp lí tối cao.' },
      { grade: 3, chapterId: 'kt12-c1', lessonId: 'kt12-b7', type: 'tf', q: 'Khi lập kế hoạch quản lí thu, chi tài chính cá nhân và gia đình (Bài 7 SGK GDKT&PL 12 KNTT):', statements: [
        { text: 'a) Nên ưu tiên phân bổ cho các khoản chi thiết yếu và trích lập quỹ tiết kiệm dự phòng trước khi chi tiêu hưởng thụ.', ans: true },
        { text: 'b) Ghi chép và theo dõi thu chi định kì giúp kiểm soát thói quen mua sắm ngẫu hứng.', ans: true },
        { text: 'c) Có thể vay tín dụng đen lãi suất cao để mua sắm hàng xa xỉ vượt quá khả năng chi trả.', ans: false },
        { text: 'd) Quy tắc 50/30/20 là một phương pháp phân bổ thu nhập khoa học, phổ biến.', ans: true }
      ], explain: 'Vay vượt khả năng chi trả cho nhu cầu xa xỉ dẫn tới mất cân đối tài chính và bẫy nợ (ý c Sai).' }
    ]
  },

  // ===========================================================================
  // KHU VĂN HỌC & NGHỆ THUẬT (TÁCH RIÊNG: NGỮ VĂN | ÂM NHẠC & MỸ THUẬT)
  // ===========================================================================
  'ngu-van': {
    id: 'ngu-van',
    name: 'Môn Ngữ văn',
    shortName: 'Ngữ văn',
    icon: '🖋️',
    color: '#e11d48',
    bg: '#ffe4e6',
    bookName: 'SGK Ngữ văn — Kết nối tri thức với cuộc sống',
    labMode: 'ngu-van',
    labName: 'Xưởng Sơ Đồ Tư Duy Văn Bản & Cảm Thụ Thi Ca',
    grades: {
      1: [
        {
          id: 'nv10-hk1',
          title: 'Ngữ văn 10 — Tập 1 & Tập 2 (Kết nối tri thức)',
          lessons: [
            { id: 'nv10-b1', title: 'Bài 1: Sức hấp dẫn của truyện kể (Thần thoại, Sử thi)', keyPoint: 'Không gian kì vĩ, nhân vật anh hùng mang sức mạnh cộng đồng (Truyện về các vị thần sáng tạo thế giới, Đăm Săn).' },
            { id: 'nv10-b2', title: 'Bài 2: Vẻ đẹp của thơ ca', keyPoint: 'Nhịp điệu, hình ảnh biểu tượng, chủ thể trữ tình và cảm hứng chủ đạo của bài thơ.' },
            { id: 'nv10-b6', title: 'Bài 6: Nguyễn Trãi — "Dành còn để trợ dân này"', keyPoint: 'Tư tưởng nhân nghĩa yên dân, lòng yêu nước nồng nàn và tài năng quân sự - văn chương kiệt xuất (Bình Ngô đại cáo, Bảo kính cảnh giới).' }
          ]
        }
      ],
      2: [
        {
          id: 'nv11-hk1',
          title: 'Ngữ văn 11 — Tập 1 & Tập 2 (Kết nối tri thức)',
          lessons: [
            { id: 'nv11-b1', title: 'Bài 1: Câu chuyện và điểm nhìn trong truyện kể (Chí Phèo - Nam Cao, Vợ nhặt...)', keyPoint: 'Điểm nhìn trần thuật linh hoạt và lời nửa trực tiếp khắc họa sâu sắc bi kịch lẫn vẻ đẹp tâm hồn con người.' },
            { id: 'nv11-b2', title: 'Bài 2: Cấu tứ và hình ảnh trong thơ trữ tình', keyPoint: 'Cấu tứ độc đáo gắn kết toàn bộ mạch cảm xúc và hệ thống hình ảnh tượng trưng.' },
            { id: 'nv11-b6', title: 'Bài 6: Nguyễn Du — "Những điều trông thấy mà đau đớn lòng"', keyPoint: 'Truyện Kiều kết tinh chủ nghĩa nhân đạo sâu sắc và nghệ thuật thơ lục bát dân tộc bậc thầy.' }
          ]
        }
      ],
      3: [
        {
          id: 'nv12-hk1',
          title: 'Ngữ văn 12 — Tập 1 & Tập 2 (Kết nối tri thức)',
          lessons: [
            { id: 'nv12-b1', title: 'Bài 1: Khả năng lớn lao của tiểu thuyết', keyPoint: 'Tiểu thuyết hiện đại khám phá toàn diện số phận cá nhân trong dòng chảy lịch sử phức tạp.' },
            { id: 'nv12-b2', title: 'Bài 2: Những thế giới thơ (Tây Tiến, Đàn ghi ta của Lor-ca...)', keyPoint: 'Sự vận động từ cảm hứng lãng mạn hào hoa đến khuynh hướng tượng trưng, siêu thực hiện đại.' },
            { id: 'nv12-b6', title: 'Bài 6: Hồ Chí Minh — "Văn hóa phải soi đường cho quốc dân đi"', keyPoint: 'Phong cách chính luận chặt chẽ, sắc bén (Tuyên ngôn Độc lập) và hồn thơ hòa quyện cổ điển với hiện đại.' }
          ]
        }
      ],
      4: [
        {
          id: 'nv-ext',
          title: 'Văn chương Mở rộng: Tinh hoa Văn học Thế giới & Viết luận Phản biện',
          lessons: [
            { id: 'nv-ext1', title: 'Chuyên đề: Các kiệt tác Nobel Văn chương & Kỹ năng Tư duy Phản biện Ngôn từ', keyPoint: 'Đọc sâu giúp thấu cảm nhân sinh và phân biệt lập luận logic với ngụy biện (logical fallacies).' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'nv10-hk1', lessonId: 'nv10-b6', type: 'mcq', q: 'Trong Bài 6 SGK Ngữ văn 10 (Kết nối tri thức), hai câu mở đầu "Việc nhân nghĩa cốt ở yên dân / Quân điếu phạt trước lo trừ bạo" được trích từ kiệt tác nào của Nguyễn Trãi?', opts: ['Bình Ngô đại cáo', 'Quốc âm thi tập', 'Dư địa chí', 'Hịch tướng sĩ'], ans: 0, explain: 'Mở đầu "Bình Ngô đại cáo", Nguyễn Trãi nêu cao nguyên lí nhân nghĩa gắn liền với bảo vệ cuộc sống thái bình của nhân dân và tiêu diệt bạo ngược.' },
      { grade: 2, chapterId: 'nv11-hk1', lessonId: 'nv11-b6', type: 'mcq', q: 'Đại thi hào Nguyễn Du được UNESCO vinh danh là Danh nhân văn hóa thế giới gắn liền với kiệt tác truyện thơ Nôm nào?', opts: ['Đoạn trường tân thanh (Truyện Kiều)', 'Chinh phụ ngâm', 'Cung oán ngâm khúc', 'Lục Vân Tiên'], ans: 0, explain: '"Đoạn trường tân thanh" (Truyện Kiều) gồm 3.254 câu thơ lục bát là đỉnh cao rực rỡ của văn học trung đại Việt Nam.' },
      { grade: 3, chapterId: 'nv12-hk1', lessonId: 'nv12-b2', type: 'mcq', q: 'Bài thơ "Tây Tiến" của Quang Dũng khắc họa vẻ đẹp hình tượng người lính với bút pháp nổi bật nào?', opts: ['Cảm hứng lãng mạn kết hợp tinh thần bi tráng, hào hùng', 'Trào phúng châm biếm', 'Thuần túy tự sự khô khan', 'Ngụ ngôn cổ tích'], ans: 0, explain: 'Quang Dũng khắc họa đoàn binh Tây Tiến vừa hào hoa lãng mạn ("Đêm mơ Hà Nội dáng kiều thơm"), vừa bi tráng bất tử ("Áo bào thay chiếu anh về đất").' }
    ]
  },

  'nghe-thuat': {
    id: 'nghe-thuat',
    name: 'Âm nhạc & Mỹ thuật',
    shortName: 'Nghệ thuật',
    icon: '🎨',
    color: '#ec4899',
    bg: '#fce7f3',
    bookName: 'SGK Âm nhạc & Mỹ thuật — Kết nối tri thức',
    labMode: 'nghe-thuat',
    labName: 'Đàn Hòa Âm 8 Nốt (Web Audio) & Xưởng Phối Sắc Độ',
    grades: {
      1: [
        {
          id: 'nt10-c1',
          title: 'Mỹ thuật & Âm nhạc 10: Ngôn ngữ Tạo hình và Hòa âm cơ bản',
          lessons: [
            { id: 'nt10-b1', title: 'Chủ đề 1: Nguyên lí bố cục, Tương phản màu sắc & Nhịp điệu âm nhạc', keyPoint: 'Ba màu cơ bản (Đỏ, Vàng, Lam) và các cặp màu bổ túc tạo điểm nhấn thị giác mạnh mẽ.' }
          ]
        }
      ],
      2: [
        {
          id: 'nt11-c1',
          title: 'Mỹ thuật & Âm nhạc 11: Thiết kế Đồ họa, Kiến trúc & Nhạc cụ Dân tộc',
          lessons: [
            { id: 'nt11-b1', title: 'Chủ đề 1: Thang âm Ngũ cung Việt Nam & Phối cảnh Không gian 3D', keyPoint: 'Âm nhạc truyền thống Việt Nam giàu bản sắc với đàn bầu, đàn tranh và không gian diễn xướng di sản UNESCO.' }
          ]
        }
      ],
      3: [
        {
          id: 'nt12-c1',
          title: 'Mỹ thuật & Âm nhạc 12: Nghệ thuật Đương đại & Thiết kế Truyền thông Đa phương tiện',
          lessons: [
            { id: 'nt12-b1', title: 'Chủ đề 1: Mỹ thuật ứng dụng số (UI/UX, 3D Game Art) & Giao hưởng Thế giới', keyPoint: 'Sự kết hợp giữa thẩm mỹ tạo hình cổ điển với công nghệ đồ họa 3D thời gian thực mở ra ngành công nghiệp sáng tạo tỷ đô.' }
          ]
        }
      ],
      4: [
        {
          id: 'nt-ext',
          title: 'Nghệ thuật Thế giới: Từ Phục Hưng Leonardo da Vinci đến Hậu Ấn tượng Van Gogh',
          lessons: [
            { id: 'nt-ext1', title: 'Chuyên đề: Tỷ lệ Vàng trong Hội họa - Kiến trúc & Cảm thụ Giao hưởng', keyPoint: 'Leonardo da Vinci, Michelangelo và Beethoven đã biến toán học, cảm xúc thành di sản bất hủ của nhân loại.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'nt10-c1', lessonId: 'nt10-b1', type: 'mcq', q: 'Trong lí thuyết pha màu hội họa cơ bản, khi pha trộn màu Vàng (Yellow) với màu Lam (Blue) theo tỉ lệ cân bằng ta thu được màu gì?', opts: ['Màu Lục (Xanh lá cây - Green)', 'Màu Đỏ tươi', 'Màu Tím', 'Màu Cam'], ans: 0, explain: 'Vàng + Lam = Lục (Green); Đỏ + Vàng = Cam (Orange); Đỏ + Lam = Tím (Purple).' }
    ]
  },

  // ===========================================================================
  // THÁP TOÁN HỌC (TÁCH 2 NHÁNH SGK TOÁN KẾT NỐI TRI THỨC: ĐẠI SỐ-GIẢI TÍCH | HÌNH HỌC)
  // ===========================================================================
  'toan-dai': {
    id: 'toan-dai',
    name: 'Toán: Đại số, Giải tích & Xác suất',
    shortName: 'Đại số & Giải tích',
    icon: '📈',
    color: '#4f46e5',
    bg: '#e0e7ff',
    bookName: 'SGK Toán — Kết nối tri thức với cuộc sống',
    labMode: 'toan-hoc',
    labName: 'Bảng Vẽ Đồ Thị Hàm Số Sống Oxy',
    grades: {
      1: [
        {
          id: 'td10-c1',
          title: 'Chương I, II, VI, VIII: Mệnh đề, Tập hợp, Hàm số bậc hai & Tổ hợp - Xác suất',
          lessons: [
            { id: 'td10-b1', title: 'Bài 1 & 2: Mệnh đề và Tập hợp', keyPoint: 'Phép giao A ∩ B gồm các phần tử thuộc cả A và B; phép hợp A ∪ B gồm các phần tử thuộc A hoặc B.' },
            { id: 'td10-b16', title: 'Bài 16: Hàm số bậc hai (y = ax² + bx + c)', keyPoint: 'Đồ thị là đường Parabol có đỉnh I(-b/2a; -Δ/4a) và trục đối xứng x = -b/2a.' },
            { id: 'td10-b24', title: 'Bài 24 & 26: Hoán vị, Chỉnh hợp, Tổ hợp & Biến cố - Xác suất cổ điển', keyPoint: 'Số tổ hợp chập k của n phần tử C(n,k) = n! / [k!(n-k)!]; Xác suất P(A) = n(A) / n(Ω).' }
          ]
        }
      ],
      2: [
        {
          id: 'td11-c1',
          title: 'Chương I, II, VI, IX: Lượng giác, Cấp số, Mũ - Lôgarit & Đạo hàm',
          lessons: [
            { id: 'td11-b1', title: 'Bài 1–4: Hàm số lượng giác và phương trình lượng giác', keyPoint: 'Hàm y = sin x và y = cos x có tập giá trị [-1; 1] và chu kì tuần hoàn T = 2π.' },
            { id: 'td11-b6', title: 'Bài 6 & 7: Cấp số cộng và Cấp số nhân', keyPoint: 'Cấp số cộng: uₙ = u₁ + (n-1)d; Cấp số nhân: uₙ = u₁·qⁿ⁻¹.' },
            { id: 'td11-b20', title: 'Bài 20: Hàm số mũ và hàm số lôgarit', keyPoint: 'logₐ(b·c) = logₐb + logₐc (với 0 < a ≠ 1; b, c > 0).' },
            { id: 'td11-b31', title: 'Bài 31 & 32: Định nghĩa và Quy tắc tính đạo hàm', keyPoint: '(xⁿ)\' = n·xⁿ⁻¹; (sin x)\' = cos x; (eˣ)\' = eˣ; tiếp tuyến tại x₀ có hệ số góc k = f\'(x₀).' }
          ]
        }
      ],
      3: [
        {
          id: 'td12-c1',
          title: 'Chương I, IV, VI: Khảo sát hàm số, Nguyên hàm - Tích phân & Xác suất có điều kiện',
          lessons: [
            { id: 'td12-b1', title: 'Bài 1: Tính đơn điệu và cực trị của hàm số', keyPoint: 'Trên khoảng K, nếu f\'(x) > 0 thì hàm đồng biến; nếu f\'(x) đổi dấu qua x₀ thì x₀ là điểm cực trị.' },
            { id: 'td12-b2', title: 'Bài 2: Giá trị lớn nhất và giá trị nhỏ nhất của hàm số', keyPoint: 'So sánh giá trị hàm số tại các điểm tới hạn f\'(x) = 0 trên đoạn [a; b] với f(a), f(b).' },
            { id: 'td12-b11', title: 'Bài 11 & 12: Nguyên hàm và Tích phân', keyPoint: '∫[a→b] f(x)dx = F(b) - F(a); ứng dụng tính diện tích hình phẳng S = ∫|f(x) - g(x)|dx.' },
            { id: 'td12-b18', title: 'Bài 18 & 19: Xác suất có điều kiện và Công thức Bayes', keyPoint: 'P(A|B) = P(A ∩ B) / P(B) với P(B) > 0 — nền tảng của thống kê y sinh và lọc thư rác AI!' }
          ]
        }
      ],
      4: [
        {
          id: 'td-ext',
          title: 'Toán học Mở rộng: Lý thuyết Trò chơi, Fibonacci & Mật mã học Số nguyên tố',
          lessons: [
            { id: 'td-ext1', title: 'Chuyên đề: Cân bằng Nash (Nobel Kinh tế) & Mật mã khóa công khai RSA', keyPoint: 'Toán học rời rạc và lý thuyết số bảo vệ toàn bộ chữ ký số và thương mại điện tử hiện đại.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'td10-c1', lessonId: 'td10-b16', type: 'short', q: 'Parabol y = x² - 6x + 11 (Bài 16 SGK Toán 10 KNTT) có trục đối xứng là đường thẳng x = a. Giá trị của a bằng bao nhiêu?', accepted: ['3', '3.0', '3,0'], unit: '', explain: 'Trục đối xứng của Parabol y = ax² + bx + c là x = -b / (2a) = -(-6) / (2·1) = 3.' },
      { grade: 2, chapterId: 'td11-c1', lessonId: 'td11-b31', type: 'short', q: 'Cho hàm số f(x) = x³ - 2x² + 5. Giá trị đạo hàm f\'(2) bằng bao nhiêu?', accepted: ['4', '4.0', '4,0'], unit: '', explain: 'Ta có f\'(x) = 3x² - 4x. Thay x = 2 được f\'(2) = 3·4 - 4·2 = 12 - 8 = 4.' },
      { grade: 3, chapterId: 'td12-c1', lessonId: 'td12-b1', type: 'tf', q: 'Cho hàm số y = f(x) = x³ - 3x + 2 (Bài 1 SGK Toán 12 KNTT). Xét tính Đúng/Sai của các mệnh đề sau:', statements: [
        { text: 'a) Đạo hàm của hàm số là f\'(x) = 3x² - 3.', ans: true },
        { text: 'b) Hàm số nghịch biến trên khoảng (-1; 1).', ans: true },
        { text: 'c) Hàm số đạt cực đại tại x = 1.', ans: false },
        { text: 'd) Giá trị cực đại của hàm số bằng 4.', ans: true }
      ], explain: 'f\'(x) = 3(x² - 1) = 0 ⇔ x = ±1. Tại x = -1 đạo hàm đổi dấu từ + sang - nên hàm đạt cực đại tại x = -1 (y_CĐ = 4), còn tại x = 1 là cực tiểu (ý c Sai).' }
    ]
  },

  'toan-hinh': {
    id: 'toan-hinh',
    name: 'Toán: Hình học & Tọa độ Oxyz',
    shortName: 'Hình học & Oxyz',
    icon: '📐',
    color: '#7c3aed',
    bg: '#f3e8ff',
    bookName: 'SGK Toán (Hình học) — Kết nối tri thức',
    labMode: 'toan-hinh',
    labName: 'Xưởng Tính Toán Hình Học Không Gian & Tọa Độ Oxyz',
    grades: {
      1: [
        {
          id: 'th10-c1',
          title: 'Chương III, IV, VII: Hệ thức lượng tam giác, Vectơ & Phương pháp tọa độ Oxy',
          lessons: [
            { id: 'th10-b6', title: 'Bài 6: Hệ thức lượng trong tam giác (Định lí Côsin & Định lí Sin)', keyPoint: 'a² = b² + c² - 2bc·cosA; a/sinA = b/sinB = c/sinC = 2R.' },
            { id: 'th10-b8', title: 'Bài 8–11: Tổng, hiệu hai vectơ và Tích vô hướng của hai vectơ', keyPoint: 'a⃗·b⃗ = |a⃗|·|b⃗|·cos(a⃗, b⃗); hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng 0.' },
            { id: 'th10-b19', title: 'Bài 19–21: Phương trình đường thẳng và Đường tròn trong mặt phẳng Oxy', keyPoint: 'Đường tròn tâm I(a; b) bán kính R có phương trình (x - a)² + (y - b)² = R².' }
          ]
        }
      ],
      2: [
        {
          id: 'th11-c1',
          title: 'Chương IV & VII: Quan hệ song song, Quan hệ vuông góc trong không gian & Thể tích',
          lessons: [
            { id: 'th11-b22', title: 'Bài 22–24: Đường thẳng vuông góc với mặt phẳng & Phép chiếu vuông góc', keyPoint: 'Đường thẳng d vuông góc với (P) nếu d vuông góc với hai đường thẳng cắt nhau nằm trong (P).' },
            { id: 'th11-b27', title: 'Bài 27: Thể tích khối chóp và khối lăng trụ', keyPoint: 'V_chóp = (1/3)·S_đáy·h; V_lăng_trụ = S_đáy·h.' }
          ]
        }
      ],
      3: [
        {
          id: 'th12-c1',
          title: 'Chương II & V: Vectơ trong không gian & Phương pháp tọa độ Oxyz',
          lessons: [
            { id: 'th12-b6', title: 'Bài 6 & 7: Vectơ trong không gian và Hệ trục tọa độ Oxyz', keyPoint: 'Khoảng cách AB = √[(xB-xA)² + (yB-yA)² + (zB-zA)²].' },
            { id: 'th12-b14', title: 'Bài 14: Phương trình mặt phẳng trong không gian Oxyz', keyPoint: 'Mặt phẳng đi qua M(x₀;y₀;z₀) có vectơ pháp tuyến n⃗(A;B;C): A(x-x₀) + B(y-y₀) + C(z-z₀) = 0.' },
            { id: 'th12-b15', title: 'Bài 15 & 16: Phương trình đường thẳng và Mặt cầu trong Oxyz', keyPoint: 'Mặt cầu tâm I(a;b;c) bán kính R: (x-a)² + (y-b)² + (z-c)² = R².' }
          ]
        }
      ],
      4: [
        {
          id: 'th-ext',
          title: 'Hình học Mở rộng: Khối Đa diện Đều Plato, Đồ họa 3D Game & Hình học Phân dạng Fractal',
          lessons: [
            { id: 'th-ext1', title: 'Chuyên đề: 5 Khối Đa diện Đều Plato & Lưới Tam giác trong Đồ họa 3D', keyPoint: 'Chỉ tồn tại duy nhất 5 khối đa diện đều lồi trong không gian 3 chiều (Tứ diện, Lập phương, Bát diện, Mười hai mặt, Hai mươi mặt đều)!' }
          ]
        }
      ]
    },
    questions: [
      { grade: 2, chapterId: 'th11-c1', lessonId: 'th11-b27', type: 'short', q: 'Một khối chóp có diện tích đáy S = 15 cm² và chiều cao h = 6 cm (Bài 27 SGK Toán 11 KNTT). Thể tích khối chóp bằng bao nhiêu cm³?', accepted: ['30', '30.0', '30,0'], unit: 'cm³', explain: 'V = (1/3)·S·h = (1/3)·15·6 = 30 cm³.' },
      { grade: 3, chapterId: 'th12-c1', lessonId: 'th12-b14', type: 'mcq', q: 'Trong không gian Oxyz (Bài 14 SGK Toán 12 KNTT), mặt phẳng (P): 2x - 3y + 5z - 8 = 0 có một vectơ pháp tuyến là:', opts: ['n⃗ = (2; -3; 5)', 'n⃗ = (2; 3; 5)', 'n⃗ = (-2; -3; -8)', 'n⃗ = (3; 2; -8)'], ans: 0, explain: 'Mặt phẳng Ax + By + Cz + D = 0 có vectơ pháp tuyến chuẩn n⃗ = (A; B; C) = (2; -3; 5).' }
    ]
  },

  // ===========================================================================
  // TIN HỌC & AI (TÁCH 2 ĐỊNH HƯỚNG SGK KẾT NỐI TRI THỨC: KHOA HỌC MÁY TÍNH CS | ỨNG DỤNG ICT)
  // ===========================================================================
  'tin-cs': {
    id: 'tin-cs',
    name: 'Khoa học Máy tính & AI (CS)',
    shortName: 'KH Máy tính & AI',
    icon: '💻',
    color: '#0284c7',
    bg: '#e0f2fe',
    bookName: 'SGK Tin học (Định hướng CS) — Kết nối tri thức',
    labMode: 'tin-hoc',
    labName: 'Mô Phỏng Thuật Toán Binary Search & Giải Mã Nhị Phân',
    grades: {
      1: [
        {
          id: 'cs10-c1',
          title: 'Chủ đề 1 & 5: Máy tính - Dữ liệu nhị phân & Giải quyết vấn đề với Python',
          lessons: [
            { id: 'cs10-b1', title: 'Bài 1–4: Thông tin, Dữ liệu, Hệ nhị phân và Lôgic mệnh đề', keyPoint: 'Mọi dữ liệu số, chữ (Unicode UTF-8), ảnh, âm thanh đều số hóa thành dãy bit 0 và 1.' },
            { id: 'cs10-b16', title: 'Bài 16–22: Ngôn ngữ lập trình Python (Biến, Rẽ nhánh if, Vòng lặp for/while, Danh sách list)', keyPoint: 'Danh sách (list) trong Python đánh chỉ số từ 0 và hỗ trợ xử lý dữ liệu linh hoạt.' },
            { id: 'cs10-b26', title: 'Bài 26–28: Hàm (def) và Kiểm thử - Gỡ lỗi chương trình', keyPoint: 'Chia bài toán lớn thành các hàm con giúp mã nguồn rõ ràng, tái sử dụng cao.' }
          ]
        }
      ],
      2: [
        {
          id: 'cs11-c1',
          title: 'Định hướng CS 11: Kỹ thuật Lập trình, Thiết kế Thuật toán Sắp xếp - Tìm kiếm',
          lessons: [
            { id: 'cs11-b17', title: 'Bài 17–20: Cấu trúc dữ liệu Mảng, Tìm kiếm tuần tự & Tìm kiếm nhị phân', keyPoint: 'Tìm kiếm nhị phân có độ phức tạp O(log n) trên dãy đã sắp xếp.' },
            { id: 'cs11-b21', title: 'Bài 21–24: Các thuật toán Sắp xếp (Chọn, Chèn, Nổi bọt) & Chia để trị', keyPoint: 'Đánh giá độ phức tạp thời gian giúp lựa chọn thuật toán tối ưu cho dữ liệu lớn.' }
          ]
        }
      ],
      3: [
        {
          id: 'cs12-c1',
          title: 'Chủ đề A & Định hướng CS 12: Trí tuệ nhân tạo (AI), Học máy & Mô phỏng',
          lessons: [
            { id: 'cs12-b1', title: 'Bài 1 & 2: Giới thiệu Trí tuệ nhân tạo (AI) và AI trong khoa học - đời sống', keyPoint: 'AI có khả năng học, suy luận, nhận thức ngôn ngữ/thị giác; cần tuân thủ đạo đức và bảo mật dữ liệu.' },
            { id: 'cs12-b18', title: 'Chuyên đề CS 12: Học máy (Machine Learning) & Khoa học dữ liệu cơ bản', keyPoint: 'Quy trình Học máy: Thu thập dữ liệu → Làm sạch → Huấn luyện mô hình → Kiểm thử đánh giá.' }
          ]
        }
      ],
      4: [
        {
          id: 'cs-ext',
          title: 'AI Mở rộng: Kiến trúc Transformer, LLM & An toàn Không gian mạng',
          lessons: [
            { id: 'cs-ext1', title: 'Chuyên đề: Làm chủ AI Tạo sinh (Prompt Engineering) & Tư duy Phản biện Số', keyPoint: 'Kiểm chứng chéo nguồn tin giúp tránh hiện tượng "ảo giác AI" (Hallucination).' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'cs10-c1', lessonId: 'cs10-b16', type: 'short', q: 'Trong ngôn ngữ lập trình Python (SGK Tin học 10 KNTT), cho danh sách A = [10, 25, 40, 55]. Giá trị của phần tử A[2] bằng bao nhiêu?', accepted: ['40'], unit: '', explain: 'Trong Python chỉ số danh sách bắt đầu từ 0: A[0]=10, A[1]=25, A[2]=40, A[3]=55.' },
      { grade: 3, chapterId: 'cs12-c1', lessonId: 'cs12-b1', type: 'mcq', q: 'Theo Bài 1 SGK Tin học 12 (Kết nối tri thức), đặc trưng nào sau đây phân biệt rõ nhất hệ thống Trí tuệ nhân tạo (AI) với phần mềm tính toán cố định thông thường?', opts: ['Khả năng tự học từ dữ liệu, thích nghi và suy luận giải quyết vấn đề', 'Chỉ cộng trừ được hai số nguyên', 'Không cần điện năng để hoạt động', 'Chỉ chạy được khi tắt màn hình'], ans: 0, explain: 'Khả năng học (learning), suy luận (reasoning), nhận thức và hiểu ngôn ngữ tự nhiên là các đặc trưng cốt lõi của AI.' }
    ]
  },

  'tin-ict': {
    id: 'tin-ict',
    name: 'Tin học Ứng dụng (ICT & Web)',
    shortName: 'Tin học Ứng dụng',
    icon: '🌐',
    color: '#2563eb',
    bg: '#dbeafe',
    bookName: 'SGK Tin học (Định hướng ICT) — Kết nối tri thức',
    labMode: 'tin-ict',
    labName: 'Xưởng Thử Nghiệm Thẻ Web HTML/CSS Trực Tiếp',
    grades: {
      1: [
        {
          id: 'ict10-c1',
          title: 'Tin học 10: Mạng máy tính, An toàn trên không gian mạng & Thiết kế Đồ họa',
          lessons: [
            { id: 'ict10-b8', title: 'Bài 8–11: Mạng máy tính, Internet, Điện toán đám mây & An toàn thông tin', keyPoint: 'Tuân thủ Luật An ninh mạng, bảo vệ dữ liệu cá nhân và bản quyền số.' },
            { id: 'ict10-b12', title: 'Bài 12–15: Thiết kế đồ họa vectơ (Inkscape)', keyPoint: 'Đồ họa vectơ co giãn kích thước bất kì mà không bị vỡ hạt điểm ảnh (pixel).' }
          ]
        }
      ],
      2: [
        {
          id: 'ict11-c1',
          title: 'Tin học 11 (ICT): Hệ điều hành, Cơ sở dữ liệu quan hệ & Phần mềm chỉnh sửa ảnh/video',
          lessons: [
            { id: 'ict11-b10', title: 'Bài 10–15: Lưu trữ dữ liệu và Cơ sở dữ liệu quan hệ (Khóa chính, Khóa ngoài, SQL)', keyPoint: 'Khóa chính (Primary Key) xác định duy nhất mỗi bản ghi trong bảng cơ sở dữ liệu.' }
          ]
        }
      ],
      3: [
        {
          id: 'ict12-c1',
          title: 'Tin học 12: Giao thức Mạng & Tạo trang Web bằng HTML5 - CSS3',
          lessons: [
            { id: 'ict12-b3', title: 'Bài 3–5: Thiết bị mạng, Giao thức mạng TCP/IP và Thực hành chia sẻ tài nguyên', keyPoint: 'TCP đảm bảo truyền gói tin tin cậy; IP định danh địa chỉ và dẫn đường gói tin trên Internet.' },
            { id: 'ict12-b7', title: 'Bài 7–12: Cấu trúc trang Web HTML (văn bản, danh sách, bảng, biểu mẫu, đa phương tiện)', keyPoint: 'HTML xây dựng khung nội dung ngữ nghĩa của trang web bằng các cặp thẻ <tag>...</tag>.' },
            { id: 'ict12-b13', title: 'Bài 13–17: Định dạng trang Web với CSS (Bộ chọn, Màu sắc, Mô hình hộp Box Model)', keyPoint: 'CSS tách biệt phần trình bày thẩm mỹ khỏi cấu trúc nội dung HTML.' }
          ]
        }
      ],
      4: [
        {
          id: 'ict-ext',
          title: 'Web 3D Hiện đại: WebGL, Three.js & Ứng dụng Đám mây',
          lessons: [
            { id: 'ict-ext1', title: 'Chuyên đề: Chính trang web Đảo bay 3D bạn đang dùng vận hành bằng HTML5 + CSS3 + Three.js!', keyPoint: 'Thẻ <canvas> của HTML5 kết hợp WebGL cho phép dựng thế giới 3D 60 khung hình/giây ngay trên trình duyệt.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 3, chapterId: 'ict12-c1', lessonId: 'ict12-b7', type: 'mcq', q: 'Trong ngôn ngữ HTML (Bài 9 & 10 SGK Tin học 12 KNTT), thẻ nào dùng để tạo siêu liên kết chuyển hướng tới một địa chỉ trang web?', opts: ['Thẻ <a href="...">', 'Thẻ <img>', 'Thẻ <table>', 'Thẻ <br>'], ans: 0, explain: 'Thẻ <a href="URL">Nội dung liên kết</a> (Anchor) dùng để tạo siêu liên kết trên trang web.' }
    ]
  },

  // ===========================================================================
  // TIẾNG ANH — GLOBAL SUCCESS (BỘ KẾT NỐI TRI THỨC: UNIT 1 → UNIT 10)
  // ===========================================================================
  'tieng-anh-gs': {
    id: 'tieng-anh-gs',
    name: 'Tiếng Anh (Global Success)',
    shortName: 'Global Success',
    icon: '🌍',
    color: '#2563eb',
    bg: '#dbeafe',
    bookName: 'SGK Tiếng Anh Global Success — Kết nối tri thức',
    labMode: 'tieng-anh',
    labName: 'Phòng Luyện Phát Âm Bản Ngữ (TTS) & Thành Ngữ',
    grades: {
      1: [
        {
          id: 'en10-u15',
          title: 'Global Success 10 — Tập 1 (Units 1 – 5)',
          lessons: [
            { id: 'en10-u1', title: 'Unit 1: Family Life (Present Simple vs. Present Continuous)', keyPoint: 'Vocabulary: breadwinner, homemaker, household chores, divide chores equally.' },
            { id: 'en10-u2', title: 'Unit 2: Humans and the Environment (Passive Voice & Will vs. Be going to)', keyPoint: 'Vocabulary: carbon footprint, eco-friendly, sustainable lifestyle, organic products.' },
            { id: 'en10-u5', title: 'Unit 5: Inventions (Present Perfect, Gerunds & To-infinitives)', keyPoint: 'Vocabulary: Artificial Intelligence (AI), invention, laboratory, smartphone applications.' }
          ]
        },
        {
          id: 'en10-u610',
          title: 'Global Success 10 — Tập 2 (Units 6 – 10)',
          lessons: [
            { id: 'en10-u8', title: 'Unit 8: New Ways to Learn (Defining & Non-defining Relative Clauses)', keyPoint: 'Blended learning, face-to-face learning, online resources; Relative pronouns who, which, whose, that.' },
            { id: 'en10-u10', title: 'Unit 10: Ecotourism (Conditional Sentences Type 1 & Type 2)', keyPoint: 'Responsible tourism that conserves nature and sustains local communities.' }
          ]
        }
      ],
      2: [
        {
          id: 'en11-u110',
          title: 'Global Success 11 — Units 1 – 10',
          lessons: [
            { id: 'en11-u1', title: 'Unit 1 & 2: A Long and Healthy Life & The Generation Gap (Modal verbs, Past Simple vs Present Perfect)', keyPoint: 'Balanced diet, life expectancy, nuclear family, extended family, bridge the generation gap.' },
            { id: 'en11-u3', title: 'Unit 3 & 4: Cities of the Future & ASEAN and Viet Nam (Stative verbs, Gerunds)', keyPoint: 'Smart city, roof garden, renewable energy, cultural exchange, youth volunteering.' },
            { id: 'en11-u5', title: 'Unit 5 & 6: Global Warming & Preserving Our Heritage (Participle clauses & To-infinitive clauses)', keyPoint: 'Greenhouse gas emissions, deforestation; "To preserve our heritage..." / "Having cut down trees..."' }
          ]
        }
      ],
      3: [
        {
          id: 'en12-u110',
          title: 'Global Success 12 — Units 1 – 10',
          lessons: [
            { id: 'en12-u1', title: 'Unit 1 & 2: Life Stories We Admire & A Multicultural World (Articles, Past Continuous)', keyPoint: 'Inspiring figures, cultural diversity, cultural identity, overcome adversity.' },
            { id: 'en12-u3', title: 'Unit 3 & 4: Green Living & Urbanisation (Verbs with prepositions, Present Perfect + Superlative)', keyPoint: 'Compost, reusable packaging, urban sprawl, infrastructure upgrade.' },
            { id: 'en12-u6', title: 'Unit 6, 9, 10: Artificial Intelligence, Career Paths & Lifelong Learning (Active/Passive Causatives, Reported Speech)', keyPoint: 'have/get something done; automated robots, CV, soft skills, self-motivated lifelong learner.' }
          ]
        }
      ],
      4: [
        {
          id: 'en-ext',
          title: 'IELTS & Global Academic Horizons',
          lessons: [
            { id: 'en-ext1', title: 'Academic Collocations, Inversion & Cross-Cultural Idioms', keyPoint: '"Not only does language connect nations, but it also unlocks human knowledge."' }
          ]
        }
      ]
    },
    questions: [
      { grade: 1, chapterId: 'en10-u15', lessonId: 'en10-u2', type: 'mcq', q: '[Global Success 10 - Unit 2] More and more teenagers are adopting a green lifestyle to reduce their carbon _______.', opts: ['footprint', 'wallpaper', 'schedule', 'instrument'], ans: 0, explain: '"Carbon footprint" (dấu chân carbon) là từ vựng trọng tâm của Unit 2: Humans and the Environment.' },
      { grade: 2, chapterId: 'en11-u110', lessonId: 'en11-u5', type: 'mcq', q: '[Global Success 11 - Unit 6] Trang An Scenic Landscape Complex was the first mixed site in Viet Nam _______ as a World Heritage Site by UNESCO.', opts: ['to be recognised', 'recognising', 'recognise', 'was recognised'], ans: 0, explain: 'Sau các từ thứ tự "the first, the second, the only..." ta dùng mệnh đề nguyên thể có "to" (ở dạng bị động là "to be + V3/ed").' },
      { grade: 3, chapterId: 'en12-u110', lessonId: 'en12-u6', type: 'mcq', q: '[Global Success 12 - Unit 6: AI] Next week, our school library will have an intelligent AI robot _______ new books for students.', opts: ['classify', 'classified by', 'to classifying', 'classifies'], ans: 0, explain: 'Cấu trúc cầu khiến chủ động (Active causative — Unit 6 Lớp 12): have + somebody/something + V_bare (nguyên thể không to).' }
    ]
  },

  // ===========================================================================
  // KHU HƯỚNG NGHIỆP & CÔNG NGHỆ (TÁCH RIÊNG: HĐ TRẢI NGHIỆM HƯỚNG NGHIỆP | CÔNG NGHỆ)
  // ===========================================================================
  'hdtn-hn': {
    id: 'hdtn-hn',
    name: 'HĐ Trải nghiệm, Hướng nghiệp',
    shortName: 'Hướng nghiệp',
    icon: '🧭',
    color: '#0d9488',
    bg: '#ccfbf1',
    bookName: 'SGK Hoạt động Trải nghiệm, Hướng nghiệp — Kết nối tri thức',
    labMode: 'huong-nghiep',
    labName: 'Trắc Nghiệm Mật Mã Nghề Nghiệp Holland (RIASEC)',
    grades: {
      1: [
        {
          id: 'hn10-c1',
          title: 'HĐTN-HN 10: Khám phá Bản thân, Rèn luyện Tự chủ & Tìm hiểu Nghề nghiệp',
          lessons: [
            { id: 'hn10-b1', title: 'Chủ đề 1–3: Phát huy truyền thống nhà trường & Rèn tư duy tích cực, tự chủ', keyPoint: 'Nhận diện điểm mạnh, điểm cần hoàn thiện của bản thân và quản lý cảm xúc tích cực.' },
            { id: 'hn10-b8', title: 'Chủ đề 8 & 9: Tìm hiểu hoạt động sản xuất kinh doanh và Định hướng học tập nghề nghiệp', keyPoint: 'Đối chiếu phẩm chất, năng lực cá nhân với yêu cầu cơ bản của các nhóm nghề trong xã hội.' }
          ]
        }
      ],
      2: [
        {
          id: 'hn11-c1',
          title: 'HĐTN-HN 11: Phát triển Bản thân, Quản lý Tài chính & Phân loại Nhóm nghề Cơ bản',
          lessons: [
            { id: 'hn11-b8', title: 'Chủ đề 8 & 9: Các nhóm nghề cơ bản, Xu hướng thị trường lao động & Đánh giá năng lực nghề', keyPoint: 'Phân tích yêu cầu chuyển đổi số và chuẩn bị kế hoạch rèn luyện kỹ năng mềm phù hợp nhóm nghề.' }
          ]
        }
      ],
      3: [
        {
          id: 'hn12-c1',
          title: 'HĐTN-HN 12: Trưởng thành Tuổi 18, Bản lĩnh Chọn Ngành - Chọn Trường & Thích ứng Nghề',
          lessons: [
            { id: 'hn12-b8', title: 'Chủ đề 8 & 9: Thế giới nghề nghiệp hiện đại và Quyết định lựa chọn nghề, trường đào tạo', keyPoint: 'Ra quyết định chọn ngành/trường dựa trên dữ liệu thực tế về chương trình đào tạo, năng lực bản thân và xu thế xã hội.' }
          ]
        }
      ],
      4: [
        {
          id: 'hn-ext',
          title: 'Hướng nghiệp Mở rộng: Bản đồ Kỹ năng Tương lai 2035 & Công dân Toàn cầu',
          lessons: [
            { id: 'hn-ext1', title: 'Chuyên đề: Mô hình Ikigai, Holland RIASEC & Khả năng Thích ứng Suốt đời', keyPoint: 'Kết hợp năng lực chuyên môn sâu (T-shaped skills) với ngoại ngữ và công nghệ AI.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 3, chapterId: 'hn12-c1', lessonId: 'hn12-b8', type: 'mcq', q: 'Theo Chủ đề 9 SGK HĐTN, Hướng nghiệp 12 (Kết nối tri thức), bước nào sau đây cần thực hiện TRƯỚC khi đưa ra quyết định cuối cùng đăng kí ngành học?', opts: ['Thu thập thông tin chính thống về ngành nghề, hệ thống trường đào tạo và đối chiếu năng lực, hoàn cảnh bản thân', 'Ghi theo cảm hứng nhất thời ngày cuối cùng', 'Không tìm hiểu chuẩn đầu ra của ngành', 'Chọn ngành chỉ vì thích màu đồng phục'], ans: 0, explain: 'Quy trình ra quyết định hướng nghiệp khoa học đòi hỏi thông tin chính xác về ngành đào tạo, cơ hội việc làm và sự phù hợp với phẩm chất - năng lực cá nhân.' }
    ]
  },

  'cong-nghe': {
    id: 'cong-nghe',
    name: 'Môn Công nghệ',
    shortName: 'Công nghệ',
    icon: '⚙️',
    color: '#d97706',
    bg: '#fef3c7',
    bookName: 'SGK Công nghệ — Kết nối tri thức với cuộc sống',
    labMode: 'cong-nghe',
    labName: 'Mô Phỏng Mạch Điện Tử Logic & Hệ Thống Kỹ Thuật',
    grades: {
      1: [
        {
          id: 'cn10-c1',
          title: 'Công nghệ 10: Thiết kế và Công nghệ (Vẽ kỹ thuật & Quy trình Thiết kế Kỹ thuật)',
          lessons: [
            { id: 'cn10-b8', title: 'Chương III: Vẽ kĩ thuật cơ sở (Hình chiếu vuông góc, Hình cắt, Hình chiếu trục đo)', keyPoint: 'Hình chiếu trục đo biểu diễn đồng thời 3 chiều dài, rộng, cao (chính như góc nhìn Isometric của Đảo Bay!).' },
            { id: 'cn10-b17', title: 'Chương IV: Quy trình thiết kế kĩ thuật', keyPoint: 'Xác định vấn đề → Đề xuất giải pháp → Chế tạo nguyên mẫu (Prototype) → Thử nghiệm, đánh giá và hoàn thiện.' }
          ]
        }
      ],
      2: [
        {
          id: 'cn11-c1',
          title: 'Công nghệ 11: Cơ khí Chế tạo, Tự động hóa & Động cơ',
          lessons: [
            { id: 'cn11-b1', title: 'Phần Cơ khí & Robot công nghiệp trong sản xuất thông minh', keyPoint: 'Dây chuyền sản xuất tự động hóa tích hợp cảm biến, cơ cấu chấp hành và bộ điều khiển khả trình PLC.' }
          ]
        }
      ],
      3: [
        {
          id: 'cn12-c1',
          title: 'Công nghệ 12: Công nghệ Điện - Điện tử (Hệ thống điện 3 pha, Linh kiện bán dẫn & Mạch số)',
          lessons: [
            { id: 'cn12-b1', title: 'Phần Điện: Hệ thống điện quốc gia, Mạng điện hạ áp & An toàn - Tiết kiệm điện', keyPoint: 'Lưới điện phân phối sinh hoạt tại Việt Nam có điện áp pha 220V - tần số 50Hz.' },
            { id: 'cn12-b18', title: 'Phần Điện tử: Diode, Transistor, Khuếch đại thuật toán & Cổng logic số (AND, OR, NOT)', keyPoint: 'Các cổng logic cơ bản AND, OR, NOT cấu thành toàn bộ bộ vi xử lý máy tính số!' }
          ]
        }
      ],
      4: [
        {
          id: 'cn-ext',
          title: 'Công nghệ Mở rộng: Năng lượng Mặt Trời, IoT Nhà Thông Minh & In 3D',
          lessons: [
            { id: 'cn-ext1', title: 'Chuyên đề: Pin Quang điện (Solar PV) & Hệ thống IoT Tự động', keyPoint: 'Hiệu ứng quang điện trong bán dẫn Silicon biến đổi trực tiếp ánh nắng mặt trời thành điện năng sạch.' }
          ]
        }
      ]
    },
    questions: [
      { grade: 3, chapterId: 'cn12-c1', lessonId: 'cn12-b18', type: 'mcq', q: 'Trong kĩ thuật điện tử số (SGK Công nghệ 12 KNTT), cổng logic nào chỉ cho đầu ra bằng 1 khi TẤT CẢ các đầu vào đều bằng 1?', opts: ['Cổng AND', 'Cổng OR', 'Cổng NOT', 'Tụ điện xoay chiều'], ans: 0, explain: 'Cổng AND thực hiện phép nhân logic Y = A · B, chỉ bằng 1 khi cả A = 1 và B = 1.' }
    ]
  }
};

// Tự động đảm bảo MỌI BÀI HỌC trong SGK Kết nối tri thức đều luôn có câu hỏi ôn tập bám sát nội dung bài!
export function getFilteredQuestionsForSubject(subjectId, grade, chapterId, lessonId, customQuizzes = []) {
  const subj = KNTT_SUBJECTS[subjectId];
  if (!subj) return [];

  const customMatched = customQuizzes.filter((q) => {
    if (q.subjectId && q.subjectId !== subjectId) return false;
    if (!q.subjectId && q.buildingId) return false;
    if (grade && q.grade && Number(q.grade) !== Number(grade)) return false;
    if (chapterId && chapterId !== 'all' && q.chapterId && q.chapterId !== chapterId) return false;
    if (lessonId && lessonId !== 'all' && q.lessonId && q.lessonId !== lessonId) return false;
    return true;
  });

  const builtInMatched = subj.questions.filter((q) => {
    if (grade && q.grade !== Number(grade)) return false;
    if (chapterId && chapterId !== 'all' && q.chapterId !== chapterId) return false;
    if (lessonId && lessonId !== 'all' && q.lessonId !== lessonId) return false;
    return true;
  });

  const result = [...customMatched, ...builtInMatched];
  if (result.length > 0) return result;

  // Nếu người dùng chọn 1 Bài học cụ thể trong mục lục SGK chưa có câu nhập riêng, sinh ngay câu tự luyện bám đúng Trọng tâm Bài học đó!
  const chapters = subj.grades[grade] || subj.grades[1] || [];
  const lessonsPool = [];
  for (const ch of chapters) {
    if (chapterId && chapterId !== 'all' && ch.id !== chapterId) continue;
    for (const ls of ch.lessons) {
      if (lessonId && lessonId !== 'all' && ls.id !== lessonId) continue;
      lessonsPool.push({ ch, ls });
    }
  }

  return lessonsPool.map(({ ch, ls }) => ({
    grade: Number(grade) || 1,
    chapterId: ch.id,
    lessonId: ls.id,
    type: 'mcq',
    q: `[${ls.title}] Nhận định nào sau đây nêu ĐÚNG trọng tâm kiến thức cốt lõi của bài học trong ${subj.bookName}?`,
    opts: [
      ls.keyPoint,
      'Nội dung bài học không liên quan đến các quy luật thực tiễn hay khoa học ứng dụng.',
      'Mọi đại lượng và khái niệm trong bài đều giữ nguyên giá trị bằng 0 trong mọi điều kiện.',
      'Kiến thức bài này hoàn toàn trái ngược với các chương trước trong sách giáo khoa.'
    ],
    ans: 0,
    explain: `Trọng tâm ${ls.title} (${ch.title}): ${ls.keyPoint}`
  }));
}

