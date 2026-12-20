// Bộ Thí nghiệm Ảo & Mô phỏng Thực tế Động (Canvas 60FPS) cho Khối KHTN, Toán, Tin học & Công nghệ

export function createSubLabTabs(container, tabs, onSelect) {
  container.innerHTML = `
    <div class="sublab-switcher">
      ${tabs
        .map(
          (t, idx) =>
            `<button class="sublab-pill ${idx === 0 ? 'active' : ''}" data-idx="${idx}" type="button">${t.label}</button>`
        )
        .join('')}
    </div>
    <div class="sublab-stage"></div>
    <div class="realworld-callout" id="sublab-realworld"></div>
  `;

  const stage = container.querySelector('.sublab-stage');
  const rwBox = container.querySelector('#sublab-realworld');
  const btns = container.querySelectorAll('.sublab-pill');
  let localCleanup = null;

  function activate(idx) {
    if (typeof localCleanup === 'function') {
      localCleanup();
      localCleanup = null;
    }
    btns.forEach((b, i) => b.classList.toggle('active', i === idx));
    const tab = tabs[idx];
    rwBox.innerHTML = `<strong>🌟 Ứng dụng Thực tế quanh ta:</strong> ${tab.realWorld}`;
    localCleanup = onSelect(idx, stage) || null;
  }

  btns.forEach((b) =>
    b.addEventListener('click', () => activate(Number(b.dataset.idx)))
  );

  activate(0);
  return () => {
    if (typeof localCleanup === 'function') localCleanup();
  };
}

// ============================================================================
// 1. MÔN VẬT LÍ — 4 THÍ NGHIỆM ĐỘNG THỜI GIAN THỰC
// ============================================================================
export function mountPhysicsMultiLab(container, ctx) {
  const tabs = [
    {
      label: '🎯 TN1: Ném xiên & Cơ năng (Lớp 10)',
      realWorld:
        'Tính góc phun tối ưu (45°) cho vòi rồng cứu hỏa đạt tầm xa cực đại, kỹ thuật ném bóng rổ vào rổ và tính toán quỹ đạo pháo hoa nghệ thuật.'
    },
    {
      label: '🌈 TN2: Tán sắc & Cáp quang (Lớp 11)',
      realWorld:
        'Giải thích cầu vồng sau cơn mưa do tán sắc ánh sáng qua giọt nước, và công nghệ cáp quang biển truyền Internet xuyên đại dương bằng phản xạ toàn phần!'
    },
    {
      label: '🔥 TN3: Pít-tông Khí lí tưởng (Lớp 12)',
      realWorld:
        'Nguyên lý xi-lanh động cơ ô tô, nồi áp suất nấu nhanh chín và lý do không nên bơm lốp xe quá căng khi chạy ngoài trời nắng nóng.'
    },
    {
      label: '⏱️ TN4: Con lắc Đa hành tinh',
      realWorld:
        'Đồng hồ quả lắc cơ học và phương pháp đo gia tốc trọng trường g để thăm dò mỏ khoáng sản ngầm dưới lòng đất.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 0) return runProjectileExp(stage, ctx);
    if (idx === 1) return runOpticsExp(stage, ctx);
    if (idx === 2) return runIdealGasExp(stage);
    return runPendulumExp(stage);
  });
}

function runProjectileExp(stage, ctx) {
  let raf = null;
  let simTime = 0;
  let flying = true;

  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="proj-cv" width="380" height="225" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Góc bắn α: <strong id="pr-ang-v">45</strong>°
            <input type="range" id="pr-ang" min="15" max="80" step="1" value="45" />
          </label>
          <label class="lab-slider-lbl">Vận tốc đầu v₀: <strong id="pr-v0-v">20</strong> m/s
            <input type="range" id="pr-v0" min="10" max="28" step="1" value="20" />
          </label>
          <button class="primary-game-btn" id="pr-fire" type="button" style="padding:7px 14px;font-size:0.78rem;">🚀 Bắn lại &amp; Đo quỹ đạo</button>
          <div id="pr-stats" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;

  const cv = stage.querySelector('#proj-cv');
  const g = cv.getContext('2d');
  const angEl = stage.querySelector('#pr-ang');
  const v0El = stage.querySelector('#pr-v0');
  const stats = stage.querySelector('#pr-stats');
  const grav = 9.8;

  const relaunch = () => {
    simTime = 0;
    flying = true;
    ctx.rewardOnce('exp-proj', 120, 3, 'Thực hiện thí nghiệm Ném xiên Vật lí!');
  };
  stage.querySelector('#pr-fire').addEventListener('click', relaunch);
  angEl.addEventListener('input', relaunch);
  v0El.addEventListener('input', relaunch);

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const deg = Number(angEl.value);
    const v0 = Number(v0El.value);
    stage.querySelector('#pr-ang-v').textContent = deg;
    stage.querySelector('#pr-v0-v').textContent = v0;

    const rad = (deg * Math.PI) / 180;
    const vx = v0 * Math.cos(rad);
    const vy0 = v0 * Math.sin(rad);
    const tTotal = (2 * vy0) / grav;
    const hMax = (vy0 * vy0) / (2 * grav);
    const lMax = vx * tTotal;

    if (flying) {
      simTime += dt * 1.35;
      if (simTime >= tTotal) {
        simTime = tTotal;
        flying = false;
      }
    }

    const scale = 3.8;
    const ox = 28;
    const oy = cv.height - 26;

    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);
    // Ground
    g.fillStyle = '#14532d';
    g.fillRect(0, oy, cv.width, 26);

    // Dotted theoretical parabola
    g.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    g.setLineDash([4, 4]);
    g.lineWidth = 2;
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * tTotal;
      const px = ox + vx * t * scale;
      const py = oy - (vy0 * t - 0.5 * grav * t * t) * scale;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.stroke();
    g.setLineDash([]);

    // Current ball position & velocity vector
    const curX = vx * simTime;
    const curY = Math.max(0, vy0 * simTime - 0.5 * grav * simTime * simTime);
    const curVy = vy0 - grav * simTime;
    const bx = ox + curX * scale;
    const by = oy - curY * scale;

    // Velocity vector arrow
    g.strokeStyle = '#4ade80';
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(bx, by);
    g.lineTo(bx + vx * 1.1, by - curVy * 1.1);
    g.stroke();

    // Ball
    g.fillStyle = '#fbbf24';
    g.beginPath();
    g.arc(bx, by, 7.5, 0, Math.PI * 2);
    g.fill();

    // Live Kinetic vs Potential Energy mini bars on top-right of canvas
    const eTotal = 0.5 * v0 * v0 || 1;
    const ePot = grav * curY;
    const eKin = Math.max(0, eTotal - ePot);
    const kw = (eKin / eTotal) * 90;
    const pw = (ePot / eTotal) * 90;

    g.fillStyle = 'rgba(15,23,42,0.75)';
    g.fillRect(cv.width - 135, 10, 125, 44);
    g.fillStyle = '#f97316';
    g.fillRect(cv.width - 102, 16, kw, 11);
    g.fillStyle = '#38bdf8';
    g.fillRect(cv.width - 102, 34, pw, 11);
    g.fillStyle = '#fff';
    g.font = '700 10px sans-serif';
    g.fillText('Wđ', cv.width - 126, 25);
    g.fillText('Wt', cv.width - 126, 43);

    stats.innerHTML = `
      <div>📏 Tầm bay xa: <strong>L = ${lMax.toFixed(1)} m</strong></div>
      <div>⛰️ Độ cao cực đại: <strong>H = ${hMax.toFixed(1)} m</strong></div>
      <div>⏱️ Thời gian bay: <strong>${tTotal.toFixed(2)} s</strong></div>
    `;

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function runOpticsExp(stage) {
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="opt-cv" width="380" height="220" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Chế độ Quang học:
            <select id="opt-mode" class="lab-select" style="margin-top:4px;">
              <option value="prism">Lăng kính Tán sắc 7 màu cầu vồng</option>
              <option value="fiber">Sợi Cáp quang Phản xạ toàn phần</option>
            </select>
          </label>
          <label class="lab-slider-lbl">Góc chiếu / Độ chiết quang: <strong id="opt-ang-v">48</strong>°
            <input type="range" id="opt-ang" min="20" max="75" value="48" />
          </label>
          <div id="opt-desc" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;

  const cv = stage.querySelector('#opt-cv');
  const g = cv.getContext('2d');
  const modeEl = stage.querySelector('#opt-mode');
  const angEl = stage.querySelector('#opt-ang');
  const desc = stage.querySelector('#opt-desc');

  function draw() {
    const ang = Number(angEl.value);
    stage.querySelector('#opt-ang-v').textContent = ang;
    g.fillStyle = '#090f1f';
    g.fillRect(0, 0, cv.width, cv.height);

    if (modeEl.value === 'prism') {
      // Draw glass triangle prism
      g.fillStyle = 'rgba(186, 230, 253, 0.22)';
      g.strokeStyle = '#7dd3fc';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(175, 38);
      g.lineTo(115, 178);
      g.lineTo(235, 178);
      g.closePath();
      g.fill();
      g.stroke();

      // White incident light beam
      const inY = 155 - (ang - 20) * 0.9;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(15, inY + 32);
      g.lineTo(144, 110);
      g.stroke();

      // 7 dispersed rainbow rays
      const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7'];
      const spread = 0.25 + (ang / 75) * 0.65;
      cols.forEach((col, i) => {
        const midY = 108 + i * 3.2;
        const endY = 92 + i * (14 * spread) + (ang - 40) * 0.4;
        g.strokeStyle = col;
        g.lineWidth = 3.2;
        g.beginPath();
        g.moveTo(144, 110);
        g.lineTo(205, midY);
        g.lineTo(368, endY);
        g.stroke();
      });
      desc.innerHTML = `Chiết suất thủy tinh tăng dần từ <strong>tia Đỏ (lệch ít nhất)</strong> đến <strong>tia Tím (lệch nhiều nhất)</strong> tạo thành dải quang phổ liên tục!`;
    } else {
      // Fiber optic tube
      g.fillStyle = 'rgba(56, 189, 248, 0.14)';
      g.fillRect(30, 68, 320, 84);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(30, 68); g.lineTo(350, 68);
      g.moveTo(30, 152); g.lineTo(350, 152);
      g.stroke();

      const isTotalReflection = ang >= 42;
      g.strokeStyle = isTotalReflection ? '#4ade80' : '#f43f5e';
      g.lineWidth = 3.5;
      if (isTotalReflection) {
        const stepX = 48 + (ang - 42) * 1.5;
        g.beginPath();
        let x = 30;
        let top = true;
        g.moveTo(x, 110);
        x += stepX * 0.6;
        while (x < 348) {
          g.lineTo(x, top ? 71 : 149);
          top = !top;
          x += stepX;
        }
        g.stroke();
        desc.innerHTML = `✅ <strong>Góc tới i = ${ang}° ≥ i_gh (42°): Xảy ra Phản xạ toàn phần!</strong> 100% ánh sáng bị giam trong lõi sợi cáp quang truyền đi xa hàng nghìn km.`;
      } else {
        g.beginPath();
        g.moveTo(30, 130);
        g.lineTo(135, 68);
        g.lineTo(230, 18);
        g.stroke();
        desc.innerHTML = `⚠️ <strong>Góc tới i = ${ang}° &lt; 42°: Chưa đạt góc giới hạn!</strong> Tia sáng bị khúc xạ thoát ra ngoài vỏ cáp làm suy hao tín hiệu.`;
      }
    }
  }

  modeEl.addEventListener('change', draw);
  angEl.addEventListener('input', draw);
  draw();
  return null;
}

function runIdealGasExp(stage) {
  let raf = null;
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="gas-cv" width="380" height="220" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Thể tích xi-lanh V: <strong id="gas-v-lbl">6.0</strong> Lít
            <input type="range" id="gas-v" min="3" max="9" step="0.5" value="6" />
          </label>
          <label class="lab-slider-lbl">Nhiệt độ tuyệt đối T: <strong id="gas-t-lbl">300</strong> K
            <input type="range" id="gas-t" min="200" max="650" step="10" value="300" />
          </label>
          <div id="gas-gauge" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;

  const cv = stage.querySelector('#gas-cv');
  const g = cv.getContext('2d');
  const vEl = stage.querySelector('#gas-v');
  const tEl = stage.querySelector('#gas-t');
  const gauge = stage.querySelector('#gas-gauge');

  const particles = Array.from({ length: 34 }, () => ({
    x: 100 + Math.random() * 140,
    y: 70 + Math.random() * 110,
    vx: (Math.random() - 0.5) * 3,
    vy: (Math.random() - 0.5) * 3
  }));

  function frame() {
    const V = Number(vEl.value);
    const T = Number(tEl.value);
    stage.querySelector('#gas-v-lbl').textContent = V.toFixed(1);
    stage.querySelector('#gas-t-lbl').textContent = T;

    // p = nRT / V (normalized so V=6, T=300 => p = 1.00 atm)
    const P = (T / 300) * (6 / V);
    const speedMult = Math.sqrt(T / 300) * 1.9;

    const leftX = 70;
    const rightX = 70 + V * 26;
    const topY = 36;
    const botY = 186;

    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);

    // Flame under cylinder when T > 320K
    if (T > 320) {
      const flameAlpha = Math.min(1, (T - 300) / 350);
      g.fillStyle = `rgba(249, 115, 22, ${flameAlpha})`;
      for (let fx = leftX + 15; fx < rightX - 10; fx += 24) {
        g.beginPath();
        g.moveTo(fx - 8, 212);
        g.lineTo(fx, 190);
        g.lineTo(fx + 8, 212);
        g.fill();
      }
    }

    // Chamber walls & movable piston on right
    g.strokeStyle = '#94a3b8';
    g.lineWidth = 4;
    g.strokeRect(leftX, topY, 9.5 * 26, botY - topY);

    g.fillStyle = '#475569';
    g.fillRect(rightX, topY + 2, 16, botY - topY - 4);
    g.fillStyle = '#cbd5e1';
    g.fillRect(rightX + 16, 104, 55, 12);

    // Gas molecules bouncing inside [leftX+6, rightX-6]
    const pCol = T > 480 ? '#fb7185' : T > 350 ? '#fbbf24' : '#38bdf8';
    g.fillStyle = pCol;
    for (const p of particles) {
      p.x += p.vx * speedMult;
      p.y += p.vy * speedMult;
      if (p.x < leftX + 7) { p.x = leftX + 7; p.vx = Math.abs(p.vx); }
      if (p.x > rightX - 7) { p.x = rightX - 7; p.vx = -Math.abs(p.vx); }
      if (p.y < topY + 7) { p.y = topY + 7; p.vy = Math.abs(p.vy); }
      if (p.y > botY - 7) { p.y = botY - 7; p.vy = -Math.abs(p.vy); }
      g.beginPath();
      g.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      g.fill();
    }

    gauge.innerHTML = `
      <div>🌡️ Nhiệt độ Celsius: <strong>${T - 273} °C</strong></div>
      <div>⏲️ Áp suất khí đo được: <strong style="font-size:1.05rem;color:${P > 2 ? '#dc2626' : '#0284c7'};">p = ${P.toFixed(2)} atm</strong></div>
      <div style="font-size:0.75rem;color:#475569;margin-top:3px;">Phương trình trạng thái: p·V / T = hằng số</div>
    `;
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function runPendulumExp(stage) {
  let raf = null;
  const t0 = performance.now();
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="pend2-cv" width="380" height="210" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Chiều dài dây l: <strong id="p2-l-v">1.0</strong> m
            <input type="range" id="p2-l" min="0.4" max="2.4" step="0.1" value="1.0" />
          </label>
          <select id="p2-g" class="lab-select">
            <option value="9.8">🌍 Trái Đất (g = 9,8 m/s²)</option>
            <option value="1.62">🌙 Mặt Trăng (g = 1,62 m/s²)</option>
            <option value="3.71">🔴 Sao Hỏa (g = 3,71 m/s²)</option>
            <option value="24.79">🟠 Sao Mộc (g = 24,79 m/s²)</option>
          </select>
          <div id="p2-out" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;
  const cv = stage.querySelector('#pend2-cv');
  const g = cv.getContext('2d');
  const lEl = stage.querySelector('#p2-l');
  const gEl = stage.querySelector('#p2-g');
  const out = stage.querySelector('#p2-out');

  function loop(now) {
    const L = Number(lEl.value);
    const G = Number(gEl.value);
    stage.querySelector('#p2-l-v').textContent = L.toFixed(1);
    const w = Math.sqrt(G / L);
    const T = (2 * Math.PI) / w;
    const th = 0.42 * Math.cos(w * ((now - t0) / 1000));
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);
    const ox = cv.width / 2, oy = 22, len = 52 + L * 46;
    const bx = ox + Math.sin(th) * len, by = oy + Math.cos(th) * len;
    g.strokeStyle = '#94a3b8'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(ox - 50, oy); g.lineTo(ox + 50, oy); g.stroke();
    g.strokeStyle = '#e2e8f0'; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(ox, oy); g.lineTo(bx, by); g.stroke();
    g.fillStyle = '#fbbf24';
    g.beginPath(); g.arc(bx, by, 13, 0, Math.PI * 2); g.fill();
    out.innerHTML = `Chu kì: <strong>T = 2π√(l/g) = ${T.toFixed(2)} s</strong><br/>Tần số: <strong>f = ${(1 / T).toFixed(2)} Hz</strong>`;
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}

// ============================================================================
// 2. MÔN HÓA HỌC — 3 THÍ NGHIỆM HẠT ĐỘNG & PIN ĐIỆN HÓA GALVANI
// ============================================================================
export function mountChemistryMultiLab(container, ctx) {
  const tabs = [
    {
      label: '🧪 TN1: Pha chế Kết tủa, Sủi khí & Đo pH',
      realWorld:
        'Xử lý nước cứng trong sinh hoạt, kiểm nghiệm độ sạch thực phẩm (nhận biết hàn the, tinh bột) và kiểm soát độ pH đất nông nghiệp.'
    },
    {
      label: '🔋 TN2: Pin Điện hóa Galvani Zn – Cu (Lớp 12)',
      realWorld:
        'Cơ chế tạo dòng điện một chiều trong pin đồng hồ, pin xe điện Lithium-ion và phương pháp gắn lá Kẽm bảo vệ vỏ tàu biển bằng thép không bị gỉ!'
    },
    {
      label: '💥 TN3: Tốc độ Phản ứng & Va chạm Phân tử',
      realWorld:
        'Vì sao cất thức ăn vào tủ lạnh giúp bảo quản lâu hỏng (giảm nhiệt độ làm chậm tốc độ phản ứng oxi hóa), còn nồi áp suất hầm xương nhanh nhừ!'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 0) return runAnimatedBeakerExp(stage, ctx);
    if (idx === 1) return runGalvanicCellExp(stage, ctx);
    return runCollisionRateExp(stage);
  });
}

function runAnimatedBeakerExp(stage, ctx) {
  let raf = null;
  const rxList = [
    { name: 'CuSO₄ + NaOH', liq: '#bae6fd', mode: 'precip', pCol: '#0284c7', ph: '7.8', eq: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ (kết tủa xanh lam) + Na₂SO₄' },
    { name: 'CaCO₃ + HCl', liq: '#e2e8f0', mode: 'gas', pCol: '#ffffff', ph: '2.4', eq: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (sủi bọt khí mạnh)' },
    { name: 'AgNO₃ + NaCl', liq: '#f1f5f9', mode: 'precip', pCol: '#ffffff', ph: '7.0', eq: 'AgNO₃ + NaCl → AgCl↓ (kết tủa trắng lắng đáy) + NaNO₃' },
    { name: 'Hồ tinh bột + I₂', liq: '#312e81', mode: 'color', pCol: '#4338ca', ph: '6.8', eq: 'Hồ tinh bột hấp phụ Iodine chuyển màu xanh tím đặc trưng' },
    { name: 'NaOH + Phenolphthalein', liq: '#f472b6', mode: 'color', pCol: '#ec4899', ph: '12.6', eq: 'Dung dịch Kiềm mạnh (pH = 12,6) làm Phenolphthalein hóa hồng' }
  ];
  let cur = rxList[0];
  const motes = Array.from({ length: 28 }, () => ({
    x: 135 + Math.random() * 110,
    y: 85 + Math.random() * 90,
    v: 0.7 + Math.random() * 1.2
  }));

  stage.innerHTML = `
    <div class="lab-box">
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px;">
        ${rxList.map((r, i) => `<button class="quiz-opt-btn rx-pick ${i === 0 ? 'correct' : ''}" data-idx="${i}" type="button" style="padding:6px 11px;font-size:0.76rem;">⚗️ ${r.name}</button>`).join('')}
      </div>
      <div class="lab-two-col" style="align-items:center;">
        <canvas id="chem-cv" width="360" height="200" class="lab-canvas"></canvas>
        <div id="chem-info" class="lab-result-pill"></div>
      </div>
    </div>
  `;

  const cv = stage.querySelector('#chem-cv');
  const g = cv.getContext('2d');
  const info = stage.querySelector('#chem-info');

  function syncText() {
    info.innerHTML = `
      <div style="font-weight:900;color:#0369a1;font-size:0.95rem;">Máy đo pH điện tử: pH = ${cur.ph}</div>
      <div style="margin-top:6px;font-weight:800;color:#065f46;">${cur.eq}</div>
    `;
  }

  stage.querySelectorAll('.rx-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      stage.querySelectorAll('.rx-pick').forEach((b) => b.classList.remove('correct'));
      btn.classList.add('correct');
      cur = rxList[Number(btn.dataset.idx)];
      motes.forEach((m) => { m.y = 85 + Math.random() * 85; });
      syncText();
      ctx.rewardOnce('exp-chem-beaker', 130, 3, 'Hoàn thành chuỗi thí nghiệm ống nghiệm Hóa học!');
    });
  });
  syncText();

  function frame() {
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);

    // Liquid inside beaker
    g.fillStyle = cur.liq;
    g.fillRect(120, 72, 140, 108);

    // Animated bubbles rising OR precipitate settling!
    g.fillStyle = cur.pCol;
    for (const m of motes) {
      if (cur.mode === 'gas') {
        m.y -= m.v * 1.4;
        if (m.y < 72) m.y = 175;
        g.beginPath(); g.arc(m.x, m.y, 4, 0, Math.PI * 2); g.fill();
      } else if (cur.mode === 'precip') {
        if (m.y < 172) m.y += m.v * 0.7;
        g.beginPath(); g.arc(m.x, m.y, 4.2, 0, Math.PI * 2); g.fill();
      }
    }

    // Beaker glass outline & graduation marks
    g.strokeStyle = '#e2e8f0';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(118, 34);
    g.lineTo(118, 182);
    g.lineTo(262, 182);
    g.lineTo(262, 34);
    g.stroke();

    // Digital pH probe
    g.fillStyle = '#334155';
    g.fillRect(280, 30, 66, 36);
    g.fillStyle = '#4ade80';
    g.font = '900 14px monospace';
    g.fillText(`pH ${cur.ph}`, 288, 53);

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function runGalvanicCellExp(stage) {
  let raf = null;
  let t = 0;
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col" style="align-items:center;">
        <canvas id="galv-cv" width="380" height="210" class="lab-canvas"></canvas>
        <div class="lab-result-pill">
          <div style="font-weight:900;color:#b45309;">⚡ Suất điện động chuẩn: E°pin = 1,10 V</div>
          <div style="margin-top:6px;font-size:0.8rem;">• <strong>Cực âm (Anode - Kẽm Zn):</strong> Oxi hóa Zn → Zn²⁺ + 2e (thanh Zn tan mòn dần).</div>
          <div style="margin-top:4px;font-size:0.8rem;">• <strong>Cực dương (Cathode - Đồng Cu):</strong> Khử Cu²⁺ + 2e → Cu↓ bám dày lên thanh Đồng.</div>
        </div>
      </div>
    </div>
  `;
  const cv = stage.querySelector('#galv-cv');
  const g = cv.getContext('2d');

  function frame() {
    t += 0.025;
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);

    // Two half-cell beakers
    g.fillStyle = 'rgba(203, 213, 225, 0.25)'; // ZnSO4
    g.fillRect(45, 105, 105, 85);
    g.fillStyle = 'rgba(56, 189, 248, 0.45)'; // CuSO4 blue
    g.fillRect(230, 105, 105, 85);

    g.strokeStyle = '#cbd5e1'; g.lineWidth = 2.5;
    g.strokeRect(45, 85, 105, 105);
    g.strokeRect(230, 85, 105, 105);

    // Salt bridge U-tube
    g.strokeStyle = '#fde047'; g.lineWidth = 10;
    g.beginPath(); g.moveTo(130, 125); g.lineTo(130, 72); g.lineTo(250, 72); g.lineTo(250, 125); g.stroke();

    // Zn & Cu electrodes
    g.fillStyle = '#94a3b8'; g.fillRect(75, 58, 22, 110);
    g.fillStyle = '#ea580c'; g.fillRect(282, 58, 24, 110);

    // External wire + glowing lightbulb
    g.strokeStyle = '#64748b'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(86, 58); g.lineTo(86, 26); g.lineTo(294, 26); g.lineTo(294, 58); g.stroke();

    // Bulb glowing at top center (190, 26)
    g.fillStyle = '#fef08a';
    g.beginPath(); g.arc(190, 26, 14 + Math.sin(t * 4) * 1.5, 0, Math.PI * 2); g.fill();

    // Moving yellow electrons e- from Zn (left) -> Cu (right)
    g.fillStyle = '#38bdf8';
    for (let i = 0; i < 6; i++) {
      const prog = ((t * 0.45 + i / 6) % 1);
      const ex = 86 + prog * 208;
      g.beginPath(); g.arc(ex, 26, 4.5, 0, Math.PI * 2); g.fill();
    }

    g.fillStyle = '#fff'; g.font = '800 11px sans-serif';
    g.fillText('Anode (-) Zn', 55, 203);
    g.fillText('Cathode (+) Cu', 240, 203);
    g.fillText('e⁻ →', 130, 18);

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function runCollisionRateExp(stage) {
  let raf = null;
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="rate-cv" width="360" height="195" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Nhiệt độ phản ứng: <strong id="rt-temp-v">30</strong> °C
            <input type="range" id="rt-temp" min="10" max="90" step="10" value="30" />
          </label>
          <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;font-weight:800;cursor:pointer;">
            <input type="checkbox" id="rt-cat" style="transform:scale(1.2);" /> Bổ sung Chất xúc tác (hạ năng lượng hoạt hóa)
          </label>
          <div id="rt-out" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;
  const cv = stage.querySelector('#rate-cv');
  const g = cv.getContext('2d');
  const tEl = stage.querySelector('#rt-temp');
  const catEl = stage.querySelector('#rt-cat');
  const out = stage.querySelector('#rt-out');
  const mols = Array.from({ length: 24 }, (_, i) => ({
    x: 30 + Math.random() * 300,
    y: 30 + Math.random() * 135,
    vx: (Math.random() - 0.5) * 2.5,
    vy: (Math.random() - 0.5) * 2.5,
    type: i % 2
  }));

  function frame() {
    const temp = Number(tEl.value);
    const hasCat = catEl.checked;
    stage.querySelector('#rt-temp-v').textContent = temp;
    const gamma = Math.pow(2, (temp - 20) / 10) * (hasCat ? 3.5 : 1);
    const spd = 0.7 + (temp / 90) * 2.8;

    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);
    for (const m of mols) {
      m.x += m.vx * spd; m.y += m.vy * spd;
      if (m.x < 10 || m.x > cv.width - 10) m.vx *= -1;
      if (m.y < 10 || m.y > cv.height - 10) m.vy *= -1;
      g.fillStyle = m.type === 0 ? '#38bdf8' : hasCat ? '#4ade80' : '#fb7185';
      g.beginPath(); g.arc(m.x, m.y, 6, 0, Math.PI * 2); g.fill();
    }
    out.innerHTML = `Hệ số tăng tốc độ phản ứng (Van't Hoff): <strong>Nhanh gấp ~${gamma.toFixed(1)} lần</strong> so với ở 20°C không xúc tác!`;
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

// ============================================================================
// 3. MÔN SINH HỌC — QUANG HỢP ĐẾM BỌT O₂, RIBOSOME DỊCH MÃ & KHUNG PUNNETT MENDEL
// ============================================================================
export function mountBiologyMultiLab(container, ctx) {
  const tabs = [
    {
      label: '🌿 TN1: Quang hợp Đếm bọt khí O₂ (Lớp 11)',
      realWorld:
        'Điều khiển đèn LED quang hợp và bổ sung CO₂ trong nhà kính nông nghiệp thông minh giúp tăng năng suất rau quả sạch gấp 3 lần!'
    },
    {
      label: '🧬 TN2: Phiên mã mRNA & Dịch mã Protein (Lớp 12)',
      realWorld:
        'Nền tảng công nghệ thiết kế vaccine mRNA thế hệ mới và sản xuất Insulin nhân tạo cứu sống hàng triệu bệnh nhân tiểu đường.'
    },
    {
      label: '🌱 TN3: Bàn Lai Mendel & Nhóm máu ABO',
      realWorld:
        'Tư vấn di truyền y học, xác định nhóm máu truyền an toàn và chọn tạo giống lúa ST25 năng suất, chất lượng cao.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 0) return runPhotosynthesisExp(stage, ctx);
    if (idx === 1) return runTranslationBioExp(stage, ctx);
    return runPunnettMendelExp(stage);
  });
}

function runPhotosynthesisExp(stage) {
  let raf = null;
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="photo-cv" width="360" height="205" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Cường độ ánh sáng đèn LED: <strong id="ph-lux-v">70</strong>%
            <input type="range" id="ph-lux" min="5" max="100" value="70" />
          </label>
          <label class="lab-slider-lbl">Nồng độ CO₂ hòa tan: <strong id="ph-co2-v">0.08</strong>%
            <input type="range" id="ph-co2" min="1" max="15" value="8" />
          </label>
          <div id="ph-rate" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;
  const cv = stage.querySelector('#photo-cv');
  const g = cv.getContext('2d');
  const luxEl = stage.querySelector('#ph-lux');
  const co2El = stage.querySelector('#ph-co2');
  const rateBox = stage.querySelector('#ph-rate');
  const bubbles = Array.from({ length: 18 }, (_, i) => ({ y: 45 + i * 8, xOff: (i % 3 - 1) * 6 }));

  function frame() {
    const lux = Number(luxEl.value);
    const co2 = Number(co2El.value);
    stage.querySelector('#ph-lux-v').textContent = lux;
    stage.querySelector('#ph-co2-v').textContent = (co2 / 100).toFixed(2);

    const rate = Math.round((lux * 0.65 * (co2 / 10)));
    const activeCount = Math.max(1, Math.min(18, Math.round(rate / 4)));

    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, cv.width, cv.height);

    // Lamp glow on left
    const lampX = 115 - lux * 0.65;
    const grad = g.createRadialGradient(lampX, 110, 5, lampX, 110, 160);
    grad.addColorStop(0, `rgba(253, 224, 71, ${0.25 + lux / 140})`);
    grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#fde047';
    g.beginPath(); g.arc(lampX, 110, 12, 0, Math.PI * 2); g.fill();

    // Water tube & green aquatic plant
    g.fillStyle = 'rgba(56, 189, 248, 0.28)';
    g.fillRect(205, 32, 74, 155);
    g.strokeStyle = '#bae6fd'; g.lineWidth = 2.5;
    g.strokeRect(205, 32, 74, 155);

    g.strokeStyle = '#22c55e'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(242, 182); g.lineTo(242, 95); g.stroke();
    for (let ly = 110; ly <= 170; ly += 16) {
      g.fillStyle = '#4ade80';
      g.beginPath(); g.ellipse(230, ly, 11, 5, -0.4, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(254, ly, 11, 5, 0.4, 0, Math.PI * 2); g.fill();
    }

    // Streaming O2 bubbles
    g.fillStyle = '#e0f2fe';
    for (let i = 0; i < activeCount; i++) {
      const b = bubbles[i];
      b.y -= 0.5 + rate * 0.03;
      if (b.y < 36) b.y = 105;
      g.beginPath(); g.arc(242 + b.xOff, b.y, 3.6, 0, Math.PI * 2); g.fill();
    }

    rateBox.innerHTML = `🫧 Tốc độ thoát khí Oxygen: <strong style="color:#15803d;font-size:1.02rem;">~${rate} bọt O₂ / phút</strong><br/><span style="font-size:0.76rem;color:#475569;">6CO₂ + 6H₂O --(Ánh sáng, Diệp lục)--> C₆H₁₂O₆ + 6O₂↑</span>`;
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

function runTranslationBioExp(stage, ctx) {
  const dna = ['T', 'A', 'X', 'X', 'C', 'A', 'A', 'A', 'G'];
  const rnaMap = { T: 'A', A: 'U', X: 'G', C: 'G', G: 'X' };
  const codonAmino = { AUG: 'Met (Mở đầu)', GGU: 'Gly', UUC: 'Phe' };
  let rna = [];

  stage.innerHTML = `
    <div class="lab-box">
      <p class="lab-sub">Mạch gốc DNA (3 bộ ba): <strong>3' — TAX - XCA - AAG — 5'</strong> (với X/C là Cytosine). Hãy ghép mRNA để Ribosome dịch mã chuỗi Amino Acid:</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;">
        ${['A', 'U', 'G', 'X'].map((n) => `<button class="primary-game-btn bio-nb" data-n="${n}" type="button" style="padding:7px 15px;">Ghép ${n}</button>`).join('')}
        <button class="quiz-opt-btn" id="bio-clr" type="button" style="padding:6px 12px;font-size:0.76rem;">↺ Làm lại</button>
      </div>
      <div id="bio-chain" class="lab-result-pill">Hãy ghép nucleotide đầu tiên cho mRNA!</div>
    </div>
  `;
  const out = stage.querySelector('#bio-chain');
  stage.querySelectorAll('.bio-nb').forEach((b) => {
    b.addEventListener('click', () => {
      if (rna.length >= dna.length) return;
      const exp = rnaMap[dna[rna.length]];
      if (b.dataset.n !== exp) {
        out.innerHTML = `⚠️ Chưa khớp! Với <strong>${dna[rna.length]}</strong> trên DNA gốc cần ghép <strong>${exp}</strong> trên mRNA.`;
        return;
      }
      rna.push(b.dataset.n);
      const codons = [];
      for (let i = 0; i + 3 <= rna.length; i += 3) {
        const cd = rna.slice(i, i + 3).join('');
        codons.push(codonAmino[cd] || cd);
      }
      if (rna.length === dna.length) {
        ctx.rewardOnce('exp-ribosome', 180, 4, 'Dịch mã hoàn chỉnh chuỗi Polypeptide tại Ribosome!');
      }
      out.innerHTML = `<div><strong>mRNA (5'→3'):</strong> ${rna.join(' ')}</div><div style="margin-top:5px;color:#047857;font-weight:900;">🔗 Chuỗi Amino Acid tại Ribosome: ${codons.length ? codons.join(' ➔ ') : '(Đang chờ đủ bộ ba đầu tiên...)'}</div>`;
    });
  });
  stage.querySelector('#bio-clr').addEventListener('click', () => { rna = []; out.innerHTML = 'Đã đặt lại mạch mRNA.'; });
  return null;
}

function runPunnettMendelExp(stage) {
  const crosses = [
    {
      label: 'Phép lai 1 tính trạng Mendel: Aa (Hoa đỏ) × Aa (Hoa đỏ)',
      g1: ['A', 'a'], g2: ['A', 'a'],
      ratio: 'Tỉ lệ kiểu gen: 1 AA : 2 Aa : 1 aa • Tỉ lệ kiểu hình: 75% Hoa đỏ : 25% Hoa trắng (3 : 1)'
    },
    {
      label: 'Di truyền Nhóm máu người: Bố máu A (IᴬIᴼ) × Mẹ máu B (IᴮIᴼ)',
      g1: ['Iᴬ', 'Iᴼ'], g2: ['Iᴮ', 'Iᴼ'],
      ratio: 'Con sinh ra có thể mang cả 4 nhóm máu: 25% Máu AB (IᴬIᴮ) : 25% Máu A (IᴬIᴼ) : 25% Máu B (IᴮIᴼ) : 25% Máu O (IᴼIᴼ)!'
    },
    {
      label: 'Phép lai phân tích: Aa (Trội) × aa (Lặn)',
      g1: ['A', 'a'], g2: ['a', 'a'],
      ratio: 'Tỉ lệ 1 Aa : 1 aa (50% Trội : 50% Lặn) — dùng kiểm tra cá thể trội là thuần chủng hay dị hợp!'
    }
  ];

  stage.innerHTML = `
    <div class="lab-box">
      <select id="pun-sel" class="lab-select" style="width:100%;margin-bottom:10px;">
        ${crosses.map((c, i) => `<option value="${i}">${c.label}</option>`).join('')}
      </select>
      <div id="pun-table"></div>
    </div>
  `;
  const sel = stage.querySelector('#pun-sel');
  const tbl = stage.querySelector('#pun-table');
  function draw() {
    const c = crosses[Number(sel.value)];
    tbl.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:320px;margin-bottom:10px;text-align:center;font-weight:900;">
        <div style="padding:8px;background:#e2e8f0;border-radius:10px;">♂ \\ ♀</div>
        <div style="padding:8px;background:#dbeafe;border-radius:10px;">${c.g2[0]}</div>
        <div style="padding:8px;background:#dbeafe;border-radius:10px;">${c.g2[1]}</div>
        <div style="padding:8px;background:#fce7f3;border-radius:10px;">${c.g1[0]}</div>
        <div style="padding:10px;background:#dcfce7;border-radius:10px;">${c.g1[0]}${c.g2[0]}</div>
        <div style="padding:10px;background:#dcfce7;border-radius:10px;">${c.g1[0]}${c.g2[1]}</div>
        <div style="padding:8px;background:#fce7f3;border-radius:10px;">${c.g1[1]}</div>
        <div style="padding:10px;background:#fef9c3;border-radius:10px;">${c.g1[1]}${c.g2[0]}</div>
        <div style="padding:10px;background:#fee2e2;border-radius:10px;">${c.g1[1]}${c.g2[1]}</div>
      </div>
      <div class="lab-result-pill">${c.ratio}</div>
    `;
  }
  sel.addEventListener('change', draw);
  draw();
  return null;
}

// ============================================================================
// 4. TOÁN HỌC (ĐẠI SỐ - GIẢI TÍCH - XÁC SUẤT & HÌNH HỌC KHÔNG GIAN 3D XOAY)
// ============================================================================
export function mountMathAlgebraMultiLab(container) {
  const tabs = [
    {
      label: '📈 TN1: Tiếp tuyến Đạo hàm & Tích phân Riemann',
      realWorld:
        'Đạo hàm tính tốc độ tức thời trên đồng hồ công-tơ-mét ô tô; Tích phân Riemann tính dung tích hồ chứa thủy điện và lượng thuốc hấp thụ trong máu!'
    },
    {
      label: '🎲 TN2: Tung 500 Xúc xắc (Quy luật Số lớn - Xác suất)',
      realWorld:
        'Nền tảng định phí Bảo hiểm, dự báo thời tiết xác suất mưa và kiểm định chất lượng lô hàng sản xuất công nghiệp.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 0) return runCalculusRiemannExp(stage);
    return runProbabilityDiceExp(stage);
  });
}

function runCalculusRiemannExp(stage) {
  stage.innerHTML = `
    <div class="lab-box">
      <div class="lab-two-col">
        <canvas id="calc-cv" width="380" height="220" class="lab-canvas"></canvas>
        <div class="lab-controls-stack">
          <label class="lab-slider-lbl">Hoành độ tiếp điểm x₀: <strong id="ca-x0-v">1.2</strong>
            <input type="range" id="ca-x0" min="-2.5" max="2.5" step="0.1" value="1.2" />
          </label>
          <label class="lab-slider-lbl">Số lát cắt tích phân N trên [0; 2]: <strong id="ca-n-v">10</strong>
            <input type="range" id="ca-n" min="2" max="50" step="2" value="10" />
          </label>
          <div id="ca-info" class="lab-result-pill"></div>
        </div>
      </div>
    </div>
  `;
  const cv = stage.querySelector('#calc-cv');
  const g = cv.getContext('2d');
  const x0El = stage.querySelector('#ca-x0');
  const nEl = stage.querySelector('#ca-n');
  const info = stage.querySelector('#ca-info');
  // f(x) = 0.4x^2 + 0.5
  const f = (x) => 0.4 * x * x + 0.5;
  const df = (x) => 0.8 * x;

  function draw() {
    const x0 = Number(x0El.value);
    const N = Number(nEl.value);
    stage.querySelector('#ca-x0-v').textContent = x0.toFixed(1);
    stage.querySelector('#ca-n-v').textContent = N;

    const W = cv.width, H = cv.height, cx = 150, cy = 175, sc = 42;
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, W, H);

    // Riemann rectangles on [0, 2]
    const dx = 2 / N;
    let sum = 0;
    g.fillStyle = 'rgba(52, 211, 153, 0.36)';
    g.strokeStyle = '#10b981';
    for (let i = 0; i < N; i++) {
      const xi = i * dx;
      const hi = f(xi + dx * 0.5);
      sum += hi * dx;
      const rx = cx + xi * sc;
      const rw = dx * sc;
      const rh = hi * sc;
      g.fillRect(rx, cy - rh, rw, rh);
      g.strokeRect(rx, cy - rh, rw, rh);
    }

    // Axes
    g.strokeStyle = '#64748b'; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(0, cy); g.lineTo(W, cy); g.moveTo(cx, 0); g.lineTo(cx, H); g.stroke();

    // Curve f(x)
    g.strokeStyle = '#38bdf8'; g.lineWidth = 3;
    g.beginPath();
    for (let px = 0; px <= W; px += 2) {
      const x = (px - cx) / sc;
      const py = cy - f(x) * sc;
      if (px === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();

    // Tangent line at x0
    const y0 = f(x0), slope = df(x0);
    g.strokeStyle = '#fbbf24'; g.lineWidth = 2.2;
    g.beginPath();
    for (const dxT of [-1.4, 1.4]) {
      const xt = x0 + dxT;
      const yt = y0 + slope * dxT;
      if (dxT < 0) g.moveTo(cx + xt * sc, cy - yt * sc);
      else g.lineTo(cx + xt * sc, cy - yt * sc);
    }
    g.stroke();
    g.fillStyle = '#fbbf24';
    g.beginPath(); g.arc(cx + x0 * sc, cy - y0 * sc, 5.5, 0, Math.PI * 2); g.fill();

    const exact = (0.4 * 8) / 3 + 0.5 * 2; // ∫[0->2] (0.4x² + 0.5)dx = 3.2/3 + 1 = 2.0667
    info.innerHTML = `
      <div>🟡 Hệ số góc tiếp tuyến f'(${x0.toFixed(1)}) = <strong>${slope.toFixed(2)}</strong></div>
      <div>🟢 Diện tích xấp xỉ (${N} lát): <strong>S ≈ ${sum.toFixed(4)}</strong></div>
      <div style="font-size:0.75rem;color:#475569;">Giá trị tích phân chính xác: ∫₀² f(x)dx = ${exact.toFixed(4)}</div>
    `;
  }
  x0El.addEventListener('input', draw);
  nEl.addEventListener('input', draw);
  draw();
  return null;
}

function runProbabilityDiceExp(stage) {
  const counts = [0, 0, 0, 0, 0, 0];
  let total = 0;
  stage.innerHTML = `
    <div class="lab-box">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <button class="primary-game-btn" id="dice-10" type="button" style="padding:7px 14px;font-size:0.78rem;">🎲 Tung 10 lần</button>
        <button class="primary-game-btn" id="dice-200" type="button" style="padding:7px 14px;font-size:0.78rem;">🎲⚡ Tung nhanh 200 lần</button>
        <button class="quiz-opt-btn" id="dice-clr" type="button" style="padding:6px 12px;font-size:0.76rem;">↺ Đặt lại</button>
      </div>
      <div id="dice-bars" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;align-items:end;height:130px;padding:10px;background:#0f172a;border-radius:14px;"></div>
      <div id="dice-stat" class="lab-result-pill" style="margin-top:8px;">Bấm tung xúc xắc để kiểm chứng tần suất hội tụ về xác suất lý thuyết 1/6 ≈ 16,67%!</div>
    </div>
  `;
  const bars = stage.querySelector('#dice-bars');
  const stat = stage.querySelector('#dice-stat');
  function roll(n) {
    for (let i = 0; i < n; i++) counts[Math.floor(Math.random() * 6)]++;
    total += n;
    const maxC = Math.max(1, ...counts);
    bars.innerHTML = counts.map((c, idx) => {
      const pct = total ? ((c / total) * 100).toFixed(1) : '0.0';
      const h = Math.max(8, Math.round((c / maxC) * 82));
      return `<div style="text-align:center;color:#fff;font-size:0.72rem;"><div style="color:#fde047;font-weight:800;">${pct}%</div><div style="height:${h}px;background:#38bdf8;border-radius:6px 6px 0 0;margin:3px auto;width:72%;"></div><div>Mặt ${idx + 1}</div></div>`;
    }).join('');
    stat.innerHTML = `Tổng số phép thử: <strong>n = ${total} lần</strong> — Khi n càng lớn, mọi cột đều xấp xỉ đường lý thuyết <strong>16,67%</strong>!`;
  }
  stage.querySelector('#dice-10').addEventListener('click', () => roll(10));
  stage.querySelector('#dice-200').addEventListener('click', () => roll(200));
  stage.querySelector('#dice-clr').addEventListener('click', () => { counts.fill(0); total = 0; roll(0); });
  roll(12);
  return null;
}

export function mountGeometry3DMultiLab(container) {
  const tabs = [
    {
      label: '🧊 TN1: Mô hình Khối Chóp & Thiết diện 3D Xoay',
      realWorld:
        'Kết cấu mái vòm kim tự tháp kính bảo tàng Louvre, tính toán thể tích bê tông trụ cầu và kỹ thuật dựng khung dây 3D trong kiến trúc - làm game.'
    }
  ];

  return createSubLabTabs(container, tabs, (_idx, stage) => {
    stage.innerHTML = `
      <div class="lab-box">
        <div class="lab-two-col">
          <canvas id="geo3d-cv" width="360" height="215" class="lab-canvas"></canvas>
          <div class="lab-controls-stack">
            <label class="lab-slider-lbl">Xoay góc nhìn 3D: <input type="range" id="g3-rot" min="0" max="6.28" step="0.05" value="0.65" /></label>
            <label class="lab-slider-lbl">Vị trí mặt phẳng cắt thiết diện (k = SO'/SO): <strong id="g3-k-v">0.55</strong>
              <input type="range" id="g3-k" min="0.2" max="0.9" step="0.05" value="0.55" />
            </label>
            <div id="g3-info" class="lab-result-pill"></div>
          </div>
        </div>
      </div>
    `;
    const cv = stage.querySelector('#geo3d-cv');
    const g = cv.getContext('2d');
    const rotEl = stage.querySelector('#g3-rot');
    const kEl = stage.querySelector('#g3-k');
    const info = stage.querySelector('#g3-info');

    function proj3D(x, y, z, angle) {
      const ca = Math.cos(angle), sa = Math.sin(angle);
      const rx = x * ca - z * sa;
      const rz = x * sa + z * ca;
      const py = y * 0.92 - rz * 0.34;
      return [180 + rx * 58, 155 - py * 58];
    }

    function draw() {
      const ang = Number(rotEl.value);
      const k = Number(kEl.value);
      stage.querySelector('#g3-k-v').textContent = k.toFixed(2);
      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, cv.width, cv.height);

      const S = [0, 1.85, 0];
      const base = [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1]];
      const O = [0, 0, 0];

      const pS = proj3D(...S, ang);
      const pO = proj3D(...O, ang);
      const pB = base.map((v) => proj3D(...v, ang));

      // Altitude SH dashed
      g.strokeStyle = '#fde047'; g.setLineDash([4, 4]); g.lineWidth = 2;
      g.beginPath(); g.moveTo(...pS); g.lineTo(...pO); g.stroke(); g.setLineDash([]);

      // Base & lateral edges
      g.strokeStyle = '#38bdf8'; g.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        const nxt = pB[(i + 1) % 4];
        g.beginPath(); g.moveTo(...pB[i]); g.lineTo(...nxt); g.stroke();
        g.beginPath(); g.moveTo(...pS); g.lineTo(...pB[i]); g.stroke();
      }

      // Parallel cross-section plane at ratio k from apex S
      const pSec = base.map((v) =>
        proj3D(
          S[0] + (v[0] - S[0]) * k,
          S[1] + (v[1] - S[1]) * k,
          S[2] + (v[2] - S[2]) * k,
          ang
        )
      );
      g.fillStyle = 'rgba(244, 63, 94, 0.38)';
      g.strokeStyle = '#fb7185'; g.lineWidth = 2.5;
      g.beginPath();
      pSec.forEach((pt, idx) => (idx === 0 ? g.moveTo(...pt) : g.lineTo(...pt)));
      g.closePath(); g.fill(); g.stroke();

      g.fillStyle = '#fff'; g.font = '800 12px sans-serif';
      g.fillText('S', pS[0] + 5, pS[1] - 4);
      g.fillText('O', pO[0] + 5, pO[1] + 12);

      info.innerHTML = `
        <div>📐 Tỉ số diện tích thiết diện: <strong>S_cắt / S_đáy = k² = ${(k * k).toFixed(3)}</strong></div>
        <div>📦 Tỉ số thể tích chóp trên (Định lí Simson): <strong>V' / V = k³ = ${(k * k * k).toFixed(3)}</strong></div>
      `;
    }
    rotEl.addEventListener('input', draw);
    kEl.addEventListener('input', draw);
    draw();
    return null;
  });
}

// ============================================================================
// 5. TIN HỌC & CÔNG NGHỆ (ĐUA THUẬT TOÁN SẮP XẾP & NHÀ THÔNG MINH IoT)
// ============================================================================
export function mountCsAlgoMultiLab(container, ctx, legacyBinarySearchFn) {
  const tabs = [
    {
      label: '🏁 TN1: Đua tốc độ Sắp xếp Trực quan',
      realWorld:
        'Sắp xếp bảng xếp hạng hàng triệu game thủ, lọc giá sản phẩm từ thấp đến cao trên sàn thương mại điện tử chỉ trong tích tắc.'
    },
    {
      label: '🔍 TN2: Tìm kiếm Nhị phân & Giải mã ASCII',
      realWorld:
        'Tra cứu từ điển điện tử, tìm số điện thoại trong danh bạ và mã hóa ký tự bàn phím máy tính thành dòng xung điện 0 - 1.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 1) {
      legacyBinarySearchFn(stage, ctx);
      return null;
    }
    let timer = null;
    let data = [64, 22, 88, 14, 52, 95, 31, 73, 19, 45];
    let i = 0, j = 0;

    stage.innerHTML = `
      <div class="lab-box">
        <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <button class="primary-game-btn" id="srt-run" type="button" style="padding:7px 14px;font-size:0.78rem;">▶ Chạy Sắp xếp Nổi bọt (Bubble Sort)</button>
          <button class="quiz-opt-btn" id="srt-shuf" type="button" style="padding:6px 12px;font-size:0.76rem;">🔀 Xáo trộn mảng mới</button>
        </div>
        <div id="srt-bars" style="display:grid;grid-template-columns:repeat(10,1fr);gap:6px;align-items:end;height:135px;padding:12px;background:#0f172a;border-radius:14px;"></div>
      </div>
    `;
    const box = stage.querySelector('#srt-bars');
    const render = (activeA = -1, activeB = -1) => {
      box.innerHTML = data.map((v, idxBar) => {
        const hi = idxBar === activeA || idxBar === activeB;
        return `<div style="text-align:center;color:#fff;font-size:0.72rem;font-weight:800;"><div>${v}</div><div style="height:${v}px;background:${hi ? '#fbbf24' : '#38bdf8'};border-radius:6px 6px 0 0;margin-top:3px;"></div></div>`;
      }).join('');
    };
    render();

    stage.querySelector('#srt-shuf').addEventListener('click', () => {
      clearInterval(timer);
      data = Array.from({ length: 10 }, () => 15 + Math.floor(Math.random() * 82));
      i = 0; j = 0; render();
    });

    stage.querySelector('#srt-run').addEventListener('click', () => {
      clearInterval(timer);
      i = 0; j = 0;
      timer = setInterval(() => {
        if (i >= data.length - 1) {
          clearInterval(timer);
          render();
          ctx.rewardOnce('exp-sort', 140, 3, 'Trực quan hóa thuật toán Sắp xếp!');
          return;
        }
        if (data[j] > data[j + 1]) {
          [data[j], data[j + 1]] = [data[j + 1], data[j]];
        }
        render(j, j + 1);
        j++;
        if (j >= data.length - 1 - i) { j = 0; i++; }
      }, 170);
    });
    return () => clearInterval(timer);
  });
}

export function mountSmartHomeTechLab(container) {
  const tabs = [
    {
      label: '🏠 TN1: Nhà Thông Minh IoT Cảm Biến Tự Động',
      realWorld:
        'Hệ thống đèn đường tự bật khi trời sập tối, điều hòa Inverter và nhà kính tưới nhỏ giọt tự động tiết kiệm điện năng dựa trên mạch cảm biến logic!'
    }
  ];

  return createSubLabTabs(container, tabs, (_idx, stage) => {
    stage.innerHTML = `
      <div class="lab-box">
        <div class="lab-two-col" style="align-items:center;">
          <div class="lab-controls-stack">
            <label class="lab-slider-lbl">☀️ Cảm biến Ánh sáng môi trường: <strong id="iot-lux-v">25</strong>% (Trời tối &lt; 40%)
              <input type="range" id="iot-lux" min="0" max="100" value="25" />
            </label>
            <label class="lab-slider-lbl">🌡️ Cảm biến Nhiệt độ phòng: <strong id="iot-tmp-v">33</strong> °C (Nóng &gt; 29°C)
              <input type="range" id="iot-tmp" min="18" max="40" value="33" />
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-size:0.82rem;font-weight:800;cursor:pointer;">
              <input type="checkbox" id="iot-pir" checked style="transform:scale(1.2);" /> 🚶 Cảm biến Hồng ngoại: Có người trong phòng
            </label>
          </div>
          <div id="iot-room" class="lab-result-pill"></div>
        </div>
      </div>
    `;
    const luxEl = stage.querySelector('#iot-lux');
    const tmpEl = stage.querySelector('#iot-tmp');
    const pirEl = stage.querySelector('#iot-pir');
    const room = stage.querySelector('#iot-room');

    function update() {
      const lux = Number(luxEl.value);
      const tmp = Number(tmpEl.value);
      const hasPerson = pirEl.checked;
      stage.querySelector('#iot-lux-v').textContent = lux;
      stage.querySelector('#iot-tmp-v').textContent = tmp;

      // Cổng AND: Đèn = (Trời tối) AND (Có người); Quạt điều hòa = (Nhiệt > 29) AND (Có người)
      const lampOn = lux < 40 && hasPerson;
      const fanOn = tmp > 29 && hasPerson;

      room.innerHTML = `
        <div style="padding:12px;border-radius:12px;background:${lampOn ? '#fef9c3' : '#1e293b'};color:${lampOn ? '#0f172a' : '#e2e8f0'};transition:all 0.25s;">
          <div style="font-weight:900;font-size:0.92rem;">${lampOn ? '💡 ĐÈN LED THÔNG MINH: ĐANG SÁNG' : '🌑 ĐÈN LED: TỰ ĐỘNG TẮT TIẾT KIỆM ĐIỆN'}</div>
          <div style="margin-top:6px;font-weight:900;font-size:0.92rem;color:${fanOn ? '#0284c7' : 'inherit'};">${fanOn ? '🌀 QUẠT LÀM MÁT: ĐANG CHẠY' : '⏹️ QUẠT LÀM MÁT: NGHỈ'}</div>
          <div style="margin-top:7px;font-size:0.75rem;opacity:0.85;">Mạch điều khiển Cổng AND: Đèn = (Ánh sáng &lt; 40%) · (Có người)</div>
        </div>
      `;
    }
    [luxEl, tmpEl, pirEl].forEach((e) => e.addEventListener('input', update));
    update();
    return null;
  });
}

