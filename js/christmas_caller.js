// 3 Kiểu Gọi Tên Học Sinh Giáng Sinh 1-Click Tự Động Diễn Biến Cuốn Hút (Canvas 60FPS + Web Audio Chuông Noel)

let sharedAudioCtx = null;

function playBellTone(freq, duration = 0.16, delay = 0, vol = 0.16) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!sharedAudioCtx) sharedAudioCtx = new AC();
  if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});

  const start = sharedAudioCtx.currentTime + delay;
  const osc = sharedAudioCtx.createOscillator();
  const gain = sharedAudioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(vol, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(sharedAudioCtx.destination);
  osc.start(start);
  osc.stop(start + duration);
}

function playJingleVictory(soundOn) {
  if (!soundOn) return;
  // Crisp "Jingle Bells" opening motif: E5-E5-E5 | E5-G5-C5-D5-E5
  const notes = [
    [659.25, 0.14, 0],
    [659.25, 0.14, 0.14],
    [659.25, 0.24, 0.28],
    [783.99, 0.16, 0.54],
    [1046.5, 0.38, 0.7]
  ];
  for (const [f, d, dl] of notes) playBellTone(f, d, dl, 0.2);
}

function makeSnowflakes(count, w, h) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.4 + Math.random() * 2.4,
    vy: 0.45 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.45
  }));
}

function drawNightSky(g, w, h, flakes, time) {
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#071330');
  grad.addColorStop(0.65, '#0f295c');
  grad.addColorStop(1, '#1e3a8a');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);

  // Twinkling stars
  for (let i = 0; i < 24; i++) {
    const sx = ((i * 89) % (w - 20)) + 10;
    const sy = ((i * 47) % (h * 0.55)) + 10;
    const alpha = 0.45 + 0.5 * Math.sin(time * 2.5 + i);
    g.fillStyle = `rgba(254, 240, 138, ${alpha})`;
    g.beginPath();
    g.arc(sx, sy, 1.5, 0, Math.PI * 2);
    g.fill();
  }

  // Crescent Moon
  g.fillStyle = '#fef08a';
  g.beginPath();
  g.arc(w - 58, 42, 18, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#09193c';
  g.beginPath();
  g.arc(w - 51, 38, 15, 0, Math.PI * 2);
  g.fill();

  // Falling snowflakes
  g.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (const f of flakes) {
    f.y += f.vy;
    f.x += f.vx + Math.sin(time + f.y * 0.04) * 0.25;
    if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
    if (f.x > w) f.x = 0;
    if (f.x < 0) f.x = w;
    g.beginPath();
    g.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    g.fill();
  }

  // Snowy ground hill
  g.fillStyle = '#f8fafc';
  g.beginPath();
  g.moveTo(0, h - 22);
  g.quadraticCurveTo(w * 0.5, h - 38, w, h - 20);
  g.lineTo(w, h);
  g.lineTo(0, h);
  g.closePath();
  g.fill();
}

// ============================================================================
// KIỂU 1: XE TUẦN LỘC ÔNG GIÀ NOEL BAY THẢ QUÀ GỌI TÊN (1-CLICK SHOW)
// ============================================================================
export function mountSantaSleighShow(sub, { pickStudent, getRemainingCount, soundOn, onReveal }) {
  let raf = null;
  let phase = 'idle'; // 'idle' | 'flying' | 'dropping' | 'revealed'
  let prog = 0;
  let chosenName = '';
  const sparkles = [];
  const flakes = makeSnowflakes(44, 560, 255);

  sub.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
      <canvas id="santa-cv" width="560" height="255" class="lab-canvas" style="max-width:100%;border-color:#fbbf24;"></canvas>
      <button class="primary-game-btn" id="santa-go-btn" type="button" style="padding:11px 28px;font-size:0.95rem;background:linear-gradient(135deg,#dc2626,#f59e0b);box-shadow:0 8px 22px rgba(220,38,38,0.35);">
        🛷 Bấm 1 Lần: Ông Già Noel Giao Thư Gọi Tên!
      </button>
    </div>
  `;

  const cv = sub.querySelector('#santa-cv');
  const g = cv.getContext('2d');
  const btn = sub.querySelector('#santa-go-btn');

  btn.addEventListener('click', () => {
    if (phase === 'flying' || phase === 'dropping') return;
    const picked = pickStudent();
    if (!picked) return;
    chosenName = picked;
    phase = 'flying';
    prog = 0;
    sparkles.length = 0;
    btn.disabled = true;
    btn.textContent = '✨ Xe Tuần Lộc đang bay tới lớp mình...';
    if (soundOn()) playBellTone(523.25, 0.2, 0, 0.18);
  });

  function drawSleigh(x, y) {
    g.save();
    g.translate(x, y);
    // Reindeer in front
    g.fillStyle = '#b45309';
    g.fillRect(24, -4, 24, 12);
    g.fillRect(42, -14, 10, 14);
    // Antlers
    g.strokeStyle = '#fde68a';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(46, -14); g.lineTo(42, -23); g.moveTo(49, -14); g.lineTo(54, -22); g.stroke();
    // Glowing red Rudolph nose!
    g.fillStyle = '#ff2a2a';
    g.beginPath(); g.arc(54, -10, 4, 0, Math.PI * 2); g.fill();
    // Harness rope
    g.strokeStyle = '#fbbf24'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(-6, 4); g.lineTo(25, 2); g.stroke();
    // Red Sleigh + Santa hat
    g.fillStyle = '#dc2626';
    g.beginPath(); g.roundRect(-42, -6, 38, 16, 6); g.fill();
    g.strokeStyle = '#fbbf24'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(-45, 13); g.lineTo(0, 13); g.stroke();
    // Santa body & hat
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-22, -12, 6, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#dc2626';
    g.beginPath(); g.moveTo(-28, -14); g.lineTo(-22, -26); g.lineTo(-16, -14); g.closePath(); g.fill();
    g.restore();
  }

  let t = 0;
  function frame() {
    t += 0.025;
    drawNightSky(g, cv.width, cv.height, flakes, t);

    if (phase === 'idle') {
      drawSleigh(110 + Math.sin(t * 1.4) * 14, 62 + Math.cos(t * 2) * 5);
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.font = '800 15px sans-serif';
      g.textAlign = 'center';
      g.fillText(`🎄 Còn ${getRemainingCount()} bạn sẵn sàng nhận thư Giáng Sinh!`, cv.width / 2, 168);
      g.textAlign = 'left';
    } else if (phase === 'flying') {
      prog += 0.014;
      const sx = -40 + prog * (cv.width + 80);
      const sy = 56 + Math.sin(prog * Math.PI * 2) * 12;
      drawSleigh(sx, sy);

      // Golden stardust trail
      sparkles.push({ x: sx - 44, y: sy + 6, life: 1, vx: -1, vy: (Math.random() - 0.5) * 1.2 });
      if (prog >= 0.48 && prog < 0.5) {
        if (soundOn()) playBellTone(783.99, 0.22, 0, 0.16);
      }
      if (prog >= 0.55) {
        phase = 'dropping';
        prog = 0;
      }
    } else if (phase === 'dropping') {
      prog += 0.02;
      const sx = cv.width * 0.52 + prog * (cv.width * 0.58);
      drawSleigh(sx, 50);

      // Parachute gift box floating down to center
      const gx = cv.width / 2;
      const gy = 65 + prog * 78;
      g.fillStyle = '#fef08a';
      g.beginPath(); g.arc(gx, gy - 24, 18, Math.PI, 0); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(gx - 16, gy - 24); g.lineTo(gx - 6, gy); g.moveTo(gx + 16, gy - 24); g.lineTo(gx + 6, gy); g.stroke();

      g.fillStyle = '#ef4444';
      g.fillRect(gx - 16, gy, 32, 26);
      g.fillStyle = '#fbbf24';
      g.fillRect(gx - 3, gy, 6, 26);
      g.fillRect(gx - 16, gy + 10, 32, 6);

      if (prog >= 1) {
        phase = 'revealed';
        btn.disabled = false;
        btn.textContent = '🛷 Bấm Gọi Tiếp Bạn Khác!';
        playJingleVictory(soundOn());
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2;
          const sp = 2 + Math.random() * 4;
          sparkles.push({ x: cv.width / 2, y: 145, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1.4 });
        }
        onReveal(chosenName);
      }
    } else if (phase === 'revealed') {
      // Celebratory golden banner card in center
      g.save();
      g.fillStyle = 'rgba(255, 255, 255, 0.96)';
      g.strokeStyle = '#fbbf24';
      g.lineWidth = 4;
      g.beginPath();
      g.roundRect(cv.width / 2 - 195, 86, 390, 96, 20);
      g.fill();
      g.stroke();

      g.textAlign = 'center';
      g.fillStyle = '#dc2626';
      g.font = '800 13px sans-serif';
      g.fillText('🎅 THƯ GIÁNG SINH XIN MỜI BẠN:', cv.width / 2, 116);
      g.fillStyle = '#0f172a';
      g.font = '900 26px sans-serif';
      g.fillText(chosenName, cv.width / 2, 154);
      g.textAlign = 'left';
      g.restore();
    }

    // Draw sparkles / fireworks
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx; s.y += s.vy; s.life -= 0.025;
      if (s.life <= 0) { sparkles.splice(i, 1); continue; }
      g.fillStyle = `rgba(253, 224, 71, ${Math.min(1, s.life)})`;
      g.beginPath(); g.arc(s.x, s.y, 3.2, 0, Math.PI * 2); g.fill();
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

// ============================================================================
// KIỂU 2: CÂY THÔNG NOEL THẮP SÁNG QUẢ CHÂU (1-CLICK SUSPENSE LIGHT SHOW)
// ============================================================================
export function mountChristmasTreeShow(sub, { getPool, pickStudent, soundOn, onReveal }) {
  let raf = null;
  let running = false;
  let activeOrb = -1;
  let chosenName = '';
  let timer = null;
  const flakes = makeSnowflakes(38, 560, 260);

  sub.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
      <canvas id="tree-cv" width="560" height="260" class="lab-canvas" style="max-width:100%;border-color:#22c55e;"></canvas>
      <button class="primary-game-btn" id="tree-go-btn" type="button" style="padding:11px 28px;font-size:0.95rem;background:linear-gradient(135deg,#16a34a,#dc2626);">
        🎄 Bấm 1 Lần: Thắp Sáng Quả Châu Chọn Tên!
      </button>
    </div>
  `;

  const cv = sub.querySelector('#tree-cv');
  const g = cv.getContext('2d');
  const btn = sub.querySelector('#tree-go-btn');

  // Precomputed ornament positions on the Christmas tree
  const orbPositions = [
    [280, 62], [256, 95], [304, 95],
    [235, 132], [280, 130], [325, 132],
    [214, 172], [258, 174], [302, 174], [346, 172],
    [198, 212], [248, 212], [312, 212], [362, 212]
  ];
  const orbColors = ['#ef4444', '#fbbf24', '#38bdf8', '#f472b6', '#a855f7'];

  btn.addEventListener('click', () => {
    if (running) return;
    const pool = getPool();
    if (!pool.length) return;
    running = true;
    chosenName = '';
    btn.disabled = true;
    btn.textContent = '🔔 Chuông Noel đang chọn quả châu sáng nhất...';

    const count = Math.min(orbPositions.length, Math.max(4, pool.length));
    let step = 0;
    const maxSteps = 22;

    function tick() {
      step++;
      activeOrb = Math.floor(Math.random() * count);
      if (soundOn()) playBellTone(440 + activeOrb * 35, 0.09, 0, 0.12);

      if (step < maxSteps) {
        const delay = 65 + Math.pow(step / maxSteps, 2.2) * 240;
        timer = setTimeout(tick, delay);
      } else {
        running = false;
        const winner = pickStudent();
        chosenName = winner || '';
        playJingleVictory(soundOn());
        btn.disabled = false;
        btn.textContent = '🎄 Bấm Thắp Sáng Chọn Tiếp!';
        if (winner) onReveal(winner);
      }
    }
    tick();
  });

  let t = 0;
  function frame() {
    t += 0.03;
    drawNightSky(g, cv.width, cv.height, flakes, t);

    // Tree trunk
    g.fillStyle = '#78350f';
    g.fillRect(266, 215, 28, 30);

    // 3 Green Pine Tiers
    const tiers = [[280, 34, 64, 88], [280, 74, 96, 134], [280, 118, 128, 220]];
    for (const [cx, topY, halfW, botY] of tiers) {
      g.fillStyle = '#15803d';
      g.beginPath();
      g.moveTo(cx, topY);
      g.lineTo(cx - halfW, botY);
      g.lineTo(cx + halfW, botY);
      g.closePath();
      g.fill();
    }

    // Golden Star at Tree Top
    g.fillStyle = '#fde047';
    g.beginPath(); g.arc(280, 30, 11 + Math.sin(t * 4) * 2, 0, Math.PI * 2); g.fill();

    // Glowing Ornaments
    for (let i = 0; i < orbPositions.length; i++) {
      const [ox, oy] = orbPositions[i];
      const isLit = i === activeOrb;
      g.fillStyle = isLit ? '#ffffff' : orbColors[i % orbColors.length];
      g.beginPath();
      g.arc(ox, oy, isLit ? 13 : 7.5, 0, Math.PI * 2);
      g.fill();
      if (isLit) {
        g.strokeStyle = '#fde047';
        g.lineWidth = 3.5;
        g.stroke();
      }
    }

    if (chosenName) {
      g.fillStyle = 'rgba(255,255,255,0.95)';
      g.strokeStyle = '#22c55e';
      g.lineWidth = 3.5;
      g.beginPath();
      g.roundRect(105, 102, 350, 78, 18);
      g.fill();
      g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#15803d';
      g.font = '800 13px sans-serif';
      g.fillText('🌟 QUẢ CHÂU MAY MẮN CHỌN BẠN:', 280, 129);
      g.fillStyle = '#0f172a';
      g.font = '900 24px sans-serif';
      g.fillText(chosenName, 280, 162);
      g.textAlign = 'left';
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    if (timer) clearTimeout(timer);
  };
}

// ============================================================================
// KIỂU 3: ĐƯỜNG ĐUA TUẦN LỘC GIÁNG SINH (1-CLICK RACE SHOW)
// ============================================================================
export function mountReindeerRaceShow(sub, { getPool, markPicked, soundOn, onReveal }) {
  let raf = null;
  let racers = [];
  let racing = false;
  let winnerName = '';
  const flakes = makeSnowflakes(32, 560, 255);

  function setupLineup() {
    const pool = [...getPool()].sort(() => Math.random() - 0.5).slice(0, 5);
    const laneCols = ['#ef4444', '#f59e0b', '#10b981', '#38bdf8', '#a855f7'];
    racers = pool.map((name, i) => ({
      name,
      x: 34,
      color: laneCols[i % laneCols.length],
      speed: 1.5 + Math.random() * 1.4
    }));
    winnerName = '';
  }
  setupLineup();

  sub.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">
      <canvas id="race-cv" width="560" height="255" class="lab-canvas" style="max-width:100%;border-color:#38bdf8;"></canvas>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
        <button class="primary-game-btn" id="race-go-btn" type="button" style="padding:11px 26px;font-size:0.95rem;background:linear-gradient(135deg,#0284c7,#2563eb);">
          🏁 Bấm 1 Lần: Xuất Phát Đua Tuần Lộc!
        </button>
        <button class="quiz-opt-btn" id="race-new-btn" type="button" style="padding:9px 14px;font-size:0.8rem;">🔀 Đổi tốp chạy khác</button>
      </div>
    </div>
  `;

  const cv = sub.querySelector('#race-cv');
  const g = cv.getContext('2d');
  const goBtn = sub.querySelector('#race-go-btn');

  goBtn.addEventListener('click', () => {
    if (racing) return;
    if (winnerName || !racers.length) setupLineup();
    if (!racers.length) return;
    racers.forEach((r) => { r.x = 34; r.speed = 1.6 + Math.random() * 1.4; });
    racing = true;
    winnerName = '';
    goBtn.disabled = true;
    goBtn.textContent = '🦌 Các Tuần Lộc đang tăng tốc về đích!';
    if (soundOn()) playBellTone(587.33, 0.2, 0, 0.18);
  });

  sub.querySelector('#race-new-btn').addEventListener('click', () => {
    if (racing) return;
    setupLineup();
  });

  let t = 0;
  function frame() {
    t += 0.03;
    drawNightSky(g, cv.width, cv.height, flakes, t);

    // Finish line on right
    const finishX = cv.width - 52;
    g.strokeStyle = '#fde047';
    g.setLineDash([6, 6]);
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(finishX, 24); g.lineTo(finishX, cv.height - 22); g.stroke();
    g.setLineDash([]);

    // 5 snowy race lanes
    racers.forEach((r, idx) => {
      const ly = 44 + idx * 40;
      g.strokeStyle = 'rgba(255,255,255,0.22)';
      g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(20, ly + 18); g.lineTo(finishX + 20, ly + 18); g.stroke();

      if (racing) {
        // Dynamic bursty speed changes for thrilling lead swaps!
        r.x += r.speed * (0.65 + Math.random() * 0.95);
        if (r.x >= finishX) {
          racing = false;
          winnerName = r.name;
          markPicked(r.name);
          playJingleVictory(soundOn());
          goBtn.disabled = false;
          goBtn.textContent = '🏁 Đua Lượt Mới!';
          onReveal(r.name);
        }
      }

      // Racer sleigh pill + Reindeer icon
      g.fillStyle = r.color;
      g.beginPath();
      g.roundRect(r.x - 16, ly - 10, 32, 22, 8);
      g.fill();
      g.fillStyle = '#fff';
      g.font = '800 12px sans-serif';
      g.fillText('🦌', r.x - 8, ly + 5);
      g.fillText(r.name.split(' ').slice(-2).join(' '), r.x + 22, ly + 5);
    });

    if (winnerName) {
      g.fillStyle = 'rgba(255,255,255,0.96)';
      g.strokeStyle = '#fbbf24';
      g.lineWidth = 4;
      g.beginPath();
      g.roundRect(100, 88, 360, 78, 18);
      g.fill();
      g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#0284c7';
      g.font = '800 13px sans-serif';
      g.fillText('🏆 TUẦN LỘC VỀ NHẤT — XIN MỜI BẠN:', 280, 115);
      g.fillStyle = '#0f172a';
      g.font = '900 24px sans-serif';
      g.fillText(winnerName, 280, 148);
      g.textAlign = 'left';
    }

    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

