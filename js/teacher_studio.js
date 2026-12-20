import { LANDMARK_DATA } from './data.js';
import { KNTT_SUBJECTS, getFilteredQuestionsForSubject } from './kntt_curriculum.js';
import { parseUploadedExamFile, parseExamText } from './exam_parser.js';
import { mountChimneyThiefShow } from './thief_show.js';
import {
  mountSantaSleighShow,
  mountChristmasTreeShow,
  mountReindeerRaceShow
} from './christmas_caller.js';

const ROSTER_MAP_KEY = 'thtm_teacher_rosters_v2';
const PIN_STORAGE_KEY = 'thtm_teacher_pin_v1';

const DEFAULT_ROSTERS = {
  'Lớp 12A1': [
    'Nguyễn Minh Anh',
    'Trần Quốc Bảo',
    'Lê Hoàng Ngọc Diệp',
    'Phạm Gia Huy',
    'Võ Thảo Vy',
    'Đặng Tuấn Kiệt',
    'Hoàng Khánh Linh',
    'Bùi Đức Mạnh'
  ],
  'Lớp 11T2': [
    'Ngô Gia Hân',
    'Lý Minh Khôi',
    'Trịnh Bảo Ngọc',
    'Đỗ Quang Vinh',
    'Phan Thanh Trúc',
    'Vũ Anh Tuấn'
  ],
  'Lớp 10A3': [
    'Nguyễn Hải Đăng',
    'Lê Phương Nhi',
    'Trần Gia Bảo',
    'Huỳnh Ngọc Ánh',
    'Phạm Minh Nhật',
    'Đào Thảo Nguyên'
  ]
};

function loadRosters() {
  try {
    const raw = localStorage.getItem(ROSTER_MAP_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_ROSTERS);
  } catch {
    return structuredClone(DEFAULT_ROSTERS);
  }
}

function saveRosters(map) {
  try {
    localStorage.setItem(ROSTER_MAP_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function loadPin() {
  try {
    return localStorage.getItem(PIN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function savePin(pin) {
  try {
    if (pin) localStorage.setItem(PIN_STORAGE_KEY, pin);
    else localStorage.removeItem(PIN_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

let sessionUnlocked = false;

export function mountTeacherStudioFull(container, ctx) {
  const savedPin = loadPin();
  if (savedPin && !sessionUnlocked) {
    container.innerHTML = `
      <div class="lab-box" style="text-align:center;padding:28px 20px;">
        <div style="font-size:2.4rem;margin-bottom:6px;">🔐</div>
        <h3 class="lab-heading">Góc Giáo Viên Đang Khóa Bằng Mã PIN</h3>
        <p class="lab-sub">Nhập mã PIN 4 số của Thầy/Cô để mở bảng điều khiển giảng dạy &amp; kho đáp án.</p>
        <div style="display:flex;justify-content:center;gap:8px;margin-top:12px;">
          <input id="tc-pin-input" type="password" maxlength="4" class="lab-input" style="max-width:140px;text-align:center;letter-spacing:0.35em;font-size:1.1rem;" placeholder="••••" />
          <button class="primary-game-btn" id="tc-pin-unlock" type="button">Mở khóa</button>
        </div>
        <div id="tc-pin-err" style="color:#dc2626;font-size:0.78rem;font-weight:800;margin-top:8px;"></div>
      </div>
    `;
    const inp = container.querySelector('#tc-pin-input');
    const tryUnlock = () => {
      if (inp.value === savedPin) {
        sessionUnlocked = true;
        ctx.showToast('🔓 Đã mở khóa Góc Giáo viên!');
        mountTeacherStudioFull(container, ctx);
      } else {
        container.querySelector('#tc-pin-err').textContent = 'Mã PIN chưa đúng, vui lòng thử lại!';
      }
    };
    container.querySelector('#tc-pin-unlock').addEventListener('click', tryUnlock);
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') tryUnlock();
    });
    return null;
  }

  let currentPage = 'home'; // 'home' | 'caller' | 'teams' | 'exam' | 'assign' | 'analytics' | 'author' | 'pin'
  let pageCleanup = null;

  const PAGES = [
    {
      id: 'caller',
      icon: '🛷',
      bg: '#fee2e2',
      title: 'Gọi tên Học sinh Giáng Sinh',
      desc: 'Bấm 1 nút: Kẻ Trộm chui ống khói cuỗm tất/quà có tên (toàn màn hình), Xe Tuần Lộc, Cây Thông, Đua Tuần Lộc & Chia nhóm.'
    },
    {
      id: 'teams',
      icon: '🏆',
      bg: '#fee2e2',
      title: 'Đấu trường 4 Tổ Trên Lớp',
      desc: 'Bảng điểm cỡ lớn chiếu Tivi, đồng hồ đếm ngược 20s và rút câu hỏi SGK Kết nối tri thức.'
    },
    {
      id: 'exam',
      icon: '📝',
      bg: '#dbeafe',
      title: 'Tạo Đề & Trộn Mã Đề In Giấy',
      desc: 'Xuất đề kiểm tra theo Chương/Bài SGK kèm mã đề 101–104 và Phiếu Đáp án Giáo viên.'
    },
    {
      id: 'assign',
      icon: '📌',
      bg: '#dcfce7',
      title: 'Giao Nhiệm vụ Gắn Cờ 3D',
      desc: 'Đánh dấu nhiệm vụ trực tiếp lên tòa nhà 3D, gửi thông báo tới Hộp thư & Sổ Nhiệm vụ.'
    },
    {
      id: 'analytics',
      icon: '📊',
      bg: '#ede9fe',
      title: 'Thống kê & Điểm nóng Hay sai',
      desc: 'Biểu đồ thông thạo 15 môn học và danh sách câu hỏi học sinh hay nhầm lẫn.'
    },
    {
      id: 'author',
      icon: '📚',
      bg: '#fae8ff',
      title: 'Kho Biên soạn & Chia sẻ .JSON',
      desc: 'Soạn đủ 3 dạng thi mới (MCQ, Đúng/Sai, Trả lời ngắn), dán đề Word hoặc xuất/nhập file.'
    },
    {
      id: 'pin',
      icon: '🔐',
      bg: '#f1f5f9',
      title: 'Cài đặt Khóa PIN Lớp học',
      desc: 'Bật hoặc tắt mã PIN 4 số bảo vệ kho đáp án khi học sinh dùng chung máy chiếu.'
    }
  ];

  function renderBreadcrumb(title, backTarget = 'home', backLabel = '← Sảnh Góc Giáo viên') {
    return `
      <div class="page-breadcrumb-bar">
        <button class="page-back-btn" id="tc-go-back" type="button">${backLabel}</button>
        <div class="page-crumb-trail">🏠 Góc Giáo viên &nbsp;&gt;&nbsp; <strong>${title}</strong></div>
      </div>
    `;
  }

  function navigate(pageId) {
    if (typeof pageCleanup === 'function') {
      pageCleanup();
      pageCleanup = null;
    }
    currentPage = pageId;

    if (currentPage === 'home') {
      container.innerHTML = `
        <div class="lab-box">
          <h3 class="lab-heading">🎓 Sảnh Chính Góc Giáo Viên — Chọn Không Gian Làm Việc</h3>
          <p class="lab-sub">Mỗi công cụ được tách thành một trang riêng rộng rãi, rõ nét để Thầy/Cô dễ thao tác và trình chiếu trên lớp.</p>
          <div class="portal-cards-grid" style="margin-top:10px;">
            ${PAGES.map(
              (p) => `
              <button class="portal-tile-card tc-page-tile" data-page="${p.id}" type="button">
                <span class="portal-tile-icon" style="background:${p.bg}">${p.icon}</span>
                <div>
                  <div class="portal-tile-title">${p.title}</div>
                  <div class="portal-tile-desc">${p.desc}</div>
                </div>
              </button>
            `
            ).join('')}
          </div>
        </div>
      `;
      container.querySelectorAll('.tc-page-tile').forEach((btn) => {
        btn.addEventListener('click', () => navigate(btn.dataset.page));
      });
      return;
    }

    const meta = PAGES.find((p) => p.id === currentPage);
    container.innerHTML = `
      ${renderBreadcrumb(`${meta.icon} ${meta.title}`)}
      <div id="tc-dedicated-stage"></div>
    `;
    container.querySelector('#tc-go-back').addEventListener('click', () => navigate('home'));

    const stage = container.querySelector('#tc-dedicated-stage');
    if (currentPage === 'caller') pageCleanup = renderCallerPage(stage, ctx);
    else if (currentPage === 'teams') pageCleanup = renderTeamsPage(stage, ctx);
    else if (currentPage === 'exam') pageCleanup = renderExamPage(stage, ctx);
    else if (currentPage === 'assign') pageCleanup = renderAssignPage(stage, ctx);
    else if (currentPage === 'analytics') pageCleanup = renderAnalyticsPage(stage, ctx);
    else if (currentPage === 'author') pageCleanup = renderAuthorPage(stage, ctx);
    else if (currentPage === 'pin') pageCleanup = renderPinPage(stage, ctx, () => mountTeacherStudioFull(container, ctx));
  }

  navigate('home');
  return () => {
    if (typeof pageCleanup === 'function') pageCleanup();
  };
}

// ============================================================================
// TRANG RIÊNG 1: GỌI TÊN HỌC SINH GIÁNG SINH 1-CLICK & QUẢN LÝ LỚP
// ============================================================================
function renderCallerPage(stage, ctx) {
  let rosters = loadRosters();
  let classNames = Object.keys(rosters);
  let activeClass = classNames[0] || 'Lớp 12A1';
  let remaining = [...(rosters[activeClass] || [])];
  let callStyle = 'thief'; // 'thief' | 'santa' | 'tree' | 'race' | 'cards' | 'groups' | 'roster'
  let excludePicked = true;
  let soundEnabled = true;
  let revealedCards = new Set();
  let subCleanup = null;

  function pickOneStudent() {
    if (remaining.length === 0) remaining = [...(rosters[activeClass] || [])];
    if (!remaining.length) {
      ctx.showToast('⚠️ Danh sách lớp đang trống!');
      return null;
    }
    const idx = Math.floor(Math.random() * remaining.length);
    const name = remaining[idx];
    if (excludePicked) remaining.splice(idx, 1);
    return name;
  }

  function markPickedByName(name) {
    if (!excludePicked) return;
    const idx = remaining.indexOf(name);
    if (idx >= 0) remaining.splice(idx, 1);
  }

  function getActivePool() {
    if (remaining.length === 0) remaining = [...(rosters[activeClass] || [])];
    return remaining;
  }

  function render() {
    if (typeof subCleanup === 'function') {
      subCleanup();
      subCleanup = null;
    }
    const fullList = rosters[activeClass] || [];

    const styleTabs = [
      { id: 'thief', label: '🕵️ Kẻ Trộm Ống Khói (Toàn màn hình)' },
      { id: 'santa', label: '🛷 Xe Tuần Lộc Thả Thư' },
      { id: 'tree', label: '🎄 Cây Thông Quả Châu' },
      { id: 'race', label: '🏁 Đua Tuần Lộc' },
      { id: 'cards', label: '🃏 Lật Thẻ Bí ẩn' },
      { id: 'groups', label: '👥 Chia Nhóm' },
      { id: 'roster', label: '📋 Danh sách Lớp' }
    ];

    stage.innerHTML = `
      <div class="lab-box">
        <div class="lab-top-row">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span style="font-size:0.82rem;font-weight:900;">Lớp:</span>
            <select id="cl-class-sel" class="lab-select">
              ${Object.keys(rosters).map((c) => `<option value="${c}" ${c === activeClass ? 'selected' : ''}>${c} (${rosters[c].length} HS)</option>`).join('')}
            </select>
            <label style="display:flex;align-items:center;gap:5px;font-size:0.75rem;font-weight:700;cursor:pointer;">
              <input type="checkbox" id="cl-excl" ${excludePicked ? 'checked' : ''} /> Không lặp lại
            </label>
            <label style="display:flex;align-items:center;gap:5px;font-size:0.75rem;font-weight:700;cursor:pointer;">
              <input type="checkbox" id="cl-snd" ${soundEnabled ? 'checked' : ''} /> 🔊 Chuông Noel
            </label>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="quiz-opt-btn" id="cl-reset-rem" type="button" style="padding:5px 11px;font-size:0.75rem;">↺ Nạp đủ ${fullList.length} bạn</button>
            <button class="primary-game-btn" id="cl-bonus" type="button" style="padding:6px 12px;font-size:0.75rem;">⭐ Thưởng +100 Xu</button>
          </div>
        </div>

        <div class="call-style-bar">
          ${styleTabs.map((t) => `<button class="sublab-pill ${callStyle === t.id ? 'active' : ''}" data-st="${t.id}" type="button">${t.label}</button>`).join('')}
        </div>

        <div id="cl-style-stage"></div>
      </div>
    `;

    stage.querySelector('#cl-class-sel').addEventListener('change', (e) => {
      activeClass = e.target.value;
      remaining = [...(rosters[activeClass] || [])];
      revealedCards = new Set();
      render();
    });
    stage.querySelector('#cl-excl').addEventListener('change', (e) => {
      excludePicked = e.target.checked;
    });
    stage.querySelector('#cl-snd').addEventListener('change', (e) => {
      soundEnabled = e.target.checked;
      const thSnd = stage.querySelector('#th-snd');
      if (thSnd) thSnd.textContent = soundEnabled ? '🔊' : '🔇';
    });
    stage.querySelector('#cl-reset-rem').addEventListener('click', () => {
      remaining = [...fullList];
      revealedCards = new Set();
      ctx.showToast(`↺ Đã nạp đủ ${remaining.length} học sinh ${activeClass}!`);
      render();
    });
    stage.querySelector('#cl-bonus').addEventListener('click', () => {
      ctx.addReward(100, 2, '⭐ Thầy/Cô đã thưởng +100 Xu • +2 Sao cho học sinh phát biểu!');
    });

    stage.querySelectorAll('.call-style-bar .sublab-pill').forEach((b) => {
      b.addEventListener('click', () => {
        callStyle = b.dataset.st;
        render();
      });
    });

    const subStage = stage.querySelector('#cl-style-stage');
    const showHelpers = {
      pickStudent: pickOneStudent,
      getPool: getActivePool,
      getAll: () => rosters[activeClass] || [],
      markPicked: markPickedByName,
      getRemainingCount: () => remaining.length || fullList.length,
      soundOn: () => soundEnabled,
      setSoundOn: (val) => {
        soundEnabled = Boolean(val);
        const cb = stage.querySelector('#cl-snd');
        if (cb) cb.checked = soundEnabled;
      },
      onReveal: (name) => ctx.showToast(`🎅 Giáng Sinh gọi tên bạn: ${name}!`)
    };

    if (callStyle === 'thief') subCleanup = mountChimneyThiefShow(subStage, showHelpers);
    else if (callStyle === 'santa') subCleanup = mountSantaSleighShow(subStage, showHelpers);
    else if (callStyle === 'tree') subCleanup = mountChristmasTreeShow(subStage, showHelpers);
    else if (callStyle === 'race') subCleanup = mountReindeerRaceShow(subStage, showHelpers);
    else if (callStyle === 'cards') renderMysteryCardsCaller(subStage);
    else if (callStyle === 'groups') renderGroupSplitter(subStage);
    else renderRosterEditor(subStage);
  }

  function renderMysteryCardsCaller(sub) {
    const list = rosters[activeClass] || [];
    const shuffled = [...list].sort((a, b) => a.localeCompare(b));
    sub.innerHTML = `
      <p class="lab-sub">Bấm vào một tấm <strong>Thẻ Bài Bí Ẩn</strong> bất kỳ để lật tên học sinh lên trả lời:</p>
      <div class="mystery-cards-grid">
        ${shuffled
          .map((name, i) => {
            const isRev = revealedCards.has(name);
            return `<button class="mystery-card-btn ${isRev ? 'revealed' : ''}" data-name="${name}" type="button" ${isRev ? 'disabled' : ''}>
              ${isRev ? `🌟 ${name}` : `❓ Thẻ #${i + 1}`}
            </button>`;
          })
          .join('')}
      </div>
    `;
    sub.querySelectorAll('.mystery-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        revealedCards.add(name);
        btn.classList.add('revealed');
        btn.disabled = true;
        btn.textContent = `🌟 ${name}`;
        ctx.showToast(`🃏 Đã lật trúng thẻ của bạn: ${name}!`);
      });
    });
  }

  function renderGroupSplitter(sub) {
    sub.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:0.82rem;font-weight:800;">Chia lớp ${activeClass} thành:</span>
        <select id="grp-cnt" class="lab-select">
          <option value="2">2 Nhóm</option>
          <option value="3">3 Nhóm</option>
          <option value="4" selected>4 Tổ / 4 Nhóm</option>
          <option value="6">6 Nhóm nhỏ</option>
        </select>
        <button class="primary-game-btn" id="grp-go" type="button" style="padding:7px 15px;font-size:0.78rem;">🔀 Trộn &amp; Chia nhóm ngay</button>
      </div>
      <div id="grp-out" class="group-columns-grid"></div>
    `;
    const cntSel = sub.querySelector('#grp-cnt');
    const out = sub.querySelector('#grp-out');
    const splitNow = () => {
      const k = Number(cntSel.value);
      const shuffled = [...(rosters[activeClass] || [])].sort(() => Math.random() - 0.5);
      const groups = Array.from({ length: k }, () => []);
      shuffled.forEach((name, idx) => groups[idx % k].push(name));
      out.innerHTML = groups
        .map(
          (members, gi) => `
        <div class="mini-card" style="padding:10px;">
          <div class="mini-card-title" style="color:#1d4ed8;">🚩 Nhóm ${gi + 1} (${members.length})</div>
          <div style="font-size:0.78rem;line-height:1.55;color:#1e293b;">${members.map((m) => `• ${m}`).join('<br/>')}</div>
        </div>
      `
        )
        .join('');
    };
    sub.querySelector('#grp-go').addEventListener('click', splitNow);
    splitNow();
  }

  function renderRosterEditor(sub) {
    sub.innerHTML = `
      <div style="display:grid;gap:8px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="ed-new-cls" class="lab-input" style="max-width:190px;" placeholder="Tên lớp mới (VD: 12A5)..." />
          <button class="quiz-opt-btn" id="ed-add-cls" type="button" style="padding:7px 13px;font-size:0.77rem;">➕ Thêm lớp mới</button>
        </div>
        <textarea id="ed-list" rows="6" class="lab-input" placeholder="Nhập danh sách học sinh, mỗi dòng 1 tên...">${(rosters[activeClass] || []).join('\n')}</textarea>
        <button class="primary-game-btn" id="ed-save" type="button" style="width:fit-content;padding:8px 16px;">💾 Lưu Danh sách ${activeClass}</button>
      </div>
    `;
    sub.querySelector('#ed-add-cls').addEventListener('click', () => {
      const cName = sub.querySelector('#ed-new-cls').value.trim();
      if (!cName) return;
      if (!rosters[cName]) rosters[cName] = ['Học sinh 1', 'Học sinh 2', 'Học sinh 3', 'Học sinh 4'];
      activeClass = cName;
      remaining = [...rosters[activeClass]];
      saveRosters(rosters);
      render();
    });
    sub.querySelector('#ed-save').addEventListener('click', () => {
      rosters[activeClass] = sub
        .querySelector('#ed-list')
        .value.split('\n')
        .map((x) => x.trim())
        .filter(Boolean);
      remaining = [...rosters[activeClass]];
      saveRosters(rosters);
      ctx.showToast(`💾 Đã lưu danh sách ${activeClass} (${remaining.length} học sinh)!`);
      render();
    });
  }

  render();
  return () => {
    if (typeof subCleanup === 'function') subCleanup();
  };
}

// ============================================================================
// TRANG RIÊNG 2: ĐẤU TRƯỜNG 4 TỔ TRÊN LỚP
// ============================================================================
function renderTeamsPage(stage, ctx) {
  const teamScores = [0, 0, 0, 0];
  let teamSeconds = 20;
  let teamTimerId = null;
  let currentLiveQ = null;
  const subjEntries = Object.values(KNTT_SUBJECTS);
  const teamColors = ['#ef4444', '#0ea5e9', '#10b981', '#f59e0b'];

  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-top-row">
        <h3 class="lab-heading">🏆 Bảng Thi Đấu 4 Tổ Trên Máy Chiếu</h3>
        <div style="display:flex;gap:7px;align-items:center;">
          <span id="tm-clock" style="background:#fee2e2;color:#b91c1c;padding:4px 13px;border-radius:999px;font-weight:900;font-size:0.95rem;">⏱️ 20s</span>
          <button class="primary-game-btn" id="tm-start" type="button" style="padding:6px 14px;font-size:0.78rem;">▶ Bắt đầu 20s</button>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin:10px 0 14px;" id="tm-grid"></div>

      <div style="display:flex;gap:8px;margin-bottom:9px;flex-wrap:wrap;">
        <select id="tm-subj" class="lab-select" style="flex:1;">
          ${subjEntries.map((s) => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}
        </select>
        <button class="primary-game-btn" id="tm-draw" type="button" style="padding:8px 16px;">🎯 Rút 1 Câu hỏi SGK Kết nối tri thức</button>
      </div>
      <div id="tm-q-box" class="lab-result-pill" style="font-size:0.9rem;">
        Bấm <strong>"Rút 1 Câu hỏi SGK"</strong> để chiếu đề cho 4 Tổ giơ tay giành quyền trả lời!
      </div>
    </div>
  `;

  const grid = stage.querySelector('#tm-grid');
  function drawTeams() {
    grid.innerHTML = teamScores
      .map(
        (sc, i) => `
      <div style="padding:12px 8px;border-radius:16px;background:#ffffff;border:2.5px solid ${teamColors[i]};text-align:center;">
        <div style="font-size:0.86rem;font-weight:900;color:${teamColors[i]};">TỔ ${i + 1}</div>
        <div style="font-size:1.45rem;font-weight:900;color:#0f172a;margin:4px 0;">${sc}</div>
        <div style="display:flex;justify-content:center;gap:5px;">
          <button class="quiz-opt-btn tm-pt" data-i="${i}" data-d="10" type="button" style="padding:4px 10px;font-size:0.78rem;">+10</button>
          <button class="quiz-opt-btn tm-pt" data-i="${i}" data-d="-5" type="button" style="padding:4px 10px;font-size:0.78rem;">-5</button>
        </div>
      </div>
    `
      )
      .join('');
    grid.querySelectorAll('.tm-pt').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.i);
        teamScores[idx] = Math.max(0, teamScores[idx] + Number(b.dataset.d));
        drawTeams();
      });
    });
  }
  drawTeams();

  const clk = stage.querySelector('#tm-clock');
  const startBtn = stage.querySelector('#tm-start');
  startBtn.addEventListener('click', () => {
    if (teamTimerId) {
      clearInterval(teamTimerId);
      teamTimerId = null;
      startBtn.textContent = '▶ Bắt đầu 20s';
    } else {
      teamSeconds = 20;
      clk.textContent = '⏱️ 20s';
      startBtn.textContent = '⏸ Dừng';
      teamTimerId = setInterval(() => {
        teamSeconds--;
        clk.textContent = `⏱️ ${teamSeconds}s`;
        if (teamSeconds <= 0) {
          clearInterval(teamTimerId);
          teamTimerId = null;
          startBtn.textContent = '▶ Bắt đầu 20s';
          clk.textContent = '⏰ Hết giờ!';
        }
      }, 1000);
    }
  });

  const qBox = stage.querySelector('#tm-q-box');
  stage.querySelector('#tm-draw').addEventListener('click', () => {
    const sId = stage.querySelector('#tm-subj').value;
    const allQ = [
      ...getFilteredQuestionsForSubject(sId, 1, 'all', 'all', ctx.getCustomQuizzes()),
      ...getFilteredQuestionsForSubject(sId, 2, 'all', 'all', ctx.getCustomQuizzes()),
      ...getFilteredQuestionsForSubject(sId, 3, 'all', 'all', ctx.getCustomQuizzes())
    ];
    if (!allQ.length) return;
    currentLiveQ = allQ[Math.floor(Math.random() * allQ.length)];
    qBox.innerHTML = `
      <div style="font-weight:900;color:#0f172a;font-size:0.96rem;">❓ ${currentLiveQ.q}</div>
      <div style="margin-top:8px;"><button class="quiz-opt-btn" id="tm-reveal" type="button" style="padding:5px 12px;font-size:0.78rem;">👁️ Chiếu đáp án &amp; giải thích</button></div>
      <div id="tm-ans-out" style="margin-top:7px;color:#15803d;font-weight:800;"></div>
    `;
    stage.querySelector('#tm-reveal').addEventListener('click', () => {
      const ansText =
        currentLiveQ.type === 'tf'
          ? currentLiveQ.statements.map((s) => `${s.text.slice(0, 2)} ${s.ans ? 'Đúng' : 'Sai'}`).join(' | ')
          : currentLiveQ.type === 'short'
          ? currentLiveQ.accepted[0]
          : currentLiveQ.opts?.[currentLiveQ.ans] || '';
      stage.querySelector('#tm-ans-out').innerHTML = `✅ Đáp án: ${ansText}<br/><span style="color:#334155;font-weight:600;">${currentLiveQ.explain}</span>`;
    });
  });

  return () => {
    if (teamTimerId) clearInterval(teamTimerId);
  };
}

// ============================================================================
// TRANG RIÊNG 3: PHÒNG TẠO ĐỀ & TRỘN MÃ ĐỀ (HỖ TRỢ TẢI FILE .DOCX / .TXT / .JSON HOẶC RÚT TỪ SGK)
// ============================================================================
function renderExamPage(stage, ctx) {
  const subjEntries = Object.values(KNTT_SUBJECTS);
  let sourceMode = 'upload'; // 'upload' | 'bank'
  let uploadedQuestions = [];
  let uploadedFileName = '';

  function render() {
    stage.innerHTML = `
      <div class="lab-box">
        <div class="call-style-bar" style="margin-bottom:10px;">
          <button class="sublab-pill ${sourceMode === 'upload' ? 'active' : ''}" data-src="upload" type="button">📤 Trộn từ File của tôi (.docx, .txt, .json)</button>
          <button class="sublab-pill ${sourceMode === 'bank' ? 'active' : ''}" data-src="bank" type="button">📚 Rút đề từ Ngân hàng SGK Kết nối tri thức</button>
        </div>

        <div id="ex-source-panel"></div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:10px 0;">
          <select id="ex-codes" class="lab-select">
            <option value="2">Trộn 2 Mã đề (101, 102)</option>
            <option value="4">Trộn 4 Mã đề (101 – 104)</option>
            <option value="1">1 Mã đề chuẩn (101)</option>
          </select>
          <input id="ex-title" class="lab-input" value="ĐỀ KIỂM TRA ĐỊNH KÌ" placeholder="Tiêu đề bài kiểm tra..." />
        </div>

        <button class="primary-game-btn" id="ex-generate" type="button">🖨️ Trộn Đề &amp; Mở Bản In (Kèm Phiếu Đáp án)</button>
        <div id="ex-preview" class="lab-result-pill" style="margin-top:10px;">
          ${
            sourceMode === 'upload'
              ? uploadedQuestions.length
                ? `✅ Đã nạp <strong>${uploadedQuestions.length} câu hỏi</strong>${uploadedFileName ? ` từ file <strong>${uploadedFileName}</strong>` : ''}. Bấm nút phía trên để trộn mã đề!`
                : 'Chọn file Word (.docx), .txt, .json của Thầy/Cô hoặc dán trực tiếp nội dung đề vào khung trên.'
              : 'Chọn Môn và Khối lớp SGK Kết nối tri thức rồi bấm Trộn Đề.'
          }
        </div>
      </div>
    `;

    stage.querySelectorAll('.call-style-bar .sublab-pill').forEach((b) => {
      b.addEventListener('click', () => {
        sourceMode = b.dataset.src;
        render();
      });
    });

    const srcPanel = stage.querySelector('#ex-source-panel');
    if (sourceMode === 'upload') {
      srcPanel.innerHTML = `
        <div class="mini-card" style="padding:12px;background:#ffffff;border:2px dashed #60a5fa;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <label class="primary-game-btn" style="padding:7px 14px;font-size:0.78rem;cursor:pointer;">
              📂 Chọn file đề (.docx Word, .txt, .json)
              <input type="file" id="ex-file-inp" accept=".docx,.txt,.json" style="display:none;" />
            </label>
            <input id="ex-custom-subj" class="lab-input" style="max-width:210px;" value="Môn học của Thầy/Cô" placeholder="Tên môn in trên đề..." />
          </div>
          <textarea id="ex-paste-raw" rows="4" class="lab-input" style="font-size:0.77rem;" placeholder="Hoặc dán trực tiếp nội dung đề từ Word vào đây (Hỗ trợ *A. trước đáp án đúng, hoặc bảng Đáp án: 1A 2C... ở cuối):&#10;Câu 1: Đơn vị của lực là gì?&#10;*A. Newton (N)   B. Joule (J)   C. Watt (W)   D. Mét (m)"></textarea>
        </div>
      `;

      const preview = stage.querySelector('#ex-preview');
      const fileInp = srcPanel.querySelector('#ex-file-inp');
      const pasteArea = srcPanel.querySelector('#ex-paste-raw');

      fileInp.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          preview.textContent = `⏳ Đang đọc và phân tích file "${file.name}"...`;
          const parsed = await parseUploadedExamFile(file);
          if (!parsed.length) {
            preview.innerHTML = `⚠️ Không nhận diện được câu hỏi trong file <strong>${file.name}</strong>. Hãy đảm bảo mỗi câu bắt đầu bằng <code>Câu 1:</code> hoặc <code>1.</code> và các đáp án <code>A. B. C. D.</code>`;
            return;
          }
          uploadedQuestions = parsed;
          uploadedFileName = file.name;
          preview.innerHTML = `✅ Đã đọc thành công <strong>${parsed.length} câu hỏi</strong> từ file <strong>${file.name}</strong>! Sẵn sàng trộn mã đề.`;
          ctx.showToast(`📂 Đã nạp ${parsed.length} câu hỏi từ "${file.name}"!`);
        } catch (err) {
          preview.innerHTML = `⚠️ Lỗi đọc file: ${err.message}`;
        }
      });

      pasteArea.addEventListener('input', () => {
        const raw = pasteArea.value.trim();
        if (!raw) {
          if (!uploadedFileName) uploadedQuestions = [];
          return;
        }
        const parsed = parseExamText(raw);
        uploadedQuestions = parsed;
        uploadedFileName = 'Văn bản dán trực tiếp';
        preview.innerHTML = parsed.length
          ? `✅ Đã nhận diện <strong>${parsed.length} câu hỏi</strong> từ văn bản vừa dán!`
          : 'Đang chờ nhận diện câu hỏi (bắt đầu bằng "Câu 1: ..." và các lựa chọn "A. ... B. ...").';
      });
    } else {
      srcPanel.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;">
          <select id="ex-subj" class="lab-select">${subjEntries.map((s) => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}</select>
          <select id="ex-grade" class="lab-select">
            <option value="all">Tổng hợp Khối 10 - 11 - 12</option>
            <option value="1">Khối 10</option>
            <option value="2">Khối 11</option>
            <option value="3">Khối 12</option>
          </select>
        </div>
      `;
    }

    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    stage.querySelector('#ex-generate').addEventListener('click', () => {
      const numCodes = Number(stage.querySelector('#ex-codes').value);
      const titleText = stage.querySelector('#ex-title').value.trim() || 'ĐỀ KIỂM TRA THPT';
      let subjName = '';
      let pool = [];

      if (sourceMode === 'upload') {
        if (!uploadedQuestions.length) {
          ctx.showToast('⚠️ Hãy tải file (.docx, .txt, .json) hoặc dán đề vào khung trước khi trộn!');
          return;
        }
        subjName = stage.querySelector('#ex-custom-subj')?.value.trim() || 'Đề Thầy/Cô tải lên';
        pool = [...uploadedQuestions];
      } else {
        const subj = KNTT_SUBJECTS[stage.querySelector('#ex-subj').value];
        const gradeVal = stage.querySelector('#ex-grade').value;
        subjName = subj.name;
        const grades = gradeVal === 'all' ? [1, 2, 3] : [Number(gradeVal)];
        for (const g of grades) {
          pool.push(...getFilteredQuestionsForSubject(subj.id, g, 'all', 'all', ctx.getCustomQuizzes()));
        }
        const seen = new Set();
        pool = pool.filter((q) => (seen.has(q.q) ? false : seen.add(q.q))).slice(0, 20);
      }

      const codes = ['101', '102', '103', '104'].slice(0, numCodes);
      let bodyHtml = '';
      const allKeys = [];

      for (const code of codes) {
        const qs = shuffle(pool);
        const ansKeyList = [];
        bodyHtml += `<div class="exam-sheet"><div class="exam-head"><div><strong>TRƯỜNG THPT TRÊN MÂY</strong><br/>ĐỀ CHÍNH THỨC</div><div style="text-align:center;"><strong>${titleText.toUpperCase()}</strong><br/>${subjName}</div><div style="border:2px solid #000;padding:4px 10px;font-weight:900;">Mã đề: ${code}</div></div><p style="margin:8px 0 12px;">Họ và tên: .................................................... Lớp: ...........</p>`;
        qs.forEach((q, idx) => {
          const qNo = idx + 1;
          if (q.type === 'tf') {
            ansKeyList.push(`Câu ${qNo}: ${q.statements.map((s) => (s.ans ? 'Đ' : 'S')).join('-')}`);
            bodyHtml += `<div class="q-item"><strong>Câu ${qNo} (Đúng/Sai):</strong> ${q.q}${q.statements.map((s) => `<div style="margin-left:14px;">${s.text} [Đ / S]</div>`).join('')}</div>`;
          } else if (q.type === 'short') {
            ansKeyList.push(`Câu ${qNo}: ${q.accepted?.[0] || ''}`);
            bodyHtml += `<div class="q-item"><strong>Câu ${qNo} (Trả lời ngắn):</strong> ${q.q}<br/><em>Đáp số: .................. ${q.unit || ''}</em></div>`;
          } else {
            const mixed = shuffle(q.opts.map((text, oi) => ({ text, isOk: oi === q.ans })));
            ansKeyList.push(`Câu ${qNo}: ${String.fromCharCode(65 + mixed.findIndex((x) => x.isOk))}`);
            bodyHtml += `<div class="q-item"><strong>Câu ${qNo}:</strong> ${q.q}<div class="opt-grid">${mixed.map((o, oi) => `<div>${String.fromCharCode(65 + oi)}. ${o.text}</div>`).join('')}</div></div>`;
          }
        });
        bodyHtml += `</div>`;
        allKeys.push({ code, keys: ansKeyList });
      }

      const answerPage = `<div class="exam-sheet"><h3>🔑 PHIẾU ĐÁP ÁN GIÁO VIÊN (${subjName})</h3>${allKeys.map((k) => `<p><strong>Mã đề ${k.code}:</strong> ${k.keys.join(' | ')}</p>`).join('')}</div>`;
      stage.querySelector('#ex-preview').innerHTML = `✅ Đã trộn thành công <strong>${numCodes} mã đề</strong> (${pool.length} câu hỏi)!`;

      const win = window.open('', '_blank', 'width=860,height=720');
      if (win) {
        win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/><title>In Đề - ${subjName}</title><style>body{font-family:Arial,sans-serif;padding:20px;color:#111;line-height:1.45;font-size:13.5px;}.exam-sheet{page-break-after:always;margin-bottom:28px;border-bottom:2px dashed #ccc;padding-bottom:18px;}.exam-head{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #111;padding-bottom:8px;}.q-item{margin-bottom:10px;}.opt-grid{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;margin-left:14px;margin-top:3px;}.no-print{margin-bottom:16px;padding:9px 18px;background:#2563eb;color:#fff;border:none;border-radius:8px;font-weight:bold;cursor:pointer;}@media print{.no-print{display:none;}.exam-sheet{border:none;}}</style></head><body><button class="no-print" onclick="window.print()">🖨️ In Đề hoặc Lưu PDF</button>${bodyHtml + answerPage}</body></html>`);
        win.document.close();
      } else {
        ctx.showToast('⚠️ Hãy bật Pop-up để mở trang in đề!');
      }
    });
  }

  render();
  return () => {
    if (typeof subCleanup === 'function') subCleanup();
  };
}

// ============================================================================
// TRANG RIÊNG 4: GIAO NHIỆM VỤ GẮN CỜ 3D
// ============================================================================
function renderAssignPage(stage, ctx) {
  const buildings = Object.values(LANDMARK_DATA).filter((b) => b.id !== 'goc-giao-vien');
  stage.innerHTML = `
    <div class="lab-box">
      <h3 class="lab-heading">📌 Giao Nhiệm Vụ Học Tập &amp; Gắn Cờ Tòa Nhà 3D</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0;">
        <select id="as-bld" class="lab-select">${buildings.map((b) => `<option value="${b.id}">🏛️ ${b.title}</option>`).join('')}</select>
        <input id="as-reward" type="number" class="lab-input" value="600" min="100" max="5000" step="100" placeholder="Thưởng Xu..." />
      </div>
      <input id="as-title" class="lab-input" style="margin-bottom:8px;" value="Ôn tập chuyên đề trọng tâm tuần này" placeholder="Tên nhiệm vụ..." />
      <input id="as-note" class="lab-input" style="margin-bottom:10px;" value="Các em ghé tòa nhà hoàn thành ít nhất 2 câu hỏi SGK Kết nối tri thức nhé!" placeholder="Lời dặn dò gửi Hộp thư..." />
      <button class="primary-game-btn" id="as-send" type="button">🚀 Phát Nhiệm Vụ &amp; Gắn Cờ Lên Đảo 3D</button>
    </div>
  `;
  stage.querySelector('#as-send').addEventListener('click', () => {
    const title = stage.querySelector('#as-title').value.trim();
    if (!title) return;
    const rewardXu = Math.max(100, Number(stage.querySelector('#as-reward').value) || 500);
    ctx.assignTeacherQuest({
      buildingId: stage.querySelector('#as-bld').value,
      title,
      desc: stage.querySelector('#as-note').value.trim(),
      rewardXu,
      rewardSao: Math.max(5, Math.round(rewardXu / 80))
    });
  });
  return null;
}

// ============================================================================
// TRANG RIÊNG 5: THỐNG KÊ NĂNG LỰC & ĐIỂM NÓNG HAY SAI
// ============================================================================
function renderAnalyticsPage(stage, ctx) {
  const masteryMap = ctx.getMasteryMap();
  const wrongLogs = ctx.getWrongLogs();
  const barsHtml = Object.values(KNTT_SUBJECTS)
    .map((s) => {
      const pct = masteryMap[s.id] || 15;
      return `<div style="display:flex;align-items:center;gap:8px;font-size:0.77rem;"><span style="width:135px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.icon} ${s.shortName}</span><div style="flex:1;height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:${s.color};border-radius:999px;"></div></div><strong style="width:36px;text-align:right;">${pct}%</strong></div>`;
    })
    .join('');

  const wrongHtml = wrongLogs.length
    ? wrongLogs.slice(-6).reverse().map((w) => `<div class="mini-card" style="padding:8px 10px;border-color:#fecaca;background:#fff1f2;"><div style="font-size:0.74rem;font-weight:900;color:#be123c;">⚠️ ${w.subject} • ${w.time}</div><div style="font-size:0.79rem;font-weight:700;">${w.question}</div></div>`).join('')
    : '<div class="lab-result-pill">✅ Chưa ghi nhận câu trả lời sai nào trong phiên học này!</div>';

  stage.innerHTML = `<div class="lab-box"><div class="lab-two-col"><div><h4 style="font-weight:900;margin-bottom:8px;">📊 Mức độ Thông thạo 15 Môn</h4><div style="display:grid;gap:6px;">${barsHtml}</div></div><div><h4 style="font-weight:900;margin-bottom:8px;">🔥 Điểm nóng Câu hỏi Hay sai</h4><div style="display:grid;gap:7px;">${wrongHtml}</div></div></div></div>`;
  return null;
}

// ============================================================================
// TRANG RIÊNG 6: KHO BIÊN SOẠN 3 DẠNG & CHIA SẺ .JSON
// ============================================================================
function renderAuthorPage(stage, ctx) {
  const subjEntries = Object.values(KNTT_SUBJECTS);
  const customList = ctx.getCustomQuizzes();
  let mode = 'bulk';

  stage.innerHTML = `
    <div class="lab-box">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:7px;margin-bottom:8px;">
        <select id="tc-subj" class="lab-select">${subjEntries.map((s) => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}</select>
        <select id="tc-grade" class="lab-select">
          <option value="1">Tầng 1 • Lớp 10</option><option value="2">Tầng 2 • Lớp 11</option>
          <option value="3">Tầng 3 • Lớp 12</option><option value="4">Tầng 4 • Mở rộng</option>
        </select>
        <select id="tc-chap" class="lab-select"></select>
        <select id="tc-less" class="lab-select"></select>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px;">
        <button class="quiz-opt-btn fm-pick correct" data-fm="bulk" type="button" style="padding:5px 11px;font-size:0.75rem;">📋 Dán nhanh nhiều câu</button>
        <button class="quiz-opt-btn fm-pick" data-fm="tf" type="button" style="padding:5px 11px;font-size:0.75rem;">✅ Soạn Đúng/Sai</button>
        <button class="quiz-opt-btn fm-pick" data-fm="short" type="button" style="padding:5px 11px;font-size:0.75rem;">✍️ Soạn Trả lời ngắn</button>
      </div>
      <div id="tc-form-slot"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;padding-top:9px;border-top:1.5px dashed #cbd5e1;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="quiz-opt-btn" id="tc-export-json" type="button" style="padding:6px 11px;font-size:0.75rem;">📤 Xuất gói .JSON (${customList.length} câu)</button>
          <label class="quiz-opt-btn" style="padding:6px 11px;font-size:0.75rem;cursor:pointer;">📥 Nhập gói .JSON<input type="file" id="tc-import-json" accept=".json" style="display:none;" /></label>
        </div>
        ${customList.length ? `<button class="quiz-opt-btn" id="tc-clear-custom" type="button" style="padding:5px 10px;font-size:0.73rem;color:#dc2626;">🗑️ Xóa câu tự tạo</button>` : ''}
      </div>
    </div>
  `;

  const subjSel = stage.querySelector('#tc-subj'), gradeSel = stage.querySelector('#tc-grade'), chapSel = stage.querySelector('#tc-chap'), lessSel = stage.querySelector('#tc-less');
  const syncChapters = () => {
    const chaps = KNTT_SUBJECTS[subjSel.value]?.grades[Number(gradeSel.value)] || [];
    chapSel.innerHTML = chaps.map((c) => `<option value="${c.id}">${c.title}</option>`).join('');
    syncLessons();
  };
  const syncLessons = () => {
    const chaps = KNTT_SUBJECTS[subjSel.value]?.grades[Number(gradeSel.value)] || [];
    const ch = chaps.find((c) => c.id === chapSel.value) || chaps[0];
    lessSel.innerHTML = (ch?.lessons || []).map((l) => `<option value="${l.id}">${l.title}</option>`).join('');
  };
  subjSel.addEventListener('change', syncChapters); gradeSel.addEventListener('change', syncChapters); chapSel.addEventListener('change', syncLessons);
  syncChapters();

  const slot = stage.querySelector('#tc-form-slot');
  function renderForm() {
    if (mode === 'bulk') {
      slot.innerHTML = `<textarea id="tc-bulk" rows="4" class="lab-input" style="font-size:0.78rem;margin-bottom:7px;" placeholder="Dán câu hỏi (đặt * trước đáp án đúng):&#10;Câu 1: Nội dung câu hỏi?&#10;*A. Đáp án đúng&#10;B. Nhiễu 1&#10;C. Nhiễu 2&#10;D. Nhiễu 3"></textarea><button class="primary-game-btn" id="btn-save-bulk" type="button" style="padding:7px 14px;font-size:0.78rem;">➕ Nạp vào Bài SGK</button>`;
      slot.querySelector('#btn-save-bulk').addEventListener('click', () => {
        const raw = slot.querySelector('#tc-bulk').value.trim();
        if (!raw) return;
        const blocks = raw.split(/\n\s*\n|(?:^|\n)(?=Câu\s*\d+\s*[:.])/i).map((b) => b.trim()).filter(Boolean);
        let added = 0;
        for (const blk of blocks) {
          const lines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
          if (lines.length < 3) continue;
          const qLine = lines[0].replace(/^Câu\s*\d+\s*[:.]\s*/i, '');
          const opts = []; let ans = 0, explain = 'Câu hỏi SGK Kết nối tri thức.';
          for (let i = 1; i < lines.length; i++) {
            const ln = lines[i];
            if (/^Giải thích\s*[:]/i.test(ln)) explain = ln.replace(/^Giải thích\s*[:]\s*/i, '');
            else { if (ln.startsWith('*')) ans = opts.length; opts.push(ln.replace(/^\*?\s*[A-D][.:)]\s*/i, '').replace(/^\*/, '').trim()); }
          }
          if (opts.length >= 2) {
            while (opts.length < 4) opts.push('Phương án khác');
            ctx.addCustomQuiz({ subjectId: subjSel.value, grade: Number(gradeSel.value), chapterId: chapSel.value, lessonId: lessSel.value, type: 'mcq', q: qLine, opts: opts.slice(0, 4), ans, explain });
            added++;
          }
        }
        if (added) { ctx.addReward(added * 120, added * 3, `🎓 Đã nạp ${added} câu hỏi!`); renderAuthorPage(stage, ctx); }
      });
    } else if (mode === 'tf') {
      slot.innerHTML = `<input id="tf-q" class="lab-input" placeholder="Đề bài câu Đúng/Sai..." style="margin-bottom:6px;" />${['a', 'b', 'c', 'd'].map((ch, i) => `<div style="display:flex;gap:6px;margin-bottom:5px;"><input class="lab-input tf-in" data-i="${i}" placeholder="Ý ${ch}) ..." /><select class="lab-select tf-ans" data-i="${i}"><option value="true">Đúng</option><option value="false">Sai</option></select></div>`).join('')}<button class="primary-game-btn" id="btn-save-tf" type="button" style="padding:7px 14px;font-size:0.78rem;margin-top:4px;">➕ Lưu câu Đúng/Sai</button>`;
      slot.querySelector('#btn-save-tf').addEventListener('click', () => {
        const q = slot.querySelector('#tf-q').value.trim();
        const ins = [...slot.querySelectorAll('.tf-in')], anss = [...slot.querySelectorAll('.tf-ans')];
        if (!q || ins.some((x) => !x.value.trim())) return;
        ctx.addCustomQuiz({ subjectId: subjSel.value, grade: Number(gradeSel.value), chapterId: chapSel.value, lessonId: lessSel.value, type: 'tf', q, statements: ins.map((el, i) => ({ text: `${String.fromCharCode(97 + i)}) ${el.value.trim()}`, ans: anss[i].value === 'true' })), explain: 'Câu hỏi Đúng/Sai do Giáo viên biên soạn.' });
        ctx.addReward(150, 4, '✅ Đã lưu câu Đúng/Sai!'); renderAuthorPage(stage, ctx);
      });
    } else {
      slot.innerHTML = `<input id="sh-q" class="lab-input" placeholder="Câu hỏi Trả lời ngắn..." style="margin-bottom:6px;" /><div style="display:flex;gap:7px;margin-bottom:7px;"><input id="sh-a" class="lab-input" placeholder="Đáp số (VD: 12.5)" /><input id="sh-u" class="lab-input" style="max-width:130px;" placeholder="Đơn vị" /></div><button class="primary-game-btn" id="btn-save-sh" type="button" style="padding:7px 14px;font-size:0.78rem;">➕ Lưu câu Trả lời ngắn</button>`;
      slot.querySelector('#btn-save-sh').addEventListener('click', () => {
        const q = slot.querySelector('#sh-q').value.trim(), a = slot.querySelector('#sh-a').value.trim(), u = slot.querySelector('#sh-u').value.trim();
        if (!q || !a) return;
        ctx.addCustomQuiz({ subjectId: subjSel.value, grade: Number(gradeSel.value), chapterId: chapSel.value, lessonId: lessSel.value, type: 'short', q, accepted: [a, a.replace('.', ',')], unit: u, explain: `Đáp số chuẩn: ${a} ${u}` });
        ctx.addReward(150, 4, '✍️ Đã lưu câu Trả lời ngắn!'); renderAuthorPage(stage, ctx);
      });
    }
  }

  stage.querySelectorAll('.fm-pick').forEach((b) => b.addEventListener('click', () => {
    stage.querySelectorAll('.fm-pick').forEach((x) => x.classList.remove('correct'));
    b.classList.add('correct'); mode = b.dataset.fm; renderForm();
  }));
  renderForm();

  stage.querySelector('#tc-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ version: 1, quizzes: ctx.getCustomQuizzes() }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'goi-hoc-lieu-truong-hoc-tren-may.json'; a.click(); URL.revokeObjectURL(url);
    ctx.showToast('📤 Đã xuất gói học liệu .JSON!');
  });
  stage.querySelector('#tc-import-json').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed) ? parsed : parsed.quizzes || [];
        list.forEach((it) => ctx.addCustomQuiz(it));
        ctx.showToast(`📥 Đã nhập ${list.length} câu hỏi!`); renderAuthorPage(stage, ctx);
      } catch { ctx.showToast('⚠️ File JSON không hợp lệ!'); }
    };
    reader.readAsText(file);
  });
  stage.querySelector('#tc-clear-custom')?.addEventListener('click', () => {
    ctx.clearCustomQuizzes(); ctx.showToast('🗑️ Đã xóa câu tự tạo.'); renderAuthorPage(stage, ctx);
  });
  return null;
}

// ============================================================================
// TRANG RIÊNG 7: KHÓA MÃ PIN 4 SỐ
// ============================================================================
function renderPinPage(stage, ctx, onRefreshLock) {
  const curPin = loadPin();
  stage.innerHTML = `
    <div class="lab-box">
      <h3 class="lab-heading">🔐 Cài Đặt Mã PIN Giáo Viên 4 Số</h3>
      <p class="lab-sub">Trạng thái: <strong>${curPin ? '🔒 Đang BẬT khóa PIN' : '🔓 Đang TẮT'}</strong></p>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px;">
        <input id="pin-set-inp" type="password" maxlength="4" class="lab-input" style="max-width:150px;" placeholder="Nhập 4 số PIN..." />
        <button class="primary-game-btn" id="pin-save-btn" type="button" style="padding:7px 15px;">💾 Lưu &amp; Bật PIN</button>
        ${curPin ? `<button class="quiz-opt-btn" id="pin-off-btn" type="button" style="padding:7px 13px;">🔓 Tắt khóa PIN</button>` : ''}
      </div>
    </div>
  `;
  stage.querySelector('#pin-save-btn').addEventListener('click', () => {
    const val = stage.querySelector('#pin-set-inp').value.trim();
    if (!/^\d{4}$/.test(val)) { ctx.showToast('⚠️ Mã PIN phải gồm đúng 4 chữ số!'); return; }
    savePin(val); sessionUnlocked = false; ctx.showToast('🔒 Đã bật mã PIN Giáo viên!'); onRefreshLock();
  });
  stage.querySelector('#pin-off-btn')?.addEventListener('click', () => {
    savePin(''); sessionUnlocked = true; ctx.showToast('🔓 Đã tắt khóa PIN.'); renderPinPage(stage, ctx, onRefreshLock);
  });
  return null;
}
