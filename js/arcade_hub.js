// Sảnh Khu Giải Trí Đảo Mây — 8 Trò Chơi Trí Tuệ & Chiến Thuật (Mỗi trò Lv.1 → Lv.10 + Đấu Online)
import {
  ARCADE_GAMES_META,
  loadArcadeProgress,
  getTotalArcadeStats
} from './arcade_net.js';
import {
  mountRubikGame,
  mountChessGame,
  mountXoCaroGame
} from './arcade_board_games.js';
import {
  mountSudokuGame,
  mountMinesweeperGame,
  mount2048Game,
  mountHanoiGame,
  mountMemoryGame
} from './arcade_puzzle_games.js';

export function mountArcadeHub(container, ctx) {
  let currentPage = 'lobby';
  let subCleanup = null;
  let pomoSec = 25 * 60;
  let pomoTimer = null;

  function clearSub() {
    if (typeof subCleanup === 'function') {
      subCleanup();
      subCleanup = null;
    }
  }

  function formatClock(s) {
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function navigate(pageId) {
    clearSub();
    currentPage = pageId;

    if (currentPage === 'lobby') {
      const prog = loadArcadeProgress();
      const stats = getTotalArcadeStats();
      const pct = Math.round((stats.clearedCount / stats.total) * 100);

      container.innerHTML = `
        <div class="lab-box">
          <div class="arcade-hero-banner">
            <div>
              <div class="arcade-rank-pill">${stats.rank}</div>
              <h3 class="lab-heading" style="margin-top:5px;">🎮 Trung Tâm Giải Trí &amp; Đấu Trí Học Viện (80 Thử Thách)</h3>
              <p class="lab-sub" style="margin:2px 0 0;">
                Mỗi trò chơi có <strong>10 Cấp độ (Lv.1 → Lv.10)</strong> để chinh phục huy hiệu, nhận Xu/Sao và hỗ trợ <strong>Phòng Đấu Online 4 Số</strong>!
              </p>
            </div>
            <div class="arcade-pomo-widget">
              <div style="font-size:0.72rem;font-weight:800;color:#475569;">⏱️ Nghỉ giải lao Pomodoro</div>
              <div style="display:flex;gap:6px;align-items:center;margin-top:4px;">
                <span id="arc-pomo-clock" style="font-weight:900;background:#0f172a;color:#38bdf8;padding:4px 10px;border-radius:9px;font-size:0.86rem;">${formatClock(pomoSec)}</span>
                <button type="button" class="primary-game-btn" id="arc-pomo-btn" style="padding:5px 10px;font-size:0.74rem;">${pomoTimer ? '⏸ Dừng' : '▶ Chạy'}</button>
              </div>
            </div>
          </div>

          <div style="margin:10px 0 12px;">
            <div style="display:flex;justify-content:space-between;font-size:0.76rem;font-weight:800;color:#334155;margin-bottom:4px;">
              <span>🏆 Tiến độ Chinh phục Toàn Khu Giải Trí: <strong>${stats.clearedCount} / ${stats.total} Cấp độ ★</strong></span>
              <span>${pct}%</span>
            </div>
            <div class="mastery-track" style="width:100%;height:9px;">
              <div class="mastery-fill" style="width:${pct}%;background:linear-gradient(90deg,#f59e0b,#ec4899,#6366f1);"></div>
            </div>
          </div>

          <div class="portal-cards-grid">
            ${ARCADE_GAMES_META.map((g) => {
              const gp = prog.games[g.id] || { unlocked: 1, cleared: {} };
              const stars = Object.keys(gp.cleared).filter((k) => gp.cleared[k]).length;
              return `
                <button type="button" class="portal-tile-card arc-game-card" data-game="${g.id}">
                  <span class="portal-tile-icon" style="background:${g.bg};font-size:1.55rem;">${g.icon}</span>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <div class="portal-tile-title">${g.title}</div>
                      <span class="arcade-star-count">★ ${stars}/10</span>
                    </div>
                    <div style="font-size:0.69rem;font-weight:800;color:${g.accent};margin:2px 0 3px;">${g.badge} • Đang mở tới Lv.${gp.unlocked}</div>
                    <div class="portal-tile-desc">${g.desc}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;

      const clockEl = container.querySelector('#arc-pomo-clock');
      const pomoBtn = container.querySelector('#arc-pomo-btn');
      pomoBtn?.addEventListener('click', () => {
        if (pomoTimer) {
          clearInterval(pomoTimer);
          pomoTimer = null;
          pomoBtn.textContent = '▶ Tiếp tục';
        } else {
          pomoBtn.textContent = '⏸ Dừng';
          pomoTimer = setInterval(() => {
            if (pomoSec > 0) pomoSec--;
            const el = container.querySelector('#arc-pomo-clock');
            if (el) el.textContent = formatClock(pomoSec);
          }, 1000);
        }
      });
      if (clockEl) clockEl.textContent = formatClock(pomoSec);

      container.querySelectorAll('.arc-game-card').forEach((btn) => {
        btn.addEventListener('click', () => navigate(btn.dataset.game));
      });
      return;
    }

    const meta = ARCADE_GAMES_META.find((x) => x.id === currentPage);
    container.innerHTML = `
      <div class="arcade-fs-shell" id="arc-fs-shell">
        <div class="page-breadcrumb-bar" style="justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button class="page-back-btn" id="arc-back" type="button">← Sảnh Khu Giải trí</button>
            <div class="page-crumb-trail">🎡 Khu Giải trí &nbsp;&gt;&nbsp; <strong>${meta.icon} ${meta.title}</strong></div>
          </div>
          <button class="quiz-opt-btn" id="arc-fs-btn" type="button" style="padding:5px 12px;font-size:0.75rem;font-weight:800;">⛶ Toàn màn hình</button>
        </div>
        <div id="arc-game-stage"></div>
      </div>
    `;

    const shell = container.querySelector('#arc-fs-shell');
    const fsBtn = container.querySelector('#arc-fs-btn');
    container.querySelector('#arc-back').addEventListener('click', () => {
      if (document.fullscreenElement === shell) document.exitFullscreen().catch(() => {});
      shell.classList.remove('fake-fs');
      navigate('lobby');
    });

    fsBtn.addEventListener('click', async () => {
      const inFs = document.fullscreenElement === shell || shell.classList.contains('fake-fs');
      if (inFs) {
        if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
        shell.classList.remove('fake-fs');
        fsBtn.textContent = '⛶ Toàn màn hình';
        return;
      }
      try {
        if (shell.requestFullscreen) await shell.requestFullscreen();
        else shell.classList.add('fake-fs');
      } catch {
        shell.classList.add('fake-fs');
      }
      fsBtn.textContent = '🗗 Thu nhỏ';
    });

    const stage = container.querySelector('#arc-game-stage');
    if (currentPage === 'rubik') subCleanup = mountRubikGame(stage, ctx);
    else if (currentPage === 'chess') subCleanup = mountChessGame(stage, ctx);
    else if (currentPage === 'xo') subCleanup = mountXoCaroGame(stage, ctx);
    else if (currentPage === 'sudoku') subCleanup = mountSudokuGame(stage, ctx);
    else if (currentPage === 'mines') subCleanup = mountMinesweeperGame(stage, ctx);
    else if (currentPage === 'g2048') subCleanup = mount2048Game(stage, ctx);
    else if (currentPage === 'hanoi') subCleanup = mountHanoiGame(stage, ctx);
    else if (currentPage === 'memory') subCleanup = mountMemoryGame(stage, ctx);
  }

  navigate('lobby');

  return () => {
    clearSub();
    if (pomoTimer) clearInterval(pomoTimer);
  };
}

