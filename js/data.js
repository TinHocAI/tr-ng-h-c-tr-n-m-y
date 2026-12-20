export const LANDMARK_DATA = {
  'dau-truong': {
    id: 'dau-truong',
    title: 'Đấu trường Tri thức',
    zone: 'Trung tâm phía Bắc • Đấu trường Liên khối 10 - 11 - 12',
    badgeBg: 'linear-gradient(135deg, #ef4444, #f59e0b)',
    iconBg: '#fee2e2',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 17.5L3 6V3H6L17.5 14.5" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 19L19 13M16 16L20 20" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round"/><path d="M9.5 17.5L21 6V3H18L6.5 14.5" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    description: 'Đấu trường học thuật lớn nhất đảo bay! Thách đấu tốc độ 1v1 hoặc tổ đội 3v3 tổng hợp kiến thức THPT Quốc gia theo mùa giải.',
    quiz: {
      question: 'Thử thách Đấu trường: Trong chương trình THPT mới (GDPT 2018), nhóm môn học nào là bắt buộc đối với mọi học sinh cấp THPT?',
      options: [
        'Toán, Ngữ văn, Ngoại ngữ 1, Lịch sử, GDTC, GDQP&AN',
        'Toán, Vật lý, Hóa học, Sinh học, Tin học',
        'Ngữ văn, Địa lý, GDKT&PL, Công nghệ',
        'Chỉ Toán, Ngữ văn và Tiếng Anh'
      ],
      answer: 0
    }
  },
  'tin-hoc': {
    id: 'tin-hoc',
    title: 'Tin học & AI',
    zone: 'Góc Tây Bắc • Tổ hợp Công nghệ số & Robotics',
    badgeBg: 'linear-gradient(135deg, #0284c7, #2563eb)',
    iconBg: '#e0f2fe',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><rect x="6" y="6" width="12" height="12" rx="2.5" stroke="#0284c7" stroke-width="2.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#0ea5e9"/><path d="M9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/></svg>`,
    description: 'Trung tâm lập trình Python, cấu trúc dữ liệu giải thuật, huấn luyện mô hình Trí tuệ nhân tạo (AI) và phòng lab điều khiển Robot tự hành.',
    quiz: {
      question: 'Câu hỏi Tin học THPT: Độ phức tạp thời gian trung bình của thuật toán Tìm kiếm nhị phân (Binary Search) trên mảng đã sắp xếp có n phần tử là?',
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
      answer: 1
    }
  },
  'toan-hoc': {
    id: 'toan-hoc',
    title: 'Tháp Toán học',
    zone: 'Phía Tây • Tháp Lăng kính Giải tích & Hình học không gian',
    badgeBg: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    iconBg: '#ede9fe',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 7H19M9.5 7V17.5M15 7V15.5C15 16.8 15.8 17.5 17 17.5" stroke="#6d28d9" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    description: 'Tháp pha lê đa diện trực quan hóa Hình học không gian Oxyz, Giải tích đạo hàm - tích phân và Xác suất thống kê bằng mô hình 3D tương tác.',
    quiz: {
      question: 'Câu hỏi Toán 12: Đạo hàm của hàm số f(x) = e^(2x) tại điểm x = 0 có giá trị bằng bao nhiêu?',
      options: ['1', '2', 'e²', '0'],
      answer: 1
    }
  },
  'ly-hoa-sinh': {
    id: 'ly-hoa-sinh',
    title: 'Lý - Hóa - Sinh',
    zone: 'Góc Tây Nam • Viện Khoa học Tự nhiên & Nhà kính Sinh thái',
    badgeBg: 'linear-gradient(135deg, #059669, #10b981)',
    iconBg: '#d1fae5',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 3H15M10 3V8.5L5.2 17.2C4.5 18.5 5.4 20 6.9 20H17.1C18.6 20 19.5 18.5 18.8 17.2L14 8.5V3" stroke="#059669" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.2 15H16.8" stroke="#10b981" stroke-width="2"/></svg>`,
    description: 'Tổ hợp thí nghiệm ảo Vật lý thiên văn, phản ứng Hóa học an toàn 3D và nhà vòm kính thực vật Sinh học phân tử.',
    quiz: {
      question: 'Câu hỏi Khoa học Tự nhiên: Hiện tượng cầu vồng đôi xuất hiện trên bầu trời sau cơn mưa chủ yếu do hiện tượng quang học nào của ánh sáng Mặt Trời qua giọt nước?',
      options: [
        'Tán sắc và phản xạ ánh sáng bên trong các giọt nước mưa',
        'Nhiễu xạ ánh sáng qua đám mây tích điện',
        'Giao thoa sóng âm thanh và hơi nước',
        'Hấp thụ tia tử ngoại của tầng ozon'
      ],
      answer: 0
    }
  },
  'van-hoc': {
    id: 'van-hoc',
    title: 'Văn học & Nghệ thuật',
    zone: 'Trung tâm phía Tây • Thư viện Cổ điển & Hội trường Sáng tác',
    badgeBg: 'linear-gradient(135deg, #e11d48, #f43f5e)',
    iconBg: '#ffe4e6',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11C12.1 4 13 4.9 13 6V19.5C13 18.7 12.3 18 11.5 18H5.5C4.7 18 4 17.3 4 16.5V5.5Z" stroke="#e11d48" stroke-width="2"/><path d="M20 5.5C20 4.7 19.3 4 18.5 4H13C11.9 4 11 4.9 11 6V19.5C11 18.7 11.7 18 12.5 18H18.5C19.3 18 20 17.3 20 16.5V5.5Z" stroke="#e11d48" stroke-width="2"/></svg>`,
    description: 'Không gian mái ngói đỏ truyền thống dành cho đọc hiểu văn bản Ngữ văn, sân khấu hóa tác phẩm văn học, âm nhạc và mỹ thuật sáng tạo.',
    quiz: {
      question: 'Câu hỏi Ngữ văn THPT: Tác phẩm "Truyện Kiều" của đại thi hào Nguyễn Du được sáng tác theo thể thơ truyền thống nào của dân tộc?',
      options: ['Thơ lục bát', 'Song thất lục bát', 'Thất ngôn bát cú', 'Thơ tự do'],
      answer: 0
    }
  },
  'goc-giao-vien': {
    id: 'goc-giao-vien',
    title: 'Góc Giáo viên',
    zone: 'Gần Quảng trường Trung tâm • Hội đồng Sư phạm & Quản lý lớp',
    badgeBg: 'linear-gradient(135deg, #d97706, #f59e0b)',
    iconBg: '#fef3c7',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3L2 8L12 13L22 8L12 3Z" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 10.6V15.5C6 17.4 8.7 19 12 19C15.3 19 18 17.4 18 15.5V10.6" stroke="#b45309" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    description: 'Trung tâm điều phối giảng dạy dành cho thầy cô THPT: giao bài tập theo năng lực, tạo đề thi trắc nghiệm AI và theo dõi tiến độ học tập theo thời gian thực.',
    isTeacherZone: true,
    quiz: {
      question: 'Góc Sư phạm số: Tính năng nào giúp giáo viên cá nhân hóa lộ trình ôn tập cho từng học sinh Khối 10 - 11 - 12 trên Trường Học Trên Mây?',
      options: [
        'Bản đồ năng lực AI tự động gợi ý nhiệm vụ bù lấp lỗ hổng kiến thức',
        'Chỉ chấm điểm thủ công trên giấy',
        'Giới hạn học sinh chỉ học 1 môn duy nhất',
        'Tắt toàn bộ thống kê tiến độ lớp học'
      ],
      answer: 0
    }
  },
  'su-dia-gdkt': {
    id: 'su-dia-gdkt',
    title: 'Sử - Địa - GDKT',
    zone: 'Góc Đông Bắc • Bảo tàng Lịch sử, Địa cầu & Kinh tế Pháp luật',
    badgeBg: 'linear-gradient(135deg, #b45309, #d97706)',
    iconBg: '#ffedd5',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 9L12 4L21 9H3Z" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/><path d="M6 9V17M10 9V17M14 9V17M18 9V17M4 20H20" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/></svg>`,
    description: 'Bảo tàng tân cổ điển lưu giữ dòng thời gian Lịch sử Việt Nam & thế giới, sa bàn Địa lý tự nhiên - kinh tế và mô phỏng Giáo dục Kinh tế & Pháp luật.',
    quiz: {
      question: 'Câu hỏi Lịch sử Việt Nam: Chiến thắng Điện Biên Phủ lừng lẫy năm châu, chấn động địa cầu diễn ra vào năm nào?',
      options: ['Năm 1945', 'Năm 1954', 'Năm 1968', 'Năm 1975'],
      answer: 1
    }
  },
  'tieng-anh': {
    id: 'tieng-anh',
    title: 'Tiếng Anh',
    zone: 'Phía Đông • Học viện Ngôn ngữ Quốc tế & Giao tiếp Toàn cầu',
    badgeBg: 'linear-gradient(135deg, #0ea5e9, #3b82f6)',
    iconBg: '#dbeafe',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#2563eb" stroke-width="2.1"/><path d="M3 12H21M12 3C14.7 5.6 16 8.7 16 12C16 15.3 14.7 18.4 12 21C9.3 18.4 8 15.3 8 12C8 8.7 9.3 5.6 12 3Z" stroke="#2563eb" stroke-width="1.9"/></svg>`,
    description: 'Luyện nghe - nói phản xạ cùng trợ lý AI bản ngữ, chinh phục từ vựng học thuật IELTS / THPT Quốc gia và giao lưu văn hóa đa quốc gia.',
    quiz: {
      question: 'English Challenge: Choose the correct sentence using the third conditional:',
      options: [
        'If it had not rained, we would not have seen this double rainbow.',
        'If it did not rain, we will not have seen this double rainbow.',
        'If it has not rained, we would see this double rainbow.',
        'Unless it rains, we would have seen this double rainbow.'
      ],
      answer: 0
    }
  },
  'huong-nghiep': {
    id: 'huong-nghiep',
    title: 'Hướng nghiệp',
    zone: 'Đông Nam • Tổ hợp Trải nghiệm Nghề nghiệp & La bàn Tương lai',
    badgeBg: 'linear-gradient(135deg, #0d9488, #14b8a6)',
    iconBg: '#ccfbf1',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#0d9488" stroke-width="2.1"/><polygon points="15.8,8.2 13.6,13.6 8.2,15.8 10.4,10.4" fill="#0d9488"/></svg>`,
    description: 'Khám phá bản thân qua trắc nghiệm Holland & MBTI, tham quan mô phỏng nhóm ngành Kỹ thuật, Y sinh, Kinh tế số, Sư phạm và Nghệ thuật sáng tạo.',
    quiz: {
      question: 'Câu hỏi Hướng nghiệp: Khi lựa chọn tổ hợp môn học ở lớp 10 và định hướng nghề nghiệp tương lai, yếu tố cốt lõi cần kết hợp hài hòa là gì?',
      options: [
        'Sở thích cá nhân, năng lực bản thân và nhu cầu thực tế của xã hội',
        'Chỉ chọn theo đám đông bạn bè mà không cần tìm hiểu ngành',
        'Chỉ dựa vào tên ngành nghe thật kêu',
        'Không cần chuẩn bị kỹ năng mềm từ bậc THPT'
      ],
      answer: 0
    }
  },
  'khu-giai-tri': {
    id: 'khu-giai-tri',
    title: 'Khu Giải trí',
    zone: 'Cực Đông • Tổ hợp Thể thao, Leo núi & Vòng quay Lễ hội',
    badgeBg: 'linear-gradient(135deg, #f97316, #ec4899)',
    iconBg: '#fce7f3',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M7 4H17V9.5C17 12.3 14.8 14.5 12 14.5C9.2 14.5 7 12.3 7 9.5V4Z" stroke="#db2777" stroke-width="2.1"/><path d="M12 14.5V19M8.5 19.5H15.5" stroke="#db2777" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    description: 'Nạp lại 100% Năng lượng sau giờ học căng thẳng với đường chạy điền kinh, sân bóng rổ, tường leo núi, lều lễ hội CLB và vòng đu quay ngắm toàn cảnh đảo bay!',
    quiz: {
      question: 'Thử thách Rèn luyện Thể chất & Tinh thần: Hoạt động nghỉ giải lao vận động nhẹ sau mỗi 45 phút học tập (phương pháp Pomodoro) mang lại lợi ích gì?',
      options: [
        'Tăng tuần hoàn máu não, giảm mỏi mắt và củng cố trí nhớ dài hạn',
        'Làm quên hết toàn bộ bài vừa học',
        'Khiến cơ thể mất hết năng lượng cả tuần',
        'Không có tác dụng gì đối với sự tập trung'
      ],
      answer: 0
    }
  },
  'cua-hang': {
    id: 'cua-hang',
    title: 'Cửa hàng',
    zone: 'Bến cảng phía Nam • Phố sách, Quầy lưu niệm & Café Bến thuyền',
    badgeBg: 'linear-gradient(135deg, #db2777, #9333ea)',
    iconBg: '#fae8ff',
    iconSvg: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 5H5.2L6.8 14.5H17.8L19.8 7.5H6" stroke="#c026d3" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8.5" cy="18.5" r="1.6" fill="#c026d3"/><circle cx="16.5" cy="18.5" r="1.6" fill="#c026d3"/></svg>`,
    description: 'Bến cảng tấp nập nơi học sinh dùng Xu & Sao đổi ô cầu vồng, balo học viện, sách tham khảo tinh tuyển, vật phẩm trang trí avatar và thẻ nhân đôi kinh nghiệm.',
    isShopZone: true
  }
};

export const DAILY_QUESTS = [
  { id: 'q1', title: 'Chinh phục Tháp Toán học', desc: 'Giải đúng 1 câu đố tại Tháp Toán học hoặc Đấu trường', rewardXu: 300, rewardSao: 5, done: false },
  { id: 'q2', title: 'Khám phá Khoa học sau cơn mưa', desc: 'Ghé thăm khu Lý - Hóa - Sinh và hoàn thành thử thách quang học', rewardXu: 350, rewardSao: 8, done: false },
  { id: 'q3', title: 'Giao lưu Ngôn ngữ Quốc tế', desc: 'Hoàn thành câu hỏi Tiếng Anh tại Học viện Ngôn ngữ', rewardXu: 250, rewardSao: 5, done: true }
];

export const SHOP_ITEMS = [
  { id: 's1', name: 'Ô Cầu Vồng Quang Học', desc: 'Phụ kiện đi mưa lấp lánh ánh nắng mặt trời', price: 1200, icon: '☂️' },
  { id: 's2', name: 'Balo Phi Hành Gia AI', desc: 'Tăng +10% Xu thưởng khi giải đố Tin học & Toán', price: 2400, icon: '🎒' },
  { id: 's3', name: 'Sổ Tay Sơ Đồ Tư Duy THPT', desc: 'Tổng hợp công thức trọng tâm Khối 10 - 11 - 12', price: 950, icon: '📘' },
  { id: 's4', name: 'Trà Đào Cam Sả Bến Cảng', desc: 'Hồi phục ngay 100% Năng lượng học tập', price: 450, icon: '🍹' }
];

export const LEADERBOARD_DATA = [
  { rank: 1, name: 'Nguyễn Minh Anh', grade: 'Lớp 12A1', stars: 1280, badge: '🥇' },
  { rank: 2, name: 'Trần Quốc Bảo', grade: 'Lớp 11T2', stars: 1195, badge: '🥈' },
  { rank: 3, name: 'Lê Hoàng Ngọc Diệp', grade: 'Lớp 10A3', stars: 1120, badge: '🥉' },
  { rank: 4, name: 'Bạn (Học viên THPT)', grade: 'Khối 10 - 11 - 12', stars: 450, badge: '⭐', isMe: true }
];

