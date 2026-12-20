// Bộ 3 Trò Chơi Đỉnh Cao: Rubik 3D Tương Tác • Cờ Vua Đấu Trí AI & Online • Cờ XO & Caro Học Trò (Lv.1 → Lv.10)
import {
  getGameProgress,
  completeGameLevel,
  renderLevelBarHtml,
  bindLevelBarEvents,
  mountOnlineRoomWidget
} from './arcade_net.js';

// ============================================================================
// 1. RUBIK 3D TƯƠNG TÁC (Lv.1 → Lv.10 + Đua Tốc Độ Phòng Online)
// ============================================================================
const RUBIK_LEVELS = [
  { lv: 1, scrambles: 1, hints: 3, timeLimit: 0, desc: 'Làm quen không gian 3D: chỉ 1 bước xoay để đưa Rubik về 6 mặt đồng màu!' },
  { lv: 2, scrambles: 2, hints: 3, timeLimit: 0, desc: 'Khởi động tư duy ngược: 2 bước xáo trộn, có đèn gợi ý mặt xoay.' },
  { lv: 3, scrambles: 3, hints: 3, timeLimit: 0, desc: 'Quan sát tâm & góc: 3 bước xáo trộn liên tiếp.' },
  { lv: 4, scrambles: 4, hints: 3, timeLimit: 0, desc: 'Tập ghi nhớ chuỗi xoay 4 bước trong không gian 3 chiều.' },
  { lv: 5, scrambles: 6, hints: 2, timeLimit: 0, desc: 'Cấp Trung cấp: 6 bước xáo trộn, tối đa 2 lần dùng gợi ý.' },
  { lv: 6, scrambles: 8, hints: 2, timeLimit: 0, desc: 'Thử thách 8 bước xáo trộn — rèn trí tưởng tượng hình học không gian.' },
  { lv: 7, scrambles: 10, hints: 2, timeLimit: 180, desc: 'Đua tốc độ 180 giây với 10 bước xáo trộn!' },
  { lv: 8, scrambles: 13, hints: 1, timeLimit: 165, desc: 'Cao thủ Rubik: 13 bước xáo trộn trong 165 giây (1 quyền gợi ý).' },
  { lv: 9, scrambles: 16, hints: 1, timeLimit: 150, desc: 'Kiện tướng Speedcubing: 16 bước xáo trộn trong 150 giây!' },
  { lv: 10, scrambles: 20, hints: 0, timeLimit: 140, desc: 'ĐẠI KIỆN TƯỚNG: 20 bước chuẩn WCA, không gợi ý, giới hạn 140 giây!' }
];

const RUBIK_MOVES = [
  { code: 'U', label: 'U (Trên ↻)', axis: 'y', layer: 1, dir: -1, color: '#f8fafc', text: '#0f172a' },
  { code: "U'", label: "U' (Trên ↺)", axis: 'y', layer: 1, dir: 1, color: '#f8fafc', text: '#0f172a' },
  { code: 'D', label: 'D (Dưới ↻)', axis: 'y', layer: -1, dir: 1, color: '#facc15', text: '#0f172a' },
  { code: "D'", label: "D' (Dưới ↺)", axis: 'y', layer: -1, dir: -1, color: '#facc15', text: '#0f172a' },
  { code: 'F', label: 'F (Trước ↻)', axis: 'z', layer: 1, dir: -1, color: '#22c55e', text: '#ffffff' },
  { code: "F'", label: "F' (Trước ↺)", axis: 'z', layer: 1, dir: 1, color: '#22c55e', text: '#ffffff' },
  { code: 'B', label: 'B (Sau ↻)', axis: 'z', layer: -1, dir: 1, color: '#2563eb', text: '#ffffff' },
  { code: "B'", label: "B' (Sau ↺)", axis: 'z', layer: -1, dir: -1, color: '#2563eb', text: '#ffffff' },
  { code: 'R', label: 'R (Phải ↻)', axis: 'x', layer: 1, dir: -1, color: '#ef4444', text: '#ffffff' },
  { code: "R'", label: "R' (Phải ↺)", axis: 'x', layer: 1, dir: 1, color: '#ef4444', text: '#ffffff' },
  { code: 'L', label: 'L (Trái ↻)', axis: 'x', layer: -1, dir: 1, color: '#f97316', text: '#ffffff' },
  { code: "L'", label: "L' (Trái ↺)", axis: 'x', layer: -1, dir: -1, color: '#f97316', text: '#ffffff' }
];

function createSolvedCubies() {
  const cubies = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const stickers = [];
        if (y === 1) stickers.push({ nx: 0, ny: 1, nz: 0, color: '#f8fafc' });
        if (y === -1) stickers.push({ nx: 0, ny: -1, nz: 0, color: '#facc15' });
        if (z === 1) stickers.push({ nx: 0, ny: 0, nz: 1, color: '#22c55e' });
        if (z === -1) stickers.push({ nx: 0, ny: 0, nz: -1, color: '#2563eb' });
        if (x === 1) stickers.push({ nx: 1, ny: 0, nz: 0, color: '#ef4444' });
        if (x === -1) stickers.push({ nx: -1, ny: 0, nz: 0, color: '#f97316' });
        if (stickers.length) cubies.push({ x, y, z, stickers });
      }
    }
  }
  return cubies;
}

function rotVec90(vx, vy, vz, axis, dir) {
  if (axis === 'x') return [vx, Math.round(-dir * vz), Math.round(dir * vy)];
  if (axis === 'y') return [Math.round(dir * vz), vy, Math.round(-dir * vx)];
  return [Math.round(-dir * vy), Math.round(dir * vx), vz];
}

function rotVecAngle(vx, vy, vz, axis, theta) {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  if (axis === 'x') return [vx, vy * c - vz * s, vy * s + vz * c];
  if (axis === 'y') return [vx * c + vz * s, vy, -vx * s + vz * c];
  return [vx * c - vy * s, vx * s + vy * c, vz];
}

function applyRubikMove(cubies, move) {
  for (const cb of cubies) {
    if (cb[move.axis] === move.layer) {
      const [nx, ny, nz] = rotVec90(cb.x, cb.y, cb.z, move.axis, move.dir);
      cb.x = nx;
      cb.y = ny;
      cb.z = nz;
      for (const st of cb.stickers) {
        const [snx, sny, snz] = rotVec90(st.nx, st.ny, st.nz, move.axis, move.dir);
        st.nx = snx;
        st.ny = sny;
        st.nz = snz;
      }
    }
  }
}

function isRubikSolved(cubies) {
  const faceColor = {};
  for (const cb of cubies) {
    for (const st of cb.stickers) {
      const key = `${st.nx},${st.ny},${st.nz}`;
      if (!faceColor[key]) faceColor[key] = st.color;
      else if (faceColor[key] !== st.color) return false;
    }
  }
  return true;
}

function pushMoveStack(stack, move) {
  const top = stack[stack.length - 1];
  if (top && top.axis === move.axis && top.layer === move.layer) {
    if (top.dir === -move.dir) {
      stack.pop();
      return;
    }
    const prev2 = stack[stack.length - 2];
    if (prev2 && prev2.axis === move.axis && prev2.layer === move.layer && prev2.dir === move.dir) {
      stack.pop();
      stack.pop();
      stack.push({ axis: move.axis, layer: move.layer, dir: -move.dir });
      return;
    }
  }
  stack.push({ axis: move.axis, layer: move.layer, dir: move.dir });
}

function seededRng(seed) {
  let s = (Number(seed) || 1234567) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function mountRubikGame(stage, ctx) {
  const gp = getGameProgress('rubik');
  let curLv = gp.unlocked || 1;
  let cubies = createSolvedCubies();
  let moveStack = [];
  let movesCount = 0;
  let hintsLeft = 3;
  let hintCode = null;
  let solved = false;
  let failed = false;
  let elapsed = 0;
  let anim = null; // { move, p }
  let yaw = -0.62;
  let pitch = 0.48;
  let dragging = false;
  let dragX = 0;
  let dragY = 0;
  let raf = null;
  let lastTs = 0;
  let peerStatusText = '';
  let currentSeed = Math.floor(Math.random() * 900000) + 100000;
  let onlineWidget = null;

  stage.innerHTML = `
    <div id="rb-lv-bar"></div>
    <div id="rb-online-slot"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="rb-title">🧊 Rubik 3D</h3>
          <p class="lab-sub" id="rb-desc" style="margin:2px 0 0;"></p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="arcade-stat-chip" id="rb-timer">⏱️ 00:00</span>
          <span class="arcade-stat-chip" id="rb-moves">🔄 0 bước</span>
          <button type="button" class="quiz-opt-btn" id="rb-hint" style="padding:5px 11px;font-size:0.75rem;">💡 Gợi ý</button>
          <button type="button" class="primary-game-btn" id="rb-scramble" style="padding:6px 13px;font-size:0.76rem;">🔀 Xáo lại ván mới</button>
        </div>
      </div>

      <div id="rb-peer-banner" style="display:none;margin:6px 0;" class="lab-result-pill"></div>

      <div class="rubik-stage-grid">
        <div class="rubik-canvas-box">
          <canvas id="rb-cv" width="440" height="360"></canvas>
          <div class="rubik-drag-tip">🖱️ Kéo chuột / vuốt trên khung để xoay góc nhìn 360°</div>
        </div>
        <div class="rubik-controls-box">
          <div style="font-size:0.78rem;font-weight:900;color:#1e293b;margin-bottom:6px;">🎛️ Bảng Điều Khiển Xoay 6 Mặt (90°):</div>
          <div class="rubik-btns-grid" id="rb-btns"></div>
          <div id="rb-status" class="lab-result-pill" style="margin-top:10px;font-size:0.8rem;"></div>
        </div>
      </div>
    </div>
  `;

  const cv = stage.querySelector('#rb-cv');
  const g = cv.getContext('2d');
  const btnsWrap = stage.querySelector('#rb-btns');
  const statusEl = stage.querySelector('#rb-status');
  const timerEl = stage.querySelector('#rb-timer');
  const movesEl = stage.querySelector('#rb-moves');
  const hintBtn = stage.querySelector('#rb-hint');
  const peerBanner = stage.querySelector('#rb-peer-banner');

  function renderLvBar() {
    const slot = stage.querySelector('#rb-lv-bar');
    slot.innerHTML = renderLevelBarHtml('rubik', curLv);
    bindLevelBarEvents(
      slot,
      'rubik',
      (lv) => {
        curLv = lv;
        currentSeed = Math.floor(Math.random() * 900000) + 100000;
        startLevel(curLv, currentSeed, true);
      },
      renderLvBar
    );
  }

  function renderMoveButtons() {
    btnsWrap.innerHTML = RUBIK_MOVES.map((m) => {
      const isHint = hintCode === m.code;
      return `
        <button
          type="button"
          class="rubik-face-btn ${isHint ? 'hint-glow' : ''}"
          data-code="${m.code}"
          style="background:${m.color};color:${m.text};"
        >
          ${m.label}
        </button>
      `;
    }).join('');
    btnsWrap.querySelectorAll('.rubik-face-btn').forEach((b) => {
      b.addEventListener('click', () => triggerPlayerMove(b.dataset.code));
    });
  }

  function startLevel(lv, seed = null, broadcast = false) {
    const cfg = RUBIK_LEVELS[lv - 1] || RUBIK_LEVELS[0];
    currentSeed = seed || Math.floor(Math.random() * 900000) + 100000;
    const rng = seededRng(currentSeed);
    cubies = createSolvedCubies();
    moveStack = [];
    let prevAxis = '';
    let prevLayer = 0;
    for (let i = 0; i < cfg.scrambles; i++) {
      const candidates = RUBIK_MOVES.filter((m) => !(m.axis === prevAxis && m.layer === prevLayer));
      const pick = candidates[Math.floor(rng() * candidates.length)];
      applyRubikMove(cubies, pick);
      pushMoveStack(moveStack, pick);
      prevAxis = pick.axis;
      prevLayer = pick.layer;
    }
    if (isRubikSolved(cubies)) {
      applyRubikMove(cubies, RUBIK_MOVES[0]);
      pushMoveStack(moveStack, RUBIK_MOVES[0]);
    }
    movesCount = 0;
    hintsLeft = cfg.hints;
    hintCode = null;
    solved = false;
    failed = false;
    elapsed = 0;
    anim = null;

    stage.querySelector('#rb-title').textContent = `🧊 Rubik 3D — Cấp độ ${lv}/10 (${cfg.scrambles} bước xáo)`;
    stage.querySelector('#rb-desc').textContent = cfg.desc;
    statusEl.innerHTML = `🎯 Mục tiêu: Đưa cả 6 mặt về đồng màu! ${cfg.timeLimit ? `Giới hạn <strong>${cfg.timeLimit}s</strong>.` : 'Không giới hạn giờ.'}`;
    updateHud();
    renderLvBar();
    renderMoveButtons();

    if (broadcast && onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'race_start', level: lv, seed: currentSeed });
    }
  }

  function updateHud() {
    const cfg = RUBIK_LEVELS[curLv - 1];
    const sec = Math.floor(elapsed);
    const rem = cfg.timeLimit ? Math.max(0, cfg.timeLimit - sec) : sec;
    timerEl.textContent = cfg.timeLimit
      ? `⏳ Còn ${String(Math.floor(rem / 60)).padStart(2, '0')}:${String(rem % 60).padStart(2, '0')}`
      : `⏱️ ${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    movesEl.textContent = `🔄 ${movesCount} bước`;
    hintBtn.textContent = `💡 Gợi ý (${hintsLeft})`;
    hintBtn.disabled = hintsLeft <= 0 || solved || failed;
  }

  function triggerPlayerMove(code) {
    if (solved || failed || anim) return;
    const mv = RUBIK_MOVES.find((m) => m.code === code);
    if (!mv) return;
    hintCode = null;
    renderMoveButtons();
    anim = { move: mv, p: 0 };
  }

  function finishMove(mv) {
    applyRubikMove(cubies, mv);
    pushMoveStack(moveStack, mv);
    movesCount++;
    if (onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'race_progress', moves: movesCount, left: moveStack.length });
    }
    if (isRubikSolved(cubies)) {
      solved = true;
      moveStack = [];
      const res = completeGameLevel('rubik', curLv, ctx, `Rubik 3D (${movesCount} bước)`);
      statusEl.innerHTML = `🏆 <strong style="color:#15803d;">XUẤT SẮC! Đã giải xong Rubik Lv.${curLv} sau ${movesCount} bước (${Math.floor(elapsed)}s)!</strong> ${
        curLv < 10 ? `<button type="button" class="primary-game-btn" id="rb-next-lv" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Chinh phục Lv.${res.nextLevel} →</button>` : ''
      }`;
      statusEl.querySelector('#rb-next-lv')?.addEventListener('click', () => {
        curLv = res.nextLevel;
        startLevel(curLv, null, true);
      });
      renderLvBar();
      if (onlineWidget && onlineWidget.client.roomCode) {
        onlineWidget.client.sendAction({ kind: 'race_win', moves: movesCount, time: Math.floor(elapsed) });
      }
    }
    updateHud();
  }

  hintBtn.addEventListener('click', () => {
    if (hintsLeft <= 0 || solved || failed || !moveStack.length) return;
    hintsLeft--;
    const last = moveStack[moveStack.length - 1];
    const inv = RUBIK_MOVES.find((m) => m.axis === last.axis && m.layer === last.layer && m.dir === -last.dir);
    if (inv) {
      hintCode = inv.code;
      statusEl.innerHTML = `💡 Gợi ý không gian: Hãy bấm nút phát sáng vàng <strong>${inv.label}</strong>!`;
      renderMoveButtons();
    }
    updateHud();
  });

  stage.querySelector('#rb-scramble').addEventListener('click', () => startLevel(curLv, null, true));

  // Orbit drag on 3D canvas
  const onDown = (x, y) => {
    dragging = true;
    dragX = x;
    dragY = y;
  };
  const onMove = (x, y) => {
    if (!dragging) return;
    yaw += (x - dragX) * 0.011;
    pitch = Math.max(-1.15, Math.min(1.15, pitch + (y - dragY) * 0.011));
    dragX = x;
    dragY = y;
  };
  const onUp = () => {
    dragging = false;
  };
  cv.addEventListener('mousedown', (e) => onDown(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', onUp);
  cv.addEventListener('touchstart', (e) => {
    if (e.touches[0]) onDown(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  cv.addEventListener('touchmove', (e) => {
    if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  cv.addEventListener('touchend', onUp);

  // 3D Projection & Painter's Algorithm Renderer
  function project3D(vx, vy, vz) {
    // Rotate world by yaw (around Y) then pitch (around X)
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const x1 = vx * cy + vz * sy;
    const z1 = -vx * sy + vz * cy;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = vy * cp - z1 * sp;
    const z2 = vy * sp + z1 * cp;
    const fov = 440;
    const dist = 7.4 - z2;
    const s = fov / Math.max(2, dist);
    return { sx: cv.width / 2 + x1 * s, sy: cv.height / 2 - y2 * s, z: z2 };
  }

  function buildFaceQuads() {
    const quads = [];
    const half = 0.47;
    const stHalf = 0.40;
    const axes = [
      { nx: 1, ny: 0, nz: 0, u: [0, 1, 0], v: [0, 0, 1] },
      { nx: -1, ny: 0, nz: 0, u: [0, 1, 0], v: [0, 0, -1] },
      { nx: 0, ny: 1, nz: 0, u: [1, 0, 0], v: [0, 0, -1] },
      { nx: 0, ny: -1, nz: 0, u: [1, 0, 0], v: [0, 0, 1] },
      { nx: 0, ny: 0, nz: 1, u: [1, 0, 0], v: [0, 1, 0] },
      { nx: 0, ny: 0, nz: -1, u: [-1, 0, 0], v: [0, 1, 0] }
    ];

    for (const cb of cubies) {
      const turning = anim && cb[anim.move.axis] === anim.move.layer;
      const theta = turning ? anim.move.dir * (Math.PI / 2) * (1 - Math.pow(1 - anim.p, 3)) : 0;

      for (const f of axes) {
        const sticker = cb.stickers.find((s) => s.nx === f.nx && s.ny === f.ny && s.nz === f.nz);
        const makeCorners = (h, lift) =>
          [
            [-h, -h],
            [h, -h],
            [h, h],
            [-h, h]
          ].map(([du, dv]) => {
            let px = cb.x + f.nx * lift + f.u[0] * du + f.v[0] * dv;
            let py = cb.y + f.ny * lift + f.u[1] * du + f.v[1] * dv;
            let pz = cb.z + f.nz * lift + f.u[2] * du + f.v[2] * dv;
            if (turning) [px, py, pz] = rotVecAngle(px, py, pz, anim.move.axis, theta);
            return project3D(px, py, pz);
          });

        const basePts = makeCorners(half, half);
        const zAvg = (basePts[0].z + basePts[1].z + basePts[2].z + basePts[3].z) / 4;
        quads.push({
          z: zAvg,
          basePts,
          stickerPts: sticker ? makeCorners(stHalf, half + 0.012) : null,
          color: sticker ? sticker.color : null
        });
      }
    }
    quads.sort((a, b) => a.z - b.z);
    return quads;
  }

  function renderFrame(ts) {
    raf = requestAnimationFrame(renderFrame);
    const dt = Math.min(0.05, Math.max(0, (ts - (lastTs || ts)) / 1000));
    lastTs = ts;

    if (!solved && !failed) {
      elapsed += dt;
      const cfg = RUBIK_LEVELS[curLv - 1];
      if (cfg.timeLimit && elapsed >= cfg.timeLimit) {
        failed = true;
        statusEl.innerHTML = `⏰ <strong style="color:#dc2626;">Hết giờ!</strong> Hãy bấm <strong>"🔀 Xáo lại ván mới"</strong> để phục thù Lv.${curLv} nhé!`;
      }
      if (Math.floor(elapsed * 4) !== Math.floor((elapsed - dt) * 4)) updateHud();
    }

    if (anim) {
      anim.p += dt * 4.6;
      if (anim.p >= 1) {
        const doneMove = anim.move;
        anim = null;
        finishMove(doneMove);
      }
    }

    // Background gradient
    const bg = g.createRadialGradient(cv.width / 2, cv.height / 2, 20, cv.width / 2, cv.height / 2, 260);
    bg.addColorStop(0, '#1e293b');
    bg.addColorStop(1, '#0f172a');
    g.fillStyle = bg;
    g.fillRect(0, 0, cv.width, cv.height);

    const quads = buildFaceQuads();
    for (const q of quads) {
      g.beginPath();
      g.moveTo(q.basePts[0].sx, q.basePts[0].sy);
      for (let i = 1; i < 4; i++) g.lineTo(q.basePts[i].sx, q.basePts[i].sy);
      g.closePath();
      g.fillStyle = '#111827';
      g.fill();
      g.strokeStyle = '#020617';
      g.lineWidth = 1.6;
      g.stroke();

      if (q.stickerPts && q.color) {
        g.beginPath();
        g.moveTo(q.stickerPts[0].sx, q.stickerPts[0].sy);
        for (let i = 1; i < 4; i++) g.lineTo(q.stickerPts[i].sx, q.stickerPts[i].sy);
        g.closePath();
        g.fillStyle = q.color;
        g.fill();
        g.strokeStyle = 'rgba(15,23,42,0.45)';
        g.lineWidth = 1.2;
        g.stroke();
      }
    }
  }

  onlineWidget = mountOnlineRoomWidget(stage.querySelector('#rb-online-slot'), {
    gameId: 'rubik',
    ctx,
    getConfig: () => ({ level: curLv, seed: currentSeed }),
    onConnectedConfig(cfg, role) {
      if (role !== 'p1' && cfg && cfg.level) {
        curLv = cfg.level;
        startLevel(cfg.level, cfg.seed || currentSeed, false);
      }
    },
    onRemoteAction(act, role, name, myRole) {
      if (role === myRole) return;
      if (act.kind === 'emoji' && ctx.showToast) ctx.showToast(`🌐 ${name}: ${act.emoji}`);
      else if (act.kind === 'race_start') {
        curLv = act.level || curLv;
        startLevel(curLv, act.seed, false);
        peerBanner.style.display = '';
        peerBanner.innerHTML = `🏁 <strong>${name}</strong> vừa phát lệnh đua Rubik Lv.${curLv} cùng đề xáo!`;
      } else if (act.kind === 'race_progress') {
        peerBanner.style.display = '';
        peerBanner.innerHTML = `⚡ Đối thủ <strong>${name}</strong> đã xoay ${act.moves} bước (còn cách đích ~${act.left} bước)!`;
      } else if (act.kind === 'race_win') {
        peerBanner.style.display = '';
        peerBanner.innerHTML = `🏆 <strong>${name}</strong> đã về đích Rubik sau <strong>${act.moves} bước (${act.time}s)</strong>!`;
      }
    }
  });

  startLevel(curLv, currentSeed, false);
  raf = requestAnimationFrame(renderFrame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    if (onlineWidget) onlineWidget.cleanup();
  };
}

// ============================================================================
// 2. CỜ VUA ĐẤU TRÍ AI (Lv.1 → Lv.10) & ĐẤU PHÒNG ONLINE
// ============================================================================
const CHESS_GLYPHS = {
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟'
};

const PIECE_VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
const PAWN_PST = [
   0,  0,  0,  0,  0,  0,  0,  0,
  50, 50, 50, 50, 50, 50, 50, 50,
  12, 12, 22, 32, 32, 22, 12, 12,
   6,  6, 12, 26, 26, 12,  6,  6,
   0,  0,  4, 22, 22,  4,  0,  0,
   4, -4, -8,  4,  4, -8, -4,  4,
   6, 10, 10,-18,-18, 10, 10,  6,
   0,  0,  0,  0,  0,  0,  0,  0
];
const KNIGHT_PST = [
  -40,-30,-20,-20,-20,-20,-30,-40,
  -30,-10,  0,  4,  4,  0,-10,-30,
  -20,  4, 14, 18, 18, 14,  4,-20,
  -20,  6, 18, 24, 24, 18,  6,-20,
  -20,  4, 18, 24, 24, 18,  4,-20,
  -20,  6, 14, 18, 18, 14,  6,-20,
  -30,-10,  0,  6,  6,  0,-10,-30,
  -40,-30,-20,-20,-20,-20,-30,-40
];

function initialChessState() {
  const rows = [
    'rnbqkbnr',
    'pppppppp',
    '........',
    '........',
    '........',
    '........',
    'PPPPPPPP',
    'RNBQKBNR'
  ];
  const board = [];
  for (const r of rows) {
    for (const ch of r) board.push(ch === '.' ? '' : ch);
  }
  return {
    board,
    turn: 'w',
    castling: { K: true, Q: true, k: true, q: true },
    ep: -1,
    lastMove: null
  };
}

function cloneChess(st) {
  return {
    board: [...st.board],
    turn: st.turn,
    castling: { ...st.castling },
    ep: st.ep,
    lastMove: st.lastMove
  };
}

const sideOf = (p) => (!p ? '' : p === p.toUpperCase() ? 'w' : 'b');

function findKing(board, side) {
  const target = side === 'w' ? 'K' : 'k';
  return board.indexOf(target);
}

function isSquareAttacked(board, sq, bySide) {
  const r = Math.floor(sq / 8);
  const c = sq % 8;
  // Pawn attacks
  const pDir = bySide === 'w' ? 1 : -1;
  const pChar = bySide === 'w' ? 'P' : 'p';
  if (r + pDir >= 0 && r + pDir < 8) {
    if (c - 1 >= 0 && board[(r + pDir) * 8 + (c - 1)] === pChar) return true;
    if (c + 1 < 8 && board[(r + pDir) * 8 + (c + 1)] === pChar) return true;
  }
  // Knights
  const nChar = bySide === 'w' ? 'N' : 'n';
  for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board[nr * 8 + nc] === nChar) return true;
  }
  // King
  const kChar = bySide === 'w' ? 'K' : 'k';
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && board[nr * 8 + nc] === kChar) return true;
    }
  }
  // Rook / Queen
  const rChar = bySide === 'w' ? 'R' : 'r';
  const qChar = bySide === 'w' ? 'Q' : 'q';
  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    let nr = r + dr, nc = c + dc;
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p) {
        if (p === rChar || p === qChar) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }
  // Bishop / Queen
  const bChar = bySide === 'w' ? 'B' : 'b';
  for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
    let nr = r + dr, nc = c + dc;
    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
      const p = board[nr * 8 + nc];
      if (p) {
        if (p === bChar || p === qChar) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }
  return false;
}

function applyChessMove(st, mv) {
  const ns = cloneChess(st);
  const b = ns.board;
  const piece = b[mv.from];
  const target = b[mv.to];
  b[mv.to] = mv.promo ? (ns.turn === 'w' ? mv.promo.toUpperCase() : mv.promo.toLowerCase()) : piece;
  b[mv.from] = '';

  if (mv.epCapture) {
    const capSq = ns.turn === 'w' ? mv.to + 8 : mv.to - 8;
    b[capSq] = '';
  }
  if (mv.castle === 'K') { b[61] = 'R'; b[63] = ''; }
  else if (mv.castle === 'Q') { b[59] = 'R'; b[56] = ''; }
  else if (mv.castle === 'k') { b[5] = 'r'; b[7] = ''; }
  else if (mv.castle === 'q') { b[3] = 'r'; b[0] = ''; }

  if (piece === 'K') { ns.castling.K = false; ns.castling.Q = false; }
  if (piece === 'k') { ns.castling.k = false; ns.castling.q = false; }
  if (mv.from === 63 || mv.to === 63) ns.castling.K = false;
  if (mv.from === 56 || mv.to === 56) ns.castling.Q = false;
  if (mv.from === 7 || mv.to === 7) ns.castling.k = false;
  if (mv.from === 0 || mv.to === 0) ns.castling.q = false;

  ns.ep = mv.doublePawn ? (mv.from + mv.to) / 2 : -1;
  ns.turn = ns.turn === 'w' ? 'b' : 'w';
  ns.lastMove = { from: mv.from, to: mv.to, captured: target };
  return ns;
}

function generateLegalMoves(st) {
  const pseudo = [];
  const side = st.turn;
  const enemy = side === 'w' ? 'b' : 'w';
  const b = st.board;

  for (let sq = 0; sq < 64; sq++) {
    const p = b[sq];
    if (!p || sideOf(p) !== side) continue;
    const r = Math.floor(sq / 8), c = sq % 8;
    const type = p.toLowerCase();

    if (type === 'p') {
      const dir = side === 'w' ? -1 : 1;
      const startRow = side === 'w' ? 6 : 1;
      const promoRow = side === 'w' ? 0 : 7;
      const nr = r + dir;
      if (nr >= 0 && nr < 8 && !b[nr * 8 + c]) {
        if (nr === promoRow) pseudo.push({ from: sq, to: nr * 8 + c, promo: 'q' });
        else {
          pseudo.push({ from: sq, to: nr * 8 + c });
          if (r === startRow && !b[(r + dir * 2) * 8 + c]) {
            pseudo.push({ from: sq, to: (r + dir * 2) * 8 + c, doublePawn: true });
          }
        }
      }
      for (const dc of [-1, 1]) {
        const nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const to = nr * 8 + nc;
          if (b[to] && sideOf(b[to]) === enemy) {
            if (nr === promoRow) pseudo.push({ from: sq, to, promo: 'q' });
            else pseudo.push({ from: sq, to });
          } else if (to === st.ep) {
            pseudo.push({ from: sq, to, epCapture: true });
          }
        }
      }
    } else if (type === 'n') {
      for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && sideOf(b[nr * 8 + nc]) !== side) {
          pseudo.push({ from: sq, to: nr * 8 + nc });
        }
      }
    } else if (type === 'k') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && sideOf(b[nr * 8 + nc]) !== side) {
            pseudo.push({ from: sq, to: nr * 8 + nc });
          }
        }
      }
      // Castling
      if (side === 'w' && sq === 60 && !isSquareAttacked(b, 60, 'b')) {
        if (st.castling.K && !b[61] && !b[62] && !isSquareAttacked(b, 61, 'b') && !isSquareAttacked(b, 62, 'b')) {
          pseudo.push({ from: 60, to: 62, castle: 'K' });
        }
        if (st.castling.Q && !b[59] && !b[58] && !b[57] && !isSquareAttacked(b, 59, 'b') && !isSquareAttacked(b, 58, 'b')) {
          pseudo.push({ from: 60, to: 58, castle: 'Q' });
        }
      } else if (side === 'b' && sq === 4 && !isSquareAttacked(b, 4, 'w')) {
        if (st.castling.k && !b[5] && !b[6] && !isSquareAttacked(b, 5, 'w') && !isSquareAttacked(b, 6, 'w')) {
          pseudo.push({ from: 4, to: 6, castle: 'k' });
        }
        if (st.castling.q && !b[3] && !b[2] && !b[1] && !isSquareAttacked(b, 3, 'w') && !isSquareAttacked(b, 2, 'w')) {
          pseudo.push({ from: 4, to: 2, castle: 'q' });
        }
      }
    } else {
      const dirs =
        type === 'r'
          ? [[-1, 0], [1, 0], [0, -1], [0, 1]]
          : type === 'b'
          ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
          : [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          const occ = b[nr * 8 + nc];
          if (!occ) pseudo.push({ from: sq, to: nr * 8 + nc });
          else {
            if (sideOf(occ) === enemy) pseudo.push({ from: sq, to: nr * 8 + nc });
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
    }
  }

  return pseudo.filter((mv) => {
    const ns = applyChessMove(st, mv);
    const kSq = findKing(ns.board, side);
    return kSq >= 0 && !isSquareAttacked(ns.board, kSq, enemy);
  });
}

function evaluateChess(st, usePst = true) {
  let score = 0;
  const b = st.board;
  for (let sq = 0; sq < 64; sq++) {
    const p = b[sq];
    if (!p) continue;
    const isW = p === p.toUpperCase();
    const t = p.toLowerCase();
    let v = PIECE_VAL[t] || 0;
    if (usePst) {
      const pstIdx = isW ? sq : (7 - Math.floor(sq / 8)) * 8 + (sq % 8);
      if (t === 'p') v += PAWN_PST[pstIdx];
      else if (t === 'n' || t === 'b') v += KNIGHT_PST[pstIdx] * (t === 'b' ? 0.6 : 1);
    }
    score += isW ? v : -v;
  }
  return score;
}

function chooseChessAiMove(st, level) {
  const moves = generateLegalMoves(st);
  if (!moves.length) return null;
  if (level === 1) {
    const caps = moves.filter((m) => st.board[m.to]);
    if (caps.length && Math.random() < 0.25) return caps[Math.floor(Math.random() * caps.length)];
    return moves[Math.floor(Math.random() * moves.length)];
  }

  const depthByLv = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4][level - 1] || 2;
  const noiseByLv = [300, 170, 75, 55, 25, 10, 14, 4, 0, 0][level - 1] || 0;
  const usePst = level >= 3;
  const deadline = performance.now() + (level >= 9 ? 260 : 160);

  const orderMoves = (ms, board) =>
    [...ms].sort((a, b) => {
      const va = (board[a.to] ? PIECE_VAL[board[a.to].toLowerCase()] * 10 : 0) + (a.promo ? 800 : 0);
      const vb = (board[b.to] ? PIECE_VAL[board[b.to].toLowerCase()] * 10 : 0) + (b.promo ? 800 : 0);
      return vb - va;
    });

  function alphabeta(node, depth, alpha, beta, maximizing) {
    if (depth === 0 || performance.now() > deadline) return evaluateChess(node, usePst);
    const ms = generateLegalMoves(node);
    if (!ms.length) {
      const kSq = findKing(node.board, node.turn);
      const inChk = isSquareAttacked(node.board, kSq, node.turn === 'w' ? 'b' : 'w');
      if (inChk) return maximizing ? -18000 - depth * 50 : 18000 + depth * 50;
      return 0;
    }
    const ordered = depth >= 2 ? orderMoves(ms, node.board) : ms;
    if (maximizing) {
      let best = -Infinity;
      for (const m of ordered) {
        best = Math.max(best, alphabeta(applyChessMove(node, m), depth - 1, alpha, beta, false));
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const m of ordered) {
        best = Math.min(best, alphabeta(applyChessMove(node, m), depth - 1, alpha, beta, true));
        beta = Math.min(beta, best);
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  const aiIsWhite = st.turn === 'w';
  let bestMove = moves[0];
  let bestVal = aiIsWhite ? -Infinity : Infinity;

  for (const m of orderMoves(moves, st.board)) {
    const ns = applyChessMove(st, m);
    let val = alphabeta(ns, depthByLv - 1, -Infinity, Infinity, !aiIsWhite);
    if (noiseByLv > 0) val += (Math.random() - 0.5) * 2 * noiseByLv;
    if (aiIsWhite ? val > bestVal : val < bestVal) {
      bestVal = val;
      bestMove = m;
    }
  }
  return bestMove;
}

const CHESS_LV_TITLES = [
  'Tập sự Học viện', 'Tân binh Khai cuộc', 'Vệ binh Tốt trắng', 'Hiệp sĩ Mã vương', 'Chiến lược gia Trung tâm',
  'Pháo đài Nhập thành', 'Cao thủ Chiến thuật', 'Bậc thầy Tàn cuộc', 'Kiện tướng Đảo Mây', 'Đại Kiện Tướng Tối Thượng'
];

export function mountChessGame(stage, ctx) {
  const gp = getGameProgress('chess');
  let curLv = gp.unlocked || 1;
  let mode = 'ai'; // 'ai' | 'pvp' | 'online'
  let st = initialChessState();
  let undoStack = [];
  let selectedSq = -1;
  let legalMoves = generateLegalMoves(st);
  let gameOver = false;
  let aiTimer = null;
  let onlineRole = null; // 'p1' (White) | 'p2' (Black)
  let onlineWidget = null;

  stage.innerHTML = `
    <div id="ch-lv-bar"></div>
    <div id="ch-online-slot"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="ch-title">♟️ Cờ Vua Đấu Trí</h3>
          <p class="lab-sub" id="ch-sub" style="margin:2px 0 0;"></p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <select id="ch-mode" class="lab-select">
            <option value="ai">🤖 Đấu AI (Lv.1–10)</option>
            <option value="pvp">👥 2 Bạn Cùng Máy</option>
          </select>
          <button type="button" class="quiz-opt-btn" id="ch-undo" style="padding:5px 11px;font-size:0.75rem;">↶ Đi lại</button>
          <button type="button" class="primary-game-btn" id="ch-reset" style="padding:6px 13px;font-size:0.76rem;">🔄 Ván mới</button>
        </div>
      </div>

      <div class="chess-layout">
        <div class="chess-board" id="ch-board"></div>
        <div class="chess-side-panel">
          <div id="ch-status" class="lab-result-pill" style="font-size:0.83rem;"></div>
          <div class="mini-card" style="margin-top:8px;">
            <div class="mini-card-title">📜 Luật chuẩn đã kích hoạt</div>
            <div class="mini-card-desc">
              • Chấm xanh hiển thị nước đi hợp lệ &amp; vòng đỏ báo ăn quân.<br/>
              • Tự động hỗ trợ <strong>Nhập thành (O-O / O-O-O)</strong>, <strong>Bắt Tốt qua đường</strong> và <strong>Phong Hậu</strong>.<br/>
              • Muốn đấu với bạn máy khác: tạo <strong>Phòng 4 Số</strong> ở thanh Đấu Online phía trên!
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const boardEl = stage.querySelector('#ch-board');
  const statusEl = stage.querySelector('#ch-status');
  const modeSel = stage.querySelector('#ch-mode');

  function renderLvBar() {
    const slot = stage.querySelector('#ch-lv-bar');
    slot.innerHTML = renderLevelBarHtml('chess', curLv);
    bindLevelBarEvents(
      slot,
      'chess',
      (lv) => {
        curLv = lv;
        mode = 'ai';
        modeSel.value = 'ai';
        resetGame(false);
      },
      renderLvBar
    );
  }

  function resetGame(broadcast = false) {
    if (aiTimer) clearTimeout(aiTimer);
    st = initialChessState();
    undoStack = [];
    selectedSq = -1;
    legalMoves = generateLegalMoves(st);
    gameOver = false;
    renderLvBar();
    renderBoard();
    if (broadcast && onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'chess_reset' });
    }
  }

  function checkEndState() {
    legalMoves = generateLegalMoves(st);
    const kSq = findKing(st.board, st.turn);
    const inCheck = isSquareAttacked(st.board, kSq, st.turn === 'w' ? 'b' : 'w');

    if (!legalMoves.length) {
      gameOver = true;
      if (inCheck) {
        const winnerSide = st.turn === 'w' ? 'Đen (♚)' : 'Trắng (♔)';
        if (mode === 'ai' && st.turn === 'b') {
          const res = completeGameLevel('chess', curLv, ctx, `Cờ Vua (${CHESS_LV_TITLES[curLv - 1]})`);
          statusEl.innerHTML = `🏆 <strong style="color:#15803d;">CHIẾU HẾT! Bạn đã đánh bại AI Lv.${curLv}!</strong> ${
            curLv < 10 ? `<button type="button" class="primary-game-btn" id="ch-next" style="margin-top:6px;padding:4px 12px;font-size:0.75rem;">Lên Lv.${res.nextLevel} →</button>` : ''
          }`;
          statusEl.querySelector('#ch-next')?.addEventListener('click', () => {
            curLv = res.nextLevel;
            resetGame(false);
          });
          renderLvBar();
        } else {
          statusEl.innerHTML = `♚ <strong style="color:#dc2626;">CHIẾU HẾT! Bên ${winnerSide} giành chiến thắng!</strong>`;
        }
      } else {
        statusEl.innerHTML = `🤝 <strong>HÒA CỜ (Hết nước đi hợp lệ — Stalemate)!</strong>`;
      }
      return;
    }

    const turnLabel = st.turn === 'w' ? 'Quân Trắng (♔)' : 'Quân Đen (♚)';
    statusEl.innerHTML = `${inCheck ? '<strong style="color:#dc2626;">⚠️ CHIẾU TƯỚNG!</strong> ' : ''}Lượt đi: <strong>${turnLabel}</strong>${
      mode === 'ai' && st.turn === 'b' ? ' <em>(AI đang suy nghĩ...)</em>' : ''
    }`;
  }

  function makeMove(mv, isRemote = false) {
    undoStack.push(cloneChess(st));
    st = applyChessMove(st, mv);
    selectedSq = -1;
    checkEndState();
    renderBoard();

    if (!isRemote && mode === 'online' && onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'chess_move', move: mv });
    }

    if (!gameOver && mode === 'ai' && st.turn === 'b') {
      aiTimer = setTimeout(() => {
        const aiMv = chooseChessAiMove(st, curLv);
        if (aiMv) makeMove(aiMv, true);
      }, 220);
    }
  }

  function renderBoard() {
    stage.querySelector('#ch-title').textContent =
      mode === 'online'
        ? `♟️ Cờ Vua Đấu Online (${onlineRole === 'p2' ? 'Bạn cầm Quân Đen ♚' : 'Bạn cầm Quân Trắng ♔'})`
        : mode === 'pvp'
        ? '♟️ Cờ Vua — 2 Bạn Đấu Cùng Máy'
        : `♟️ Cờ Vua — Lv.${curLv}/10: ${CHESS_LV_TITLES[curLv - 1]}`;
    stage.querySelector('#ch-sub').textContent =
      mode === 'ai'
        ? `Đánh bại AI Cấp ${curLv} (Quân Đen) để mở khóa cấp độ tiếp theo!`
        : mode === 'online'
        ? 'Mỗi nước đi được đồng bộ trực tiếp qua Phòng Online 4 số.'
        : 'Hai học sinh luân phiên cầm Quân Trắng và Quân Đen trên cùng bàn cờ.';

    const flip = mode === 'online' && onlineRole === 'p2';
    const destMoves = selectedSq >= 0 ? legalMoves.filter((m) => m.from === selectedSq) : [];
    const destMap = new Map(destMoves.map((m) => [m.to, m]));
    const wKing = findKing(st.board, 'w');
    const bKing = findKing(st.board, 'b');
    const checkKingSq =
      st.turn === 'w' && isSquareAttacked(st.board, wKing, 'b')
        ? wKing
        : st.turn === 'b' && isSquareAttacked(st.board, bKing, 'w')
        ? bKing
        : -1;

    const cells = [];
    for (let idx = 0; idx < 64; idx++) {
      const sq = flip ? 63 - idx : idx;
      const r = Math.floor(sq / 8), c = sq % 8;
      const light = (r + c) % 2 === 0;
      const p = st.board[sq];
      const isSel = sq === selectedSq;
      const isLast = st.lastMove && (st.lastMove.from === sq || st.lastMove.to === sq);
      const mv = destMap.get(sq);
      const isChk = sq === checkKingSq;
      const pSide = sideOf(p);

      cells.push(`
        <button
          type="button"
          class="chess-sq ${light ? 'light' : 'dark'} ${isSel ? 'sel' : ''} ${isLast ? 'last' : ''} ${isChk ? 'chk' : ''}"
          data-sq="${sq}"
        >
          ${p ? `<span class="chess-piece ${pSide === 'w' ? 'white-p' : 'black-p'}">${CHESS_GLYPHS[p]}</span>` : ''}
          ${mv ? `<span class="chess-dot ${p || mv.epCapture ? 'cap' : ''}"></span>` : ''}
        </button>
      `);
    }
    boardEl.innerHTML = cells.join('');

    boardEl.querySelectorAll('.chess-sq').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (gameOver) return;
        if (mode === 'ai' && st.turn === 'b') return;
        if (mode === 'online') {
          const mySide = onlineRole === 'p2' ? 'b' : 'w';
          if (st.turn !== mySide) return;
        }
        const sq = Number(btn.dataset.sq);
        const move = destMap.get(sq);
        if (move) {
          makeMove(move, false);
          return;
        }
        const p = st.board[sq];
        if (p && sideOf(p) === st.turn) {
          selectedSq = sq === selectedSq ? -1 : sq;
          renderBoard();
        } else {
          selectedSq = -1;
          renderBoard();
        }
      });
    });

    if (!gameOver) checkEndState();
  }

  modeSel.addEventListener('change', () => {
    mode = modeSel.value;
    resetGame(false);
  });

  stage.querySelector('#ch-reset').addEventListener('click', () => resetGame(mode === 'online'));
  stage.querySelector('#ch-undo').addEventListener('click', () => {
    if (mode === 'online' || !undoStack.length) return;
    if (aiTimer) clearTimeout(aiTimer);
    st = undoStack.pop();
    if (mode === 'ai' && st.turn === 'b' && undoStack.length) st = undoStack.pop();
    selectedSq = -1;
    gameOver = false;
    legalMoves = generateLegalMoves(st);
    renderBoard();
  });

  onlineWidget = mountOnlineRoomWidget(stage.querySelector('#ch-online-slot'), {
    gameId: 'chess',
    ctx,
    getConfig: () => ({ level: curLv }),
    onConnectionChange(status) {
      if (status.connected) {
        mode = 'online';
        onlineRole = status.role;
        resetGame(false);
      } else if (mode === 'online') {
        mode = 'ai';
        modeSel.value = 'ai';
        onlineRole = null;
        resetGame(false);
      }
    },
    onRemoteAction(act, role, name, myRole) {
      if (role === myRole) return;
      if (act.kind === 'emoji' && ctx.showToast) ctx.showToast(`🌐 ${name}: ${act.emoji}`);
      else if (act.kind === 'chess_move' && act.move) makeMove(act.move, true);
      else if (act.kind === 'chess_reset') resetGame(false);
    }
  });

  resetGame(false);
  return () => {
    if (aiTimer) clearTimeout(aiTimer);
    if (onlineWidget) onlineWidget.cleanup();
  };
}

// ============================================================================
// 3. CỜ XO & CARO HỌC TRÒ (Lv.1 → Lv.10: 3×3 đến 15×15 Chặn 2 Đầu + Online)
// ============================================================================
const XO_LEVELS = [
  { lv: 1, size: 3, win: 3, block2: false, skill: 1, title: 'XO 3×3 Tập Sự', desc: 'Tạo 3 dấu ❌ thẳng hàng ngang, dọc hoặc chéo để thắng!' },
  { lv: 2, size: 3, win: 3, block2: false, skill: 2, title: 'XO 3×3 Nhanh Nhạy', desc: 'AI đã biết chặn nước thắng trực tiếp của bạn.' },
  { lv: 3, size: 3, win: 3, block2: false, skill: 3, title: 'XO 3×3 Cao Thủ', desc: 'Thắng 1 ván (hoặc thủ Hòa 2 ván) trước AI XO để qua ải!' },
  { lv: 4, size: 6, win: 4, block2: false, skill: 4, title: 'Caro Mini 6×6 (4 ô)', desc: 'Mở rộng bàn 6×6 — nối 4 quân ❌ liên tiếp để chiến thắng!' },
  { lv: 5, size: 8, win: 4, block2: false, skill: 5, title: 'Caro 8×8 Chiến Thuật (4 ô)', desc: 'Tạo nước đôi 3 mở trên bàn 8×8 để hạ AI!' },
  { lv: 6, size: 10, win: 5, block2: false, skill: 6, title: 'Caro 10×10 Chuẩn 5 Ô', desc: 'Bước vào luật 5 quân thẳng hàng kinh điển!' },
  { lv: 7, size: 12, win: 5, block2: false, skill: 7, title: 'Caro 12×12 Công Thủ', desc: 'AI biết đánh chặn từ khi bạn mới tạo hàng 3 mở.' },
  { lv: 8, size: 15, win: 5, block2: false, skill: 8, title: 'Caro Chuẩn 15×15 Cao Thủ', desc: 'Bàn cờ giấy ô ly 15×15 quen thuộc của học trò Việt Nam!' },
  { lv: 9, size: 15, win: 5, block2: false, skill: 9, title: 'Caro 15×15 Kiện Tướng', desc: 'AI tính điểm tấn công & phòng thủ đa hướng cực rát!' },
  { lv: 10, size: 15, win: 5, block2: true, skill: 10, title: 'Caro 15×15 Luật Chặn 2 Đầu', desc: 'ĐỈNH CAO: Đủ 5 ô nhưng bị đối phương chặn cả 2 đầu sẽ KHÔNG tính thắng!' }
];

function checkCaroWinner(grid, size, winLen, block2) {
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const p = grid[r * size + c];
      if (!p) continue;
      for (const [dr, dc] of dirs) {
        const pr = r - dr, pc = c - dc;
        if (pr >= 0 && pr < size && pc >= 0 && pc < size && grid[pr * size + pc] === p) continue;
        let len = 0;
        const cells = [];
        let nr = r, nc = c;
        while (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr * size + nc] === p) {
          cells.push(nr * size + nc);
          len++;
          nr += dr;
          nc += dc;
        }
        if (len >= winLen) {
          if (block2 && len === winLen) {
            const enemy = p === 'X' ? 'O' : 'X';
            const headBlocked = pr >= 0 && pr < size && pc >= 0 && pc < size && grid[pr * size + pc] === enemy;
            const tailBlocked = nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr * size + nc] === enemy;
            if (headBlocked && tailBlocked) continue;
          }
          return { winner: p, line: cells.slice(0, winLen) };
        }
      }
    }
  }
  if (grid.every(Boolean)) return { winner: 'D', line: [] };
  return null;
}

function chooseXoAiMove(grid, cfg) {
  const { size, win, block2, skill } = cfg;
  const empties = [];
  for (let i = 0; i < grid.length; i++) if (!grid[i]) empties.push(i);
  if (!empties.length) return -1;

  if (skill === 1 && Math.random() < 0.55) {
    return empties[Math.floor(Math.random() * empties.length)];
  }

  // Immediate win or block check
  for (const who of ['O', 'X']) {
    if (skill === 1 && who === 'X') continue;
    for (const idx of empties) {
      grid[idx] = who;
      const res = checkCaroWinner(grid, size, win, block2);
      grid[idx] = '';
      if (res && res.winner === who) return idx;
    }
  }

  // For 3x3 Lv.3: Minimax with slight 15% opening variety so human has fair chance
  if (size === 3 && skill >= 3) {
    if (empties.length >= 8 && Math.random() < 0.18) {
      const corners = [0, 2, 6, 8].filter((i) => !grid[i]);
      return corners[Math.floor(Math.random() * corners.length)];
    }
    const mm = (turn) => {
      const w = checkCaroWinner(grid, 3, 3, false);
      if (w) return w.winner === 'O' ? 10 : w.winner === 'X' ? -10 : 0;
      let best = turn === 'O' ? -99 : 99;
      for (let i = 0; i < 9; i++) {
        if (grid[i]) continue;
        grid[i] = turn;
        const sc = mm(turn === 'O' ? 'X' : 'O');
        grid[i] = '';
        best = turn === 'O' ? Math.max(best, sc) : Math.min(best, sc);
      }
      return best;
    };
    let bestIdx = empties[0], bestSc = -99;
    for (const i of empties) {
      grid[i] = 'O';
      const sc = mm('X');
      grid[i] = '';
      if (sc > bestSc) { bestSc = sc; bestIdx = i; }
    }
    return bestIdx;
  }

  // Heuristic threat evaluator for 6x6 .. 15x15 Caro
  const center = (size - 1) / 2;
  const hasNeighbor = (idx, rad) => {
    const r = Math.floor(idx / size), c = idx % size;
    for (let dr = -rad; dr <= rad; dr++) {
      for (let dc = -rad; dc <= rad; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr * size + nc]) return true;
      }
    }
    return false;
  };

  let candidates = empties.filter((i) => hasNeighbor(i, 2));
  if (!candidates.length) return Math.floor(center) * size + Math.floor(center);

  const scoreSpot = (idx, who) => {
    const r = Math.floor(idx / size), c = idx % size;
    const enemy = who === 'O' ? 'X' : 'O';
    let total = 0;
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      let cnt = 1;
      let openEnds = 0;
      for (const s of [1, -1]) {
        let nr = r + dr * s, nc = c + dc * s;
        while (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr * size + nc] === who) {
          cnt++;
          nr += dr * s;
          nc += dc * s;
        }
        if (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr * size + nc] === '') openEnds++;
        else if (block2 && nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr * size + nc] === enemy) {
          // blocked by enemy
        }
      }
      if (cnt >= win) total += openEnds === 0 && block2 ? 40 : 100000;
      else if (cnt === win - 1) total += openEnds === 2 ? 14000 : openEnds === 1 ? 2600 : 0;
      else if (cnt === win - 2) total += openEnds === 2 ? 1500 : openEnds === 1 ? 240 : 0;
      else if (cnt === 2) total += openEnds === 2 ? 120 : 25;
    }
    return total;
  };

  const defWeight = skill >= 8 ? 1.12 : skill >= 6 ? 0.95 : 0.72;
  const noise = Math.max(0, (10 - skill) * 35);
  let bestIdx = candidates[0];
  let bestVal = -Infinity;

  for (const idx of candidates) {
    const r = Math.floor(idx / size), c = idx % size;
    const atk = scoreSpot(idx, 'O');
    const def = scoreSpot(idx, 'X') * defWeight;
    const centerBias = 12 - (Math.abs(r - center) + Math.abs(c - center));
    const val = atk + def + centerBias + (Math.random() - 0.5) * noise;
    if (val > bestVal) {
      bestVal = val;
      bestIdx = idx;
    }
  }
  return bestIdx;
}

export function mountXoCaroGame(stage, ctx) {
  const gp = getGameProgress('xo');
  let curLv = gp.unlocked || 1;
  let mode = 'ai'; // 'ai' | 'pvp' | 'online'
  let grid = [];
  let turn = 'X';
  let winInfo = null;
  let lastIdx = -1;
  let lv3Draws = 0;
  let onlineRole = null;
  let onlineWidget = null;

  stage.innerHTML = `
    <div id="xo-lv-bar"></div>
    <div id="xo-online-slot"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="xo-title">❌⭕ Cờ XO &amp; Caro</h3>
          <p class="lab-sub" id="xo-desc" style="margin:2px 0 0;"></p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <select id="xo-mode" class="lab-select">
            <option value="ai">🤖 Đấu AI (Lv.1–10)</option>
            <option value="pvp">👥 2 Bạn Cùng Máy</option>
          </select>
          <button type="button" class="primary-game-btn" id="xo-reset" style="padding:6px 13px;font-size:0.76rem;">🔄 Ván mới</button>
        </div>
      </div>

      <div id="xo-status" class="lab-result-pill" style="margin-bottom:10px;font-size:0.82rem;"></div>
      <div class="xo-board-wrap">
        <div id="xo-board" class="xo-board"></div>
      </div>
    </div>
  `;

  const boardEl = stage.querySelector('#xo-board');
  const statusEl = stage.querySelector('#xo-status');
  const modeSel = stage.querySelector('#xo-mode');

  function renderLvBar() {
    const slot = stage.querySelector('#xo-lv-bar');
    slot.innerHTML = renderLevelBarHtml('xo', curLv);
    bindLevelBarEvents(
      slot,
      'xo',
      (lv) => {
        curLv = lv;
        lv3Draws = 0;
        if (mode !== 'online') resetBoard(false);
      },
      renderLvBar
    );
  }

  function resetBoard(broadcast = false) {
    const cfg = XO_LEVELS[curLv - 1];
    grid = Array(cfg.size * cfg.size).fill('');
    turn = 'X';
    winInfo = null;
    lastIdx = -1;
    renderLvBar();
    renderBoard();
    if (broadcast && onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'xo_reset', level: curLv });
    }
  }

  function playCell(idx, isRemote = false) {
    const cfg = XO_LEVELS[curLv - 1];
    if (winInfo || grid[idx]) return;
    grid[idx] = turn;
    lastIdx = idx;
    winInfo = checkCaroWinner(grid, cfg.size, cfg.win, cfg.block2);

    if (!isRemote && mode === 'online' && onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'xo_move', idx });
    }

    if (winInfo) {
      renderBoard();
      handleGameOver();
      return;
    }

    turn = turn === 'X' ? 'O' : 'X';
    renderBoard();

    if (mode === 'ai' && turn === 'O') {
      setTimeout(() => {
        const aiIdx = chooseXoAiMove(grid, cfg);
        if (aiIdx >= 0) playCell(aiIdx, true);
      }, 160);
    }
  }

  function handleGameOver() {
    const cfg = XO_LEVELS[curLv - 1];
    if (winInfo.winner === 'D') {
      if (mode === 'ai' && curLv === 3) {
        lv3Draws++;
        if (lv3Draws >= 2) {
          const res = completeGameLevel('xo', 3, ctx, 'Thủ hòa xuất sắc 2 ván XO Lv.3');
          statusEl.innerHTML = `🏆 <strong style="color:#15803d;">Thủ hòa 2 ván trước AI Tối ưu! Mở khóa Caro 6×6 Lv.4!</strong> <button type="button" class="primary-game-btn" id="xo-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Sang Lv.${res.nextLevel} →</button>`;
          statusEl.querySelector('#xo-next')?.addEventListener('click', () => { curLv = res.nextLevel; resetBoard(false); });
          renderLvBar();
          return;
        }
        statusEl.innerHTML = `🤝 <strong>Hòa ván 1/2!</strong> Hòa thêm 1 ván nữa (hoặc Thắng) để vượt ải Lv.3!`;
        return;
      }
      statusEl.innerHTML = `🤝 <strong>HÒA CỜ!</strong> Bàn cờ đã kín, bấm Ván mới để đấu tiếp nhé!`;
      return;
    }

    if (mode === 'ai' && winInfo.winner === 'X') {
      const res = completeGameLevel('xo', curLv, ctx, cfg.title);
      statusEl.innerHTML = `🏆 <strong style="color:#15803d;">CHIẾN THẮNG ${cfg.title}!</strong> ${
        curLv < 10 ? `<button type="button" class="primary-game-btn" id="xo-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Chinh phục Lv.${res.nextLevel} →</button>` : ''
      }`;
      statusEl.querySelector('#xo-next')?.addEventListener('click', () => {
        curLv = res.nextLevel;
        resetBoard(false);
      });
      renderLvBar();
    } else if (mode === 'ai') {
      statusEl.innerHTML = `⭕ <strong style="color:#dc2626;">AI đã nối đủ ${cfg.win} quân!</strong> Bấm <strong>🔄 Ván mới</strong> để phục thù nào!`;
    } else {
      statusEl.innerHTML = `🎉 <strong>Bên ${winInfo.winner === 'X' ? '❌ (Đỏ)' : '⭕ (Xanh)'} chiến thắng rực rỡ!</strong>`;
    }
  }

  function renderBoard() {
    const cfg = XO_LEVELS[curLv - 1];
    stage.querySelector('#xo-title').textContent =
      mode === 'online'
        ? `❌⭕ Caro Online (${onlineRole === 'p2' ? 'Bạn đánh ⭕' : 'Bạn đánh ❌'}) — Bàn ${cfg.size}×${cfg.size}`
        : `❌⭕ Lv.${curLv}/10 — ${cfg.title}`;
    stage.querySelector('#xo-desc').textContent = cfg.desc;

    if (!winInfo) {
      statusEl.innerHTML = `Lượt đánh: <strong style="color:${turn === 'X' ? '#dc2626' : '#0284c7'};">${
        turn === 'X' ? '❌ Quân Đỏ' : '⭕ Quân Xanh'
      }</strong> • Luật thắng: <strong>${cfg.win} ô thẳng hàng${cfg.block2 ? ' (Chặn 2 đầu không tính)' : ''}</strong>`;
    }

    const cellPx = cfg.size <= 3 ? 82 : cfg.size <= 6 ? 52 : cfg.size <= 10 ? 38 : cfg.size <= 12 ? 33 : 28;
    const fontPx = cfg.size <= 3 ? 36 : cfg.size <= 6 ? 24 : cfg.size <= 10 ? 18 : 15;
    boardEl.style.gridTemplateColumns = `repeat(${cfg.size}, ${cellPx}px)`;

    const winSet = new Set(winInfo ? winInfo.line : []);
    boardEl.innerHTML = grid
      .map((v, idx) => {
        const isWin = winSet.has(idx);
        const isLast = idx === lastIdx;
        return `
          <button
            type="button"
            class="xo-cell ${v === 'X' ? 'x-val' : v === 'O' ? 'o-val' : ''} ${isWin ? 'win-cell' : ''} ${isLast ? 'last-cell' : ''}"
            data-idx="${idx}"
            style="width:${cellPx}px;height:${cellPx}px;font-size:${fontPx}px;"
          >${v === 'X' ? '✕' : v === 'O' ? '◯' : ''}</button>
        `;
      })
      .join('');

    boardEl.querySelectorAll('.xo-cell').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (winInfo) return;
        if (mode === 'ai' && turn === 'O') return;
        if (mode === 'online') {
          const myMark = onlineRole === 'p2' ? 'O' : 'X';
          if (turn !== myMark) return;
        }
        playCell(Number(btn.dataset.idx), false);
      });
    });
  }

  modeSel.addEventListener('change', () => {
    mode = modeSel.value;
    resetBoard(false);
  });
  stage.querySelector('#xo-reset').addEventListener('click', () => resetBoard(mode === 'online'));

  onlineWidget = mountOnlineRoomWidget(stage.querySelector('#xo-online-slot'), {
    gameId: 'xo',
    ctx,
    getConfig: () => ({ level: curLv }),
    onConnectedConfig(cfg, role) {
      if (cfg && cfg.level && role !== 'p1') {
        curLv = cfg.level;
      }
    },
    onConnectionChange(status) {
      if (status.connected) {
        mode = 'online';
        onlineRole = status.role;
        resetBoard(false);
      } else if (mode === 'online') {
        mode = 'ai';
        modeSel.value = 'ai';
        onlineRole = null;
        resetBoard(false);
      }
    },
    onRemoteAction(act, role, name, myRole) {
      if (role === myRole) return;
      if (act.kind === 'emoji' && ctx.showToast) ctx.showToast(`🌐 ${name}: ${act.emoji}`);
      else if (act.kind === 'xo_move' && typeof act.idx === 'number') playCell(act.idx, true);
      else if (act.kind === 'xo_reset') {
        if (act.level) curLv = act.level;
        resetBoard(false);
      }
    }
  });

  resetBoard(false);
  return () => {
    if (onlineWidget) onlineWidget.cleanup();
  };
}

