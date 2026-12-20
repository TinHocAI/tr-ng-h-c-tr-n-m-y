// Bộ Mô phỏng Thực tế & Trực quan hóa cho Khối KHXH (Sử - Địa - GDKT), Ngữ văn, Nghệ thuật & Tiếng Anh
import { createSubLabTabs } from './labs_stem.js';

// ============================================================================
// 1. MÔN LỊCH SỬ — SA BÀN THỦY TRIỀU BẠCH ĐẰNG & TRỤC THỜI GIAN DÂN TỘC
// ============================================================================
export function mountHistoryMultiLab(container, ctx, legacyTimelineFn) {
  const tabs = [
    {
      label: '🌊 TN1: Sa bàn Chiến thuật Thủy triều Bạch Đằng',
      realWorld:
        'Bài học kiệt xuất về nghiên cứu quy luật thiên nhiên - thủy văn sông biển Việt Nam ứng dụng trong nghệ thuật quân sự bảo vệ Tổ quốc (938 & 1288).'
    },
    {
      label: '⏳ TN2: Trục Thời gian Lịch sử Dân tộc',
      realWorld:
        'Kết nối mạch nguồn lịch sử từ Văn minh Văn Lang - Âu Lạc qua các cuộc kháng chiến giữ nước tới kỷ nguyên Đổi mới và Hội nhập.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 1) {
      legacyTimelineFn(stage);
      return null;
    }
    let raf = null;
    let tidePhase = 'high'; // 'high' | 'low'
    let waterY = 72;
    let shipX = 55;

    stage.innerHTML = `
      <div class="lab-box">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:9px;">
          <button class="primary-game-btn" id="bd-high" type="button" style="padding:7px 13px;font-size:0.77rem;">🌊 Bước 1: Triều cường (Nhử thuyền địch vượt bãi cọc)</button>
          <button class="primary-game-btn" id="bd-low" type="button" style="padding:7px 13px;font-size:0.77rem;background:linear-gradient(135deg,#dc2626,#ea580c);">⚓ Bước 2: Triều rút &amp; Phản công quyết định!</button>
        </div>
        <canvas id="bd-cv" width="460" height="190" class="lab-canvas" style="max-width:100%;"></canvas>
        <div id="bd-msg" class="lab-result-pill" style="margin-top:8px;">
          Nước thủy triều đang dâng cao che kín hoàn toàn hàng cọc gỗ bịt sắt dưới lòng sông Bạch Đằng...
        </div>
      </div>
    `;

    const cv = stage.querySelector('#bd-cv');
    const g = cv.getContext('2d');
    const msg = stage.querySelector('#bd-msg');

    stage.querySelector('#bd-high').addEventListener('click', () => {
      tidePhase = 'high';
      shipX = 50;
      msg.innerHTML = '🌊 <strong>Triều cường:</strong> Quân ta dùng thuyền nhẹ khiêu chiến giả thua rút chạy, nhử chiến thuyền lớn của địch tiến sâu qua bãi cọc ngầm!';
    });

    stage.querySelector('#bd-low').addEventListener('click', () => {
      tidePhase = 'low';
      msg.innerHTML = '🔥 <strong>Triều rút nhanh:</strong> Nước sông hạ thấp làm lộ hàng cọc gỗ lim bịt sắt nhọn đâm thủng và chặn đứng chiến thuyền lớn của giặc — quân dân Đại Việt tổng phản công đại thắng!';
      ctx.rewardOnce('exp-bach-dang', 160, 4, 'Tái hiện nghệ thuật quân sự Chiến thắng Bạch Đằng!');
    });

    function frame() {
      const targetWater = tidePhase === 'high' ? 68 : 122;
      waterY += (targetWater - waterY) * 0.05;
      if (tidePhase === 'high' && shipX < 235) shipX += 0.9;
      if (tidePhase === 'low' && shipX < 252) shipX += 0.2;

      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, cv.width, cv.height);

      // Riverbed slope
      g.fillStyle = '#78350f';
      g.fillRect(0, 158, cv.width, 32);

      // Wooden iron-tipped stakes at x = 230..330 (top of stakes at y = 96)
      for (let sx = 235; sx <= 335; sx += 24) {
        g.fillStyle = '#92400e';
        g.fillRect(sx - 4, 102, 8, 58);
        g.fillStyle = '#cbd5e1'; // iron tip
        g.beginPath();
        g.moveTo(sx - 5, 102);
        g.lineTo(sx, 90);
        g.lineTo(sx + 5, 102);
        g.fill();
      }

      // Invading heavy ship hull
      const trapped = tidePhase === 'low' && waterY > 102 && shipX >= 220;
      const shipY = trapped ? 88 : waterY - 14;
      g.save();
      g.translate(shipX, shipY);
      if (trapped) g.rotate(0.16);
      g.fillStyle = '#dc2626';
      g.beginPath();
      g.moveTo(-36, 0); g.lineTo(36, 0); g.lineTo(24, 18); g.lineTo(-24, 18);
      g.closePath(); g.fill();
      g.fillStyle = '#fde047';
      g.fillRect(-3, -24, 5, 24);
      g.fillText(trapped ? '💥 Mắc cọc!' : 'Thuyền giặc →', -28, -28);
      g.restore();

      // Dai Viet light decoy / counterattack boat on right
      g.fillStyle = '#22c55e';
      g.fillRect(375, waterY - 8, 48, 12);
      g.fillStyle = '#fff'; g.font = '800 11px sans-serif';
      g.fillText('Quân Đại Việt', 362, waterY - 14);

      // Translucent river water surface
      g.fillStyle = 'rgba(56, 189, 248, 0.48)';
      g.fillRect(0, waterY, cv.width, 158 - waterY);

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  });
}

// ============================================================================
// 2. MÔN ĐỊA LÍ — BIỂU ĐỒ KHÍ HẬU 3 MIỀN ĐỘNG & ATLAT VÙNG KINH TẾ
// ============================================================================
export function mountGeographyMultiLab(container, legacyRegionsFn) {
  const tabs = [
    {
      label: '🌦️ TN1: Biểu đồ Nhiệt độ - Lượng mưa 3 Miền',
      realWorld:
        'Giải thích lịch gieo cấy mùa vụ nông nghiệp, mùa du lịch biển từng vùng và công tác chủ động phòng chống bão lũ miền Trung vào tháng 9 – 11!'
    },
    {
      label: '🗺️ TN2: Atlat 6 Vùng Kinh tế & Biển đảo',
      realWorld:
        'Quy hoạch hành lang kinh tế Bắc - Nam, cảng biển nước sâu quốc tế và phát triển điện gió ngoài khơi bền vững.'
    }
  ];

  const stations = [
    {
      name: 'Hà Nội (Miền Bắc — Có mùa đông lạnh)',
      temp: [16.5, 17.5, 20.2, 24.0, 27.5, 29.2, 29.2, 28.5, 27.4, 24.8, 21.3, 18.0],
      rain: [18, 26, 44, 90, 188, 240, 288, 318, 265, 130, 43, 23],
      note: 'Biên độ nhiệt năm lớn (~12,7°C) do ảnh hưởng của Gió mùa Đông Bắc lạnh khô đầu đông, lạnh ẩm cuối đông; mưa tập trung tháng 5–9.'
    },
    {
      name: 'Huế (Miền Trung — Mưa lớn vào Thu - Đông)',
      temp: [19.9, 20.9, 23.1, 26.0, 28.2, 29.4, 29.4, 28.9, 27.1, 25.1, 23.0, 20.8],
      rain: [161, 63, 47, 52, 82, 117, 95, 104, 473, 796, 581, 297],
      note: 'Mùa mưa lệch hẳn về Thu - Đông (đỉnh mưa tháng 10–11 tới ~800mm) do dãy Bạch Mã - Trường Sơn đón gió Đông Bắc thổi qua biển kết hợp dải hội tụ nhiệt đới!'
    },
    {
      name: 'TP. Hồ Chí Minh (Miền Nam — Cận xích đạo 2 mùa Mưa - Khô)',
      temp: [26.0, 26.8, 28.0, 29.2, 28.8, 27.8, 27.5, 27.4, 27.2, 27.0, 26.7, 26.0],
      rain: [14, 4, 11, 50, 218, 312, 294, 270, 327, 267, 117, 48],
      note: 'Nền nhiệt cao đều quanh năm (biên độ nhiệt chỉ ~3°C), phân hóa sâu sắc thành Mùa mưa (tháng 5–11 do gió mùa Tây Nam) và Mùa khô (tháng 12–4).'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 1) {
      legacyRegionsFn(stage);
      return null;
    }
    stage.innerHTML = `
      <div class="lab-box">
        <select id="clim-sel" class="lab-select" style="width:100%;margin-bottom:9px;">
          ${stations.map((s, i) => `<option value="${i}">📍 Trạm khí tượng: ${s.name}</option>`).join('')}
        </select>
        <canvas id="clim-cv" width="460" height="195" class="lab-canvas" style="max-width:100%;"></canvas>
        <div id="clim-note" class="lab-result-pill" style="margin-top:8px;"></div>
      </div>
    `;
    const sel = stage.querySelector('#clim-sel');
    const cv = stage.querySelector('#clim-cv');
    const g = cv.getContext('2d');
    const note = stage.querySelector('#clim-note');

    function draw() {
      const st = stations[Number(sel.value)];
      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, cv.width, cv.height);

      const ox = 36, oy = 166, colW = 32;
      // Rain bars (0..820 mm)
      for (let m = 0; m < 12; m++) {
        const bh = (st.rain[m] / 820) * 132;
        const bx = ox + m * colW;
        g.fillStyle = '#38bdf8';
        g.fillRect(bx + 4, oy - bh, 20, bh);
        g.fillStyle = '#cbd5e1';
        g.font = '700 10px sans-serif';
        g.fillText(`T${m + 1}`, bx + 6, 182);
      }

      // Temperature red curve (10..35 °C)
      g.strokeStyle = '#fb7185';
      g.lineWidth = 3;
      g.beginPath();
      for (let m = 0; m < 12; m++) {
        const tx = ox + m * colW + 14;
        const ty = oy - ((st.temp[m] - 10) / 25) * 132;
        if (m === 0) g.moveTo(tx, ty);
        else g.lineTo(tx, ty);
      }
      g.stroke();

      for (let m = 0; m < 12; m++) {
        const tx = ox + m * colW + 14;
        const ty = oy - ((st.temp[m] - 10) / 25) * 132;
        g.fillStyle = '#fde047';
        g.beginPath(); g.arc(tx, ty, 3.8, 0, Math.PI * 2); g.fill();
      }

      const totalRain = st.rain.reduce((a, b) => a + b, 0);
      const avgTemp = (st.temp.reduce((a, b) => a + b, 0) / 12).toFixed(1);
      note.innerHTML = `<strong>🌡️ Nhiệt độ TB năm: ${avgTemp}°C • 🌧️ Tổng lượng mưa: ${totalRain} mm/năm</strong><br/>${st.note}`;
    }
    sel.addEventListener('change', draw);
    draw();
    return null;
  });
}

// ============================================================================
// 3. MÔN GDKT & PHÁP LUẬT — ĐỒ THỊ CUNG - CẦU THỊ TRƯỜNG & LÃI KÉP
// ============================================================================
export function mountEconomicsMultiLab(container, legacyCompoundFn) {
  const tabs = [
    {
      label: '📉 TN1: Đồ thị Cung – Cầu & Giá cân bằng Thị trường',
      realWorld:
        'Hiểu vì sao giá vé máy bay, hoa tươi tăng cao dịp Tết (Cầu dịch chuyển sang phải) và vì sao công nghệ sản xuất chip tiến bộ giúp giá thiết bị điện tử rẻ hơn (Cung tăng)!'
    },
    {
      label: '💰 TN2: Lãi kép & Quản lý Tài chính Cá nhân',
      realWorld:
        'Xây dựng thói quen tiết kiệm - đầu tư tích sản sớm từ tuổi trẻ và tránh xa các bẫy tín dụng đen lãi suất cắt cổ.'
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 1) {
      legacyCompoundFn(stage);
      return null;
    }
    stage.innerHTML = `
      <div class="lab-box">
        <div class="lab-two-col">
          <canvas id="sd-cv" width="360" height="205" class="lab-canvas"></canvas>
          <div class="lab-controls-stack">
            <label class="lab-slider-lbl">Biến động Cầu người tiêu dùng (ΔD): <strong id="sd-d-v">0</strong>
              <input type="range" id="sd-d" min="-40" max="40" step="5" value="0" />
            </label>
            <label class="lab-slider-lbl">Biến động Cung nhà sản xuất (ΔS): <strong id="sd-s-v">0</strong>
              <input type="range" id="sd-s" min="-40" max="40" step="5" value="0" />
            </label>
            <div id="sd-info" class="lab-result-pill"></div>
          </div>
        </div>
      </div>
    `;
    const cv = stage.querySelector('#sd-cv');
    const g = cv.getContext('2d');
    const dEl = stage.querySelector('#sd-d');
    const sEl = stage.querySelector('#sd-s');
    const info = stage.querySelector('#sd-info');

    function draw() {
      const dShift = Number(dEl.value);
      const sShift = Number(sEl.value);
      stage.querySelector('#sd-d-v').textContent = (dShift >= 0 ? '+' : '') + dShift;
      stage.querySelector('#sd-s-v').textContent = (sShift >= 0 ? '+' : '') + sShift;

      g.fillStyle = '#0f172a';
      g.fillRect(0, 0, cv.width, cv.height);

      // Axes: X = Quantity Q, Y = Price P
      g.strokeStyle = '#94a3b8'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(42, 18); g.lineTo(42, 175); g.lineTo(335, 175); g.stroke();
      g.fillStyle = '#cbd5e1'; g.font = '800 11px sans-serif';
      g.fillText('Giá (P)', 8, 28);
      g.fillText('Sản lượng (Q)', 260, 194);

      // Demand curve D (downward sloping): y = 40 + 0.45*(x - 60) - dShift*0.7
      // Supply curve S (upward sloping):   y = 160 - 0.45*(x - 60) + sShift*0.7 (in canvas y where smaller y = higher price!)
      g.strokeStyle = '#38bdf8'; g.lineWidth = 3; // Demand
      g.beginPath();
      g.moveTo(65 + dShift, 42);
      g.lineTo(295 + dShift, 158);
      g.stroke();

      g.strokeStyle = '#f97316'; g.lineWidth = 3; // Supply
      g.beginPath();
      g.moveTo(65 + sShift, 158);
      g.lineTo(295 + sShift, 42);
      g.stroke();

      // Equilibrium intersection
      const eqX = 180 + (dShift + sShift) * 0.5;
      const eqY = 100 - (dShift - sShift) * 0.25;
      g.fillStyle = '#fde047';
      g.beginPath(); g.arc(eqX, eqY, 6.5, 0, Math.PI * 2); g.fill();

      const priceVal = Math.round(50 + (dShift - sShift) * 0.45);
      const qtyVal = Math.round(100 + (dShift + sShift) * 0.6);
      info.innerHTML = `
        <div>🟡 Điểm cân bằng mới: <strong>Giá P* = ${priceVal}k • Lượng Q* = ${qtyVal} đv</strong></div>
        <div style="font-size:0.76rem;color:#475569;margin-top:4px;">Đường xanh: Cầu (D) • Đường cam: Cung (S)</div>
      `;
    }
    dEl.addEventListener('input', draw);
    sEl.addEventListener('input', draw);
    draw();
    return null;
  });
}

// ============================================================================
// 4. MÔN NGỮ VĂN & NGHỆ THUẬT — GIẢI MÃ TU TỪ & ĐÀN SÓNG ÂM OSCILLOSCOPE
// ============================================================================
export function mountLiteratureMultiLab(container, legacyMindmapFn) {
  const tabs = [
    {
      label: '🔍 TN1: Kính lúp Giải mã Biện pháp Tu từ',
      realWorld:
        'Rèn năng lực viết bài truyền thông, hùng biện thuyết phục và cảm nhận tinh tế chiều sâu ngôn ngữ tiếng Việt giàu nhạc tính.'
    },
    {
      label: '🗂️ TN2: Sơ đồ Tư duy Tác phẩm Trọng tâm',
      realWorld:
        'Hệ thống hóa nhanh luận điểm phục vụ bài thi Nghị luận văn học chương trình Ngữ văn Kết nối tri thức.'
    }
  ];

  const excerpts = [
    {
      title: 'Tây Tiến — Quang Dũng (Ngữ văn 12)',
      lines: 'Dốc lên khúc khuỷu dốc thăm thẳm / Heo hút cồn mây súng ngửi trời / Ngàn thước lên cao, ngàn thước xuống / Nhà ai Pha Luông mưa xa khơi',
      devices: [
        { tag: 'Từ láy tạo hình & Nhịp điệu', note: '"Khúc khuỷu, thăm thẳm, heo hút" phối thanh trắc dày đặc ở 3 câu đầu khắc họa địa hình hiểm trở dựng đứng, rồi mở bừng toàn thanh bằng êm dịu ở câu 4 ("mưa xa khơi")!' },
        { tag: 'Nhân hóa độc đáo & Hóm hỉnh', note: '"Súng ngửi trời" — vừa tả thực đỉnh núi cao chạm mây, vừa thể hiện nét tinh nghịch, kiêu hùng trẻ trung của người lính Tây Tiến.' },
        { tag: 'Điệp từ & Tiểu đối', note: '"Ngàn thước lên cao, ngàn thước xuống" bẻ đôi câu thơ như nét gãy hùng vĩ của núi đèo miền Tây Bắc.' }
      ]
    },
    {
      title: 'Truyện Kiều — Nguyễn Du (Ngữ văn 11)',
      lines: 'Buồn trông cửa bể chiều hôm / Thuyền ai thấp thoáng cánh buồm xa xa / Buồn trông ngọn nước mới sa / Hoa trôi man mác biết là về đâu',
      devices: [
        { tag: 'Điệp ngữ liên hoàn', note: 'Điệp khúc "Buồn trông" mở đầu chuỗi câu lục bát diễn tả nỗi buồn tầng tầng lớp lớp dâng trào không dứt nơi lầu Ngưng Bích.' },
        { tag: 'Tả cảnh ngụ tình & Ẩn dụ', note: '"Cánh buồm xa xa", "hoa trôi man mác" là hình ảnh ẩn dụ cho thân phận nhỏ bé, lênh đênh vô định của Thúy Kiều giữa dòng đời.' }
      ]
    }
  ];

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 1) {
      legacyMindmapFn(stage);
      return null;
    }
    let exIdx = 0;
    stage.innerHTML = `
      <div class="lab-box">
        <select id="rhet-sel" class="lab-select" style="width:100%;margin-bottom:9px;">
          ${excerpts.map((e, i) => `<option value="${i}">📜 ${e.title}</option>`).join('')}
        </select>
        <div id="rhet-poem" style="padding:12px 15px;border-radius:14px;background:#fffbeb;border:2px solid #fde68a;font-style:italic;font-weight:800;color:#78350f;margin-bottom:10px;line-height:1.6;"></div>
        <div id="rhet-notes" style="display:grid;gap:7px;"></div>
      </div>
    `;
    const sel = stage.querySelector('#rhet-sel');
    const poem = stage.querySelector('#rhet-poem');
    const notes = stage.querySelector('#rhet-notes');
    function render() {
      const ex = excerpts[exIdx];
      poem.innerHTML = ex.lines.split(' / ').join('<br/>');
      notes.innerHTML = ex.devices.map((d) => `<div class="lab-result-pill"><strong style="color:#be123c;">✨ ${d.tag}:</strong> ${d.note}</div>`).join('');
    }
    sel.addEventListener('change', () => { exIdx = Number(sel.value); render(); });
    render();
    return null;
  });
}

export function mountArtsOscilloscopeMultiLab(container) {
  const tabs = [
    {
      label: '🎵 TN1: Đàn Hòa âm & Máy hiện sóng Âm thanh (Oscilloscope)',
      realWorld:
        'Giao thoa tuyệt đẹp giữa Âm nhạc và Vật lí Sóng âm: mỗi nốt nhạc cao hơn có tần số dao động Hz lớn hơn và bước sóng ngắn hơn trong phòng thu âm kỹ thuật số!'
    }
  ];

  const notes = [
    { label: 'Đô (262Hz)', freq: 261.63 }, { label: 'Rê (294Hz)', freq: 293.66 },
    { label: 'Mi (330Hz)', freq: 329.63 }, { label: 'Fa (349Hz)', freq: 349.23 },
    { label: 'Sol (392Hz)', freq: 392.00 }, { label: 'La (440Hz)', freq: 440.00 },
    { label: 'Si (494Hz)', freq: 493.88 }, { label: 'Đô⁵ (523Hz)', freq: 523.25 }
  ];

  return createSubLabTabs(container, tabs, (_idx, stage) => {
    let audioCtx = null;
    let currentFreq = 440;
    let amp = 0.2;
    let raf = null;
    let phase = 0;

    function playTone(freq, dur = 0.42) {
      currentFreq = freq;
      amp = 1.0;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.24, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + dur);
    }

    stage.innerHTML = `
      <div class="lab-box">
        <div class="lab-top-row">
          <span style="font-weight:900;font-size:0.86rem;">Bấm phím đàn để nghe âm thanh &amp; xem tần số sóng âm:</span>
          <button class="primary-game-btn" id="osc-ode" type="button" style="padding:6px 13px;font-size:0.76rem;">🎼 Chơi Ode to Joy</button>
        </div>
        <canvas id="osc-cv" width="460" height="110" class="lab-canvas" style="max-width:100%;margin-bottom:10px;"></canvas>
        <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:5px;">
          ${notes.map((n, i) => `<button class="piano-key-btn" data-idx="${i}" type="button" style="padding:14px 3px 10px;border-radius:0 0 11px 11px;background:#fff;border:2px solid #94a3b8;font-weight:800;font-size:0.69rem;">${n.label}</button>`).join('')}
        </div>
      </div>
    `;

    const cv = stage.querySelector('#osc-cv');
    const g = cv.getContext('2d');
    let timers = [];

    stage.querySelectorAll('.piano-key-btn').forEach((b) =>
      b.addEventListener('click', () => playTone(notes[Number(b.dataset.idx)].freq))
    );
    stage.querySelector('#osc-ode').addEventListener('click', () => {
      timers.forEach(clearTimeout); timers = [];
      [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1].forEach((n, s) =>
        timers.push(setTimeout(() => playTone(notes[n].freq, 0.34), s * 270))
      );
    });

    function frame() {
      phase += 0.16;
      amp = Math.max(0.15, amp * 0.965);
      g.fillStyle = '#090f1f';
      g.fillRect(0, 0, cv.width, cv.height);
      g.strokeStyle = '#38bdf8';
      g.lineWidth = 2.8;
      g.beginPath();
      const waveK = currentFreq / 2600;
      for (let x = 0; x <= cv.width; x += 3) {
        const y = 55 + Math.sin(x * waveK - phase) * (36 * amp);
        if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = '#fde047';
      g.font = '800 12px monospace';
      g.fillText(`Tần số sóng âm: f = ${currentFreq.toFixed(2)} Hz`, 12, 20);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      if (audioCtx) audioCtx.close().catch(() => {});
    };
  });
}

// ============================================================================
// 5. TIẾNG ANH GLOBAL SUCCESS — HỘI THOẠI THỰC TẾ ROLE-PLAY + TTS
// ============================================================================
export function mountEnglishRoleplayMultiLab(container, ctx, legacyVocabFn) {
  const tabs = [
    {
      label: '💬 TN1: Mô phỏng Hội thoại Tình huống Quốc tế',
      realWorld:
        'Rèn phản xạ giao tiếp tiếng Anh tự nhiên khi phỏng vấn học bổng Đại học, thuyết trình dự án môi trường và giao lưu quốc tế ASEAN.'
    },
    {
      label: '🔊 TN2: Luyện Phát âm IPA Từ vựng Global Success',
      realWorld:
        'Phát âm chuẩn trọng âm & âm cuối giúp tăng điểm Listening và Speaking trong kỳ thi IELTS / THPT.'
    }
  ];

  const scenes = [
    {
      title: 'Tình huống 1: Phỏng vấn Học bổng Quốc tế (Global Success 12)',
      prompt: 'Interviewer: "Could you tell us how technology has helped your self-study habits in high school?"',
      choices: [
        { text: 'Interactive 3D simulations and AI tools help me visualize complex concepts and become an active lifelong learner.', good: true, note: 'Xuất sắc! Câu trả lời dùng từ vựng học thuật "visualize complex concepts" và "lifelong learner" rất tự nhiên, ấn tượng.' },
        { text: 'I no like computer because study is boring.', good: false, note: 'Câu này sai ngữ pháp ("no like") và thiếu tính thuyết phục trong phỏng vấn học bổng.' }
      ]
    },
    {
      title: 'Tình huống 2: Chiến dịch Sống Xanh tại Trường (Global Success 10 & 12)',
      prompt: 'Classmate: "What practical steps should our club take to reduce plastic waste on campus?"',
      choices: [
        { text: 'We could encourage students to bring reusable water bottles and set up recycling bins around the courtyard.', good: true, note: 'Tuyệt vời! Cấu trúc gợi ý lịch sự "We could..." đi kèm từ vựng chuẩn "reusable water bottles" & "recycling bins".' },
        { text: 'Let us throw more plastic bags into the river.', good: false, note: 'Nội dung đi ngược lại mục tiêu bảo vệ môi trường!' }
      ]
    }
  ];

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.94;
    window.speechSynthesis.speak(u);
  }

  return createSubLabTabs(container, tabs, (idx, stage) => {
    if (idx === 1) {
      legacyVocabFn(stage);
      return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
    }
    let scIdx = 0;
    stage.innerHTML = `
      <div class="lab-box">
        <select id="rp-sel" class="lab-select" style="width:100%;margin-bottom:9px;">
          ${scenes.map((s, i) => `<option value="${i}">🎭 ${s.title}</option>`).join('')}
        </select>
        <div id="rp-prompt" class="lab-result-pill" style="background:#eff6ff;margin-bottom:9px;"></div>
        <div id="rp-opts" style="display:grid;gap:7px;"></div>
        <div id="rp-fb" style="margin-top:9px;"></div>
      </div>
    `;
    const sel = stage.querySelector('#rp-sel');
    const pr = stage.querySelector('#rp-prompt');
    const opts = stage.querySelector('#rp-opts');
    const fb = stage.querySelector('#rp-fb');

    function render() {
      const sc = scenes[scIdx];
      fb.innerHTML = '';
      pr.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;"><strong>${sc.prompt}</strong><button class="primary-game-btn" id="rp-listen" type="button" style="padding:5px 11px;font-size:0.74rem;flex-shrink:0;">🔊 Nghe câu hỏi</button></div>`;
      stage.querySelector('#rp-listen').addEventListener('click', () => speak(sc.prompt.replace(/^Interviewer:\s*|^Classmate:\s*/i, '')));
      opts.innerHTML = sc.choices.map((c, i) => `<button class="quiz-opt-btn rp-ch" data-i="${i}" type="button">🗣️ "${c.text}"</button>`).join('');
      opts.querySelectorAll('.rp-ch').forEach((b) => {
        b.addEventListener('click', () => {
          const ch = sc.choices[Number(b.dataset.i)];
          b.classList.add(ch.good ? 'correct' : 'wrong');
          speak(ch.text);
          if (ch.good) ctx.rewardOnce('exp-en-rp', 150, 3, 'Giao tiếp tình huống Tiếng Anh xuất sắc!');
          fb.innerHTML = `<div class="lab-result-pill">${ch.good ? '✅' : '⚠️'} ${ch.note}</div>`;
        });
      });
    }
    sel.addEventListener('change', () => { scIdx = Number(sel.value); render(); });
    render();
    return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
  });
}

