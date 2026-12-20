// Hệ thống Tiến độ Chinh phục 10 Level (Lv.1 → Lv.10) & Kết nối Phòng Đấu Online (LAN / Cloud / Đa Tab)
// Thiết kế tách lớp mạng (Transport Adapter) để chạy ngay trên server.mjs hoặc trỏ sang Cloud Server sau này.

const PROG_STORAGE_KEY = 'thtm_arcade_progress_v1';
const SERVER_URL_KEY = 'thtm_arcade_server_url_v1';
const PLAYER_NAME_KEY = 'thtm_arcade_player_name_v1';

export const ARCADE_GAMES_META = [
  {
    id: 'rubik',
    icon: '🧊',
    bg: '#dbeafe',
    accent: '#2563eb',
    title: 'Rubik 3D Tương Tác',
    badge: 'Không gian 3D • Đua tốc độ Online',
    desc: 'Xoay khối Rubik 3×3×3 trực quan 3D: từ 1 bước có gợi ý (Lv.1) đến Speedcubing 20 bước tính giờ (Lv.10).'
  },
  {
    id: 'chess',
    icon: '♟️',
    bg: '#fef3c7',
    accent: '#b45309',
    title: 'Cờ Vua Đấu Trí AI & Online',
    badge: 'Đấu AI Lv.1–10 • 2 Người • Phòng Online',
    desc: 'Đủ luật chuẩn quốc tế (nhập thành, phong cấp, bắt tốt qua đường, chiếu hết) với AI Alpha-Beta 10 cấp & đấu Online.'
  },
  {
    id: 'xo',
    icon: '❌',
    bg: '#fee2e2',
    accent: '#dc2626',
    title: 'Cờ XO & Caro Học Trò',
    badge: '3×3 đến 15×15 Chặn 2 Đầu • Phòng Online',
    desc: 'Chinh phục từ XO 3×3 (Lv.1–3), Caro 7×7–12×12 (Lv.4–7) tới Caro chuẩn 15×15 luật chặn 2 đầu Việt Nam (Lv.10)!'
  },
  {
    id: 'sudoku',
    icon: '🔢',
    bg: '#e0e7ff',
    accent: '#4f46e5',
    title: 'Sudoku Mật Mã Logic',
    badge: '4×4 • 6×6 • 9×9 Chuyên gia',
    desc: 'Khởi động nhẹ nhàng với bảng 4×4, 6×6 rồi bứt phá tư duy suy luận trên bảng 9×9 giới hạn lỗi sai ở Lv.8–10.'
  },
  {
    id: 'mines',
    icon: '💣',
    bg: '#dcfce7',
    accent: '#15803d',
    title: 'Dò Mìn Chiến Thuật',
    badge: 'Xác suất & Suy luận • 6×6 → 16×14',
    desc: 'Phát bấm đầu tiên luôn an toàn! Luyện tư duy khoanh vùng từ bãi mìn nhỏ 4 quả đến đại trận địa 40 quả mìn.'
  },
  {
    id: 'g2048',
    icon: '🧩',
    bg: '#ffedd5',
    accent: '#ea580c',
    title: '2048 Tháp Năng Lượng',
    badge: 'Ghép số chiến thuật • Ô băng thử thách',
    desc: 'Trượt ghép tinh thể đạt mốc 64 (Lv.1) tiến dần tới đỉnh 4096 trên bàn 5×5 có chướng ngại băng khóa (Lv.10)!'
  },
  {
    id: 'hanoi',
    icon: '🗼',
    bg: '#fae8ff',
    accent: '#a21caf',
    title: 'Tháp Hà Nội Đệ Quy',
    badge: 'Tư duy Thuật toán 2ⁿ - 1',
    desc: 'Chuyển tháp đĩa từ Cọc A sang Cọc C với số bước tối ưu: từ 3 đĩa (7 bước) lên thử thách 8 đĩa Đại Kiện Tướng!'
  },
  {
    id: 'memory',
    icon: '🃏',
    bg: '#fce7f3',
    accent: '#db2777',
    title: 'Siêu Trí Nhớ Tri Thức',
    badge: '6 thẻ → 36 thẻ Công thức THPT',
    desc: 'Lật cặp công thức Toán - Lý - Hóa - Sinh - Sử - Anh: mở rộng từ 6 thẻ (Lv.1) lên đại bảng 36 thẻ 6×6 (Lv.10).'
  }
];

function defaultProgress() {
  const games = {};
  for (const g of ARCADE_GAMES_META) {
    games[g.id] = { unlocked: 1, cleared: {}, teacherUnlockAll: false };
  }
  return { games };
}

export function loadArcadeProgress() {
  try {
    const raw = localStorage.getItem(PROG_STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    const def = defaultProgress();
    for (const g of ARCADE_GAMES_META) {
      if (parsed.games && parsed.games[g.id]) {
        def.games[g.id] = {
          unlocked: Math.max(1, Math.min(10, Number(parsed.games[g.id].unlocked) || 1)),
          cleared: parsed.games[g.id].cleared || {},
          teacherUnlockAll: Boolean(parsed.games[g.id].teacherUnlockAll)
        };
      }
    }
    return def;
  } catch {
    return defaultProgress();
  }
}

export function saveArcadeProgress(prog) {
  try {
    localStorage.setItem(PROG_STORAGE_KEY, JSON.stringify(prog));
  } catch {
    // ignore
  }
}

export function getGameProgress(gameId) {
  const prog = loadArcadeProgress();
  return prog.games[gameId] || { unlocked: 1, cleared: {}, teacherUnlockAll: false };
}

export function toggleUnlockAllLevels(gameId) {
  const prog = loadArcadeProgress();
  if (!prog.games[gameId]) prog.games[gameId] = { unlocked: 1, cleared: {}, teacherUnlockAll: false };
  prog.games[gameId].teacherUnlockAll = !prog.games[gameId].teacherUnlockAll;
  saveArcadeProgress(prog);
  return prog.games[gameId].teacherUnlockAll;
}

export function completeGameLevel(gameId, level, ctx, detailLabel = '') {
  const lv = Math.max(1, Math.min(10, Number(level) || 1));
  const prog = loadArcadeProgress();
  if (!prog.games[gameId]) prog.games[gameId] = { unlocked: 1, cleared: {}, teacherUnlockAll: false };
  const gp = prog.games[gameId];
  const firstTime = !gp.cleared[lv];
  gp.cleared[lv] = true;
  if (lv >= gp.unlocked && lv < 10) {
    gp.unlocked = lv + 1;
  }
  saveArcadeProgress(prog);

  const xu = 80 + lv * 35;
  const sao = 2 + Math.floor(lv / 2);
  if (ctx) {
    if (typeof ctx.restoreEnergy === 'function') ctx.restoreEnergy();
    if (firstTime && typeof ctx.addReward === 'function') {
      ctx.addReward(xu, sao, `🏆 Chinh phục Lv.${lv} ${detailLabel}! (+${xu} Xu • +${sao} Sao • 100% Năng lượng)`);
    } else if (typeof ctx.showToast === 'function') {
      ctx.showToast(`🎉 Chiến thắng Lv.${lv} ${detailLabel}!${lv < 10 ? ` Đã mở khóa Lv.${lv + 1}!` : ' Đỉnh cao Lv.10!'}`);
    }
  }
  return { firstTime, nextLevel: Math.min(10, lv + 1), unlocked: gp.unlocked };
}

export function getTotalArcadeStats() {
  const prog = loadArcadeProgress();
  let clearedCount = 0;
  for (const g of ARCADE_GAMES_META) {
    const gp = prog.games[g.id];
    if (gp && gp.cleared) clearedCount += Object.keys(gp.cleared).filter((k) => gp.cleared[k]).length;
  }
  const total = ARCADE_GAMES_META.length * 10;
  let rank = '🌱 Tân Binh Giải Trí';
  if (clearedCount >= 60) rank = '🐉 Độc Cô Cầu Bại Đảo Mây';
  else if (clearedCount >= 35) rank = '👑 Đại Kiện Tướng Trí Tuệ';
  else if (clearedCount >= 15) rank = '⚡ Cao Thủ Học Viện';
  else if (clearedCount >= 5) rank = '🔥 Kỳ Thủ Đầy Triển Vọng';
  return { clearedCount, total, rank };
}

export function renderLevelBarHtml(gameId, currentLv) {
  const gp = getGameProgress(gameId);
  const maxOpen = gp.teacherUnlockAll ? 10 : gp.unlocked;
  const btns = [];
  for (let lv = 1; lv <= 10; lv++) {
    const isCleared = Boolean(gp.cleared[lv]);
    const isLocked = lv > maxOpen;
    const isActive = lv === currentLv;
    btns.push(`
      <button
        type="button"
        class="arcade-lv-pill ${isActive ? 'active' : ''} ${isCleared ? 'cleared' : ''} ${isLocked ? 'locked' : ''}"
        data-lv="${lv}"
        ${isLocked ? 'disabled' : ''}
        title="${isLocked ? `Hãy vượt qua Lv.${lv - 1} để mở khóa` : `Cấp độ ${lv}`}"
      >
        Lv.${lv} ${isCleared ? '★' : isLocked ? '🔒' : ''}
      </button>
    `);
  }
  return `
    <div class="arcade-lv-bar-wrap">
      <div class="arcade-lv-header">
        <span style="font-size:0.78rem;font-weight:900;color:#1e293b;">🏔️ Tháp Chinh Phục 10 Cấp Độ:</span>
        <button type="button" class="arcade-unlock-toggle" data-unlock-all="1" title="Dành cho Giáo viên mở thử mọi cấp độ">
          ${gp.teacherUnlockAll ? '🔓 Đang mở thử đủ 10 Lv' : '🔐 Mở tuần tự (Bấm để mở thử 10 Lv)'}
        </button>
      </div>
      <div class="arcade-lv-bar">${btns.join('')}</div>
    </div>
  `;
}

export function bindLevelBarEvents(root, gameId, onPickLevel, onRefresh) {
  root.querySelectorAll('.arcade-lv-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      onPickLevel(Number(btn.dataset.lv));
    });
  });
  const unlockBtn = root.querySelector('[data-unlock-all]');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', () => {
      toggleUnlockAllLevels(gameId);
      if (onRefresh) onRefresh();
    });
  }
}

// ============================================================================
// ONLINE MULTIPLAYER ROOM CLIENT (Pluggable Server URL + SSE/HTTP + BroadcastChannel)
// ============================================================================
export function getSavedServerUrl() {
  try {
    return localStorage.getItem(SERVER_URL_KEY) || '';
  } catch {
    return '';
  }
}

export function setSavedServerUrl(url) {
  try {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem(SERVER_URL_KEY, clean);
    else localStorage.removeItem(SERVER_URL_KEY);
  } catch {
    // ignore
  }
}

export function getSavedPlayerName() {
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || `Học sinh ${Math.floor(10 + Math.random() * 89)}`;
  } catch {
    return 'Học sinh THPT';
  }
}

export function setSavedPlayerName(name) {
  try {
    const clean = String(name || '').trim().slice(0, 26);
    if (clean) localStorage.setItem(PLAYER_NAME_KEY, clean);
  } catch {
    // ignore
  }
}

export class ArcadeRoomClient {
  constructor({ gameId, onEvent, onStatus }) {
    this.gameId = gameId;
    this.onEvent = onEvent;
    this.onStatus = onStatus || (() => {});
    this.roomCode = null;
    this.playerId = null;
    this.role = null; // 'p1' | 'p2' | 'spectator'
    this.players = [];
    this.lastSeq = 0;
    this.es = null;
    this.pollTimer = null;
    this.bc = null;
    this.mode = 'idle'; // 'idle' | 'server' | 'local-bc'
  }

  baseUrl() {
    const custom = getSavedServerUrl();
    return custom || '';
  }

  disconnect() {
    if (this.es) {
      try {
        this.es.close();
      } catch {
        // ignore
      }
      this.es = null;
    }
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (this.bc) {
      try {
        this.bc.close();
      } catch {
        // ignore
      }
      this.bc = null;
    }
    this.roomCode = null;
    this.playerId = null;
    this.role = null;
    this.players = [];
    this.lastSeq = 0;
    this.mode = 'idle';
    this.onStatus({ connected: false });
  }

  async createRoom(playerName, config = {}) {
    this.disconnect();
    setSavedPlayerName(playerName);
    const base = this.baseUrl();
    try {
      const res = await fetch(`${base}/api/arcade/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameId: this.gameId, playerName, config })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Không tạo được phòng');
      this.mode = 'server';
      this.roomCode = data.roomCode;
      this.playerId = data.playerId;
      this.role = data.role;
      this.players = data.room.players || [];
      this.lastSeq = data.room.seq || 0;
      this._connectServerStream();
      this.onStatus({ connected: true, mode: 'server', roomCode: this.roomCode, role: this.role, players: this.players, config: data.room.config });
      return data;
    } catch {
      // Automatic fallback to BroadcastChannel (works even on pure static hosting across browser tabs!)
      return this._startBroadcastFallback('p1', String(Math.floor(1000 + Math.random() * 9000)), playerName, config);
    }
  }

  async joinRoom(roomCode, playerName) {
    this.disconnect();
    setSavedPlayerName(playerName);
    const code = String(roomCode || '').trim();
    if (!code) throw new Error('Vui lòng nhập mã phòng 4 số!');
    const base = this.baseUrl();
    try {
      const res = await fetch(`${base}/api/arcade/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomCode: code, playerName })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || 'Không tìm thấy phòng!');
      this.mode = 'server';
      this.roomCode = data.roomCode;
      this.playerId = data.playerId;
      this.role = data.role;
      this.players = data.room.players || [];
      this.lastSeq = 0;
      this._connectServerStream();
      this.onStatus({ connected: true, mode: 'server', roomCode: this.roomCode, role: this.role, players: this.players, config: data.room.config });
      return data;
    } catch (err) {
      if (typeof BroadcastChannel !== 'undefined' && /fetch|Failed|Network/i.test(String(err.message))) {
        return this._startBroadcastFallback('p2', code, playerName, {});
      }
      throw err;
    }
  }

  _startBroadcastFallback(role, code, playerName, config) {
    if (typeof BroadcastChannel === 'undefined') {
      throw new Error('Máy chủ phòng chưa sẵn sàng!');
    }
    this.mode = 'local-bc';
    this.roomCode = code;
    this.role = role;
    this.playerId = `${role}_${Math.random().toString(36).slice(2, 8)}`;
    this.players = [{ id: this.playerId, role, name: playerName }];
    this.bc = new BroadcastChannel(`thtm_room_${code}`);
    this.bc.onmessage = (msg) => {
      const d = msg.data || {};
      if (d.type === 'hello') {
        if (!this.players.some((p) => p.id === d.player.id)) {
          this.players.push(d.player);
          this.onStatus({ connected: true, mode: 'local-bc', roomCode: this.roomCode, role: this.role, players: this.players, config });
          this.bc.postMessage({ type: 'welcome', players: this.players, config });
          this.onEvent({ type: 'player_joined', role: d.player.role, name: d.player.name, players: this.players });
        }
      } else if (d.type === 'welcome') {
        this.players = d.players || this.players;
        this.onStatus({ connected: true, mode: 'local-bc', roomCode: this.roomCode, role: this.role, players: this.players, config: d.config || config });
      } else if (d.type === 'action') {
        this.onEvent(d.event);
      }
    };
    if (role === 'p2') {
      this.bc.postMessage({ type: 'hello', player: { id: this.playerId, role, name: playerName } });
    }
    this.onStatus({ connected: true, mode: 'local-bc', roomCode: this.roomCode, role: this.role, players: this.players, config });
    return { ok: true, roomCode: code, role, playerId: this.playerId };
  }

  _connectServerStream() {
    const base = this.baseUrl();
    const code = this.roomCode;
    const consumeEvent = (ev) => {
      if (!ev || ev.seq <= this.lastSeq) return;
      this.lastSeq = ev.seq;
      if (ev.type === 'player_joined' && ev.players) {
        this.players = ev.players;
        this.onStatus({ connected: true, mode: 'server', roomCode: this.roomCode, role: this.role, players: this.players });
      }
      this.onEvent(ev);
    };

    if (typeof EventSource !== 'undefined') {
      try {
        this.es = new EventSource(`${base}/api/arcade/events?room=${encodeURIComponent(code)}`);
        this.es.onmessage = (m) => {
          try {
            const payload = JSON.parse(m.data);
            if (payload.type === 'snapshot' && payload.room) {
              this.players = payload.room.players || this.players;
              for (const ev of payload.room.events || []) consumeEvent(ev);
              this.onStatus({ connected: true, mode: 'server', roomCode: this.roomCode, role: this.role, players: this.players, config: payload.room.config });
            } else if (payload.type === 'event' && payload.event) {
              consumeEvent(payload.event);
            }
          } catch {
            // ignore
          }
        };
      } catch {
        // fallback to polling below
      }
    }

    // Light backup polling every 1.4s guarantees sync even behind proxies blocking SSE
    this.pollTimer = setInterval(async () => {
      if (!this.roomCode || this.mode !== 'server') return;
      try {
        const r = await fetch(`${base}/api/arcade/poll?room=${encodeURIComponent(this.roomCode)}&since=${this.lastSeq}`);
        const d = await r.json();
        if (d && d.ok) {
          if (d.players && d.players.length !== this.players.length) {
            this.players = d.players;
            this.onStatus({ connected: true, mode: 'server', roomCode: this.roomCode, role: this.role, players: this.players, config: d.config });
          }
          for (const ev of d.events || []) consumeEvent(ev);
        }
      } catch {
        // ignore transient network blip
      }
    }, 1400);
  }

  async sendAction(action) {
    if (!this.roomCode) return;
    if (this.mode === 'local-bc' && this.bc) {
      const ev = { seq: ++this.lastSeq, type: 'action', role: this.role, name: getSavedPlayerName(), action, ts: Date.now() };
      this.bc.postMessage({ type: 'action', event: ev });
      return;
    }
    const base = this.baseUrl();
    await fetch(`${base}/api/arcade/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomCode: this.roomCode, playerId: this.playerId, action })
    }).catch(() => {});
  }
}

// Reusable UI widget for creating / joining a 4-digit Online Room inside any game
export function mountOnlineRoomWidget(container, { gameId, getConfig, onConnectedConfig, onRemoteAction, onConnectionChange, ctx }) {
  let showConfig = false;
  let status = { connected: false };

  const client = new ArcadeRoomClient({
    gameId,
    onEvent(ev) {
      if (ev.type === 'player_joined') {
        if (ctx && ctx.showToast) ctx.showToast(`🌐 ${ev.name} đã vào phòng #${client.roomCode}!`);
      } else if (ev.type === 'action' && ev.action) {
        // Ignore own echoed action if needed; pass role + action so caller knows who sent it
        onRemoteAction(ev.action, ev.role, ev.name, client.role);
      }
    },
    onStatus(st) {
      status = st;
      render();
      if (st.connected && st.config && onConnectedConfig) {
        onConnectedConfig(st.config, st.role);
      }
      if (onConnectionChange) onConnectionChange(st, client);
    }
  });

  function render() {
    if (status.connected) {
      const pList = (status.players || []).map((p) => `${p.role === 'p1' ? '👑' : p.role === 'p2' ? '⚔️' : '👀'} ${p.name}`).join(' &nbsp;•&nbsp; ');
      const roleTag = status.role === 'p1' ? 'Chủ phòng (Đi trước)' : status.role === 'p2' ? 'Đối thủ (Đi sau)' : 'Khán giả';
      container.innerHTML = `
        <div class="arcade-online-bar connected">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="arcade-room-badge">🌐 PHÒNG #${status.roomCode}</span>
            <span style="font-size:0.77rem;font-weight:800;color:#0f172a;">Vai trò: <strong style="color:#0284c7;">${roleTag}</strong></span>
            <span style="font-size:0.75rem;color:#334155;">${pList || 'Đang chờ bạn cùng lớp nhập mã...'}</span>
          </div>
          <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="arcade-emo-btn" data-emo="👏">👏</button>
            <button type="button" class="arcade-emo-btn" data-emo="🔥">🔥</button>
            <button type="button" class="arcade-emo-btn" data-emo="🤔">🤔</button>
            <button type="button" class="arcade-emo-btn" data-emo="🎉">🎉</button>
            <button type="button" class="quiz-opt-btn" id="onl-leave" style="padding:4px 10px;font-size:0.73rem;">Thoát phòng</button>
          </div>
        </div>
      `;
      container.querySelector('#onl-leave')?.addEventListener('click', () => client.disconnect());
      container.querySelectorAll('.arcade-emo-btn').forEach((b) => {
        b.addEventListener('click', () => {
          const emo = b.dataset.emo;
          client.sendAction({ kind: 'emoji', emoji: emo });
          if (ctx && ctx.showToast) ctx.showToast(`Đã gửi biểu cảm ${emo}`);
        });
      });
      return;
    }

    container.innerHTML = `
      <div class="arcade-online-bar">
        <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;width:100%;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span style="font-size:0.78rem;font-weight:900;color:#0369a1;">🌐 Đấu Online Cùng Bạn:</span>
            <input id="onl-name" class="lab-input" style="max-width:138px;padding:5px 9px;font-size:0.75rem;" value="${getSavedPlayerName()}" placeholder="Tên của bạn..." />
            <button type="button" class="primary-game-btn" id="onl-create" style="padding:5px 11px;font-size:0.74rem;">➕ Tạo Phòng 4 Số</button>
            <input id="onl-code" class="lab-input" maxlength="4" style="max-width:86px;padding:5px 8px;font-size:0.76rem;text-align:center;font-weight:900;" placeholder="Mã 4 số" />
            <button type="button" class="quiz-opt-btn" id="onl-join" style="padding:5px 11px;font-size:0.74rem;">➡️ Vào Phòng</button>
          </div>
          <button type="button" class="arcade-unlock-toggle" id="onl-cfg-btn" title="Cấu hình địa chỉ máy chủ LAN / Cloud Internet sau này">
            ⚙️ Máy chủ ${getSavedServerUrl() ? '(Cloud)' : '(Nội bộ/LAN)'}
          </button>
        </div>
        ${
          showConfig
            ? `
          <div style="margin-top:7px;padding-top:7px;border-top:1px dashed #bae6fd;display:flex;gap:7px;align-items:center;flex-wrap:wrap;width:100%;">
            <span style="font-size:0.73rem;color:#334155;font-weight:700;">URL Máy chủ Online (để trống = dùng Server trường hiện tại; điền URL Cloud khi đưa lên mạng):</span>
            <input id="onl-srv-url" class="lab-input" style="flex:1;min-width:210px;padding:5px 9px;font-size:0.74rem;" value="${getSavedServerUrl()}" placeholder="VD: https://truong-hoc-tren-may.onrender.com" />
            <button type="button" class="primary-game-btn" id="onl-srv-save" style="padding:5px 11px;font-size:0.73rem;">Lưu URL</button>
          </div>
        `
            : ''
        }
      </div>
    `;

    container.querySelector('#onl-cfg-btn')?.addEventListener('click', () => {
      showConfig = !showConfig;
      render();
    });
    container.querySelector('#onl-srv-save')?.addEventListener('click', () => {
      const val = container.querySelector('#onl-srv-url').value;
      setSavedServerUrl(val);
      showConfig = false;
      if (ctx && ctx.showToast) ctx.showToast(val.trim() ? `☁️ Đã lưu máy chủ Cloud: ${val.trim()}` : '🏠 Đã chuyển về máy chủ Nội bộ / LAN!');
      render();
    });
    container.querySelector('#onl-create')?.addEventListener('click', async () => {
      const name = container.querySelector('#onl-name').value.trim() || 'Học sinh 1';
      try {
        const cfg = getConfig ? getConfig() : {};
        const d = await client.createRoom(name, cfg);
        if (ctx && ctx.showToast) ctx.showToast(`🌐 Đã tạo phòng #${d.roomCode}! Đọc mã này cho bạn cùng chơi nhé!`);
      } catch (e) {
        if (ctx && ctx.showToast) ctx.showToast(`⚠️ ${e.message}`);
      }
    });
    container.querySelector('#onl-join')?.addEventListener('click', async () => {
      const name = container.querySelector('#onl-name').value.trim() || 'Học sinh 2';
      const code = container.querySelector('#onl-code').value.trim();
      try {
        await client.joinRoom(code, name);
        if (ctx && ctx.showToast) ctx.showToast(`⚔️ Đã kết nối vào phòng #${code}!`);
      } catch (e) {
        if (ctx && ctx.showToast) ctx.showToast(`⚠️ ${e.message}`);
      }
    });
  }

  render();
  return {
    client,
    cleanup() {
      client.disconnect();
    }
  };
}

