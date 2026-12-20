import { SHOP_ITEMS } from './data.js';
import { HARBOR_EBOOKS } from './knowledge.js';
import { KNTT_SUBJECTS } from './kntt_curriculum.js';
import {
  createSubLabTabs,
  mountPhysicsMultiLab,
  mountChemistryMultiLab,
  mountBiologyMultiLab,
  mountMathAlgebraMultiLab,
  mountGeometry3DMultiLab,
  mountCsAlgoMultiLab,
  mountSmartHomeTechLab
} from './labs_stem.js';
import {
  mountHistoryMultiLab,
  mountGeographyMultiLab,
  mountEconomicsMultiLab,
  mountLiteratureMultiLab,
  mountArtsOscilloscopeMultiLab,
  mountEnglishRoleplayMultiLab
} from './labs_humanities.js';
import { mountTeacherStudioFull } from './teacher_studio.js';
import { mountArcadeHub } from './arcade_hub.js';

let activeLabCleanup = null;

export function cleanupActiveLab() {
  if (typeof activeLabCleanup === 'function') {
    activeLabCleanup();
    activeLabCleanup = null;
  }
}

export function renderLandmarkLab(modeKey, container, ctx) {
  cleanupActiveLab();

  switch (modeKey) {
    case 'vat-li':
      activeLabCleanup = mountPhysicsMultiLab(container, ctx);
      break;
    case 'hoa-hoc':
    case 'ly-hoa-sinh':
      activeLabCleanup = mountChemistryMultiLab(container, ctx);
      break;
    case 'sinh-hoc':
      activeLabCleanup = mountBiologyMultiLab(container, ctx);
      break;
    case 'toan-hoc':
    case 'toan-dai':
      activeLabCleanup = mountMathAlgebraMultiLab(container, ctx);
      break;
    case 'toan-hinh':
      activeLabCleanup = mountGeometry3DMultiLab(container, ctx);
      break;
    case 'tin-hoc':
    case 'tin-cs':
      activeLabCleanup = mountCsAlgoMultiLab(container, ctx, mountBinarySearchSub);
      break;
    case 'tin-ict':
      activeLabCleanup = mountIctMultiLab(container, ctx);
      break;
    case 'cong-nghe':
      activeLabCleanup = mountTechIoTAndGatesLab(container, ctx);
      break;
    case 'lich-su':
      activeLabCleanup = mountHistoryMultiLab(container, ctx, mountHistoryTimelineSub);
      break;
    case 'dia-li':
      activeLabCleanup = mountGeographyMultiLab(container, mountGeographyRegionsSub);
      break;
    case 'gdkt-pl':
    case 'su-dia-gdkt':
      activeLabCleanup = mountEconomicsMultiLab(container, mountCompoundFinanceSub);
      break;
    case 'ngu-van':
      activeLabCleanup = mountLiteratureMultiLab(container, mountLiteratureMindmapSub);
      break;
    case 'nghe-thuat':
    case 'van-hoc':
      activeLabCleanup = mountArtsOscilloscopeMultiLab(container);
      break;
    case 'tieng-anh':
    case 'tieng-anh-gs':
      activeLabCleanup = mountEnglishRoleplayMultiLab(container, ctx, mountEnglishVocabSub);
      break;
    case 'huong-nghiep':
    case 'hdtn-hn':
      mountCareerHollandLab(container, ctx);
      break;
    case 'dau-truong':
      mountOlympiaArenaLab(container, ctx);
      break;
    case 'goc-giao-vien':
      activeLabCleanup = mountTeacherStudioFull(container, ctx);
      break;
    case 'khu-giai-tri':
      activeLabCleanup = mountArcadeHub(container, ctx);
      break;
    case 'cua-hang':
      mountHarborBookstoreLab(container, ctx);
      break;
    default:
      container.innerHTML = '<p>Đang tải phòng thí nghiệm tương tác...</p>';
  }
}

// ============================================================================
// SUB-EXPERIMENTS COMBINED INTO MULTI-TAB LABS
// ============================================================================
function mountBinarySearchSub(stage, ctx) {
  const arr = [4, 9, 15, 23, 31, 42, 56, 68, 77, 89, 95];
  let left = 0, right = arr.length - 1, mid = 5, target = 68, steps = 0, finished = false;
  stage.innerHTML = `
    <div class="lab-box">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
        <select id="bs-target" class="lab-select">
          ${arr.map((v) => `<option value="${v}" ${v === 68 ? 'selected' : ''}>Tìm giá trị ${v}</option>`).join('')}
        </select>
        <button class="primary-game-btn" id="btn-bs-step" type="button" style="padding:7px 14px;font-size:0.78rem;">▶ Bước tiếp theo</button>
        <button class="quiz-opt-btn" id="btn-bs-reset" type="button" style="padding:6px 12px;font-size:0.76rem;">↺ Đặt lại</button>
      </div>
      <div id="bs-bars" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;"></div>
      <div id="bs-log" class="lab-result-pill"></div>
    </div>
  `;
  const barsEl = stage.querySelector('#bs-bars'), logEl = stage.querySelector('#bs-log'), targetSel = stage.querySelector('#bs-target');
  function render() {
    barsEl.innerHTML = arr.map((val, idx) => {
      const elim = idx < left || idx > right;
      const isMid = !finished && idx === mid && !elim;
      const found = finished && arr[mid] === target && idx === mid;
      const bg = found ? '#bbf7d0' : isMid ? '#fef08a' : elim ? '#e2e8f0' : '#fff';
      return `<div style="min-width:42px;padding:7px 5px;border-radius:10px;border:2px solid ${found ? '#16a34a' : isMid ? '#f59e0b' : '#cbd5e1'};background:${bg};text-align:center;opacity:${elim ? 0.4 : 1};"><div style="font-size:0.65rem;color:#64748b;">[${idx}]</div><strong>${val}</strong></div>`;
    }).join('');
  }
  function reset() {
    target = Number(targetSel.value); left = 0; right = arr.length - 1; mid = Math.floor((left + right) / 2); steps = 0; finished = false;
    logEl.innerHTML = `Đoạn tìm kiếm [${left}..${right}] → xét phần tử giữa <strong>A[${mid}] = ${arr[mid]}</strong>`;
    render();
  }
  stage.querySelector('#btn-bs-step').addEventListener('click', () => {
    if (finished) return;
    steps++; mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      finished = true;
      logEl.innerHTML = `🎯 Tìm thấy <strong>${target}</strong> tại chỉ số [${mid}] chỉ sau <strong>${steps} bước</strong>!`;
      ctx.rewardOnce('lab-cs-bs', 150, 3, 'Hoàn thành mô phỏng Binary Search!');
    } else if (arr[mid] < target) {
      logEl.innerHTML = `Bước ${steps}: ${arr[mid]} &lt; ${target} → Bỏ nửa trái, dịch left = ${mid + 1}`;
      left = mid + 1; mid = Math.floor((left + right) / 2);
    } else {
      logEl.innerHTML = `Bước ${steps}: ${arr[mid]} &gt; ${target} → Bỏ nửa phải, dịch right = ${mid - 1}`;
      right = mid - 1; mid = Math.floor((left + right) / 2);
    }
    render();
  });
  stage.querySelector('#btn-bs-reset').addEventListener('click', reset);
  targetSel.addEventListener('change', reset);
  reset();
}

function mountIctMultiLab(container) {
  const tabs = [
    {
      label: '🌐 TN1: Xưởng Giao diện Web HTML5 & CSS3 (3 Mẫu)',
      realWorld:
        'Xây dựng trang giới thiệu CLB trường học, portfolio cá nhân xin học bổng và giao diện thương mại điện tử hiện đại.'
    },
    {
      label: '🛡️ TN2: Tường lửa Firewall & Định tuyến Gói tin TCP/IP',
      realWorld:
        'Hiểu cách tường lửa mạng chặn gói tin độc hại / lừa đảo (Phishing) và cho phép dữ liệu HTTPS hợp lệ đi qua an toàn.'
    }
  ];

  const templates = [
    `<div style="padding:14px;border-radius:14px;background:linear-gradient(135deg,#dbeafe,#ede9fe);color:#1e3a8a;text-align:center;">\n  <h4>🌟 CLB STEM Trường Học Trên Mây</h4>\n  <p>Chào mừng thành viên mới Khối 10 - 11 - 12!</p>\n</div>`,
    `<table style="width:100%;border-collapse:collapse;font-size:13px;">\n  <tr style="background:#0284c7;color:#fff;"><th style="padding:6px;">Môn học</th><th>Điểm TB</th></tr>\n  <tr style="background:#f0f9ff;"><td style="padding:6px;">Tin học & AI</td><td><b>9.6</b></td></tr>\n  <tr><td style="padding:6px;">Toán học</td><td><b>9.4</b></td></tr>\n</table>`
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 0) {
      stage.innerHTML = `
        <div class="lab-box">
          <div style="display:flex;gap:6px;margin-bottom:7px;">
            <button class="quiz-opt-btn tpl-b" data-i="0" type="button" style="padding:5px 11px;font-size:0.75rem;">Mẫu 1: Thẻ CLB</button>
            <button class="quiz-opt-btn tpl-b" data-i="1" type="button" style="padding:5px 11px;font-size:0.75rem;">Mẫu 2: Bảng Điểm HTML</button>
          </div>
          <div class="lab-two-col">
            <textarea id="ict-code" rows="6" class="lab-input" style="font-family:monospace;font-size:0.77rem;">${templates[0]}</textarea>
            <div id="ict-preview" class="lab-result-pill" style="display:flex;align-items:center;justify-content:center;"></div>
          </div>
        </div>
      `;
      const codeEl = stage.querySelector('#ict-code'), prevEl = stage.querySelector('#ict-preview');
      const upd = () => { prevEl.innerHTML = codeEl.value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, ''); };
      codeEl.addEventListener('input', upd);
      stage.querySelectorAll('.tpl-b').forEach((b) => b.addEventListener('click', () => { codeEl.value = templates[Number(b.dataset.i)]; upd(); }));
      upd();
      return null;
    }

    stage.innerHTML = `
      <div class="lab-box">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:9px;">
          <button class="primary-game-btn" id="pkt-https" type="button" style="padding:7px 13px;font-size:0.76rem;">🔒 Gửi gói tin HTTPS (Cổng 443 - Hợp lệ)</button>
          <button class="primary-game-btn" id="pkt-mal" type="button" style="padding:7px 13px;font-size:0.76rem;background:linear-gradient(135deg,#dc2626,#e11d48);">🦠 Gửi gói tin Mã độc (Cổng lạ 6667)</button>
        </div>
        <div id="pkt-res" class="lab-result-pill">Chọn gửi thử một gói tin để quan sát Router &amp; Tường lửa kiểm tra!</div>
      </div>
    `;
    const res = stage.querySelector('#pkt-res');
    stage.querySelector('#pkt-https').addEventListener('click', () => {
      res.innerHTML = '💻 Máy trạm ➔ 🌐 Router (Định tuyến IP) ➔ 🛡️ Tường lửa: <strong style="color:#15803d;">CHO PHÉP QUA (HTTPS TLS mã hóa an toàn)</strong> ➔ ☁️ Máy chủ Học viện!';
    });
    stage.querySelector('#pkt-mal').addEventListener('click', () => {
      res.innerHTML = '💻 Máy lạ ➔ 🌐 Router ➔ 🛡️ Tường lửa: <strong style="color:#dc2626;">⛔ ĐÃ CHẶN NGAY LẬP TỨC (Cổng không tin cậy / Dấu hiệu tấn công mạng)!</strong>';
    });
    return null;
  });
}

function mountTechIoTAndGatesLab(container) {
  const tabs = [
    {
      label: '🏠 TN1: Nhà Thông Minh IoT Cảm Biến Tự Động',
      realWorld:
        'Hệ thống chiếu sáng đô thị thông minh, nhà kính tưới tiêu tự động và điều hòa tiết kiệm điện.'
    },
    {
      label: '🔌 TN2: Bảng Thử Cổng Logic Số (AND / OR / XOR / NAND)',
      realWorld:
        'Hàng tỷ cổng logic siêu nhỏ kết hợp bên trong vi xử lý điện thoại và máy tính thực hiện mọi phép tính số học.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 0) {
      return mountSmartHomeInline(stage);
    }
    let inA = 1, inB = 0;
    stage.innerHTML = `
      <div class="lab-box">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
          <button class="primary-game-btn" id="lg-a" type="button">Ngõ vào A = 1</button>
          <button class="primary-game-btn" id="lg-b" type="button">Ngõ vào B = 0</button>
          <select id="lg-gate" class="lab-select">
            <option value="AND">Cổng AND (Y = A · B)</option>
            <option value="OR">Cổng OR (Y = A + B)</option>
            <option value="XOR">Cổng XOR (Y = A ⊕ B)</option>
            <option value="NAND">Cổng NAND (Y = ¬(A · B))</option>
          </select>
        </div>
        <div id="lg-out" class="lab-result-pill"></div>
      </div>
    `;
    const btnA = stage.querySelector('#lg-a'), btnB = stage.querySelector('#lg-b'), sel = stage.querySelector('#lg-gate'), out = stage.querySelector('#lg-out');
    const calc = () => {
      btnA.textContent = `Ngõ vào A = ${inA}`; btnB.textContent = `Ngõ vào B = ${inB}`;
      const g = sel.value;
      const y = g === 'AND' ? inA & inB : g === 'OR' ? inA | inB : g === 'XOR' ? inA ^ inB : (inA & inB ? 0 : 1);
      out.innerHTML = `Đầu ra Cổng <strong>${g}</strong>: <span style="padding:3px 12px;border-radius:999px;font-weight:900;background:${y ? '#dcfce7' : '#e2e8f0'};color:${y ? '#15803d' : '#475569'};">${y ? '💡 MỨC 1 (ĐÈN LED SÁNG)' : '⚫ MỨC 0 (ĐÈN TẮT)'}</span>`;
    };
    btnA.addEventListener('click', () => { inA = inA ? 0 : 1; calc(); });
    btnB.addEventListener('click', () => { inB = inB ? 0 : 1; calc(); });
    sel.addEventListener('change', calc);
    calc();
    return null;
  });
}

function mountSmartHomeInline(stage) {
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col" style="align-items:center;">
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">☀️ Cảm biến Ánh sáng tự nhiên: <strong id="iot-lux-v">25</strong>%
            <input type="range" id="iot-lux" min="0" max="100" value="25" />
          </label>
          <label class="lab-slider-lbl">🌡️ Cảm biến Nhiệt độ phòng: <strong id="iot-tmp-v">33</strong> °C
            <input type="range" id="iot-tmp" min="18" max="40" value="33" />
          </label>
          <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;font-weight:800;cursor:pointer;">
            <input type="checkbox" id="iot-pir" checked style="transform:scale(1.2);" /> 🚶 Cảm biến Hiện diện: Có người
          </label>
        </div>
        <div id="iot-room" class="lab-result-pill"></div>
      </div>
    </div>
  `;
  const luxEl = stage.querySelector('#iot-lux'), tmpEl = stage.querySelector('#iot-tmp'), pirEl = stage.querySelector('#iot-pir'), room = stage.querySelector('#iot-room');
  const update = () => {
    const lux = Number(luxEl.value), tmp = Number(tmpEl.value), hasP = pirEl.checked;
    stage.querySelector('#iot-lux-v').textContent = lux;
    stage.querySelector('#iot-tmp-v').textContent = tmp;
    const lampOn = lux < 40 && hasP;
    const fanOn = tmp > 29 && hasP;
    room.innerHTML = `
      <div style="padding:12px;border-radius:12px;background:${lampOn ? '#fef9c3' : '#1e293b'};color:${lampOn ? '#0f172a' : '#e2e8f0'};">
        <div style="font-weight:900;">${lampOn ? '💡 ĐÈN THÔNG MINH: BẬT SÁNG' : '🌑 ĐÈN: TỰ ĐỘNG TẮT TIẾT KIỆM ĐIỆN'}</div>
        <div style="margin-top:6px;font-weight:900;color:${fanOn ? '#0284c7' : 'inherit'};">${fanOn ? '🌀 ĐIỀU HÒA / QUẠT: ĐANG LÀM MÁT' : '⏹️ ĐIỀU HÒA: CHẾ ĐỘ NGHỈ'}</div>
      </div>
    `;
  };
  [luxEl, tmpEl, pirEl].forEach((e) => e.addEventListener('input', update));
  update();
  return null;
}

function mountHistoryTimelineSub(stage) {
  const milestones = [
    { era: 'TK VII TCN', title: 'Văn minh Văn Lang - Âu Lạc', detail: 'Hình thành nhà nước đầu tiên, đúc Trống đồng Đông Sơn & thành Cổ Loa.' },
    { era: 'Năm 938', title: 'Chiến thắng Bạch Đằng — Ngô Quyền', detail: 'Chấm dứt hơn 1.000 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ.' },
    { era: '1288 & 1428', title: 'Hào khí Đông A & Khởi nghĩa Lam Sơn', detail: 'Ba lần đại thắng Nguyên - Mông và Bình Ngô đại cáo mở nền thái bình.' },
    { era: '02/09/1945', title: 'Cách mạng Tháng Tám & Tuyên ngôn Độc lập', detail: 'Khai sinh nước Việt Nam Dân chủ Cộng hòa.' },
    { era: '07/05/1954', title: 'Chiến thắng Điện Biên Phủ', detail: 'Lừng lẫy năm châu, chấn động địa cầu — buộc Pháp kí Hiệp định Genève.' },
    { era: '30/04/1975', title: 'Đại thắng Mùa Xuân 1975', detail: 'Giải phóng miền Nam, hoàn thành thống nhất Tổ quốc.' },
    { era: '1986 → Nay', title: 'Công cuộc Đổi mới & Hội nhập Quốc tế', detail: 'Việt Nam phát triển năng động, gia nhập ASEAN, Liên hợp quốc, WTO.' }
  ];
  stage.innerHTML = `<div class="lab-box"><input type="range" id="hist-slider" min="0" max="${milestones.length - 1}" step="1" value="4" style="width:100%;margin:8px 0;" /><div id="hist-card" class="lab-result-pill"></div></div>`;
  const sl = stage.querySelector('#hist-slider'), card = stage.querySelector('#hist-card');
  const upd = () => {
    const m = milestones[Number(sl.value)];
    card.innerHTML = `<span style="background:#fef3c7;color:#b45309;padding:2px 10px;border-radius:999px;font-weight:900;">⏳ ${m.era}</span><div style="font-weight:900;margin-top:6px;">${m.title}</div><div style="margin-top:3px;color:#334155;">${m.detail}</div>`;
  };
  sl.addEventListener('input', upd);
  upd();
}

function mountGeographyRegionsSub(stage) {
  const regions = [
    { name: 'Trung du & Miền núi Bắc Bộ', climate: 'Nhiệt đới ẩm gió mùa có mùa đông lạnh rõ rệt.', strength: 'Thủy điện lớn nhất cả nước, khoáng sản, cây chè & du lịch sinh thái.' },
    { name: 'Đồng bằng sông Hồng', climate: 'Bốn mùa xuân - hạ - thu - đông, đất phù sa màu mỡ.', strength: 'Trung tâm kinh tế, khoa học - công nghệ, dịch vụ hàng đầu; lúa nước năng suất cao.' },
    { name: 'Bắc Trung Bộ & Duyên hải Nam Trung Bộ', climate: 'Bờ biển dài khúc khuỷu nhiều vịnh nước sâu.', strength: 'Kinh tế biển tổng hợp: Cảng biển, du lịch biển đảo, điện gió & điện mặt trời.' },
    { name: 'Tây Nguyên', climate: 'Khí hậu cận xích đạo 2 mùa mưa - khô trên đất đỏ bazan.', strength: 'Vùng chuyên canh cà phê, hồ tiêu, cao su số 1 cả nước.' },
    { name: 'Đông Nam Bộ', climate: 'Cận xích đạo nóng quanh năm.', strength: 'Đầu tàu công nghiệp công nghệ cao, tài chính, dịch vụ cảng quốc tế.' },
    { name: 'Đồng bằng sông Cửu Long & Biển đảo', climate: 'Mạng lưới sông ngòi dày đặc; Hoàng Sa & Trường Sa tiền tiêu.', strength: 'Vựa lúa, thủy sản và trái cây xuất khẩu lớn nhất cả nước.' }
  ];
  stage.innerHTML = `<div class="lab-box"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px;">${regions.map((r, i) => `<button class="quiz-opt-btn reg-btn" data-idx="${i}" type="button" style="padding:6px 10px;font-size:0.76rem;">🗺️ ${r.name}</button>`).join('')}</div><div id="geo-reg-card" class="lab-result-pill"></div></div>`;
  const card = stage.querySelector('#geo-reg-card');
  const show = (i) => {
    const r = regions[i];
    card.innerHTML = `<div style="font-weight:900;color:#0f766e;">📍 ${r.name}</div><div style="margin-top:4px;"><strong>• Khí hậu:</strong> ${r.climate}</div><div style="margin-top:4px;"><strong>• Thế mạnh:</strong> ${r.strength}</div>`;
  };
  stage.querySelectorAll('.reg-btn').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.idx))));
  show(0);
}

function mountCompoundFinanceSub(stage) {
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Vốn tiết kiệm ban đầu: <strong id="cp-p-val">10</strong> triệu đ
            <input type="range" id="cp-p" min="5" max="100" step="5" value="10" />
          </label>
          <label class="lab-slider-lbl">Lãi suất kép: <strong id="cp-r-val">8</strong>%/năm
            <input type="range" id="cp-r" min="3" max="15" step="0.5" value="8" />
          </label>
          <label class="lab-slider-lbl">Thời gian tích lũy: <strong id="cp-n-val">15</strong> năm
            <input type="range" id="cp-n" min="1" max="35" step="1" value="15" />
          </label>
        </div>
        <div id="cp-result" class="lab-result-pill"></div>
      </div>
    </div>
  `;
  const cpP = stage.querySelector('#cp-p'), cpR = stage.querySelector('#cp-r'), cpN = stage.querySelector('#cp-n'), res = stage.querySelector('#cp-result');
  const upd = () => {
    const P = Number(cpP.value), r = Number(cpR.value) / 100, n = Number(cpN.value);
    stage.querySelector('#cp-p-val').textContent = P;
    stage.querySelector('#cp-r-val').textContent = cpR.value;
    stage.querySelector('#cp-n-val').textContent = n;
    const total = P * Math.pow(1 + r, n);
    res.innerHTML = `<div>Tổng tích lũy: <strong style="font-size:1.08rem;color:#15803d;">${total.toFixed(2)} triệu đ</strong></div><div style="margin-top:4px;">Tiền lãi kép: <strong>+${(total - P).toFixed(2)} triệu đ</strong></div><div style="margin-top:6px;font-size:0.76rem;color:#6d28d9;">💡 Quy tắc 72: Sau ~<strong>${(72 / Number(cpR.value)).toFixed(1)} năm</strong> vốn tự nhân đôi!</div>`;
  };
  [cpP, cpR, cpN].forEach((e) => e.addEventListener('input', upd));
  upd();
}

function mountLiteratureMindmapSub(stage) {
  const works = [
    { title: 'Bình Ngô đại cáo — Nguyễn Trãi (Văn 10)', genre: 'Cáo (Chính luận trung đại)', theme: 'Tư tưởng nhân nghĩa yên dân & tuyên ngôn độc lập thế kỉ XV.', art: 'Lập luận đanh thép, giọng văn hào sảng.' },
    { title: 'Truyện Kiều — Nguyễn Du (Văn 11)', genre: 'Truyện thơ Nôm lục bát', theme: 'Chủ nghĩa nhân đạo sâu sắc thương cảm số phận con người.', art: 'Tả cảnh ngụ tình và ngôn ngữ dân tộc bậc thầy.' },
    { title: 'Chí Phèo — Nam Cao (Văn 11)', genre: 'Truyện ngắn hiện thực', theme: 'Bi kịch bị tha hóa và khát vọng hoàn lương bất diệt.', art: 'Kết cấu vòng tròn, phân tích tâm lý sắc sảo.' },
    { title: 'Tuyên ngôn Độc lập — Hồ Chí Minh (Văn 12)', genre: 'Chính luận lịch sử', theme: 'Khẳng định quyền độc lập tự do thiêng liêng của dân tộc.', art: 'Lập luận chặt chẽ, dẫn chứng thuyết phục.' }
  ];
  stage.innerHTML = `<div class="lab-box"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px;">${works.map((w, i) => `<button class="quiz-opt-btn lit-b" data-idx="${i}" type="button" style="padding:6px 10px;font-size:0.76rem;">📖 ${w.title}</button>`).join('')}</div><div id="lit-card" class="lab-result-pill"></div></div>`;
  const card = stage.querySelector('#lit-card');
  const show = (i) => {
    const w = works[i];
    card.innerHTML = `<div style="font-weight:900;color:#be123c;">${w.title}</div><div style="margin-top:4px;"><strong>• Thể loại:</strong> ${w.genre}</div><div style="margin-top:4px;"><strong>• Nội dung:</strong> ${w.theme}</div><div style="margin-top:4px;"><strong>• Nghệ thuật:</strong> ${w.art}</div>`;
  };
  stage.querySelectorAll('.lit-b').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.idx))));
  show(0);
}

function mountEnglishVocabSub(stage) {
  const items = [
    { word: 'Carbon footprint', unit: 'Global Success 10 - Unit 2', ipa: '/ˌkɑːbən ˈfʊtprɪnt/', meaning: 'Dấu chân carbon', sample: 'Cycling to school helps reduce our carbon footprint.' },
    { word: 'Cultural heritage', unit: 'Global Success 11 - Unit 6', ipa: '/ˈkʌltʃərəl ˈherɪtɪdʒ/', meaning: 'Di sản văn hóa', sample: 'Young people play a vital role in preserving our cultural heritage.' },
    { word: 'Lifelong learning', unit: 'Global Success 12 - Unit 10', ipa: '/ˌlaɪflɒŋ ˈlɜːnɪŋ/', meaning: 'Học tập suốt đời', sample: 'Lifelong learning helps graduates adapt to a rapidly changing world.' }
  ];
  const speak = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.94;
    window.speechSynthesis.speak(u);
  };
  stage.innerHTML = `<div class="lab-box"><div style="display:grid;gap:8px;">${items.map((it, idx) => `<div class="mini-card" style="flex-direction:row;justify-content:space-between;align-items:center;gap:10px;"><div><span style="font-size:0.7rem;font-weight:800;color:#0284c7;">${it.unit}</span><div class="mini-card-title">${it.word} <span style="font-weight:500;color:#64748b;">${it.ipa}</span> — ${it.meaning}</div><div class="mini-card-desc" style="font-style:italic;">"${it.sample}"</div></div><div style="display:flex;gap:5px;flex-shrink:0;"><button class="primary-game-btn tts-w" data-idx="${idx}" type="button" style="padding:6px 10px;font-size:0.74rem;">🔊 Từ</button><button class="quiz-opt-btn tts-s" data-idx="${idx}" type="button" style="padding:6px 10px;font-size:0.74rem;">🗣️ Câu</button></div></div>`).join('')}</div></div>`;
  stage.querySelectorAll('.tts-w').forEach((b) => b.addEventListener('click', () => speak(items[Number(b.dataset.idx)].word)));
  stage.querySelectorAll('.tts-s').forEach((b) => b.addEventListener('click', () => speak(items[Number(b.dataset.idx)].sample)));
}

// ============================================================================
// STANDALONE FUNCTIONAL HUBS (HOLLAND, OLYMPIA ARENA, TEACHER STUDIO, POMODORO, SHOP)
// ============================================================================
function mountCareerHollandLab(container, ctx) {
  const traits = [
    { code: 'R', name: 'Kỹ thuật - Thực tế', majors: 'Cơ điện tử, Ô tô điện, Hàng không, Tự động hóa' },
    { code: 'I', name: 'Nghiên cứu - Khoa học', majors: 'Trí tuệ nhân tạo AI, Thiết kế Vi mạch Bán dẫn, Y sinh' },
    { code: 'A', name: 'Nghệ thuật - Sáng tạo', majors: 'Thiết kế Đồ họa 3D, Kiến trúc, Truyền thông số' },
    { code: 'S', name: 'Xã hội - Sư phạm', majors: 'Sư phạm hiện đại, Tâm lý học, Ngoại giao' },
    { code: 'E', name: 'Quản lý - Kinh doanh', majors: 'Quản trị Kinh doanh số, Thương mại quốc tế, Luật' },
    { code: 'C', name: 'Nghiệp vụ - Tài chính', majors: 'Fintech, Tài chính - Ngân hàng, Kiểm toán, Dữ liệu' }
  ];
  container.innerHTML = `
    <div class="lab-box">
      <h3 class="lab-heading">🧭 Trắc nghiệm Mật mã Nghề nghiệp Holland (RIASEC)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin:10px 0;">
        ${traits.map((t, i) => `<label class="mini-card" style="cursor:pointer;flex-direction:row;align-items:center;gap:9px;"><input type="checkbox" class="hl-chk" data-idx="${i}" ${i === 1 || i === 2 ? 'checked' : ''} style="transform:scale(1.2);" /><div><div class="mini-card-title">[${t.code}] ${t.name}</div><div class="mini-card-desc">${t.majors}</div></div></label>`).join('')}
      </div>
      <div id="hl-out" class="lab-result-pill"></div>
    </div>
  `;
  const chks = container.querySelectorAll('.hl-chk'), out = container.querySelector('#hl-out');
  const evalH = () => {
    const p = [...chks].filter((c) => c.checked).map((c) => traits[Number(c.dataset.idx)]);
    out.innerHTML = p.length ? `<strong>🌟 Mã Holland: ${p.map((x) => x.code).join('-')}</strong> — Ngành gợi ý: ${p.map((x) => x.majors).join(' • ')}` : 'Hãy chọn ít nhất 1 nhóm thiên hướng phía trên!';
    if (p.length) ctx.rewardOnce('lab-hl-v2', 150, 3, 'Hoàn thành khám phá hướng nghiệp Holland!');
  };
  chks.forEach((c) => c.addEventListener('change', evalH));
  evalH();
}

function mountOlympiaArenaLab(container, ctx) {
  const pool = [];
  for (const subj of Object.values(KNTT_SUBJECTS)) {
    for (const q of subj.questions) {
      if (q.type === 'mcq') pool.push({ ...q, subject: subj.shortName });
    }
  }
  let floor = 0, combo = 0, used5050 = false, timeLeft = 20, timerId = null;
  const deck = [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
  const stop = () => { if (timerId) clearInterval(timerId); timerId = null; };

  function renderFloor() {
    stop();
    if (floor >= deck.length) {
      container.innerHTML = `<div class="lab-box" style="text-align:center;padding:22px;"><div style="font-size:2.2rem;">🏆👑</div><h3 class="lab-heading">Chinh Phục Đỉnh Tháp Olympia Liên Môn!</h3><button class="primary-game-btn" id="oly-re" type="button" style="margin-top:10px;">⚔️ Thi đấu lượt mới</button></div>`;
      container.querySelector('#oly-re')?.addEventListener('click', () => { floor = 0; combo = 0; used5050 = false; renderFloor(); });
      return;
    }
    const cur = deck[floor]; timeLeft = 20;
    container.innerHTML = `
      <div class="lab-box">
        <div class="lab-top-row">
          <span style="font-weight:900;color:#dc2626;">⚔️ Tầng ${floor + 1}/${deck.length} • Môn ${cur.subject}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span style="font-weight:800;color:#d97706;">🔥 Combo x${combo + 1}</span>
            <span id="oly-t" style="background:#fee2e2;color:#b91c1c;padding:3px 10px;border-radius:999px;font-weight:900;">⏱️ 20s</span>
            <button class="quiz-opt-btn" id="oly-50" type="button" ${used5050 ? 'disabled' : ''} style="padding:4px 10px;font-size:0.74rem;">💡 50/50</button>
          </div>
        </div>
        <div class="quiz-question">${cur.q}</div>
        <div class="quiz-options" id="oly-opts">${cur.opts.map((o, i) => `<button class="quiz-opt-btn" data-idx="${i}" type="button">${String.fromCharCode(65 + i)}. ${o}</button>`).join('')}</div>
        <div id="oly-fb" style="margin-top:10px;font-size:0.82rem;font-weight:700;"></div>
      </div>
    `;
    const tEl = container.querySelector('#oly-t'), fb = container.querySelector('#oly-fb'), btns = [...container.querySelectorAll('#oly-opts .quiz-opt-btn')];
    timerId = setInterval(() => {
      timeLeft--; if (tEl) tEl.textContent = `⏱️ ${timeLeft}s`;
      if (timeLeft <= 0) { stop(); combo = 0; btns.forEach((b) => (b.disabled = true)); btns[cur.ans].classList.add('correct'); fb.innerHTML = `⏰ Hết giờ! ${cur.explain}`; }
    }, 1000);
    container.querySelector('#oly-50')?.addEventListener('click', (e) => {
      used5050 = true; e.currentTarget.disabled = true;
      let h = 0; btns.forEach((b, i) => { if (i !== cur.ans && h < 2) { b.disabled = true; b.style.opacity = '0.35'; h++; } });
    });
    btns.forEach((b) => b.addEventListener('click', () => {
      stop(); btns.forEach((x) => (x.disabled = true));
      const idx = Number(b.dataset.idx);
      if (idx === cur.ans) {
        b.classList.add('correct'); combo++;
        const xu = 150 * Math.min(combo, 3);
        ctx.addReward(xu, 4, `⚔️ Đấu trường Combo x${combo}: +${xu} Xu!`);
        fb.innerHTML = `<span style="color:#15803d;">🎉 Chính xác!</span> ${cur.explain}`;
      } else {
        b.classList.add('wrong'); btns[cur.ans].classList.add('correct'); combo = 0;
        fb.innerHTML = `<span style="color:#dc2626;">Chưa đúng!</span> ${cur.explain}`;
      }
      const nb = document.createElement('button');
      nb.type = 'button'; nb.className = 'primary-game-btn'; nb.style.marginTop = '8px'; nb.style.display = 'block';
      nb.textContent = 'Tầng tiếp theo →';
      nb.addEventListener('click', () => { floor++; renderFloor(); });
      fb.appendChild(nb);
    }));
  }
  activeLabCleanup = stop;
  renderFloor();
}

function mountTeacherStudioLab(container, ctx) {
  const subjEntries = Object.values(KNTT_SUBJECTS);
  const customCount = ctx.getCustomQuizzes().length;
  container.innerHTML = `
    <div class="lab-box">
      <h3 class="lab-heading">🎓 Nạp Ngân Hàng Câu Hỏi Theo Bài SGK Kết Nối Tri Thức</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:7px;margin:8px 0;">
        <select id="tc-subj" class="lab-select">${subjEntries.map((s) => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('')}</select>
        <select id="tc-grade" class="lab-select">
          <option value="1">Tầng 1 • Lớp 10</option><option value="2">Tầng 2 • Lớp 11</option>
          <option value="3">Tầng 3 • Lớp 12</option><option value="4">Tầng 4 • Mở rộng</option>
        </select>
        <select id="tc-chap" class="lab-select"></select>
        <select id="tc-less" class="lab-select"></select>
      </div>
      <textarea id="tc-bulk" rows="5" class="lab-input" style="font-size:0.79rem;margin-bottom:8px;" placeholder="📋 Dán 1 hoặc nhiều câu hỏi (đặt dấu * trước đáp án đúng):&#10;Câu 1: Nội dung câu hỏi bài học?&#10;*A. Đáp án đúng&#10;B. Đáp án nhiễu 1&#10;C. Đáp án nhiễu 2&#10;D. Đáp án nhiễu 3&#10;Giải thích: Lời giải chi tiết..."></textarea>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <button class="primary-game-btn" id="btn-tc-import" type="button">➕ Nạp vào Bài học SGK đã chọn</button>
        <span style="font-size:0.78rem;font-weight:800;color:#475569;">Đã tự thêm: <strong>${customCount}</strong> câu</span>
      </div>
    </div>
  `;
  const subjSel = container.querySelector('#tc-subj'), gradeSel = container.querySelector('#tc-grade'), chapSel = container.querySelector('#tc-chap'), lessSel = container.querySelector('#tc-less');
  function syncChapters() {
    const chaps = KNTT_SUBJECTS[subjSel.value]?.grades[Number(gradeSel.value)] || [];
    chapSel.innerHTML = chaps.map((c) => `<option value="${c.id}">${c.title}</option>`).join('');
    syncLessons();
  }
  function syncLessons() {
    const chaps = KNTT_SUBJECTS[subjSel.value]?.grades[Number(gradeSel.value)] || [];
    const ch = chaps.find((c) => c.id === chapSel.value) || chaps[0];
    lessSel.innerHTML = (ch?.lessons || []).map((l) => `<option value="${l.id}">${l.title}</option>`).join('');
  }
  subjSel.addEventListener('change', syncChapters); gradeSel.addEventListener('change', syncChapters); chapSel.addEventListener('change', syncLessons);
  syncChapters();

  container.querySelector('#btn-tc-import').addEventListener('click', () => {
    const raw = container.querySelector('#tc-bulk').value.trim();
    if (!raw) { ctx.showToast('⚠️ Hãy nhập hoặc dán nội dung câu hỏi!'); return; }
    const blocks = raw.split(/\n\s*\n|(?:^|\n)(?=Câu\s*\d+\s*[:.])/i).map((b) => b.trim()).filter(Boolean);
    let added = 0;
    for (const blk of blocks) {
      const lines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length < 3) continue;
      const qLine = lines[0].replace(/^Câu\s*\d+\s*[:.]\s*/i, '');
      const opts = []; let ans = 0, explain = 'Câu hỏi bám sát bài học SGK Kết nối tri thức.';
      for (let i = 1; i < lines.length; i++) {
        const ln = lines[i];
        if (/^Giải thích\s*[:]/i.test(ln)) explain = ln.replace(/^Giải thích\s*[:]\s*/i, '');
        else {
          if (ln.startsWith('*')) ans = opts.length;
          opts.push(ln.replace(/^\*?\s*[A-D][.:)]\s*/i, '').replace(/^\*/, '').trim());
        }
      }
      if (opts.length >= 2) {
        while (opts.length < 4) opts.push('Phương án khác');
        ctx.addCustomQuiz({ subjectId: subjSel.value, grade: Number(gradeSel.value), chapterId: chapSel.value, lessonId: lessSel.value, type: 'mcq', q: qLine, opts: opts.slice(0, 4), ans, explain });
        added++;
      }
    }
    if (!added) { ctx.showToast('⚠️ Hãy viết dòng Câu hỏi rồi đến các dòng *A. ..., B. ...'); return; }
    ctx.addReward(added * 120, added * 3, `🎓 Đã nạp ${added} câu hỏi vào bài học SGK!`);
    mountTeacherStudioLab(container, ctx);
  });
}

function mountRecreationLab(container, ctx) {
  const pairs = [
    { id: 1, text: 'π ≈ 3,14' }, { id: 1, text: 'Hình tròn' },
    { id: 2, text: 'ADN' }, { id: 2, text: 'Xoắn kép' },
    { id: 3, text: '1954' }, { id: 3, text: 'Điện Biên' },
    { id: 4, text: 'F = m·a' }, { id: 4, text: 'Newton 2' }
  ].sort(() => Math.random() - 0.5);
  let openIdx = [], matched = new Set(), pomoSec = 25 * 60, pomoTimer = null;
  container.innerHTML = `
    <div class="lab-box">
      <div class="lab-top-row">
        <h3 class="lab-heading">⏱️ Đồng Hồ Pomodoro &amp; Game Lật Thẻ Trí Nhớ</h3>
        <div style="display:flex;gap:6px;align-items:center;">
          <span id="pomo-clock" style="font-weight:900;background:#0f172a;color:#38bdf8;padding:5px 12px;border-radius:10px;">25:00</span>
          <button class="primary-game-btn" id="pomo-toggle" type="button" style="padding:6px 12px;font-size:0.76rem;">▶ Bắt đầu</button>
        </div>
      </div>
      <div id="mem-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px;"></div>
    </div>
  `;
  const clockEl = container.querySelector('#pomo-clock'), toggleBtn = container.querySelector('#pomo-toggle');
  toggleBtn.addEventListener('click', () => {
    if (pomoTimer) { clearInterval(pomoTimer); pomoTimer = null; toggleBtn.textContent = '▶ Tiếp tục'; }
    else {
      toggleBtn.textContent = '⏸ Tạm dừng';
      pomoTimer = setInterval(() => {
        if (pomoSec > 0) pomoSec--;
        clockEl.textContent = `${String(Math.floor(pomoSec / 60)).padStart(2, '0')}:${String(pomoSec % 60).padStart(2, '0')}`;
      }, 1000);
    }
  });
  const gridEl = container.querySelector('#mem-grid');
  function draw() {
    gridEl.innerHTML = pairs.map((c, i) => {
      const up = openIdx.includes(i) || matched.has(i), done = matched.has(i);
      return `<button class="quiz-opt-btn mc-b" data-idx="${i}" type="button" ${done ? 'disabled' : ''} style="height:54px;text-align:center;font-weight:900;background:${done ? '#dcfce7' : up ? '#fef9c3' : '#eff6ff'};">${up ? c.text : '❓'}</button>`;
    }).join('');
    gridEl.querySelectorAll('.mc-b').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.idx);
      if (openIdx.length >= 2 || openIdx.includes(i) || matched.has(i)) return;
      openIdx.push(i); draw();
      if (openIdx.length === 2) {
        if (pairs[openIdx[0]].id === pairs[openIdx[1]].id) {
          matched.add(openIdx[0]); matched.add(openIdx[1]); openIdx = []; draw();
          if (matched.size === pairs.length) { ctx.restoreEnergy(); ctx.rewardOnce('lab-mem2', 250, 5, 'Hồi 100% Năng lượng + 250 Xu!'); }
        } else setTimeout(() => { openIdx = []; draw(); }, 650);
      }
    }));
  }
  activeLabCleanup = () => { if (pomoTimer) clearInterval(pomoTimer); };
  draw();
}

function mountHarborBookstoreLab(container, ctx) {
  let readingBook = null;
  function render() {
    if (readingBook) {
      container.innerHTML = `
        <div class="page-breadcrumb-bar">
          <button class="page-back-btn" id="close-eb" type="button">← Quay lại Hiệu sách Bến cảng</button>
          <div class="page-crumb-trail">🛍️ Cửa hàng &nbsp;&gt;&nbsp; <strong>${readingBook.icon} ${readingBook.title}</strong></div>
        </div>
        <div class="reader-page-box">
          <h3 class="lab-heading" style="color:#92400e;margin-bottom:8px;">${readingBook.icon} ${readingBook.title}</h3>
          <div class="ebook-reader-content">${readingBook.content}</div>
        </div>
      `;
      container.querySelector('#close-eb')?.addEventListener('click', () => {
        readingBook = null;
        render();
      });
      return;
    }

    container.innerHTML = `
      <div class="lab-box">
        <h3 class="lab-heading">📚 Tủ Cẩm Nang Bí Kíp Tri Thức</h3>
        <div class="modal-grid" style="margin-top:8px;">
          ${HARBOR_EBOOKS.map((eb) => `<div class="mini-card"><div style="font-size:1.4rem;">${eb.icon}</div><div class="mini-card-title">${eb.title}</div><div class="mini-card-desc">${eb.desc}</div><button class="primary-game-btn eb-btn" data-id="${eb.id}" type="button" style="margin-top:auto;padding:7px 11px;font-size:0.76rem;">${ctx.isOwned(eb.id) ? '📖 Mở trang đọc sách →' : `Mở khóa • ${eb.price} Xu`}</button></div>`).join('')}
        </div>
        <h3 class="lab-heading" style="margin-top:10px;">🛍️ Quầy Phụ Kiện Bến Cảng</h3>
        <div class="modal-grid" style="margin-top:8px;">
          ${SHOP_ITEMS.map((it) => `<div class="mini-card"><div style="font-size:1.4rem;">${it.icon}</div><div class="mini-card-title">${it.name}</div><div class="mini-card-desc">${it.desc}</div><button class="quiz-opt-btn si-btn" data-id="${it.id}" type="button" ${ctx.isOwned(it.id) ? 'disabled' : ''} style="margin-top:auto;text-align:center;padding:7px 10px;font-size:0.75rem;">${ctx.isOwned(it.id) ? '✓ Đã sở hữu' : `Đổi • ${it.price} Xu`}</button></div>`).join('')}
        </div>
      </div>
    `;
    container.querySelectorAll('.eb-btn').forEach((b) => b.addEventListener('click', () => {
      const eb = HARBOR_EBOOKS.find((x) => x.id === b.dataset.id);
      if (ctx.isOwned(eb.id) || ctx.purchaseItem(eb.id, eb.price, eb.title)) { readingBook = eb; render(); }
    }));
    container.querySelectorAll('.si-btn').forEach((b) => b.addEventListener('click', () => {
      const it = SHOP_ITEMS.find((x) => x.id === b.dataset.id);
      if (ctx.purchaseItem(it.id, it.price, it.name, it.id === 's4')) render();
    }));
  }
  render();
}
