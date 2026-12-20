// Bộ 5 Trò Chơi Trí Tuệ & Tốc Độ (Mỗi trò đủ Lv.1 → Lv.10 + Phòng Đua Online):
// 4. Sudoku Mật Mã Logic • 5. Dò Mìn Chiến Thuật • 6. 2048 Tháp Năng Lượng • 7. Tháp Hà Nội Đệ Quy • 8. Siêu Trí Nhớ Tri Thức
import {
  getGameProgress,
  completeGameLevel,
  renderLevelBarHtml,
  bindLevelBarEvents,
  mountOnlineRoomWidget
} from './arcade_net.js';

function makeRng(seed) {
  let s = (Number(seed) || 9876543) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function rngShuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============================================================================
// 4. SUDOKU MẬT MÃ LOGIC (Lv.1–2: 4×4 • Lv.3–4: 6×6 • Lv.5–10: 9×9)
// ============================================================================
const SUDOKU_LEVELS = [
  { lv: 1, n: 4, br: 2, bc: 2, blanks: 6, maxErr: 5, hints: 3, title: 'Sudoku Mini 4×4 Nhập Môn' },
  { lv: 2, n: 4, br: 2, bc: 2, blanks: 9, maxErr: 5, hints: 2, title: 'Sudoku Mini 4×4 Lanh Lợi' },
  { lv: 3, n: 6, br: 2, bc: 3, blanks: 14, maxErr: 5, hints: 3, title: 'Sudoku 6×6 Khởi Động' },
  { lv: 4, n: 6, br: 2, bc: 3, blanks: 19, maxErr: 4, hints: 2, title: 'Sudoku 6×6 Tinh Anh' },
  { lv: 5, n: 9, br: 3, bc: 3, blanks: 30, maxErr: 5, hints: 3, title: 'Sudoku Chuẩn 9×9 Cơ Bản' },
  { lv: 6, n: 9, br: 3, bc: 3, blanks: 36, maxErr: 5, hints: 2, title: 'Sudoku 9×9 Khá' },
  { lv: 7, n: 9, br: 3, bc: 3, blanks: 42, maxErr: 4, hints: 2, title: 'Sudoku 9×9 Chiến Thuật' },
  { lv: 8, n: 9, br: 3, bc: 3, blanks: 47, maxErr: 3, hints: 1, title: 'Sudoku 9×9 Cao Thủ (Tối đa 3 lỗi)' },
  { lv: 9, n: 9, br: 3, bc: 3, blanks: 51, maxErr: 3, hints: 1, title: 'Sudoku 9×9 Kiện Tướng' },
  { lv: 10, n: 9, br: 3, bc: 3, blanks: 55, maxErr: 2, hints: 0, title: 'Sudoku 9×9 Đại Kiện Tướng (Tối đa 2 lỗi)' }
];

function generateSudoku(cfg, seed) {
  const rng = makeRng(seed);
  const { n, br, bc, blanks } = cfg;
  // Valid base formula: pattern(r, c) = (bc * (r % br) + Math.floor(r / br) + c) % n
  const rowBands = rngShuffle(Array.from({ length: n / br }, (_, i) => i), rng);
  const rows = [];
  for (const b of rowBands) {
    const inner = rngShuffle(Array.from({ length: br }, (_, i) => b * br + i), rng);
    rows.push(...inner);
  }
  const colStacks = rngShuffle(Array.from({ length: n / bc }, (_, i) => i), rng);
  const cols = [];
  for (const st of colStacks) {
    const inner = rngShuffle(Array.from({ length: bc }, (_, i) => st * bc + i), rng);
    cols.push(...inner);
  }
  const nums = rngShuffle(Array.from({ length: n }, (_, i) => i + 1), rng);

  const solution = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const rr = rows[r], cc = cols[c];
      const valIdx = (bc * (rr % br) + Math.floor(rr / br) + cc) % n;
      solution.push(nums[valIdx]);
    }
  }

  const puzzle = [...solution];
  const fixed = Array(n * n).fill(true);
  const indices = rngShuffle(Array.from({ length: n * n }, (_, i) => i), rng);
  for (let i = 0; i < Math.min(blanks, n * n - n); i++) {
    puzzle[indices[i]] = 0;
    fixed[indices[i]] = false;
  }
  return { solution, puzzle, fixed };
}

export function mountSudokuGame(stage, ctx) {
  const gp = getGameProgress('sudoku');
  let curLv = gp.unlocked || 1;
  let seed = Math.floor(Math.random() * 900000) + 100000;
  let data = null;
  let selIdx = -1;
  let errors = 0;
  let hintsLeft = 2;
  let finished = false;
  let onlineWidget = null;

  stage.innerHTML = `
    <div id="sd-lv-bar"></div>
    <div id="sd-online-slot"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="sd-title">🔢 Sudoku</h3>
          <p class="lab-sub" id="sd-sub" style="margin:2px 0 0;"></p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="arcade-stat-chip" id="sd-err">❤️ Lỗi: 0/5</span>
          <button type="button" class="quiz-opt-btn" id="sd-hint" style="padding:5px 11px;font-size:0.75rem;">💡 Gợi ý</button>
          <button type="button" class="primary-game-btn" id="sd-new" style="padding:6px 13px;font-size:0.76rem;">🔄 Đề mới</button>
        </div>
      </div>
      <div id="sd-peer" class="lab-result-pill" style="display:none;margin-bottom:8px;"></div>
      <div id="sd-status" class="lab-result-pill" style="margin-bottom:10px;font-size:0.81rem;"></div>
      <div class="sudoku-stage-wrap">
        <div id="sd-grid" class="sudoku-grid"></div>
        <div id="sd-pad" class="sudoku-numpad"></div>
      </div>
    </div>
  `;

  const gridEl = stage.querySelector('#sd-grid');
  const padEl = stage.querySelector('#sd-pad');
  const statusEl = stage.querySelector('#sd-status');
  const errEl = stage.querySelector('#sd-err');
  const hintBtn = stage.querySelector('#sd-hint');
  const peerEl = stage.querySelector('#sd-peer');

  function renderLvBar() {
    const slot = stage.querySelector('#sd-lv-bar');
    slot.innerHTML = renderLevelBarHtml('sudoku', curLv);
    bindLevelBarEvents(slot, 'sudoku', (lv) => { curLv = lv; start(null, true); }, renderLvBar);
  }

  function start(newSeed = null, broadcast = false) {
    const cfg = SUDOKU_LEVELS[curLv - 1];
    seed = newSeed || Math.floor(Math.random() * 900000) + 100000;
    data = generateSudoku(cfg, seed);
    selIdx = data.puzzle.findIndex((v) => v === 0);
    errors = 0;
    hintsLeft = cfg.hints;
    finished = false;
    stage.querySelector('#sd-title').textContent = `🔢 Lv.${curLv}/10 — ${cfg.title}`;
    stage.querySelector('#sd-sub').textContent = `Điền các số từ 1 đến ${cfg.n} sao cho mỗi hàng, mỗi cột và mỗi khối ${cfg.br}×${cfg.bc} không trùng số nào.`;
    statusEl.innerHTML = `Chọn một ô trống trên bảng rồi bấm số (hoặc gõ phím <strong>1–${cfg.n}</strong>)!`;
    renderLvBar();
    renderAll();
    if (broadcast && onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'race_start', level: curLv, seed });
    }
  }

  function placeNumber(num) {
    const cfg = SUDOKU_LEVELS[curLv - 1];
    if (finished || selIdx < 0 || data.fixed[selIdx]) return;
    if (num === 0) {
      data.puzzle[selIdx] = 0;
      renderAll();
      return;
    }
    if (num === data.solution[selIdx]) {
      data.puzzle[selIdx] = num;
      const rem = data.puzzle.filter((v) => v === 0).length;
      if (onlineWidget && onlineWidget.client.roomCode) {
        onlineWidget.client.sendAction({ kind: 'race_progress', rem });
      }
      if (rem === 0) {
        finished = true;
        const res = completeGameLevel('sudoku', curLv, ctx, cfg.title);
        statusEl.innerHTML = `🏆 <strong style="color:#15803d;">HOÀN HẢO! Giải mã thành công ${cfg.title}!</strong> ${
          curLv < 10 ? `<button type="button" class="primary-game-btn" id="sd-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Lên Lv.${res.nextLevel} →</button>` : ''
        }`;
        statusEl.querySelector('#sd-next')?.addEventListener('click', () => { curLv = res.nextLevel; start(null, true); });
        renderLvBar();
        if (onlineWidget && onlineWidget.client.roomCode) {
          onlineWidget.client.sendAction({ kind: 'race_win', errors });
        }
      } else {
        statusEl.innerHTML = `✅ Chính xác! Còn <strong>${rem}</strong> ô trống nữa.`;
      }
    } else {
      errors++;
      if (errors >= cfg.maxErr) {
        finished = true;
        statusEl.innerHTML = `💥 <strong style="color:#dc2626;">Đã sai quá ${cfg.maxErr} lần!</strong> Bấm <strong>🔄 Đề mới</strong> để thử lại nhé!`;
      } else {
        statusEl.innerHTML = `⚠️ Số <strong>${num}</strong> chưa đúng ở ô này! (Còn ${cfg.maxErr - errors} lượt sai)`;
      }
    }
    renderAll();
  }

  function renderAll() {
    const cfg = SUDOKU_LEVELS[curLv - 1];
    errEl.textContent = `❤️ Lỗi: ${errors}/${cfg.maxErr}`;
    hintBtn.textContent = `💡 Gợi ý (${hintsLeft})`;
    hintBtn.disabled = hintsLeft <= 0 || finished;

    const cellPx = cfg.n === 4 ? 58 : cfg.n === 6 ? 48 : 38;
    gridEl.style.gridTemplateColumns = `repeat(${cfg.n}, ${cellPx}px)`;
    gridEl.innerHTML = data.puzzle
      .map((val, idx) => {
        const r = Math.floor(idx / cfg.n), c = idx % cfg.n;
        const bRight = (c + 1) % cfg.bc === 0 && c < cfg.n - 1 ? '3px solid #1e293b' : '1px solid #cbd5e1';
        const bBot = (r + 1) % cfg.br === 0 && r < cfg.n - 1 ? '3px solid #1e293b' : '1px solid #cbd5e1';
        const isSel = idx === selIdx;
        const isFixed = data.fixed[idx];
        return `
          <button
            type="button"
            class="sudoku-cell ${isFixed ? 'fixed' : 'editable'} ${isSel ? 'sel' : ''}"
            data-idx="${idx}"
            style="width:${cellPx}px;height:${cellPx}px;border-right:${bRight};border-bottom:${bBot};font-size:${cfg.n === 9 ? 16 : 20}px;"
          >${val || ''}</button>
        `;
      })
      .join('');

    gridEl.querySelectorAll('.sudoku-cell').forEach((b) => {
      b.addEventListener('click', () => {
        selIdx = Number(b.dataset.idx);
        renderAll();
      });
    });

    padEl.innerHTML =
      Array.from({ length: cfg.n }, (_, i) => `<button type="button" class="sudoku-num-btn" data-n="${i + 1}">${i + 1}</button>`).join('') +
      `<button type="button" class="sudoku-num-btn" data-n="0">⌫ Xóa</button>`;

    padEl.querySelectorAll('.sudoku-num-btn').forEach((b) => {
      b.addEventListener('click', () => placeNumber(Number(b.dataset.n)));
    });
  }

  hintBtn.addEventListener('click', () => {
    if (hintsLeft <= 0 || finished) return;
    let idx = selIdx >= 0 && data.puzzle[selIdx] === 0 ? selIdx : data.puzzle.findIndex((v) => v === 0);
    if (idx < 0) return;
    hintsLeft--;
    selIdx = idx;
    placeNumber(data.solution[idx]);
  });

  stage.querySelector('#sd-new').addEventListener('click', () => start(null, true));

  const onKey = (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const cfg = SUDOKU_LEVELS[curLv - 1];
    if (/^[1-9]$/.test(e.key) && Number(e.key) <= cfg.n) {
      placeNumber(Number(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      placeNumber(0);
    }
  };
  document.addEventListener('keydown', onKey);

  onlineWidget = mountOnlineRoomWidget(stage.querySelector('#sd-online-slot'), {
    gameId: 'sudoku',
    ctx,
    getConfig: () => ({ level: curLv, seed }),
    onConnectedConfig(cfg, role) {
      if (role !== 'p1' && cfg && cfg.level) {
        curLv = cfg.level;
        start(cfg.seed, false);
      }
    },
    onRemoteAction(act, role, name, myRole) {
      if (role === myRole) return;
      if (act.kind === 'emoji' && ctx.showToast) ctx.showToast(`🌐 ${name}: ${act.emoji}`);
      else if (act.kind === 'race_start') {
        curLv = act.level || curLv;
        start(act.seed, false);
        peerEl.style.display = '';
        peerEl.innerHTML = `🏁 <strong>${name}</strong> vừa phát đề đua Sudoku Lv.${curLv}!`;
      } else if (act.kind === 'race_progress') {
        peerEl.style.display = '';
        peerEl.innerHTML = `⚡ Đối thủ <strong>${name}</strong> chỉ còn <strong>${act.rem}</strong> ô trống!`;
      } else if (act.kind === 'race_win') {
        peerEl.style.display = '';
        peerEl.innerHTML = `🏆 <strong>${name}</strong> đã giải xong bảng Sudoku (sai ${act.errors} lần)!`;
      }
    }
  });

  start(seed, false);
  return () => {
    document.removeEventListener('keydown', onKey);
    if (onlineWidget) onlineWidget.cleanup();
  };
}

// ============================================================================
// 5. DÒ MÌN CHIẾN THUẬT — MINESWEEPER (Lv.1 → Lv.10 + Đua Tốc Độ Online)
// ============================================================================
const MINES_LEVELS = [
  { lv: 1, cols: 6, rows: 6, mines: 4, title: 'Trinh Sát Tân Binh (6×6 • 4 mìn)' },
  { lv: 2, cols: 7, rows: 7, mines: 6, title: 'Bãi Mìn Nhỏ (7×7 • 6 mìn)' },
  { lv: 3, cols: 8, rows: 8, mines: 9, title: 'Đội Công Binh (8×8 • 9 mìn)' },
  { lv: 4, cols: 9, rows: 9, mines: 12, title: 'Trận Địa Sương Mù (9×9 • 12 mìn)' },
  { lv: 5, cols: 10, rows: 10, mines: 16, title: 'Suy Luận Xác Suất (10×10 • 16 mìn)' },
  { lv: 6, cols: 11, rows: 10, mines: 20, title: 'Chuyên Gia Gỡ Mìn (11×10 • 20 mìn)' },
  { lv: 7, cols: 12, rows: 11, mines: 24, title: 'Pháo Đài Thép (12×11 • 24 mìn)' },
  { lv: 8, cols: 13, rows: 12, mines: 30, title: 'Cao Thủ Chiến Thuật (13×12 • 30 mìn)' },
  { lv: 9, cols: 14, rows: 12, mines: 35, title: 'Kiện Tướng Công Binh (14×12 • 35 mìn)' },
  { lv: 10, cols: 15, rows: 13, mines: 42, title: 'Đại Kiện Tướng Dò Mìn (15×13 • 42 mìn)' }
];

const NUM_COLORS = ['', '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#b91c1c', '#0891b2', '#0f172a', '#64748b'];

export function mountMinesweeperGame(stage, ctx) {
  const gp = getGameProgress('mines');
  let curLv = gp.unlocked || 1;
  let cells = [];
  let initialized = false;
  let flagMode = false;
  let gameOver = false;
  let sec = 0;
  let timer = null;
  let onlineWidget = null;

  stage.innerHTML = `
    <div id="mn-lv-bar"></div>
    <div id="mn-online-slot"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="mn-title">💣 Dò Mìn Chiến Thuật</h3>
          <p class="lab-sub" style="margin:2px 0 0;">Ô bấm đầu tiên luôn an toàn! Chuột phải (hoặc bật nút 🚩 Cắm cờ) để đánh dấu mìn.</p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="arcade-stat-chip" id="mn-left">💣 4</span>
          <span class="arcade-stat-chip" id="mn-time">⏱️ 0s</span>
          <button type="button" class="quiz-opt-btn" id="mn-flag-btn" style="padding:5px 11px;font-size:0.75rem;">⛏️ Đang Mở ô (Bấm để 🚩 Cắm cờ)</button>
          <button type="button" class="primary-game-btn" id="mn-reset" style="padding:6px 13px;font-size:0.76rem;">🔄 Ván mới</button>
        </div>
      </div>
      <div id="mn-peer" class="lab-result-pill" style="display:none;margin-bottom:8px;"></div>
      <div id="mn-status" class="lab-result-pill" style="margin-bottom:10px;font-size:0.81rem;"></div>
      <div class="xo-board-wrap"><div id="mn-grid" class="mines-grid"></div></div>
    </div>
  `;

  const gridEl = stage.querySelector('#mn-grid');
  const statusEl = stage.querySelector('#mn-status');
  const leftEl = stage.querySelector('#mn-left');
  const timeEl = stage.querySelector('#mn-time');
  const flagBtn = stage.querySelector('#mn-flag-btn');
  const peerEl = stage.querySelector('#mn-peer');

  function renderLvBar() {
    const slot = stage.querySelector('#mn-lv-bar');
    slot.innerHTML = renderLevelBarHtml('mines', curLv);
    bindLevelBarEvents(slot, 'mines', (lv) => { curLv = lv; resetGame(); }, renderLvBar);
  }

  function neighbors(idx, cols, rows) {
    const r = Math.floor(idx / cols), c = idx % cols;
    const out = [];
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) out.push(nr * cols + nc);
      }
    }
    return out;
  }

  function resetGame() {
    if (timer) clearInterval(timer);
    const cfg = MINES_LEVELS[curLv - 1];
    cells = Array.from({ length: cfg.cols * cfg.rows }, () => ({ mine: false, open: false, flag: false, count: 0 }));
    initialized = false;
    gameOver = false;
    sec = 0;
    timeEl.textContent = '⏱️ 0s';
    stage.querySelector('#mn-title').textContent = `💣 Lv.${curLv}/10 — ${cfg.title}`;
    statusEl.innerHTML = 'Hãy bấm vào một ô bất kỳ để bắt đầu quét radar an toàn!';
    renderLvBar();
    renderGrid();
  }

  function placeMinesSafe(safeIdx) {
    const cfg = MINES_LEVELS[curLv - 1];
    const safeZone = new Set([safeIdx, ...neighbors(safeIdx, cfg.cols, cfg.rows)]);
    const pool = [];
    for (let i = 0; i < cells.length; i++) if (!safeZone.has(i)) pool.push(i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    for (let i = 0; i < Math.min(cfg.mines, pool.length); i++) {
      cells[pool[i]].mine = true;
    }
    for (let i = 0; i < cells.length; i++) {
      if (cells[i].mine) continue;
      cells[i].count = neighbors(i, cfg.cols, cfg.rows).filter((n) => cells[n].mine).length;
    }
    initialized = true;
    timer = setInterval(() => {
      if (!gameOver) {
        sec++;
        timeEl.textContent = `⏱️ ${sec}s`;
      }
    }, 1000);
  }

  function floodOpen(startIdx) {
    const cfg = MINES_LEVELS[curLv - 1];
    const q = [startIdx];
    while (q.length) {
      const idx = q.pop();
      const cell = cells[idx];
      if (cell.open || cell.flag) continue;
      cell.open = true;
      if (cell.count === 0 && !cell.mine) {
        for (const nb of neighbors(idx, cfg.cols, cfg.rows)) {
          if (!cells[nb].open && !cells[nb].mine) q.push(nb);
        }
      }
    }
  }

  function handleCellAction(idx, isFlagAction) {
    if (gameOver) return;
    const cfg = MINES_LEVELS[curLv - 1];
    const cell = cells[idx];
    if (isFlagAction) {
      if (cell.open) return;
      cell.flag = !cell.flag;
      renderGrid();
      return;
    }
    if (cell.flag || cell.open) return;
    if (!initialized) placeMinesSafe(idx);

    if (cell.mine) {
      gameOver = true;
      if (timer) clearInterval(timer);
      cells.forEach((c) => { if (c.mine) c.open = true; });
      statusEl.innerHTML = `💥 <strong style="color:#dc2626;">BÙM! Trúng mìn mất rồi!</strong> Bấm <strong>🔄 Ván mới</strong> để gỡ lại nhé!`;
      renderGrid();
      return;
    }

    floodOpen(idx);
    const unopenedSafe = cells.filter((c) => !c.mine && !c.open).length;
    if (onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'race_progress', rem: unopenedSafe });
    }
    if (unopenedSafe === 0) {
      gameOver = true;
      if (timer) clearInterval(timer);
      const res = completeGameLevel('mines', curLv, ctx, cfg.title);
      statusEl.innerHTML = `🏆 <strong style="color:#15803d;">GỠ SẠCH MÌN TRONG ${sec} GIÂY!</strong> ${
        curLv < 10 ? `<button type="button" class="primary-game-btn" id="mn-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Sang Lv.${res.nextLevel} →</button>` : ''
      }`;
      statusEl.querySelector('#mn-next')?.addEventListener('click', () => { curLv = res.nextLevel; resetGame(); });
      renderLvBar();
      if (onlineWidget && onlineWidget.client.roomCode) {
        onlineWidget.client.sendAction({ kind: 'race_win', sec });
      }
    }
    renderGrid();
  }

  function renderGrid() {
    const cfg = MINES_LEVELS[curLv - 1];
    const flags = cells.filter((c) => c.flag).length;
    leftEl.textContent = `💣 ${Math.max(0, cfg.mines - flags)}`;
    const px = cfg.cols <= 8 ? 38 : cfg.cols <= 11 ? 33 : 28;
    gridEl.style.gridTemplateColumns = `repeat(${cfg.cols}, ${px}px)`;

    gridEl.innerHTML = cells
      .map((c, idx) => {
        let content = '';
        let cls = 'mine-cell';
        let color = '';
        if (c.open) {
          cls += c.mine ? ' boom' : ' open';
          content = c.mine ? '💣' : c.count > 0 ? String(c.count) : '';
          color = c.count > 0 ? NUM_COLORS[c.count] : '';
        } else if (c.flag) {
          content = '🚩';
        }
        return `<button type="button" class="${cls}" data-idx="${idx}" style="width:${px}px;height:${px}px;color:${color};font-size:${px > 32 ? 15 : 13}px;">${content}</button>`;
      })
      .join('');

    gridEl.querySelectorAll('.mine-cell').forEach((b) => {
      const idx = Number(b.dataset.idx);
      b.addEventListener('click', () => handleCellAction(idx, flagMode));
      b.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        handleCellAction(idx, true);
      });
    });
  }

  flagBtn.addEventListener('click', () => {
    flagMode = !flagMode;
    flagBtn.textContent = flagMode ? '🚩 Đang Cắm cờ (Bấm để ⛏️ Mở ô)' : '⛏️ Đang Mở ô (Bấm để 🚩 Cắm cờ)';
    flagBtn.style.background = flagMode ? '#fef08a' : '';
  });
  stage.querySelector('#mn-reset').addEventListener('click', resetGame);

  onlineWidget = mountOnlineRoomWidget(stage.querySelector('#mn-online-slot'), {
    gameId: 'mines',
    ctx,
    getConfig: () => ({ level: curLv }),
    onConnectedConfig(cfg, role) {
      if (role !== 'p1' && cfg && cfg.level) { curLv = cfg.level; resetGame(); }
    },
    onRemoteAction(act, role, name, myRole) {
      if (role === myRole) return;
      if (act.kind === 'emoji' && ctx.showToast) ctx.showToast(`🌐 ${name}: ${act.emoji}`);
      else if (act.kind === 'race_progress') {
        peerEl.style.display = '';
        peerEl.innerHTML = `⚡ Đối thủ <strong>${name}</strong> còn <strong>${act.rem}</strong> ô chưa mở!`;
      } else if (act.kind === 'race_win') {
        peerEl.style.display = '';
        peerEl.innerHTML = `🏆 <strong>${name}</strong> vừa gỡ sạch bãi mìn trong <strong>${act.sec}s</strong>!`;
      }
    }
  });

  resetGame();
  return () => {
    if (timer) clearInterval(timer);
    if (onlineWidget) onlineWidget.cleanup();
  };
}

// ============================================================================
// 6. 2048 THÁP NĂNG LƯỢNG (Lv.1 → Lv.10: Mục tiêu 64 → 4096 & Ô Đá Băng ❄️)
// ============================================================================
const G2048_LEVELS = [
  { lv: 1, size: 4, target: 64, ice: 0, title: 'Nạp Tinh Thể 64' },
  { lv: 2, size: 4, target: 128, ice: 0, title: 'Nạp Tinh Thể 128' },
  { lv: 3, size: 4, target: 256, ice: 0, title: 'Lõi Năng Lượng 256' },
  { lv: 4, size: 4, target: 512, ice: 0, title: 'Tháp Quang Học 512' },
  { lv: 5, size: 4, target: 512, ice: 1, title: 'Tháp Băng Giá 512 (1 Ô Băng ❄️)' },
  { lv: 6, size: 4, target: 1024, ice: 0, title: 'Siêu Tụ Điện 1024' },
  { lv: 7, size: 4, target: 1024, ice: 1, title: 'Bão Tuyết 1024 (1 Ô Băng ❄️)' },
  { lv: 8, size: 4, target: 2048, ice: 0, title: 'Đỉnh Huyền Thoại 2048' },
  { lv: 9, size: 5, target: 2048, ice: 2, title: 'Trận Đồ 5×5 — 2048 (2 Ô Băng ❄️)' },
  { lv: 10, size: 5, target: 4096, ice: 2, title: 'Đại Kiện Tướng 4096 (5×5 • 2 Ô Băng ❄️)' }
];

const TILE_BG = {
  0: '#e2e8f0',
  2: '#fef9c3',
  4: '#fde68a',
  8: '#fdba74',
  16: '#fb923c',
  32: '#f87171',
  64: '#ef4444',
  128: '#facc15',
  256: '#eab308',
  512: '#38bdf8',
  1024: '#6366f1',
  2048: '#a855f7',
  4096: '#ec4899'
};

function slideSegment(arr) {
  const vals = arr.filter((x) => x > 0);
  const out = [];
  let gained = 0;
  for (let i = 0; i < vals.length; i++) {
    if (i + 1 < vals.length && vals[i] === vals[i + 1]) {
      const merged = vals[i] * 2;
      out.push(merged);
      gained += merged;
      i++;
    } else {
      out.push(vals[i]);
    }
  }
  while (out.length < arr.length) out.push(0);
  return { out, gained };
}

function slideLineWithIce(line) {
  // Split around -1 (frozen obstacle tile) so -1 stays fixed in place!
  const res = [...line];
  let gained = 0;
  let segStart = 0;
  for (let i = 0; i <= line.length; i++) {
    if (i === line.length || line[i] === -1) {
      if (i > segStart) {
        const sub = line.slice(segStart, i);
        const s = slideSegment(sub);
        gained += s.gained;
        for (let k = 0; k < s.out.length; k++) res[segStart + k] = s.out[k];
      }
      segStart = i + 1;
    }
  }
  return { line: res, gained };
}

export function mount2048Game(stage, ctx) {
  const gp = getGameProgress('g2048');
  let curLv = gp.unlocked || 1;
  let grid = [];
  let score = 0;
  let won = false;
  let over = false;
  let onlineWidget = null;

  stage.innerHTML = `
    <div id="g2-lv-bar"></div>
    <div id="g2-online-slot"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="g2-title">🧩 2048 Tháp Năng Lượng</h3>
          <p class="lab-sub" id="g2-sub" style="margin:2px 0 0;"></p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span class="arcade-stat-chip" id="g2-score">⚡ Điểm: 0</span>
          <button type="button" class="primary-game-btn" id="g2-reset" style="padding:6px 13px;font-size:0.76rem;">🔄 Chơi lại</button>
        </div>
      </div>
      <div id="g2-status" class="lab-result-pill" style="margin-bottom:10px;font-size:0.81rem;"></div>
      <div style="display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap;">
        <div id="g2-board" class="g2048-board"></div>
        <div style="display:grid;grid-template-columns:repeat(3,44px);gap:5px;justify-items:center;">
          <div></div><button type="button" class="quiz-opt-btn g2-dir" data-d="up" style="padding:8px;">▲</button><div></div>
          <button type="button" class="quiz-opt-btn g2-dir" data-d="left" style="padding:8px;">◀</button>
          <button type="button" class="quiz-opt-btn g2-dir" data-d="down" style="padding:8px;">▼</button>
          <button type="button" class="quiz-opt-btn g2-dir" data-d="right" style="padding:8px;">▶</button>
        </div>
      </div>
    </div>
  `;

  const boardEl = stage.querySelector('#g2-board');
  const statusEl = stage.querySelector('#g2-status');
  const scoreEl = stage.querySelector('#g2-score');

  function renderLvBar() {
    const slot = stage.querySelector('#g2-lv-bar');
    slot.innerHTML = renderLevelBarHtml('g2048', curLv);
    bindLevelBarEvents(slot, 'g2048', (lv) => { curLv = lv; reset(); }, renderLvBar);
  }

  function spawnTile() {
    const empties = [];
    for (let i = 0; i < grid.length; i++) if (grid[i] === 0) empties.push(i);
    if (!empties.length) return;
    const pick = empties[Math.floor(Math.random() * empties.length)];
    grid[pick] = Math.random() < 0.88 ? 2 : 4;
  }

  function reset() {
    const cfg = G2048_LEVELS[curLv - 1];
    grid = Array(cfg.size * cfg.size).fill(0);
    if (cfg.ice >= 1) grid[Math.floor(cfg.size / 2) * cfg.size + Math.floor(cfg.size / 2)] = -1;
    if (cfg.ice >= 2) grid[1 * cfg.size + (cfg.size - 2)] = -1;
    score = 0;
    won = false;
    over = false;
    spawnTile();
    spawnTile();
    stage.querySelector('#g2-title').textContent = `🧩 Lv.${curLv}/10 — ${cfg.title}`;
    stage.querySelector('#g2-sub').textContent = `Dùng phím Mũi tên / WASD hoặc nút điều hướng để ghép ô đạt mốc ${cfg.target}!`;
    statusEl.innerHTML = `🎯 Mục tiêu cấp ${curLv}: Tạo được ô <strong>${cfg.target}</strong>!`;
    renderLvBar();
    render();
  }

  function canMove(sz) {
    if (grid.includes(0)) return true;
    for (let r = 0; r < sz; r++) {
      for (let c = 0; c < sz; c++) {
        const v = grid[r * sz + c];
        if (v <= 0) continue;
        if (c + 1 < sz && grid[r * sz + c + 1] === v) return true;
        if (r + 1 < sz && grid[(r + 1) * sz + c] === v) return true;
      }
    }
    return false;
  }

  function move(dir) {
    if (won || over) return;
    const cfg = G2048_LEVELS[curLv - 1];
    const sz = cfg.size;
    let moved = false;

    for (let i = 0; i < sz; i++) {
      const idxs = [];
      for (let j = 0; j < sz; j++) {
        if (dir === 'left') idxs.push(i * sz + j);
        else if (dir === 'right') idxs.push(i * sz + (sz - 1 - j));
        else if (dir === 'up') idxs.push(j * sz + i);
        else idxs.push((sz - 1 - j) * sz + i);
      }
      const line = idxs.map((k) => grid[k]);
      const { line: nextLine, gained } = slideLineWithIce(line);
      score += gained;
      for (let j = 0; j < sz; j++) {
        if (grid[idxs[j]] !== nextLine[j]) moved = true;
        grid[idxs[j]] = nextLine[j];
      }
    }

    if (!moved) return;
    spawnTile();
    const maxTile = Math.max(...grid);
    if (onlineWidget && onlineWidget.client.roomCode) {
      onlineWidget.client.sendAction({ kind: 'race_progress', maxTile, score });
    }
    if (maxTile >= cfg.target) {
      won = true;
      const res = completeGameLevel('g2048', curLv, ctx, cfg.title);
      statusEl.innerHTML = `🏆 <strong style="color:#15803d;">ĐẠT MỐC ${cfg.target}! Chinh phục ${cfg.title}!</strong> ${
        curLv < 10 ? `<button type="button" class="primary-game-btn" id="g2-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Lên Lv.${res.nextLevel} →</button>` : ''
      }`;
      statusEl.querySelector('#g2-next')?.addEventListener('click', () => { curLv = res.nextLevel; reset(); });
      renderLvBar();
    } else if (!canMove(sz)) {
      over = true;
      statusEl.innerHTML = `💥 <strong style="color:#dc2626;">Hết nước trượt!</strong> Bấm <strong>🔄 Chơi lại</strong> để thử chiến thuật xếp góc nhé!`;
    }
    render();
  }

  function render() {
    const cfg = G2048_LEVELS[curLv - 1];
    scoreEl.textContent = `⚡ Điểm: ${score}`;
    const px = cfg.size === 4 ? 64 : 54;
    boardEl.style.gridTemplateColumns = `repeat(${cfg.size}, ${px}px)`;
    boardEl.innerHTML = grid
      .map((v) => {
        if (v === -1) {
          return `<div class="g2048-tile ice" style="width:${px}px;height:${px}px;">❄️</div>`;
        }
        const bg = TILE_BG[v] || '#ec4899';
        const color = v >= 32 ? '#ffffff' : '#0f172a';
        return `<div class="g2048-tile" style="width:${px}px;height:${px}px;background:${bg};color:${color};font-size:${v >= 1024 ? 16 : 20}px;">${v > 0 ? v : ''}</div>`;
      })
      .join('');
  }

  stage.querySelectorAll('.g2-dir').forEach((b) => b.addEventListener('click', () => move(b.dataset.d)));
  stage.querySelector('#g2-reset').addEventListener('click', reset);

  const onKey = (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const map = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down' };
    if (map[e.key]) {
      e.preventDefault();
      move(map[e.key]);
    }
  };
  document.addEventListener('keydown', onKey);

  onlineWidget = mountOnlineRoomWidget(stage.querySelector('#g2-online-slot'), {
    gameId: 'g2048',
    ctx,
    getConfig: () => ({ level: curLv }),
    onRemoteAction(act, role, name, myRole) {
      if (role === myRole) return;
      if (act.kind === 'emoji' && ctx.showToast) ctx.showToast(`🌐 ${name}: ${act.emoji}`);
      else if (act.kind === 'race_progress' && ctx.showToast && act.maxTile >= 128) {
        statusEl.innerHTML = `⚡ Đối thủ <strong>${name}</strong> đã ghép tới ô <strong>${act.maxTile}</strong> (${act.score} điểm)!`;
      }
    }
  });

  reset();
  return () => {
    document.removeEventListener('keydown', onKey);
    if (onlineWidget) onlineWidget.cleanup();
  };
}

// ============================================================================
// 7. THÁP HÀ NỘI ĐỆ QUY (Lv.1 → Lv.10: 3 Đĩa → 8 Đĩa & Thử Thách Tối Ưu 2ⁿ - 1)
// ============================================================================
const HANOI_LEVELS = [
  { lv: 1, discs: 3, maxMoves: 14, title: 'Tháp 3 Đĩa Nhập Môn (Tối ưu: 7 bước)' },
  { lv: 2, discs: 3, maxMoves: 7, title: 'Tháp 3 Đĩa Chuẩn Thuật Toán (Đúng 7 bước!)' },
  { lv: 3, discs: 4, maxMoves: 26, title: 'Tháp 4 Đĩa Khởi Động (Tối ưu: 15 bước)' },
  { lv: 4, discs: 4, maxMoves: 15, title: 'Tháp 4 Đĩa Chuẩn Đệ Quy (Đúng 15 bước!)' },
  { lv: 5, discs: 5, maxMoves: 48, title: 'Tháp 5 Đĩa Trung Cấp (Tối ưu: 31 bước)' },
  { lv: 6, discs: 5, maxMoves: 31, title: 'Tháp 5 Đĩa Chuẩn Tối Ưu (Đúng 31 bước!)' },
  { lv: 7, discs: 6, maxMoves: 90, title: 'Tháp 6 Đĩa Cao Thủ (Tối ưu: 63 bước)' },
  { lv: 8, discs: 6, maxMoves: 63, title: 'Tháp 6 Đĩa Không Sai Sót (Đúng 63 bước!)' },
  { lv: 9, discs: 7, maxMoves: 175, title: 'Tháp 7 Đĩa Kiện Tướng (Tối ưu: 127 bước)' },
  { lv: 10, discs: 8, maxMoves: 320, title: 'Đại Kiện Tướng 8 Đĩa (Tối ưu: 255 bước!)' }
];

const DISC_COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];

export function mountHanoiGame(stage, ctx) {
  const gp = getGameProgress('hanoi');
  let curLv = gp.unlocked || 1;
  let pegs = [[], [], []];
  let selPeg = -1;
  let moves = 0;
  let finished = false;

  stage.innerHTML = `
    <div id="hn-lv-bar"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="hn-title">🗼 Tháp Hà Nội Đệ Quy</h3>
          <p class="lab-sub">Chuyển toàn bộ đĩa từ <strong>Cọc A</strong> sang <strong>Cọc C</strong> (đĩa lớn không được đè lên đĩa nhỏ hơn).</p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="arcade-stat-chip" id="hn-moves">🔄 0 bước</span>
          <button type="button" class="primary-game-btn" id="hn-reset" style="padding:6px 13px;font-size:0.76rem;">↺ Đặt lại</button>
        </div>
      </div>
      <div id="hn-status" class="lab-result-pill" style="margin-bottom:10px;font-size:0.81rem;"></div>
      <div class="hanoi-pegs-grid" id="hn-pegs"></div>
    </div>
  `;

  const pegsEl = stage.querySelector('#hn-pegs');
  const statusEl = stage.querySelector('#hn-status');
  const movesEl = stage.querySelector('#hn-moves');

  function renderLvBar() {
    const slot = stage.querySelector('#hn-lv-bar');
    slot.innerHTML = renderLevelBarHtml('hanoi', curLv);
    bindLevelBarEvents(slot, 'hanoi', (lv) => { curLv = lv; reset(); }, renderLvBar);
  }

  function reset() {
    const cfg = HANOI_LEVELS[curLv - 1];
    pegs = [Array.from({ length: cfg.discs }, (_, i) => cfg.discs - i), [], []];
    selPeg = -1;
    moves = 0;
    finished = false;
    const opt = (1 << cfg.discs) - 1;
    stage.querySelector('#hn-title').textContent = `🗼 Lv.${curLv}/10 — ${cfg.title}`;
    statusEl.innerHTML = `💡 Góc Tin học: Số bước tối thiểu với ${cfg.discs} đĩa là <strong>2<sup>${cfg.discs}</sup> - 1 = ${opt} bước</strong> (Giới hạn cấp này: <strong>${cfg.maxMoves} bước</strong>).`;
    renderLvBar();
    render();
  }

  function clickPeg(pIdx) {
    if (finished) return;
    const cfg = HANOI_LEVELS[curLv - 1];
    if (selPeg < 0) {
      if (!pegs[pIdx].length) return;
      selPeg = pIdx;
      render();
      return;
    }
    if (selPeg === pIdx) {
      selPeg = -1;
      render();
      return;
    }
    const moving = pegs[selPeg][pegs[selPeg].length - 1];
    const topDest = pegs[pIdx][pegs[pIdx].length - 1];
    if (topDest && topDest < moving) {
      statusEl.innerHTML = `⚠️ Không hợp lệ: Đĩa cỡ <strong>${moving}</strong> lớn hơn đĩa cỡ <strong>${topDest}</strong>!`;
      selPeg = -1;
      render();
      return;
    }
    pegs[selPeg].pop();
    pegs[pIdx].push(moving);
    selPeg = -1;
    moves++;

    if (pegs[2].length === cfg.discs) {
      finished = true;
      const res = completeGameLevel('hanoi', curLv, ctx, cfg.title);
      statusEl.innerHTML = `🏆 <strong style="color:#15803d;">HOÀN THÀNH THÁP HÀ NỘI SAU ${moves} BƯỚC!</strong> ${
        curLv < 10 ? `<button type="button" class="primary-game-btn" id="hn-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Lên Lv.${res.nextLevel} →</button>` : ''
      }`;
      statusEl.querySelector('#hn-next')?.addEventListener('click', () => { curLv = res.nextLevel; reset(); });
      renderLvBar();
    } else if (moves >= cfg.maxMoves) {
      finished = true;
      statusEl.innerHTML = `⏰ <strong style="color:#dc2626;">Đã vượt quá giới hạn ${cfg.maxMoves} bước!</strong> Bấm <strong>↺ Đặt lại</strong> để giải tối ưu hơn nhé!`;
    }
    render();
  }

  function render() {
    const cfg = HANOI_LEVELS[curLv - 1];
    movesEl.textContent = `🔄 ${moves}/${cfg.maxMoves} bước`;
    const names = ['Cọc A (Xuất phát)', 'Cọc B (Trung gian)', 'Cọc C (Đích ★)'];
    pegsEl.innerHTML = pegs
      .map((stack, pIdx) => {
        const isSel = pIdx === selPeg;
        const discsHtml = [...stack]
          .reverse()
          .map((d, idx) => {
            const wPct = 30 + (d / cfg.discs) * 64;
            const lift = isSel && idx === 0 ? 'transform:translateY(-10px);box-shadow:0 6px 14px rgba(251,191,36,0.65);' : '';
            return `<div class="hanoi-disc" style="width:${wPct}%;background:${DISC_COLORS[(d - 1) % DISC_COLORS.length]};${lift}">${d}</div>`;
          })
          .join('');
        return `
          <button type="button" class="hanoi-peg-box ${isSel ? 'sel' : ''}" data-peg="${pIdx}">
            <div class="hanoi-rod"></div>
            <div class="hanoi-stack">${discsHtml}</div>
            <div class="hanoi-peg-label">${names[pIdx]}</div>
          </button>
        `;
      })
      .join('');

    pegsEl.querySelectorAll('.hanoi-peg-box').forEach((b) => {
      b.addEventListener('click', () => clickPeg(Number(b.dataset.peg)));
    });
  }

  stage.querySelector('#hn-reset').addEventListener('click', reset);
  reset();
  return null;
}

// ============================================================================
// 8. SIÊU TRÍ NHỚ TRI THỨC THPT (Lv.1 → Lv.10: 6 thẻ → 36 thẻ 6×6)
// ============================================================================
const KNOWLEDGE_PAIRS = [
  ['π ≈ 3,1416', 'Chu vi / Đường kính'],
  ['F = m · a', 'Định luật II Newton'],
  ['ADN', 'Xoắn kép 2 mạch'],
  ['7/5/1954', 'Điện Biên Phủ'],
  ['H₂SO₄', 'Axit Sunfuric'],
  ['O(log n)', 'Binary Search'],
  ['sin²x + cos²x', 'Luôn bằng 1'],
  ['ATP', 'Năng lượng Tế bào'],
  ['2/9/1945', 'Tuyên ngôn Độc lập'],
  ['ASEAN', 'Thành lập 1967'],
  ['Truyện Kiều', 'Nguyễn Du'],
  ['Chí Phèo', 'Nam Cao'],
  ['E = m·c²', 'Albert Einstein'],
  ['NaCl', 'Natri Clorua'],
  ['pH < 7', 'Môi trường Axit'],
  ['CPU', 'Bộ xử lý Trung tâm'],
  ['Photosynthesis', 'Quang hợp'],
  ['Bình Ngô đại cáo', 'Nguyễn Trãi']
];

const MEMORY_LEVELS = [
  { lv: 1, pairs: 3, cols: 3, maxMiss: 99, title: 'Khởi Động Trí Nhớ (6 thẻ)' },
  { lv: 2, pairs: 4, cols: 4, maxMiss: 99, title: 'Trí Nhớ Nhanh Nhạy (8 thẻ)' },
  { lv: 3, pairs: 5, cols: 5, maxMiss: 99, title: 'Liên Kết Công Thức (10 thẻ)' },
  { lv: 4, pairs: 6, cols: 4, maxMiss: 16, title: 'Tập Trung Sâu (12 thẻ)' },
  { lv: 5, pairs: 8, cols: 4, maxMiss: 20, title: 'Bách Khoa Khối 10 (16 thẻ)' },
  { lv: 6, pairs: 9, cols: 6, maxMiss: 22, title: 'Bách Khoa Khối 11 (18 thẻ)' },
  { lv: 7, pairs: 10, cols: 5, maxMiss: 22, title: 'Bách Khoa Khối 12 (20 thẻ)' },
  { lv: 8, pairs: 12, cols: 6, maxMiss: 24, title: 'Cao Thủ Ghi Nhớ (24 thẻ)' },
  { lv: 9, pairs: 15, cols: 6, maxMiss: 26, title: 'Kiện Tướng Siêu Trí Tuệ (30 thẻ)' },
  { lv: 10, pairs: 18, cols: 6, maxMiss: 26, title: 'ĐẠI KIỆN TƯỚNG BÁCH KHOA (36 thẻ 6×6)' }
];

export function mountMemoryGame(stage, ctx) {
  const gp = getGameProgress('memory');
  let curLv = gp.unlocked || 1;
  let deck = [];
  let openIdx = [];
  let matched = new Set();
  let misses = 0;
  let locked = false;
  let failed = false;

  stage.innerHTML = `
    <div id="mm-lv-bar"></div>
    <div class="lab-box" style="margin-top:8px;">
      <div class="lab-top-row">
        <div>
          <h3 class="lab-heading" id="mm-title">🃏 Siêu Trí Nhớ Tri Thức</h3>
          <p class="lab-sub">Lật và ghép đúng cặp Khái niệm — Công thức / Tác giả / Sự kiện THPT tương ứng!</p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="arcade-stat-chip" id="mm-miss">🎯 Lật trật: 0</span>
          <button type="button" class="primary-game-btn" id="mm-reset" style="padding:6px 13px;font-size:0.76rem;">🔀 Xáo thẻ mới</button>
        </div>
      </div>
      <div id="mm-status" class="lab-result-pill" style="margin-bottom:10px;font-size:0.81rem;"></div>
      <div id="mm-grid" style="display:grid;gap:7px;"></div>
    </div>
  `;

  const gridEl = stage.querySelector('#mm-grid');
  const statusEl = stage.querySelector('#mm-status');
  const missEl = stage.querySelector('#mm-miss');

  function renderLvBar() {
    const slot = stage.querySelector('#mm-lv-bar');
    slot.innerHTML = renderLevelBarHtml('memory', curLv);
    bindLevelBarEvents(slot, 'memory', (lv) => { curLv = lv; reset(); }, renderLvBar);
  }

  function reset() {
    const cfg = MEMORY_LEVELS[curLv - 1];
    const picked = [...KNOWLEDGE_PAIRS].sort(() => Math.random() - 0.5).slice(0, cfg.pairs);
    deck = [];
    picked.forEach(([a, b], id) => {
      deck.push({ id, text: a });
      deck.push({ id, text: b });
    });
    deck.sort(() => Math.random() - 0.5);
    openIdx = [];
    matched = new Set();
    misses = 0;
    locked = false;
    failed = false;
    stage.querySelector('#mm-title').textContent = `🃏 Lv.${curLv}/10 — ${cfg.title}`;
    statusEl.innerHTML = `Ghép đủ <strong>${cfg.pairs} cặp tri thức</strong>! ${cfg.maxMiss < 90 ? `Giới hạn tối đa <strong>${cfg.maxMiss}</strong> lần lật trật.` : ''}`;
    renderLvBar();
    render();
  }

  function render() {
    const cfg = MEMORY_LEVELS[curLv - 1];
    missEl.textContent = cfg.maxMiss < 90 ? `🎯 Lật trật: ${misses}/${cfg.maxMiss}` : `🎯 Lật trật: ${misses}`;
    gridEl.style.gridTemplateColumns = `repeat(${cfg.cols}, minmax(0, 1fr))`;

    gridEl.innerHTML = deck
      .map((card, i) => {
        const isDone = matched.has(i);
        const isUp = isDone || openIdx.includes(i);
        return `
          <button
            type="button"
            class="quiz-opt-btn mm-card"
            data-i="${i}"
            ${isDone || failed ? 'disabled' : ''}
            style="min-height:${cfg.pairs >= 15 ? 46 : 56}px;padding:6px;text-align:center;font-weight:800;font-size:${cfg.pairs >= 12 ? '0.73rem' : '0.8rem'};background:${isDone ? '#dcfce7' : isUp ? '#fef08a' : '#eff6ff'};border-color:${isDone ? '#22c55e' : isUp ? '#f59e0b' : '#bfdbfe'};"
          >${isUp ? card.text : '❓'}</button>
        `;
      })
      .join('');

    gridEl.querySelectorAll('.mm-card').forEach((b) => {
      b.addEventListener('click', () => {
        if (locked || failed) return;
        const i = Number(b.dataset.i);
        if (openIdx.includes(i) || matched.has(i)) return;
        openIdx.push(i);
        render();
        if (openIdx.length === 2) {
          const [a, c] = openIdx;
          if (deck[a].id === deck[c].id) {
            matched.add(a);
            matched.add(c);
            openIdx = [];
            if (matched.size === deck.length) {
              const res = completeGameLevel('memory', curLv, ctx, cfg.title);
              statusEl.innerHTML = `🏆 <strong style="color:#15803d;">TRÍ NHỚ SIÊU ĐẲNG! Đã ghép sạch ${cfg.pairs} cặp thẻ!</strong> ${
                curLv < 10 ? `<button type="button" class="primary-game-btn" id="mm-next" style="margin-left:8px;padding:4px 12px;font-size:0.75rem;">Lên Lv.${res.nextLevel} →</button>` : ''
              }`;
              render();
              statusEl.querySelector('#mm-next')?.addEventListener('click', () => { curLv = res.nextLevel; reset(); });
              renderLvBar();
              return;
            }
            render();
          } else {
            misses++;
            if (misses >= cfg.maxMiss) {
              failed = true;
              statusEl.innerHTML = `💥 <strong style="color:#dc2626;">Đã quá ${cfg.maxMiss} lượt lật sai!</strong> Bấm <strong>🔀 Xáo thẻ mới</strong> để thử lại nhé!`;
              render();
              return;
            }
            locked = true;
            setTimeout(() => {
              openIdx = [];
              locked = false;
              render();
            }, 620);
          }
        }
      });
    });
  }

  stage.querySelector('#mm-reset').addEventListener('click', reset);
  reset();
  return null;
}

