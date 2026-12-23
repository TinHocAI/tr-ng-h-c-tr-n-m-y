import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5173;
const HOST = process.env.HOST || '127.0.0.1';

// Load optional .env file (GEMINI_API_KEY, GEMINI_MODEL) without external dependencies
function loadLocalEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      const val = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      if (key && !(key in process.env)) process.env[key] = val;
    }
  } catch {
    // ignore .env read errors
  }
}
loadLocalEnv();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

// ============================================================================
// IN-MEMORY REALTIME MULTIPLAYER ROOM RELAY (/api/arcade/*)
// Supports SSE push + HTTP polling so students can play Chess, Caro/XO & Races
// together across tabs/LAN now, and cleanly mirrors a Cloud WS/REST contract.
// ============================================================================
const rooms = new Map(); // code -> { code, gameId, config, players, events, seq, updatedAt, clients: Set<res> }

function cleanExpiredRooms() {
  const cutoff = Date.now() - 2 * 3600 * 1000;
  for (const [code, room] of rooms.entries()) {
    if (room.updatedAt < cutoff) {
      for (const client of room.clients) {
        try {
          client.end();
        } catch {
          // ignore
        }
      }
      rooms.delete(code);
    }
  }
}
setInterval(cleanExpiredRooms, 10 * 60 * 1000).unref();

function genRoomCode() {
  for (let tries = 0; tries < 50; tries++) {
    const code = String(Math.floor(1000 + Math.random() * 9000));
    if (!rooms.has(code)) return code;
  }
  return String(Date.now()).slice(-4);
}

function publicRoomSnapshot(room) {
  return {
    code: room.code,
    gameId: room.gameId,
    config: room.config,
    players: room.players,
    seq: room.seq,
    events: room.events.slice(-60)
  };
}

function broadcastRoom(room, payload) {
  const msg = `data: ${JSON.stringify(payload)}\n\n`;
  for (const client of room.clients) {
    try {
      client.write(msg);
    } catch {
      room.clients.delete(client);
    }
  }
}

function sendJson(res, status, obj) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  });
  res.end(JSON.stringify(obj));
}

function readJsonBody(req, maxBytes = 256 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

// ============================================================================
// SECURE AI PROXY (/api/ai/*) — Reads GEMINI_API_KEY from server .env/env
// Students never see the key. Also supports optional per-device test key.
// ============================================================================
async function handleAiApi(req, res, urlObj) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 200, { ok: true });
    return;
  }

  const route = urlObj.pathname;
  const defaultModel = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  if (route === '/api/ai/status' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      configured: Boolean(process.env.GEMINI_API_KEY),
      model: defaultModel
    });
    return;
  }

  if (route === '/api/ai/ask' && req.method === 'POST') {
    const body = await readJsonBody(req, 12 * 1024 * 1024);
    const apiKey = String(process.env.GEMINI_API_KEY || body.clientApiKey || '').trim();
    if (!apiKey) {
      sendJson(res, 503, {
        ok: false,
        needKey: true,
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ hoặc trong mục Cài đặt AI.'
      });
      return;
    }

    const model = String(body.model || defaultModel).trim() || defaultModel;
    const contents = [];

    if (Array.isArray(body.history)) {
      for (const h of body.history.slice(-12)) {
        if (!h || !h.text) continue;
        contents.push({
          role: h.role === 'model' ? 'model' : 'user',
          parts: [{ text: String(h.text).slice(0, 6000) }]
        });
      }
    }

    const userParts = [];
    if (Array.isArray(body.images)) {
      for (const img of body.images.slice(0, 6)) {
        if (img && img.data) {
          userParts.push({
            inlineData: {
              mimeType: img.mimeType || 'image/jpeg',
              data: String(img.data)
            }
          });
        }
      }
    }
    if (body.prompt) {
      userParts.push({ text: String(body.prompt).slice(0, 12000) });
    }
    if (!userParts.length) {
      sendJson(res, 400, { ok: false, error: 'Thiếu nội dung câu hỏi hoặc ảnh vở!' });
      return;
    }
    contents.push({ role: 'user', parts: userParts });

    const payload = {
      contents,
      generationConfig: {
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.45
      }
    };
    if (body.systemPrompt) {
      payload.systemInstruction = { parts: [{ text: String(body.systemPrompt).slice(0, 4000) }] };
    }
    if (body.jsonMode) {
      payload.generationConfig.responseMimeType = 'application/json';
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const errMsg = data?.error?.message || `Lỗi từ Gemini API (${upstream.status})`;
      sendJson(res, upstream.status, { ok: false, error: errMsg });
      return;
    }

    const text = (data?.candidates?.[0]?.content?.parts || [])
      .map((p) => p.text || '')
      .join('\n')
      .trim();
    sendJson(res, 200, { ok: true, text, model });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Unknown AI API route' });
}

async function handleArcadeApi(req, res, urlObj) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 200, { ok: true });
    return;
  }

  const route = urlObj.pathname;

  if (route === '/api/arcade/create' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const code = genRoomCode();
    const playerId = `p1_${Math.random().toString(36).slice(2, 9)}`;
    const hostName = String(body.playerName || 'Học sinh 1').trim().slice(0, 28) || 'Học sinh 1';
    const room = {
      code,
      gameId: String(body.gameId || 'xo'),
      config: body.config || { level: 5 },
      players: [{ id: playerId, role: 'p1', name: hostName }],
      events: [],
      seq: 0,
      updatedAt: Date.now(),
      clients: new Set()
    };
    rooms.set(code, room);
    sendJson(res, 200, { ok: true, roomCode: code, playerId, role: 'p1', room: publicRoomSnapshot(room) });
    return;
  }

  if (route === '/api/arcade/join' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const code = String(body.roomCode || '').trim();
    const room = rooms.get(code);
    if (!room) {
      sendJson(res, 404, { ok: false, error: 'Không tìm thấy mã phòng này!' });
      return;
    }
    const guestName = String(body.playerName || 'Học sinh 2').trim().slice(0, 28) || 'Học sinh 2';
    const hasP2 = room.players.some((p) => p.role === 'p2');
    const role = hasP2 ? 'spectator' : 'p2';
    const playerId = `${role}_${Math.random().toString(36).slice(2, 9)}`;
    room.players.push({ id: playerId, role, name: guestName });
    room.seq++;
    room.updatedAt = Date.now();
    const ev = { seq: room.seq, type: 'player_joined', role, name: guestName, players: room.players, ts: Date.now() };
    room.events.push(ev);
    broadcastRoom(room, { type: 'event', event: ev, room: publicRoomSnapshot(room) });
    sendJson(res, 200, { ok: true, roomCode: code, playerId, role, room: publicRoomSnapshot(room) });
    return;
  }

  if (route === '/api/arcade/action' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const code = String(body.roomCode || '').trim();
    const room = rooms.get(code);
    if (!room) {
      sendJson(res, 404, { ok: false, error: 'Phòng không tồn tại hoặc đã đóng!' });
      return;
    }
    const player = room.players.find((p) => p.id === body.playerId);
    if (!player) {
      sendJson(res, 403, { ok: false, error: 'Người chơi không hợp lệ!' });
      return;
    }
    room.seq++;
    room.updatedAt = Date.now();
    const ev = {
      seq: room.seq,
      type: 'action',
      role: player.role,
      name: player.name,
      action: body.action || {},
      ts: Date.now()
    };
    room.events.push(ev);
    if (room.events.length > 200) room.events.splice(0, room.events.length - 160);
    broadcastRoom(room, { type: 'event', event: ev });
    sendJson(res, 200, { ok: true, seq: room.seq });
    return;
  }

  if (route === '/api/arcade/poll' && req.method === 'GET') {
    const code = String(urlObj.searchParams.get('room') || '').trim();
    const since = Number(urlObj.searchParams.get('since') || 0);
    const room = rooms.get(code);
    if (!room) {
      sendJson(res, 404, { ok: false, error: 'Phòng không tồn tại!' });
      return;
    }
    sendJson(res, 200, {
      ok: true,
      seq: room.seq,
      players: room.players,
      gameId: room.gameId,
      config: room.config,
      events: room.events.filter((e) => e.seq > since)
    });
    return;
  }

  if (route === '/api/arcade/events' && req.method === 'GET') {
    const code = String(urlObj.searchParams.get('room') || '').trim();
    const room = rooms.get(code);
    if (!room) {
      sendJson(res, 404, { ok: false, error: 'Phòng không tồn tại!' });
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write(`data: ${JSON.stringify({ type: 'snapshot', room: publicRoomSnapshot(room) })}\n\n`);
    room.clients.add(res);
    req.on('close', () => {
      room.clients.delete(res);
    });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Unknown API route' });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  if (urlObj.pathname.startsWith('/api/arcade/')) {
    handleArcadeApi(req, res, urlObj).catch((err) => {
      sendJson(res, 500, { ok: false, error: err.message || 'Server error' });
    });
    return;
  }
  if (urlObj.pathname.startsWith('/api/ai/')) {
    handleAiApi(req, res, urlObj).catch((err) => {
      sendJson(res, 500, { ok: false, error: err.message || 'AI server error' });
    });
    return;
  }

  const urlPath = decodeURIComponent(urlObj.pathname);
  const safeRel = path.normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(__dirname, safeRel);

  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Server error');
      }
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Trường Học Trên Mây 3D đang chạy tại: http://${HOST}:${PORT}`);
});
