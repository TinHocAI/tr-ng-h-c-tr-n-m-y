// "Kẻ Trộm Giáng Sinh Chui Ống Khói" — Hoạt cảnh 2 phòng toàn màn hình 60FPS (Canvas 2D)
// Cảnh 1: Kẻ trộm tuột ống khói rơi thẳng vào đống lửa hài hước → chạy sang Cảnh 2: Phòng Đầy Tất (chứa 40–60+ bạn)
// Dùng kính lúp phóng to tên khi rình → cuỗm 1 món → vấp ngã làm rơi → nổ pháo hoa công bố tên học sinh!

const W = 1280;
const H = 720;
const WORLD_W = 2560;
const TAU = Math.PI * 2;
const FLOOR_Y = 652;
const MANTEL_Y = 322;
const CHIM_X = 640;
const DOOR_R1_X = 1095;
const DOOR_R2_X = 1335;
const U = 0.9;

const STOCK_PALETTES = [
  ['#f87171', '#b91c1c', '#7f1d1d'], // đỏ cổ điển
  ['#4ade80', '#15803d', '#14532d'], // xanh thông
  ['#60a5fa', '#1d4ed8', '#1e3a8a'], // xanh tuyết
  ['#c084fc', '#7e22ce', '#581c87']  // tím vàng hoàng gia
];

const GIFT_COLORS = [
  ['#ef4444', '#991b1b'],
  ['#22c55e', '#166534'],
  ['#3b82f6', '#1e3a8a'],
  ['#a855f7', '#581c87'],
  ['#f59e0b', '#92400e'],
  ['#ec4899', '#831843']
];

const ESCAPE_GAGS = [
  { id: 'exam', badge: '📝 Đề Kiểm Tra 15 Phút', speech: 'Á! Toàn bài tập khó, chạy lẹ!! 😰' },
  { id: 'smelly', badge: '🤢 Tất Quên Chưa Giặt', speech: 'Ối dồi ôi... tất ai chưa giặt thế này?! 🤢' },
  { id: 'crab', badge: '🦀 Bẫy Cua Đỏ Kẹp Tay', speech: 'Úi! Có cua giơ càng kẹp tay, né gấp!! 😱' },
  { id: 'alarm', badge: '⏰ Chuông Báo Động', speech: 'Suỵt! Chuông chống trộm kêu reng reng!! 🚨' },
  { id: 'wrapper', badge: '🍬 Toàn Vỏ Kẹo Rỗng', speech: 'Ủa?! Ăn sạch kẹo rồi còn mỗi vỏ!' },
  { id: 'cat', badge: '🐱 Boss Mèo Canh Quà', speech: 'Meo!! Hoàng thượng quắc mắt canh quà kìa!' },
  { id: 'lock', badge: '🔒 Khóa Chống Trộm 3 Lớp', speech: 'Khóa to thế này cạy tới sáng mai mất!' },
  { id: 'weight', badge: '🏋️ Tạ Sắt 100 KG', speech: 'Ai nhét tạ 100 ký vào tất, gãy lưng mất!! 😵' },
  { id: 'durian', badge: '🌵 Sầu Riêng Gai Nhọn', speech: 'Ui da! Gai sầu riêng tua tủa, thủng bao tay!! 😱' },
  { id: 'wallet', badge: '💸 Ví Rỗng Bay Ruồi', speech: 'Nghèo hơn cả trộm... thôi thương tình tha cho! 😭' },
  { id: 'bees', badge: '🐝 Tổ Ong Vò Vẽ', speech: 'Vo ve... tổ ong vò vẽ!! Chích là sưng vù mặt!! 🐝' },
  { id: 'chili', badge: '🌶️ Ớt Siêu Cay Cấp 7', speech: 'Vừa phỏng mông lại gặp ớt siêu cay, xin kiếu!! 🥵' }
];

const TREASURE_GAG = {
  id: 'treasure',
  badge: '🌟 KHO BÁU & ĐIỂM 10 XỊN!',
  speech: '🤩 Trúng mánh rồi!! Quà xịn nhất lớp đây rồi!'
};

function drawStarShape(c, cx, cy, spikes, outerR, innerR, rot = 0) {
  c.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = rot - Math.PI / 2 + (i * Math.PI) / spikes;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) c.moveTo(x, y);
    else c.lineTo(x, y);
  }
  c.closePath();
}

function drawXrayGag(c, gagId, t) {
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';

  if (gagId === 'treasure') {
    // Rotating golden rays + glowing gem + 10 ĐIỂM medal
    c.save();
    c.rotate(t * 1.1);
    c.fillStyle = 'rgba(253, 224, 71, 0.26)';
    for (let i = 0; i < 10; i++) {
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, 86, i * (TAU / 10), i * (TAU / 10) + TAU / 20);
      c.closePath();
      c.fill();
    }
    c.restore();
    const sc = 1 + 0.08 * Math.sin(t * 7);
    c.scale(sc, sc);
    // ribbons
    c.fillStyle = '#dc2626';
    c.beginPath();
    c.moveTo(-18, 16);
    c.lineTo(-32, 54);
    c.lineTo(-16, 46);
    c.lineTo(-6, 56);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(18, 16);
    c.lineTo(32, 54);
    c.lineTo(16, 46);
    c.lineTo(6, 56);
    c.closePath();
    c.fill();
    // gold medal
    const mg = c.createRadialGradient(-10, -14, 4, 0, -4, 46);
    mg.addColorStop(0, '#fef9c3');
    mg.addColorStop(0.55, '#fbbf24');
    mg.addColorStop(1, '#b45309');
    c.fillStyle = mg;
    c.strokeStyle = '#78350f';
    c.lineWidth = 3.5;
    c.beginPath();
    c.arc(0, -4, 42, 0, TAU);
    c.fill();
    c.stroke();
    drawStarShape(c, 0, -4, 5, 34, 16, Math.sin(t * 2) * 0.1);
    c.fillStyle = 'rgba(255,255,255,0.28)';
    c.fill();
    c.fillStyle = '#dc2626';
    c.font = '900 28px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('10★', 0, -2);
    for (let i = 0; i < 5; i++) {
      const a = t * 2.4 + (i * TAU) / 5;
      drawStarShape(c, Math.cos(a) * 56, Math.sin(a) * 52, 4, 9, 3.5, a);
      c.fillStyle = '#fef08a';
      c.fill();
    }
  } else if (gagId === 'exam') {
    c.rotate(-0.1 + Math.sin(t * 4) * 0.03);
    c.fillStyle = '#ffffff';
    c.strokeStyle = '#334155';
    c.lineWidth = 3;
    rr(c, -40, -52, 80, 102, 6);
    c.fill();
    c.stroke();
    c.fillStyle = '#dc2626';
    c.font = '900 15px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.fillText("ĐỀ KT 15'", 0, -32);
    c.strokeStyle = '#94a3b8';
    c.lineWidth = 2.5;
    for (let y = -16; y <= 24; y += 13) {
      c.beginPath();
      c.moveTo(-28, y);
      c.lineTo(26, y);
      c.stroke();
    }
    c.strokeStyle = '#dc2626';
    c.lineWidth = 2.5;
    c.strokeRect(8, 18, 26, 22);
    c.font = '900 16px "Be Vietnam Pro", sans-serif';
    c.fillText('KHÓ!', 21, 34);
  } else if (gagId === 'smelly') {
    // Sock + green stink waves
    c.fillStyle = '#a3e635';
    c.strokeStyle = '#3f6212';
    c.lineWidth = 3;
    rr(c, -18, -4, 34, 46, 10);
    c.fill();
    c.stroke();
    c.beginPath();
    c.ellipse(10, 40, 24, 14, 0.2, 0, TAU);
    c.fill();
    c.stroke();
    c.strokeStyle = '#4ade80';
    c.lineWidth = 4;
    for (const ox of [-26, 0, 26]) {
      c.beginPath();
      for (let y = 10; y >= -54; y -= 6) {
        const wx = ox + Math.sin(y * 0.14 + t * 7 + ox) * 9;
        if (y === 10) c.moveTo(wx, y);
        else c.lineTo(wx, y);
      }
      c.stroke();
    }
  } else if (gagId === 'crab') {
    const snap = Math.abs(Math.sin(t * 9)) * 0.45;
    // legs
    c.strokeStyle = '#b91c1c';
    c.lineWidth = 4;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(s * 20, 8 + i * 8);
        c.lineTo(s * (44 + i * 3), 18 + i * 10);
        c.stroke();
      }
      // snapping claws
      c.save();
      c.translate(s * 30, -18);
      c.rotate(s * (-0.35 + snap));
      c.fillStyle = '#ef4444';
      c.strokeStyle = '#7f1d1d';
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(0, -16, 17, 0.3, TAU - 0.5);
      c.lineTo(0, -16);
      c.closePath();
      c.fill();
      c.stroke();
      c.restore();
    }
    // body
    c.fillStyle = '#ef4444';
    c.strokeStyle = '#7f1d1d';
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(0, 12, 34, 24, 0, 0, TAU);
    c.fill();
    c.stroke();
    for (const ex of [-12, 12]) {
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(ex, -10, 7, 0, TAU);
      c.fill();
      c.stroke();
      c.fillStyle = '#0f172a';
      c.beginPath();
      c.arc(ex, -10, 3.2, 0, TAU);
      c.fill();
    }
  } else if (gagId === 'alarm') {
    const jit = Math.sin(t * 36) * 4;
    c.translate(jit, -Math.abs(jit) * 0.5);
    // bells
    c.fillStyle = '#fbbf24';
    c.strokeStyle = '#78350f';
    c.lineWidth = 3;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.arc(s * 28, -32, 16, Math.PI * (s < 0 ? 0.8 : 1.1), Math.PI * (s < 0 ? 1.9 : 2.2));
      c.closePath();
      c.fill();
      c.stroke();
    }
    // clock body
    c.fillStyle = '#ef4444';
    c.strokeStyle = '#7f1d1d';
    c.beginPath();
    c.arc(0, 6, 38, 0, TAU);
    c.fill();
    c.stroke();
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(0, 6, 29, 0, TAU);
    c.fill();
    c.strokeStyle = '#0f172a';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(0, 6);
    c.lineTo(0, -14);
    c.moveTo(0, 6);
    c.lineTo(15, 12);
    c.stroke();
    // ring waves
    c.strokeStyle = '#fde047';
    c.lineWidth = 3;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.arc(s * 38, -42, 14, s < 0 ? Math.PI * 0.9 : -0.3, s < 0 ? Math.PI * 1.5 : 0.4);
      c.stroke();
    }
  } else if (gagId === 'wrapper') {
    c.rotate(-0.2);
    // crinkled wrapper ends
    c.fillStyle = '#f472b6';
    c.strokeStyle = '#831843';
    c.lineWidth = 2.5;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(s * 24, 0);
      c.lineTo(s * 50, -18);
      c.lineTo(s * 44, 0);
      c.lineTo(s * 50, 18);
      c.closePath();
      c.fill();
      c.stroke();
    }
    // deflated empty center
    c.setLineDash([5, 4]);
    c.strokeStyle = '#fbcfe8';
    c.lineWidth = 3;
    rr(c, -26, -16, 52, 32, 12);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#fde047';
    c.font = '900 16px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('RỖNG!', 0, 1);
  } else if (gagId === 'cat') {
    // ears
    c.fillStyle = '#fb923c';
    c.strokeStyle = '#7c2d12';
    c.lineWidth = 3;
    for (const s of [-1, 1]) {
      c.beginPath();
      c.moveTo(s * 12, -26);
      c.lineTo(s * 36, -50);
      c.lineTo(s * 38, -12);
      c.closePath();
      c.fill();
      c.stroke();
    }
    // head
    c.beginPath();
    c.ellipse(0, 4, 40, 34, 0, 0, TAU);
    c.fill();
    c.stroke();
    // fierce glowing yellow eyes
    for (const s of [-1, 1]) {
      c.fillStyle = '#fde047';
      c.beginPath();
      c.ellipse(s * 16, -2, 11, 8, s * 0.25, 0, TAU);
      c.fill();
      c.stroke();
      c.fillStyle = '#0f172a';
      c.beginPath();
      c.ellipse(s * 16, -2, 3, 7, 0, 0, TAU);
      c.fill();
    }
    // angry mouth + fangs
    c.strokeStyle = '#7c2d12';
    c.beginPath();
    c.moveTo(-12, 18);
    c.quadraticCurveTo(0, 10, 12, 18);
    c.stroke();
    c.fillStyle = '#ffffff';
    for (const fx of [-8, 8]) {
      c.beginPath();
      c.moveTo(fx - 3, 16);
      c.lineTo(fx, 24);
      c.lineTo(fx + 3, 16);
      c.closePath();
      c.fill();
    }
  } else if (gagId === 'lock') {
    // shackle
    c.strokeStyle = '#cbd5e1';
    c.lineWidth = 11;
    c.beginPath();
    c.arc(0, -14, 24, Math.PI, 0);
    c.stroke();
    c.strokeStyle = '#475569';
    c.lineWidth = 2.5;
    c.beginPath();
    c.arc(0, -14, 24, Math.PI, 0);
    c.stroke();
    // lock body
    const lg = c.createLinearGradient(-34, -14, 34, 46);
    lg.addColorStop(0, '#fde047');
    lg.addColorStop(1, '#d97706');
    c.fillStyle = lg;
    c.strokeStyle = '#78350f';
    c.lineWidth = 3.5;
    rr(c, -34, -12, 68, 56, 10);
    c.fill();
    c.stroke();
    // keyhole
    c.fillStyle = '#1e293b';
    c.beginPath();
    c.arc(0, 10, 8, 0, TAU);
    c.fill();
    c.beginPath();
    c.moveTo(-4, 14);
    c.lineTo(-7, 30);
    c.lineTo(7, 30);
    c.lineTo(4, 14);
    c.closePath();
    c.fill();
  } else if (gagId === 'weight') {
    // Kettlebell handle
    c.strokeStyle = '#475569';
    c.lineWidth = 10;
    c.beginPath();
    c.arc(0, -24, 20, Math.PI * 0.9, Math.PI * 0.1, false);
    c.stroke();
    // heavy iron sphere/trapezoid
    const wg = c.createRadialGradient(-12, -2, 6, 0, 12, 44);
    wg.addColorStop(0, '#475569');
    wg.addColorStop(1, '#0f172a');
    c.fillStyle = wg;
    c.strokeStyle = '#94a3b8';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(0, 14, 39, 0, TAU);
    c.fill();
    c.stroke();
    c.fillStyle = '#fde047';
    c.font = '900 18px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('100 KG', 0, 15);
  } else if (gagId === 'durian') {
    // stem
    c.strokeStyle = '#65a30d';
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(0, -36);
    c.quadraticCurveTo(6, -52, 16, -54);
    c.stroke();
    // spiky outer ring
    c.fillStyle = '#84cc16';
    c.strokeStyle = '#365314';
    c.lineWidth = 2.5;
    drawStarShape(c, 0, 4, 14, 48, 33, Math.sin(t * 3) * 0.04);
    c.fill();
    c.stroke();
    // inner spikes
    c.fillStyle = '#bef264';
    for (const [sx, sy] of [[-14, -8], [14, -8], [0, 8], [-16, 18], [16, 18], [0, -20]]) {
      c.beginPath();
      c.moveTo(sx, sy - 9);
      c.lineTo(sx - 7, sy + 6);
      c.lineTo(sx + 7, sy + 6);
      c.closePath();
      c.fill();
      c.stroke();
    }
  } else if (gagId === 'wallet') {
    // open empty wallet
    c.fillStyle = '#78350f';
    c.strokeStyle = '#291002';
    c.lineWidth = 3;
    rr(c, -40, -6, 80, 48, 8);
    c.fill();
    c.stroke();
    c.fillStyle = '#92400e';
    rr(c, -36, -20, 72, 20, 6);
    c.fill();
    c.stroke();
    c.fillStyle = '#fef3c7';
    c.font = '900 16px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.fillText('0 đ', 0, 22);
    // buzzing fly in figure-8
    const fx = Math.sin(t * 5) * 32;
    const fy = -32 + Math.sin(t * 10) * 10;
    c.setLineDash([3, 4]);
    c.strokeStyle = 'rgba(255,255,255,0.5)';
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(0, -32, 24, 0, Math.PI);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = '#e2e8f0';
    c.beginPath();
    c.ellipse(fx - 4, fy - 4, 5, 3, -0.5, 0, TAU);
    c.ellipse(fx + 4, fy - 4, 5, 3, 0.5, 0, TAU);
    c.fill();
    c.fillStyle = '#0f172a';
    c.beginPath();
    c.arc(fx, fy, 4.5, 0, TAU);
    c.fill();
  } else if (gagId === 'bees') {
    // golden beehive
    c.strokeStyle = '#92400e';
    c.lineWidth = 2.5;
    const tiers = [[20, -24], [30, -10], [34, 6], [28, 22], [18, 35]];
    for (const [rx, y] of tiers) {
      c.fillStyle = '#f59e0b';
      c.beginPath();
      c.ellipse(0, y, rx, 10, 0, 0, TAU);
      c.fill();
      c.stroke();
    }
    c.fillStyle = '#291002';
    c.beginPath();
    c.arc(0, 10, 9, 0, TAU);
    c.fill();
    // orbiting bees
    for (let i = 0; i < 3; i++) {
      const a = t * 5 + (i * TAU) / 3;
      const bx = Math.cos(a) * 48;
      const by = Math.sin(a * 1.3) * 32 - 6;
      c.fillStyle = '#fde047';
      c.strokeStyle = '#0f172a';
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(bx, by, 8, 6, 0, 0, TAU);
      c.fill();
      c.stroke();
      c.fillStyle = '#0f172a';
      c.fillRect(bx - 2, by - 5, 3, 10);
    }
  } else if (gagId === 'chili') {
    // flames behind chili
    for (let i = 0; i < 5; i++) {
      const fx = -24 + i * 12;
      const fh = 38 + Math.sin(t * 12 + i * 2) * 10;
      c.fillStyle = i % 2 ? '#f97316' : '#fde047';
      c.beginPath();
      c.moveTo(fx - 12, 26);
      c.quadraticCurveTo(fx, 26 - fh, fx + Math.sin(t * 9 + i) * 6, 26 - fh);
      c.quadraticCurveTo(fx + 12, 26 - fh * 0.4, fx + 12, 26);
      c.closePath();
      c.fill();
    }
    // bright red curved chili pepper
    c.save();
    c.rotate(-0.25 + Math.sin(t * 14) * 0.06);
    c.fillStyle = '#dc2626';
    c.strokeStyle = '#7f1d1d';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-22, -26);
    c.quadraticCurveTo(10, -28, 36, 28);
    c.quadraticCurveTo(2, 26, -28, -8);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = '#16a34a';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(-24, -18);
    c.quadraticCurveTo(-36, -30, -30, -40);
    c.stroke();
    c.restore();
  }

  c.restore();
}

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const shuffle = (arr) => {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const shortName = (n) => String(n || '').trim().split(/\s+/).slice(-2).join(' ');

function smartTag(fullName, allNames) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  const given = parts[parts.length - 1];
  const givenLow = given.toLowerCase();
  let sameGiven = 0;
  for (const raw of allNames) {
    const p = String(raw || '').trim().split(/\s+/).filter(Boolean);
    if (p.length && p[p.length - 1].toLowerCase() === givenLow) sameGiven++;
  }
  if (sameGiven <= 1 && given.length <= 9) return given;
  if (parts.length >= 2) {
    const mid = parts[parts.length - 2];
    const tag2 = `${mid[0]}. ${given}`;
    let sameTag2 = 0;
    for (const raw of allNames) {
      const p = String(raw || '').trim().split(/\s+/).filter(Boolean);
      if (p.length >= 2 && `${p[p.length - 2][0]}. ${p[p.length - 1]}`.toLowerCase() === tag2.toLowerCase()) {
        sameTag2++;
      }
    }
    if (sameTag2 <= 1 || parts.length < 3) return tag2;
    return `${parts[0][0]}.${mid[0]}. ${given}`;
  }
  return given;
}

function ropeSagY(x, x0, x1, baseY, sag) {
  const u = clamp((x - x0) / Math.max(1, x1 - x0), 0, 1);
  return baseY + sag * 4 * u * (1 - u);
}

function rr(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

// ---------------------------------------------------------------- AUDIO
let actx = null;
function getAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!actx) actx = new AC();
  if (actx.state === 'suspended') actx.resume().catch(() => {});
  return actx;
}

function tone(freq, dur, opts = {}) {
  const ac = getAudio();
  if (!ac) return;
  const { type = 'sine', vol = 0.14, delay = 0, slideTo = null } = opts;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(vol, t0);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

// ---------------------------------------------------------------- ITEMS (ROOM 2: 1..60+ STUDENTS)
function buildRoom2Items(allNames) {
  const clean = (allNames || []).map((s) => String(s || '').trim()).filter(Boolean);
  const n = clean.length;
  if (!n) return { items: [], garlandRows: [{ y: 240, sag: 22 }] };

  const shuffled = shuffle(clean);
  let giftN = 0;
  if (n > 4 && n <= 16) giftN = Math.round(n * 0.25);
  else if (n > 16) giftN = Math.min(14, Math.max(6, Math.round(n * 0.22)));
  const stockN = n - giftN;

  const rowCount = stockN <= 10 ? 1 : stockN <= 22 ? 2 : 3;
  const rowBaseY = rowCount === 1 ? [250] : rowCount === 2 ? [140, 330] : [90, 240, 390];
  const xMin = W + 110; // 1390
  const xMax = WORLD_W - 115; // 2445
  const span = xMax - xMin; // 1055
  const sag = 20;

  const garlandRows = rowBaseY.map((y) => ({ y, sag }));
  const items = [];
  let idx = 0;

  const basePerRow = Math.floor(stockN / rowCount);
  const extra = stockN % rowCount;
  for (let r = 0; r < rowCount; r++) {
    const k = basePerRow + (r < extra ? 1 : 0);
    if (!k) continue;
    const step = k > 1 ? span / (k - 1) : span;
    const rowScale = clamp(k <= 6 ? 0.92 : step / 92, 0.48, 0.92);
    for (let j = 0; j < k; j++) {
      const name = shuffled[idx++];
      const x = k === 1 ? (xMin + xMax) / 2 : xMin + j * step;
      const y = ropeSagY(x, xMin - 5, xMax + 5, rowBaseY[r], sag) + 8;
      items.push({
        name,
        tag: smartTag(name, clean),
        type: 'stock',
        row: r,
        x,
        y,
        baseScale: rowScale,
        palette: STOCK_PALETTES[(j + r) % STOCK_PALETTES.length],
        glow: 0,
        state: 'hang',
        ph: rand(0, TAU)
      });
    }
  }

  if (giftN > 0) {
    const gxMin = W + 130; // 1410
    const gxMax = WORLD_W - 130; // 2430
    const gSpan = gxMax - gxMin;
    const gStep = giftN > 1 ? gSpan / (giftN - 1) : gSpan;
    const giftScale = clamp(giftN <= 6 ? 0.9 : gStep / 96, 0.56, 0.9);
    for (let j = 0; j < giftN; j++) {
      const name = shuffled[idx++];
      const x = giftN === 1 ? (gxMin + gxMax) / 2 : gxMin + j * gStep;
      items.push({
        name,
        tag: smartTag(name, clean),
        type: 'gift',
        row: 3,
        x,
        y: FLOOR_Y - 6,
        baseScale: giftScale,
        color: GIFT_COLORS[j % GIFT_COLORS.length],
        glow: 0,
        state: 'hang',
        ph: rand(0, TAU)
      });
    }
  }

  return { items, garlandRows };
}

function drawItem(g, it, x, y, scale, rot, t, fontPx = 15, labelText = null) {
  g.save();
  g.translate(x, y);
  const wig =
    it.glow > 0.02
      ? Math.sin(t * 14 + it.ph) * 0.065 * it.glow
      : Math.sin(t * 1.3 + it.ph) * (it.type === 'stock' ? 0.035 : 0);
  g.rotate(rot + wig);
  const sc = scale * (1 + 0.12 * it.glow);
  g.scale(sc, sc);

  const label = labelText != null ? labelText : it.tag || shortName(it.name);

  if (it.glow > 0.02) {
    const cy = it.type === 'stock' ? 68 : -38;
    const gr = g.createRadialGradient(0, cy, 8, 0, cy, 120);
    gr.addColorStop(0, `rgba(254, 240, 138, ${0.72 * it.glow})`);
    gr.addColorStop(1, 'rgba(254, 240, 138, 0)');
    g.fillStyle = gr;
    g.fillRect(-130, cy - 130, 260, 260);
  }

  if (it.type === 'stock') {
    const [cTop, cBot, cStroke] = it.palette || STOCK_PALETTES[0];
    // hook ring
    g.strokeStyle = '#fbbf24';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, -4, 7, 0, TAU);
    g.stroke();
    // leg + foot
    const gr = g.createLinearGradient(-26, 28, 40, 130);
    gr.addColorStop(0, cTop);
    gr.addColorStop(1, cBot);
    g.fillStyle = gr;
    g.strokeStyle = cStroke;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-26, 26);
    g.lineTo(26, 26);
    g.lineTo(26, 90);
    g.bezierCurveTo(26, 106, 52, 108, 58, 124);
    g.bezierCurveTo(62, 142, 30, 144, 10, 140);
    g.bezierCurveTo(-18, 136, -26, 118, -26, 98);
    g.closePath();
    g.fill();
    g.stroke();
    // patches
    g.fillStyle = '#fef3c7';
    g.beginPath();
    g.ellipse(45, 128, 13, 9, 0.3, 0, TAU);
    g.fill();
    g.beginPath();
    g.ellipse(-12, 112, 9, 11, 0, 0, TAU);
    g.fill();
    g.fillStyle = '#fbbf24';
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(-8 + i * 14, 58 + (i % 2) * 14, 3.4, 0, TAU);
      g.fill();
    }
    // white fluffy cuff
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#cbd5e1';
    g.lineWidth = 2;
    rr(g, -37, 0, 74, 34, 12);
    g.fill();
    g.stroke();
    g.fillStyle = '#ffffff';
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.arc(-30 + i * 12, 2, 7, 0, TAU);
      g.fill();
      g.beginPath();
      g.arc(-30 + i * 12, 33, 7, 0, TAU);
      g.fill();
    }
    g.fillStyle = cStroke;
    g.font = `800 ${fontPx}px "Be Vietnam Pro", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(label, 0, 18, 68);
  } else {
    const [c1, c2] = it.color || GIFT_COLORS[0];
    // shadow
    g.fillStyle = 'rgba(0,0,0,0.28)';
    g.beginPath();
    g.ellipse(0, 4, 50, 9, 0, 0, TAU);
    g.fill();
    // box
    const gr = g.createLinearGradient(-38, -70, 38, 0);
    gr.addColorStop(0, c1);
    gr.addColorStop(1, c2);
    g.fillStyle = gr;
    g.strokeStyle = 'rgba(15,23,42,0.55)';
    g.lineWidth = 3;
    rr(g, -38, -64, 76, 64, 6);
    g.fill();
    g.stroke();
    // lid
    g.fillStyle = c2;
    rr(g, -43, -80, 86, 20, 6);
    g.fill();
    g.stroke();
    // ribbon
    g.fillStyle = '#fbbf24';
    g.fillRect(-7, -80, 14, 80);
    g.fillStyle = '#fde68a';
    g.fillRect(-3, -80, 4, 80);
    // bow
    g.fillStyle = '#f59e0b';
    g.strokeStyle = '#92400e';
    g.lineWidth = 2.5;
    g.beginPath();
    g.ellipse(-15, -91, 15, 10, -0.5, 0, TAU);
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(15, -91, 15, 10, 0.5, 0, TAU);
    g.fill();
    g.stroke();
    g.fillStyle = '#fbbf24';
    g.beginPath();
    g.arc(0, -88, 7, 0, TAU);
    g.fill();
    g.stroke();
    // name label
    g.fillStyle = '#ffffff';
    g.strokeStyle = '#94a3b8';
    g.lineWidth = 2;
    rr(g, -35, -51, 70, 28, 7);
    g.fill();
    g.stroke();
    g.fillStyle = '#0f172a';
    g.font = `800 ${Math.max(12, fontPx - 1)}px "Be Vietnam Pro", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(label, 0, -37, 64);
  }
  g.restore();
}

// ---------------------------------------------------------------- THIEF
function newThief() {
  return {
    visible: false,
    clip: null, // 'firebox' | null
    x: CHIM_X,
    y: 410,
    face: 1,
    sx: 1,
    sy: 1,
    rot: 0,
    pose: 'idle',
    walk: 0,
    look: 0,
    lookY: 0,
    reach: 0,
    reachTx: 0,
    reachTy: 0,
    armsUp: 0,
    squint: 0,
    alert: 0,
    mouth: 'smirk',
    tilt: 0,
    hatLag: 0,
    sackSwing: 0,
    shadowY: null,
    soot: 0,
    sick: 0,
    starEyes: 0,
    speech: null,
    flashlight: 0,
    flashTx: 0,
    flashTy: 0,
    carry: null
  };
}

function drawThief(g, th, t) {
  const ph = th.walk;
  const run = th.pose === 'run';
  const tip = th.pose === 'tiptoe';
  const walk = th.pose === 'walk';
  const amp = run ? 26 : tip ? 12 : walk ? 16 : 0;
  const lift = run ? 16 : tip ? 13 : walk ? 8 : 0;
  const bob = amp ? Math.abs(Math.sin(ph)) * (run ? 7 : 3) : Math.sin(t * 3) * 1.2;

  g.save();
  g.translate(th.x, th.y);
  g.rotate(th.rot);
  g.scale(th.face * th.sx * U, th.sy * U);
  g.lineJoin = 'round';
  g.lineCap = 'round';

  const OUT = '#0f172a';

  // ---- Sack on back
  const sway = (amp ? Math.sin(ph * 0.5) * 0.12 : Math.sin(t * 2) * 0.03) + th.sackSwing;
  g.save();
  g.translate(-34, -96 - bob);
  g.rotate(-0.28 + sway);
  const bulge = th.carry ? 1.14 : 1;
  const sg = g.createRadialGradient(-8, -10, 6, 0, 0, 52);
  sg.addColorStop(0, '#ef4444');
  sg.addColorStop(1, '#7f1d1d');
  g.fillStyle = sg;
  g.strokeStyle = OUT;
  g.lineWidth = 3;
  g.beginPath();
  g.ellipse(0, 0, 36 * bulge, 44 * bulge, 0, 0, TAU);
  g.fill();
  g.stroke();
  g.fillStyle = '#fbbf24';
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.arc(-14 + i * 9, -6 + (i % 2) * 18, 3.2, 0, TAU);
    g.fill();
  }
  // tie
  g.strokeStyle = '#fbbf24';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(-14, -38 * bulge);
  g.quadraticCurveTo(0, -30 * bulge, 14, -38 * bulge);
  g.stroke();
  g.fillStyle = '#7f1d1d';
  g.beginPath();
  g.moveTo(-12, -40 * bulge);
  g.lineTo(0, -62 * bulge);
  g.lineTo(12, -40 * bulge);
  g.closePath();
  g.fill();
  g.strokeStyle = OUT;
  g.lineWidth = 2.5;
  g.stroke();
  g.restore();

  // ---- Arms helper
  const drawArm = (sx0, sy0, hx, hy) => {
    g.strokeStyle = OUT;
    g.lineWidth = 19;
    g.beginPath();
    g.moveTo(sx0, sy0);
    g.lineTo(hx, hy);
    g.stroke();
    g.strokeStyle = '#059669';
    g.lineWidth = 14;
    g.beginPath();
    g.moveTo(sx0, sy0);
    g.lineTo(hx, hy);
    g.stroke();
    g.fillStyle = '#fef3c7';
    g.beginPath();
    g.arc(lerp(sx0, hx, 0.88), lerp(sy0, hy, 0.88), 9, 0, TAU);
    g.fill();
    g.fillStyle = '#dc2626';
    g.strokeStyle = '#7f1d1d';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(hx, hy, 10.5, 0, TAU);
    g.fill();
    g.stroke();
  };

  const swing = amp ? Math.sin(ph) * (run ? 0.95 : 0.55) : Math.sin(t * 2.2) * 0.06;
  const defaultHand = (side, a) => {
    const sh = side > 0 ? [24, -100 - bob] : [-24, -100 - bob];
    const ang = side > 0 ? a : Math.PI - a;
    return { sh, hx: sh[0] + Math.cos(ang) * 46, hy: sh[1] + Math.sin(ang) * 46 };
  };

  // back arm
  {
    let a = 1.2 + swing * -1;
    a = lerp(a, -0.9, th.armsUp);
    const d = defaultHand(-1, a);
    drawArm(d.sh[0], d.sh[1], d.hx, d.hy);
  }

  // ---- Legs
  for (const [lx, dir] of [[-11, 1], [11, -1]]) {
    const sw = Math.sin(ph) * amp * dir;
    const lf = Math.max(0, Math.cos(ph) * dir) * lift;
    const fx = lx + sw;
    const fy = -9 - lf - (tip ? 5 : 0);
    g.strokeStyle = OUT;
    g.lineWidth = 21;
    g.beginPath();
    g.moveTo(lx, -52 - bob);
    g.lineTo(fx, fy - 8);
    g.stroke();
    g.strokeStyle = '#334155';
    g.lineWidth = 16;
    g.beginPath();
    g.moveTo(lx, -52 - bob);
    g.lineTo(fx, fy - 8);
    g.stroke();
    g.save();
    g.translate(fx, fy);
    g.rotate(tip ? -0.45 : run && lf > 4 ? -0.3 : 0);
    g.fillStyle = '#b45309';
    g.strokeStyle = '#431407';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(5, 0, 20, 11, 0, 0, TAU);
    g.fill();
    g.stroke();
    g.fillStyle = '#fef3c7';
    g.beginPath();
    g.ellipse(-4, -9, 12, 5.5, 0, 0, TAU);
    g.fill();
    g.fillStyle = '#fbbf24';
    g.beginPath();
    g.arc(22, -2, 4, 0, TAU);
    g.fill();
    g.restore();
  }

  // ---- Torso
  g.save();
  g.translate(0, -bob);
  const tg = g.createLinearGradient(-38, -110, 38, -42);
  tg.addColorStop(0, '#34d399');
  tg.addColorStop(0.5, '#059669');
  tg.addColorStop(1, '#064e3b');
  g.fillStyle = tg;
  g.beginPath();
  g.ellipse(0, -80, 38, 44, 0, 0, TAU);
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = 'rgba(2, 44, 34, 0.26)';
  for (let y = -122; y < -34; y += 13) g.fillRect(-42, y, 84, 5);
  g.fillStyle = 'rgba(255,255,255,0.12)';
  g.beginPath();
  g.ellipse(-14, -96, 12, 20, -0.4, 0, TAU);
  g.fill();
  if (th.soot > 0.05) {
    g.fillStyle = `rgba(15, 23, 42, ${0.42 * th.soot})`;
    g.beginPath();
    g.ellipse(10, -76, 16, 12, 0.2, 0, TAU);
    g.fill();
    g.beginPath();
    g.ellipse(-14, -56, 12, 9, -0.3, 0, TAU);
    g.fill();
  }
  g.restore();
  g.strokeStyle = OUT;
  g.lineWidth = 3.4;
  g.beginPath();
  g.ellipse(0, -80, 38, 44, 0, 0, TAU);
  g.stroke();
  // belt
  g.fillStyle = '#78350f';
  rr(g, -35, -66, 70, 12, 5);
  g.fill();
  g.strokeStyle = OUT;
  g.lineWidth = 2.5;
  g.stroke();
  g.fillStyle = '#fbbf24';
  rr(g, -7, -68, 15, 16, 3);
  g.fill();
  g.stroke();
  // scarf
  g.fillStyle = '#ef4444';
  g.strokeStyle = OUT;
  g.lineWidth = 3;
  g.beginPath();
  g.ellipse(0, -116, 27, 11, 0, 0, TAU);
  g.fill();
  g.stroke();
  const tailSway = Math.sin(t * 5 + ph) * 3 + (amp ? Math.sin(ph) * 6 : 0);
  g.beginPath();
  g.moveTo(10, -112);
  g.quadraticCurveTo(26 + tailSway, -92, 22 + tailSway, -70);
  g.lineTo(10 + tailSway, -72);
  g.quadraticCurveTo(14, -92, 2, -108);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();

  // front arm (with reach or flashlight)
  let flashHandLocal = null;
  {
    let a = 1.15 + swing;
    a = lerp(a, -1.0, th.armsUp);
    const d = defaultHand(1, a);
    let hx = d.hx;
    let hy = d.hy;
    const aimBlend = Math.max(th.reach, th.flashlight * 0.9);
    if (aimBlend > 0.01) {
      const tx = th.reach > th.flashlight ? th.reachTx : th.flashTx;
      const ty = th.reach > th.flashlight ? th.reachTy : th.flashTy;
      const lx = ((tx - th.x) * th.face) / (U * th.sx);
      const ly = (ty - th.y) / (U * th.sy);
      const dx = lx - d.sh[0];
      const dy = ly - d.sh[1];
      const dist = Math.hypot(dx, dy) || 1;
      const len = Math.min(58, dist);
      const rx = d.sh[0] + (dx / dist) * len;
      const ry = d.sh[1] + (dy / dist) * len;
      hx = lerp(hx, rx, aimBlend);
      hy = lerp(hy, ry, aimBlend);
    }
    drawArm(d.sh[0], d.sh[1], hx, hy);
    if (th.flashlight > 0.08) {
      const ang = Math.atan2(
        (th.flashTy - th.y) / (U * th.sy) - hy,
        ((th.flashTx - th.x) * th.face) / (U * th.sx) - hx
      );
      g.save();
      g.translate(hx, hy);
      g.rotate(ang);
      g.fillStyle = '#334155';
      g.strokeStyle = OUT;
      g.lineWidth = 2.5;
      rr(g, -4, -7, 24, 14, 4);
      g.fill();
      g.stroke();
      g.fillStyle = '#fde047';
      g.fillRect(16, -6, 6, 12);
      g.restore();
      flashHandLocal = { hx: hx + Math.cos(ang) * 20, hy: hy + Math.sin(ang) * 20 };
    }
  }

  // ---- Head
  g.save();
  g.translate(3, -134 - bob);
  g.rotate(th.tilt);
  // ears
  g.fillStyle = '#fdba74';
  g.strokeStyle = OUT;
  g.lineWidth = 3;
  for (const ex of [-33, 35]) {
    g.beginPath();
    g.arc(ex, 6, 8, 0, TAU);
    g.fill();
    g.stroke();
  }
  // face
  const fg = g.createRadialGradient(-10, -12, 6, 0, 0, 40);
  fg.addColorStop(0, '#ffe8cf');
  fg.addColorStop(1, '#f9b98a');
  g.fillStyle = fg;
  g.beginPath();
  g.arc(0, 0, 34, 0, TAU);
  g.fill();
  g.stroke();
  // cheeks
  g.fillStyle = 'rgba(244, 114, 182, 0.5)';
  g.beginPath();
  g.ellipse(-22, 15, 8, 5, 0, 0, TAU);
  g.fill();
  g.beginPath();
  g.ellipse(27, 15, 8, 5, 0, 0, TAU);
  g.fill();
  if (th.sick > 0.05) {
    g.fillStyle = `rgba(74, 222, 128, ${0.55 * th.sick})`;
    g.beginPath();
    g.arc(0, 8, 29, 0, Math.PI);
    g.fill();
  }
  // soot smudges on face
  if (th.soot > 0.05) {
    g.fillStyle = `rgba(30, 27, 24, ${0.72 * th.soot})`;
    g.beginPath();
    g.ellipse(-18, 16, 11, 7, -0.3, 0, TAU);
    g.fill();
    g.beginPath();
    g.ellipse(22, 18, 9, 6, 0.25, 0, TAU);
    g.fill();
    g.beginPath();
    g.ellipse(4, 29, 8, 4.5, 0, 0, TAU);
    g.fill();
  }
  // mask
  g.fillStyle = '#111827';
  g.strokeStyle = '#000000';
  g.lineWidth = 2.5;
  rr(g, -36, -19, 74, 26, 12);
  g.fill();
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.16)';
  rr(g, -32, -17, 66, 7, 3);
  g.fill();
  // eyes + natural blink
  const surprise = clamp(th.alert, 0, 1);
  const eyeRy = 11 * (1 + 0.2 * surprise);
  const blink = th.alert < 0.1 && th.squint < 0.2 && t % 3.8 > 3.68 ? 1 : 0;
  const lid = Math.max(th.squint, blink);
  for (const ex of [-14, 16]) {
    const ey = -7;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.ellipse(ex, ey, 10.5, eyeRy, 0, 0, TAU);
    g.fill();
    g.save();
    g.beginPath();
    g.ellipse(ex, ey, 10.5, eyeRy, 0, 0, TAU);
    g.clip();
    const pr = 5.6 - surprise * 1.8;
    g.fillStyle = '#1e3a8a';
    g.beginPath();
    g.arc(ex + th.look * 4.6, ey + th.lookY * 3, pr, 0, TAU);
    g.fill();
    g.fillStyle = '#020617';
    g.beginPath();
    g.arc(ex + th.look * 4.6, ey + th.lookY * 3, pr * 0.55, 0, TAU);
    g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(ex + th.look * 4.6 - 1.8, ey + th.lookY * 3 - 2, 1.9, 0, TAU);
    g.fill();
    if (lid > 0.01 && th.starEyes <= 0.05) {
      g.fillStyle = '#111827';
      g.fillRect(ex - 13, ey - 14, 26, blink ? 28 : 6 + lid * 14);
    }
    if (th.starEyes > 0.05) {
      g.save();
      g.globalAlpha = clamp(th.starEyes, 0, 1);
      const sScale = 0.9 + 0.18 * Math.sin(t * 10);
      drawStarShape(g, ex, ey, 5, 10.5 * sScale, 4.8 * sScale, t * 2.5);
      g.fillStyle = '#fde047';
      g.fill();
      g.strokeStyle = '#b45309';
      g.lineWidth = 1.6;
      g.stroke();
      g.restore();
    }
    g.restore();
  }
  // brows
  g.strokeStyle = '#3b2412';
  g.lineWidth = 3.4;
  const browLift = surprise * 6;
  g.beginPath();
  g.moveTo(-26, -24 - browLift + th.squint * 3);
  g.lineTo(-4, -22 - browLift - th.squint * 3);
  g.moveTo(8, -22 - browLift - th.squint * 3);
  g.lineTo(30, -24 - browLift + th.squint * 3);
  g.stroke();
  // nose
  g.fillStyle = '#fb7185';
  g.strokeStyle = '#9f1239';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(3, 11, 6.5, 0, TAU);
  g.fill();
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.6)';
  g.beginPath();
  g.arc(1, 9, 2, 0, TAU);
  g.fill();
  // mouth
  g.strokeStyle = '#7f1d1d';
  g.fillStyle = '#7f1d1d';
  g.lineWidth = 3;
  if (th.mouth === 'o') {
    g.beginPath();
    g.ellipse(3, 25, 6, 8, 0, 0, TAU);
    g.fill();
  } else if (th.mouth === 'grin') {
    g.beginPath();
    g.moveTo(-12, 19);
    g.quadraticCurveTo(3, 40, 18, 19);
    g.closePath();
    g.fill();
    g.fillStyle = '#ffffff';
    g.fillRect(-7, 20, 20, 4.5);
  } else {
    g.beginPath();
    g.moveTo(-9, 22);
    g.quadraticCurveTo(3, 31, 15, 19);
    g.stroke();
    g.beginPath();
    g.moveTo(15, 19);
    g.lineTo(18, 16);
    g.stroke();
  }

  // hat
  const lag = th.hatLag;
  const tipX = 28 + lag;
  const tipY = -100;
  const hg = g.createLinearGradient(-40, -96, 44, -16);
  hg.addColorStop(0, '#10b981');
  hg.addColorStop(1, '#065f46');
  g.fillStyle = hg;
  g.strokeStyle = OUT;
  g.lineWidth = 3.4;
  g.beginPath();
  g.moveTo(-38, -16);
  g.quadraticCurveTo(-42, -78, tipX, tipY);
  g.quadraticCurveTo(52 + lag * 0.3, -62, 40, -16);
  g.closePath();
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = '#dc2626';
  g.fillRect(-60, -58, 140, 10);
  g.fillStyle = 'rgba(255,255,255,0.14)';
  g.beginPath();
  g.ellipse(-14, -56, 8, 28, -0.2, 0, TAU);
  g.fill();
  g.restore();
  g.beginPath();
  g.moveTo(-38, -16);
  g.quadraticCurveTo(-42, -78, tipX, tipY);
  g.quadraticCurveTo(52 + lag * 0.3, -62, 40, -16);
  g.stroke();
  // fur trim
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#cbd5e1';
  g.lineWidth = 2.5;
  rr(g, -44, -28, 90, 20, 10);
  g.fill();
  g.stroke();
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.arc(-36 + i * 15, -8, 7, 0, TAU);
    g.fill();
  }
  if (th.soot > 0.05) {
    g.fillStyle = `rgba(30, 27, 24, ${0.45 * th.soot})`;
    g.beginPath();
    g.ellipse(-10, -18, 16, 6, 0.1, 0, TAU);
    g.fill();
    g.beginPath();
    g.ellipse(22, -16, 12, 5, -0.2, 0, TAU);
    g.fill();
  }
  // pompom
  const px = tipX + 12 + lag * 0.4;
  const py = tipY + 12;
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#cbd5e1';
  for (const [dx, dy, r] of [[0, 0, 12], [-8, 5, 8], [8, 6, 8], [0, -8, 8]]) {
    g.beginPath();
    g.arc(px + dx, py + dy, r, 0, TAU);
    g.fill();
  }
  g.restore();

  g.restore();

  // ---- Flashlight cone (world coords, additive warm spotlight onto target)
  if (th.flashlight > 0.08 && flashHandLocal) {
    const wx = th.x + flashHandLocal.hx * th.face * th.sx * U;
    const wy = th.y + flashHandLocal.hy * th.sy * U;
    const dx = th.flashTx - wx;
    const dy = th.flashTy - wy;
    const dist = Math.max(40, Math.hypot(dx, dy));
    const ux = dx / dist;
    const uy = dy / dist;
    const px = -uy;
    const py = ux;
    const coneW = 68;
    g.save();
    g.globalCompositeOperation = 'lighter';
    const cg = g.createLinearGradient(wx, wy, th.flashTx, th.flashTy);
    cg.addColorStop(0, `rgba(254, 240, 138, ${0.55 * th.flashlight})`);
    cg.addColorStop(1, `rgba(254, 240, 138, ${0.08 * th.flashlight})`);
    g.fillStyle = cg;
    g.beginPath();
    g.moveTo(wx, wy);
    g.lineTo(th.flashTx + px * coneW, th.flashTy + py * coneW);
    g.lineTo(th.flashTx - px * coneW, th.flashTy - py * coneW);
    g.closePath();
    g.fill();
    g.restore();
  }
}

function drawSpeechBubble(g, th, camX) {
  if (!th.visible || !th.speech) return;
  const vx = th.x - camX;
  if (vx < -140 || vx > W + 140) return;
  g.save();
  g.font = '900 20px "Be Vietnam Pro", sans-serif';
  const tw = g.measureText(th.speech).width;
  const bw = tw + 34;
  const bh = 42;
  const bx = clamp(vx - bw / 2, 16, W - bw - 16);
  const by = clamp(th.y - 246 * U * th.sy, 22, H - 140);
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#0f172a';
  g.lineWidth = 3;
  rr(g, bx, by, bw, bh, 16);
  g.fill();
  g.stroke();
  // pointer triangle
  const tx = clamp(vx, bx + 20, bx + bw - 20);
  g.beginPath();
  g.moveTo(tx - 8, by + bh - 2);
  g.lineTo(tx, by + bh + 12);
  g.lineTo(tx + 8, by + bh - 2);
  g.closePath();
  g.fillStyle = '#ffffff';
  g.fill();
  g.strokeStyle = '#0f172a';
  g.beginPath();
  g.moveTo(tx - 8, by + bh);
  g.lineTo(tx, by + bh + 12);
  g.lineTo(tx + 8, by + bh);
  g.stroke();
  g.fillStyle = '#b91c1c';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(th.speech, bx + bw / 2, by + bh / 2 + 1);
  g.restore();
}

// ---------------------------------------------------------------- MAIN
export function mountChimneyThiefShow(sub, helpers) {
  const { getAll, pickStudent, getRemainingCount, soundOn, setSoundOn, onReveal } = helpers;

  sub.innerHTML = `
    <div class="thief-wrap" id="th-wrap">
      <canvas id="th-cv"></canvas>
      <div class="thief-ui">
        <button class="thief-mini" id="th-peek" type="button">👀 Phòng tất</button>
        <button class="thief-mini" id="th-skip" type="button" style="display:none;">⏭ Bỏ qua</button>
        <button class="thief-mini" id="th-snd" type="button">🔊</button>
        <button class="thief-mini" id="th-fs" type="button">⛶ Toàn màn hình</button>
      </div>
      <button class="thief-go" id="th-go" type="button">🕵️ Bắt Đầu Canh Trộm Noel!</button>
    </div>
    <div class="lab-sub" style="margin-top:8px;">Mẹo: bấm <strong>👀 Phòng tất</strong> để cả lớp xem hết tất/quà của mọi bạn trước khi gọi, bấm <strong>⛶ Toàn màn hình</strong> rồi nhấn <strong>Space</strong> để bắt đầu!</div>
  `;

  const wrap = sub.querySelector('#th-wrap');
  const cv = sub.querySelector('#th-cv');
  const goBtn = sub.querySelector('#th-go');
  const peekBtn = sub.querySelector('#th-peek');
  const fsBtn = sub.querySelector('#th-fs');
  const sndBtn = sub.querySelector('#th-snd');
  const skipBtn = sub.querySelector('#th-skip');
  const g = cv.getContext('2d');

  const staticR1 = document.createElement('canvas');
  const sg1 = staticR1.getContext('2d');
  const staticR2 = document.createElement('canvas');
  const sg2 = staticR2.getContext('2d');

  let localMuted = false;
  const isMuted = () => (setSoundOn ? !soundOn() : localMuted);
  const syncSndBtn = () => {
    sndBtn.textContent = isMuted() ? '🔇' : '🔊';
  };
  const sfx = (fn) => {
    if (!isMuted()) fn();
  };
  syncSndBtn();

  // ------- state
  let phase = 'idle'; // idle | show | reveal
  let items = [];
  let garlandRows = [{ y: 240, sag: 22 }];
  let totalCount = 0;
  let winner = null;
  let th = newThief();
  let seq = [];
  let seqIdx = 0;
  let seqT = 0;
  let target = null;
  let mag = { alpha: 0, xray: 0, item: null };
  let gagDeck = [];
  function nextEscapeGag() {
    if (!gagDeck.length) gagDeck = shuffle(ESCAPE_GAGS);
    return gagDeck.pop();
  }
  let camX = 0;
  let camTarget = 0;
  let shake = 0;
  let doorOpen = 0;
  let rv = 0;
  let fade = 0;
  let t = 0;
  let raf = null;
  let lastTs = 0;
  let lastStep = 0;
  let scale = 1;
  let noRoster = false;

  const smoke = [];
  const worldSparks = [];
  const sparks = [];
  const confetti = [];
  let burstTimer = 0;
  let puffTimer = 0;

  const winSnow = Array.from({ length: 46 }, () => ({ x: rand(0, 152), y: rand(0, 192), r: rand(1, 2.6), v: rand(14, 34) }));
  const r2Bulbs = [];
  for (let i = 0; i < 30; i++) {
    const k = i % 3;
    const tierTop = [320, 370, 440][k];
    const tierBot = [405, 495, 608][k];
    const half = [44, 62, 78][k];
    const y = lerp(tierTop + 18, tierBot - 10, ((i * 7) % 10) / 10);
    const w = ((y - tierTop) / (tierBot - tierTop)) * half;
    r2Bulbs.push({ x: 1215 + (((i * 37) % 100) / 100 - 0.5) * 2 * w * 0.85, y, c: ['#ef4444', '#fde047', '#38bdf8', '#f472b6', '#4ade80'][i % 5], ph: i * 0.65 });
  }

  function rebuildItems() {
    const all = (getAll() || []).filter(Boolean);
    totalCount = all.length;
    noRoster = totalCount === 0;
    const built = buildRoom2Items(all);
    items = built.items;
    garlandRows = built.garlandRows;
    if (staticR2.width > 0) {
      sg2.setTransform(scale, 0, 0, scale, 0, 0);
      drawStaticR2(sg2);
    }
  }

  // ------- helpers
  function puff(x, y, n, col = 'rgba(214,211,209,', big = 1) {
    for (let i = 0; i < n; i++) {
      smoke.push({ x: x + rand(-14, 14), y: y + rand(-6, 6), vx: rand(-28, 28), vy: rand(-42, -10), r: rand(9, 20) * big, life: 0, max: rand(0.65, 1.25), col });
    }
  }
  function burstWorld(x, y, n = 22, cols = ['#f97316', '#fde047', '#ef4444', '#ffffff']) {
    for (let i = 0; i < n; i++) {
      const a = rand(-Math.PI, 0);
      const sp = rand(90, 290);
      worldSparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, life: 0, max: rand(0.55, 1.05), c: cols[i % cols.length] });
    }
  }
  function burst(x, y) {
    const cols = ['#fde047', '#f87171', '#60a5fa', '#4ade80', '#f472b6', '#ffffff'];
    const c1 = cols[Math.floor(Math.random() * cols.length)];
    const c2 = cols[Math.floor(Math.random() * cols.length)];
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * TAU;
      const sp = rand(120, 330);
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: rand(0.9, 1.5), c: i % 2 ? c1 : c2 });
    }
  }
  function spawnConfetti(n) {
    const cols = ['#ef4444', '#fde047', '#22c55e', '#38bdf8', '#f472b6', '#ffffff', '#f97316'];
    for (let i = 0; i < n; i++) {
      confetti.push({ x: rand(0, W), y: rand(-60, -4), vx: rand(-40, 40), vy: rand(90, 220), rot: rand(0, TAU), vr: rand(-6, 6), w: rand(7, 14), h: rand(4, 8), c: cols[Math.floor(Math.random() * cols.length)] });
    }
  }
  const stepSfx = () => sfx(() => tone(300 + (Math.floor(th.walk / Math.PI) % 2) * 70, 0.07, { type: 'triangle', vol: 0.11 }));
  const sfxWhoosh = () => sfx(() => tone(900, 0.4, { type: 'sawtooth', vol: 0.045, slideTo: 140 }));
  const sfxSlideDown = () => sfx(() => tone(640, 0.42, { type: 'triangle', vol: 0.14, slideTo: 110 }));
  const sfxThud = () => sfx(() => tone(120, 0.22, { vol: 0.25, slideTo: 42 }));
  const sfxSizzle = () => sfx(() => {
    tone(180, 0.24, { type: 'sawtooth', vol: 0.09, slideTo: 60 });
    tone(720, 0.18, { type: 'triangle', vol: 0.12, delay: 0.05, slideTo: 1200 });
  });
  const sfxYelp = () => sfx(() => tone(420, 0.14, { type: 'triangle', vol: 0.15, slideTo: 920 }));
  const sfxGasp = () => sfx(() => { tone(880, 0.1, { type: 'triangle', vol: 0.16 }); tone(1245, 0.14, { type: 'triangle', vol: 0.14, delay: 0.08 }); });
  const sfxBoing = () => sfx(() => tone(260, 0.32, { type: 'square', vol: 0.06, slideTo: 760 }));
  const sfxPop = () => sfx(() => tone(520, 0.12, { type: 'sine', vol: 0.2, slideTo: 1100 }));
  const sfxXrayScan = () => sfx(() => tone(480, 0.18, { type: 'sine', vol: 0.11, slideTo: 1120 }));
  const sfxJackpot = () => sfx(() => {
    [[523.25, 0], [659.25, 0.08], [783.99, 0.16], [1046.5, 0.24]].forEach(([f, dl]) =>
      tone(f, 0.2, { type: 'triangle', vol: 0.16, delay: dl })
    );
  });
  const sfxFunnyReject = (id) =>
    sfx(() => {
      if (id === 'alarm') {
        for (let i = 0; i < 4; i++) tone(1180, 0.05, { type: 'square', vol: 0.08, delay: i * 0.07 });
      } else if (id === 'bees') {
        tone(175, 0.28, { type: 'sawtooth', vol: 0.08, slideTo: 230 });
      } else if (id === 'weight') {
        tone(110, 0.28, { type: 'triangle', vol: 0.22, slideTo: 48 });
      } else {
        tone(380, 0.24, { type: 'triangle', vol: 0.14, slideTo: 150 });
      }
    });
  const sfxJingle = () => sfx(() => {
    [[659.25, 0.14, 0], [659.25, 0.14, 0.15], [659.25, 0.28, 0.3], [659.25, 0.14, 0.62], [659.25, 0.14, 0.77], [659.25, 0.28, 0.92], [659.25, 0.14, 1.24], [783.99, 0.14, 1.39], [523.25, 0.2, 1.54], [587.33, 0.14, 1.72], [659.25, 0.5, 1.9]].forEach(([f, d, dl]) => tone(f, d, { vol: 0.2, delay: dl }));
  });

  // ------- static backgrounds (Room 1 & Room 2)
  function drawRoomShell(c) {
    c.clearRect(0, 0, W, H);
    let gr = c.createLinearGradient(0, 0, 0, 560);
    gr.addColorStop(0, '#2b1740');
    gr.addColorStop(1, '#7a3347');
    c.fillStyle = gr;
    c.fillRect(0, 0, W, 560);
    c.fillStyle = 'rgba(255,255,255,0.035)';
    for (let x = 0; x < W; x += 64) c.fillRect(x, 0, 32, 560);
    // wainscot
    c.fillStyle = '#4a1f2a';
    c.fillRect(0, 500, W, 62);
    c.fillStyle = '#7c3a47';
    c.fillRect(0, 498, W, 6);
    c.fillStyle = 'rgba(0,0,0,0.2)';
    for (let x = 20; x < W; x += 140) {
      rr(c, x, 512, 110, 38, 6);
      c.fill();
    }
    // floor
    gr = c.createLinearGradient(0, 562, 0, H);
    gr.addColorStop(0, '#9a6238');
    gr.addColorStop(1, '#5a3520');
    c.fillStyle = gr;
    c.fillRect(0, 562, W, H - 562);
    for (let y = 562, i = 0; y < H; y += 24, i++) {
      c.fillStyle = i % 2 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.05)';
      c.fillRect(0, y, W, 24);
      c.strokeStyle = 'rgba(0,0,0,0.28)';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(W, y);
      c.stroke();
      for (let x = (i % 2) * 90; x < W; x += 180) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x, y + 24);
        c.stroke();
      }
    }
  }

  function drawStaticR1(c) {
    drawRoomShell(c);

    // plush oval rug
    c.fillStyle = '#9f1239';
    c.beginPath();
    c.ellipse(640, 668, 360, 46, 0, 0, TAU);
    c.fill();
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 4;
    c.beginPath();
    c.ellipse(640, 668, 345, 40, 0, 0, TAU);
    c.stroke();
    c.strokeStyle = 'rgba(253,230,138,0.5)';
    c.lineWidth = 2;
    c.beginPath();
    c.ellipse(640, 668, 308, 33, 0, 0, TAU);
    c.stroke();

    // window + curtains
    c.fillStyle = '#6b3b22';
    rr(c, 70, 118, 188, 236, 10);
    c.fill();
    let gr = c.createLinearGradient(0, 134, 0, 326);
    gr.addColorStop(0, '#0b1430');
    gr.addColorStop(1, '#1e3a8a');
    c.fillStyle = gr;
    c.fillRect(84, 134, 152, 192);
    c.fillStyle = '#fef9c3';
    for (let i = 0; i < 16; i++) {
      c.beginPath();
      c.arc(90 + ((i * 53) % 140), 140 + ((i * 37) % 100), 1.3, 0, TAU);
      c.fill();
    }
    c.fillStyle = '#fef08a';
    c.beginPath();
    c.arc(200, 168, 17, 0, TAU);
    c.fill();
    c.fillStyle = '#12224d';
    c.beginPath();
    c.arc(207, 164, 14, 0, TAU);
    c.fill();
    c.fillStyle = '#6b3b22';
    c.fillRect(156, 134, 8, 192);
    c.fillRect(84, 226, 152, 8);
    c.fillStyle = '#f1f5f9';
    rr(c, 62, 350, 204, 14, 6);
    c.fill();
    for (const [cx, dir] of [[62, 1], [266, -1]]) {
      const cg = c.createLinearGradient(cx, 0, cx + dir * 54, 0);
      cg.addColorStop(0, '#b91c1c');
      cg.addColorStop(1, '#7f1d1d');
      c.fillStyle = cg;
      c.beginPath();
      c.moveTo(cx, 108);
      c.lineTo(cx + dir * 56, 108);
      c.quadraticCurveTo(cx + dir * 30, 240, cx + dir * 50, 372);
      c.lineTo(cx, 372);
      c.closePath();
      c.fill();
      c.fillStyle = '#fbbf24';
      c.beginPath();
      c.arc(cx + dir * 34, 250, 7, 0, TAU);
      c.fill();
    }
    c.fillStyle = '#fbbf24';
    c.fillRect(54, 100, 224, 9);

    // cozy framed picture on left wall
    c.fillStyle = '#78350f';
    rr(c, 326, 165, 118, 92, 8);
    c.fill();
    c.fillStyle = '#1e293b';
    rr(c, 336, 175, 98, 72, 4);
    c.fill();
    c.fillStyle = '#fde047';
    c.beginPath();
    c.arc(385, 210, 18, 0, TAU);
    c.fill();
    c.fillStyle = '#15803d';
    c.beginPath();
    c.moveTo(350, 246);
    c.lineTo(385, 196);
    c.lineTo(420, 246);
    c.closePath();
    c.fill();

    // full-height chimney breast (no upper hatch — thief drops straight down the flue into firebox!)
    gr = c.createLinearGradient(490, 0, 790, 0);
    gr.addColorStop(0, '#7f2f26');
    gr.addColorStop(0.5, '#9a3b2e');
    gr.addColorStop(1, '#6b2820');
    c.fillStyle = gr;
    c.fillRect(490, 0, 300, 556);
    c.strokeStyle = 'rgba(0,0,0,0.28)';
    c.lineWidth = 2;
    for (let y = 0, r = 0; y < 556; y += 26, r++) {
      c.beginPath();
      c.moveTo(490, y);
      c.lineTo(790, y);
      c.stroke();
      for (let x = 490 + (r % 2) * 35; x < 790; x += 70) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x, y + 26);
        c.stroke();
      }
    }
    // decorative Christmas wreath above mantel
    c.strokeStyle = '#15803d';
    c.lineWidth = 20;
    c.beginPath();
    c.arc(640, 185, 58, 0, TAU);
    c.stroke();
    c.strokeStyle = '#22c55e';
    c.lineWidth = 8;
    c.beginPath();
    c.arc(640, 185, 58, 0, TAU);
    c.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      c.fillStyle = i % 2 ? '#ef4444' : '#fde047';
      c.beginPath();
      c.arc(640 + Math.cos(a) * 58, 185 + Math.sin(a) * 58, 6, 0, TAU);
      c.fill();
    }
    c.fillStyle = '#dc2626';
    rr(c, 622, 232, 36, 20, 6);
    c.fill();

    // large arched firebox
    c.fillStyle = '#09070d';
    c.beginPath();
    c.moveTo(560, 556);
    c.lineTo(560, 448);
    c.quadraticCurveTo(560, 392, 640, 392);
    c.quadraticCurveTo(720, 392, 720, 448);
    c.lineTo(720, 556);
    c.closePath();
    c.fill();
    c.strokeStyle = '#d6d3d1';
    c.lineWidth = 12;
    c.stroke();

    // hearth + mantel
    c.fillStyle = '#a8a29e';
    rr(c, 456, 552, 368, 22, 6);
    c.fill();
    gr = c.createLinearGradient(0, MANTEL_Y, 0, MANTEL_Y + 28);
    gr.addColorStop(0, '#a3622f');
    gr.addColorStop(1, '#6b3b1c');
    c.fillStyle = gr;
    rr(c, 464, MANTEL_Y, 352, 28, 6);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.18)';
    c.fillRect(468, MANTEL_Y + 2, 344, 4);
    for (let i = 0; i < 22; i++) {
      const x = 476 + i * 15.8;
      const y = MANTEL_Y + 26 + Math.sin((i / 21) * Math.PI) * 14;
      c.fillStyle = i % 2 ? '#15803d' : '#166534';
      c.beginPath();
      c.arc(x, y, 9, 0, TAU);
      c.fill();
      if (i % 4 === 1) {
        c.fillStyle = '#ef4444';
        c.beginPath();
        c.arc(x + 3, y + 4, 3.5, 0, TAU);
        c.fill();
      }
    }
    for (const cx of [504, 776]) {
      c.fillStyle = '#fef3c7';
      rr(c, cx - 8, MANTEL_Y - 42, 16, 42, 4);
      c.fill();
      c.strokeStyle = '#d6d3d1';
      c.lineWidth = 2;
      c.stroke();
    }

    // doorway frame on right side leading to Room 2
    c.fillStyle = '#451a03';
    rr(c, 983, 250, 224, 312, 18);
    c.fill();
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 3;
    c.stroke();
  }

  function drawStaticR2(c) {
    drawRoomShell(c);

    // left archway frame (entrance from Room 1)
    c.fillStyle = '#451a03';
    rr(c, 8, 250, 104, 312, 16);
    c.fill();
    c.fillStyle = '#1e1028';
    rr(c, 18, 260, 84, 302, 12);
    c.fill();
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 3;
    rr(c, 8, 250, 104, 312, 16);
    c.stroke();

    // floor runner rug across Room 2
    c.fillStyle = '#7f1d1d';
    rr(c, 130, 622, 1020, 56, 22);
    c.fill();
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 3;
    rr(c, 138, 628, 1004, 44, 18);
    c.stroke();

    // Christmas tree tucked at far right edge
    c.fillStyle = '#78350f';
    c.fillRect(1203, 598, 24, 40);
    const tiers = [[320, 405, 44], [370, 495, 62], [440, 608, 78]];
    for (const [top, bot, half] of tiers) {
      const tg = c.createLinearGradient(1215 - half, top, 1215 + half, bot);
      tg.addColorStop(0, '#22c55e');
      tg.addColorStop(1, '#14532d');
      c.fillStyle = tg;
      c.strokeStyle = '#052e16';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(1215, top);
      c.lineTo(1215 - half, bot);
      c.quadraticCurveTo(1215, bot + 12, 1215 + half, bot);
      c.closePath();
      c.fill();
      c.stroke();
    }

    // Stocking garland ropes (1..3 rows dynamically matched to class size)
    for (const row of garlandRows) {
      c.strokeStyle = '#14532d';
      c.lineWidth = 8;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(105, row.y);
      c.quadraticCurveTo(638, row.y + row.sag * 2, 1170, row.y);
      c.stroke();
      c.strokeStyle = '#22c55e';
      c.lineWidth = 3.5;
      c.beginPath();
      c.moveTo(105, row.y);
      c.quadraticCurveTo(638, row.y + row.sag * 2, 1170, row.y);
      c.stroke();
    }

    // Top banner plaque in Room 2
    c.fillStyle = 'rgba(15, 23, 42, 0.72)';
    rr(c, 420, 14, 440, 42, 21);
    c.fill();
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 2.5;
    c.stroke();
    c.fillStyle = '#fef08a';
    c.font = '900 20px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(`🧦 PHÒNG TREO TẤT LỚP (${totalCount} BẠN)`, 640, 36);
  }

  function resize() {
    const ww = wrap.clientWidth || 640;
    const wh = wrap.clientHeight || (ww * 9) / 16;
    let cw = ww;
    let ch = (ww * 9) / 16;
    if (ch > wh && wrap.clientHeight) {
      ch = wh;
      cw = (wh * 16) / 9;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.style.width = `${Math.floor(cw)}px`;
    cv.style.height = `${Math.floor(ch)}px`;
    cv.width = Math.max(320, Math.floor(cw * dpr));
    cv.height = Math.max(180, Math.floor(ch * dpr));
    staticR1.width = cv.width;
    staticR1.height = cv.height;
    staticR2.width = cv.width;
    staticR2.height = cv.height;
    scale = cv.width / W;
    sg1.setTransform(scale, 0, 0, scale, 0, 0);
    drawStaticR1(sg1);
    sg2.setTransform(scale, 0, 0, scale, 0, 0);
    drawStaticR2(sg2);
  }

  rebuildItems();

  // ------- dynamic scene details
  function drawFireR1(c) {
    const by = 548;
    c.fillStyle = '#4a2a14';
    c.strokeStyle = '#1c0f06';
    c.lineWidth = 3;
    for (const [lx, ang] of [[592, -0.12], [652, 0.1]]) {
      c.save();
      c.translate(lx, by - 6);
      c.rotate(ang);
      rr(c, 0, -10, 86, 20, 9);
      c.fill();
      c.stroke();
      c.restore();
    }
    for (let i = 0; i < 8; i++) {
      const fx = 582 + i * 16.5;
      const h = 76 + Math.sin(t * 7 + i * 1.7) * 18 + (i % 3) * 14 - Math.abs(i - 3.5) * 7;
      const sway = Math.sin(t * 5 + i) * 7;
      for (const [col, k] of [['#f97316', 1], ['#fbbf24', 0.72], ['#fef08a', 0.42]]) {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(fx - 13 * k, by - 6);
        c.quadraticCurveTo(fx - 16 * k, by - h * 0.5 * k, fx + sway * k, by - h * k);
        c.quadraticCurveTo(fx + 16 * k, by - h * 0.5 * k, fx + 13 * k, by - 6);
        c.closePath();
        c.fill();
      }
    }
    for (const cx of [504, 776]) {
      const fh = 15 + Math.sin(t * 9 + cx) * 3;
      c.fillStyle = '#fde047';
      c.beginPath();
      c.ellipse(cx, MANTEL_Y - 52, 5.5, fh * 0.7, 0, 0, TAU);
      c.fill();
      c.fillStyle = '#fb923c';
      c.beginPath();
      c.ellipse(cx, MANTEL_Y - 48, 3.2, fh * 0.4, 0, 0, TAU);
      c.fill();
    }
  }

  function drawWindowSnowR1(c, dt) {
    c.save();
    c.beginPath();
    c.rect(84, 134, 152, 192);
    c.clip();
    c.fillStyle = 'rgba(255,255,255,0.92)';
    for (const f of winSnow) {
      f.y += f.v * dt;
      f.x += Math.sin(t * 1.5 + f.y * 0.05) * 0.25;
      if (f.y > 192) {
        f.y = -4;
        f.x = rand(0, 152);
      }
      c.beginPath();
      c.arc(84 + f.x, 134 + f.y, f.r, 0, TAU);
      c.fill();
    }
    c.restore();
  }

  function drawDoorR1(c) {
    // warm golden spill inside the open doorway
    const gr = c.createLinearGradient(995, 260, 1195, 562);
    gr.addColorStop(0, '#fef08a');
    gr.addColorStop(1, '#f59e0b');
    c.fillStyle = gr;
    rr(c, 995, 262, 200, 300, 10);
    c.fill();

    // subtle silhouette preview inside open door
    if (doorOpen > 0.1) {
      c.fillStyle = 'rgba(127, 29, 29, 0.25)';
      c.fillRect(1020, 310, 150, 8);
    }

    // swinging wooden door panels
    const panelW = lerp(100, 14, easeInOut(doorOpen));
    for (const [x, w] of [[995, panelW], [1195 - panelW, panelW]]) {
      c.fillStyle = '#78350f';
      c.strokeStyle = '#451a03';
      c.lineWidth = 3;
      rr(c, x, 262, w, 300, 4);
      c.fill();
      c.stroke();
      if (w > 28) {
        c.strokeStyle = '#92400e';
        c.lineWidth = 2;
        rr(c, x + 8, 280, w - 16, 110, 4);
        c.stroke();
        rr(c, x + 8, 410, w - 16, 130, 4);
        c.stroke();
        c.fillStyle = '#fbbf24';
        c.beginPath();
        c.arc(x === 995 ? x + w - 12 : x + 12, 415, 5, 0, TAU);
        c.fill();
      }
    }

    // hanging wooden signboard above doorway
    c.fillStyle = '#78350f';
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 3;
    rr(c, 985, 198, 220, 46, 12);
    c.fill();
    c.stroke();
    c.fillStyle = '#fef08a';
    c.font = '900 17px "Be Vietnam Pro", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('🧦 PHÒNG ĐẦY TẤT →', 1095, 222);

    // count badge above signboard
    c.fillStyle = '#dc2626';
    c.strokeStyle = '#fde68a';
    c.lineWidth = 2.5;
    rr(c, 1040, 166, 110, 26, 13);
    c.fill();
    c.stroke();
    c.fillStyle = '#ffffff';
    c.font = '800 13px "Be Vietnam Pro", sans-serif';
    c.fillText(`${totalCount} học sinh`, 1095, 180);
  }

  function drawLightsR2(c) {
    // garland bulbs along each stocking row
    for (let r = 0; r < garlandRows.length; r++) {
      const row = garlandRows[r];
      for (let i = 0; i <= 18; i++) {
        const rx = lerp(120, 1155, i / 18);
        const ry = ropeSagY(rx, 105, 1170, row.y, row.sag);
        const a = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.1 + r * 2);
        c.fillStyle = ['#fde047', '#f87171', '#60a5fa', '#4ade80'][(i + r) % 4];
        c.globalAlpha = 0.24 * a;
        c.beginPath();
        c.arc(W + rx, ry + 5, 9, 0, TAU);
        c.fill();
        c.globalAlpha = 0.5 + 0.5 * a;
        c.beginPath();
        c.arc(W + rx, ry + 5, 4, 0, TAU);
        c.fill();
      }
    }
    // Christmas tree bulbs
    for (const b of r2Bulbs) {
      const a = 0.5 + 0.5 * Math.sin(t * 3.2 + b.ph);
      c.fillStyle = b.c;
      c.globalAlpha = 0.22 * a;
      c.beginPath();
      c.arc(W + b.x, b.y, 9, 0, TAU);
      c.fill();
      c.globalAlpha = 0.45 + 0.55 * a;
      c.beginPath();
      c.arc(W + b.x, b.y, 3.4, 0, TAU);
      c.fill();
    }
    c.globalAlpha = 1;
    // star on Room 2 tree
    c.fillStyle = '#fde047';
    c.strokeStyle = '#b45309';
    c.lineWidth = 2;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 6 : 15 + Math.sin(t * 4) * 1.4;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const x = W + 1215 + Math.cos(a) * r;
      const y = 314 + Math.sin(a) * r;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.closePath();
    c.fill();
    c.stroke();
  }

  function drawWorldFx(c, dt) {
    for (let i = smoke.length - 1; i >= 0; i--) {
      const p = smoke[i];
      p.life += dt;
      if (p.life >= p.max) {
        smoke.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 18 * dt;
      const a = (1 - p.life / p.max) * 0.58;
      c.fillStyle = `${p.col}${a.toFixed(3)})`;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, TAU);
      c.fill();
    }
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (let i = worldSparks.length - 1; i >= 0; i--) {
      const p = worldSparks[i];
      p.life += dt;
      if (p.life >= p.max) {
        worldSparks.splice(i, 1);
        continue;
      }
      p.vy += 260 * dt;
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      c.globalAlpha = 1 - p.life / p.max;
      c.fillStyle = p.c;
      c.beginPath();
      c.arc(p.x, p.y, 4, 0, TAU);
      c.fill();
    }
    c.restore();
    c.globalAlpha = 1;
  }

  function drawScreenFx(c, dt) {
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.life += dt;
      if (p.life >= p.max) {
        sparks.splice(i, 1);
        continue;
      }
      p.vy += 160 * dt;
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      c.globalAlpha = 1 - p.life / p.max;
      c.fillStyle = p.c;
      c.beginPath();
      c.arc(p.x, p.y, 3.4, 0, TAU);
      c.fill();
    }
    c.restore();
    c.globalAlpha = 1;
    for (let i = confetti.length - 1; i >= 0; i--) {
      const p = confetti[i];
      p.x += p.vx * dt + Math.sin(t * 2 + p.rot) * 0.6;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      if (p.y > H + 20) {
        confetti.splice(i, 1);
        continue;
      }
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rot);
      c.fillStyle = p.c;
      c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      c.restore();
    }
  }

  function drawMagnifier(c) {
    const it = mag.item;
    if (!it || mag.alpha <= 0.03) return;
    const itemCenterY = it.type === 'stock' ? it.y + 62 * it.baseScale : it.y - 42 * it.baseScale;
    const side = it.x > th.x ? 1 : -1;
    const vx = clamp(it.x - camX + side * 145, 165, W - 165);
    const nearThiefX = Math.abs(vx - (th.x - camX)) < 250;
    const vy = nearThiefX ? clamp(itemCenterY - 24, 140, 242) : clamp(itemCenterY - 16, 140, 330);
    const r = 90;
    const gag = it._gag || null;
    const xr = gag ? clamp(mag.xray, 0, 1) : 0;
    const isJackpot = gag && gag.id === 'treasure';

    c.save();
    c.globalAlpha = clamp(mag.alpha, 0, 1);
    c.translate(vx, vy);
    const pop = 0.8 + 0.2 * easeOut(clamp(mag.alpha, 0, 1));
    c.scale(pop, pop);

    // drop shadow + handle
    c.strokeStyle = '#451a03';
    c.lineWidth = 18;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(r * 0.66, r * 0.66);
    c.lineTo(r * 1.24, r * 1.24);
    c.stroke();
    c.strokeStyle = '#92400e';
    c.lineWidth = 11;
    c.stroke();

    // clipped circular zoom & X-Ray lens
    c.save();
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.clip();

    // normal zoomed item layer
    const bg = c.createRadialGradient(0, -16, 10, 0, 0, r);
    bg.addColorStop(0, '#3b1c4a');
    bg.addColorStop(1, '#120820');
    c.fillStyle = bg;
    c.fillRect(-r, -r, r * 2, r * 2);

    if (xr < 0.98) {
      c.save();
      c.globalAlpha = 1 - xr * 0.82;
      if (it.type === 'stock') {
        drawItem(c, { ...it, glow: 0.35 }, -6, -72, 1.15, 0, t, 15, it.tag);
      } else {
        drawItem(c, { ...it, glow: 0.35 }, 0, 52, 1.25, 0, t, 15, it.tag);
      }
      c.restore();
    }

    // X-Ray reveal layer inside the lens
    if (gag && xr > 0.02) {
      const scanY = lerp(-r, r, xr);
      c.save();
      c.beginPath();
      c.rect(-r, -r, r * 2, scanY + r);
      c.clip();

      const xbg = c.createRadialGradient(0, 0, 10, 0, 0, r);
      if (isJackpot) {
        xbg.addColorStop(0, '#451a03');
        xbg.addColorStop(1, '#1c0a00');
      } else {
        xbg.addColorStop(0, '#0f2942');
        xbg.addColorStop(1, '#04101d');
      }
      c.fillStyle = xbg;
      c.fillRect(-r, -r, r * 2, r * 2);

      // subtle X-ray grid lines
      c.strokeStyle = isJackpot ? 'rgba(253,224,71,0.14)' : 'rgba(56,189,248,0.15)';
      c.lineWidth = 1;
      for (let gxy = -r; gxy <= r; gxy += 22) {
        c.beginPath();
        c.moveTo(-r, gxy);
        c.lineTo(r, gxy);
        c.moveTo(gxy, -r);
        c.lineTo(gxy, r);
        c.stroke();
      }

      drawXrayGag(c, gag.id, t);
      c.restore();

      // glowing scanner laser beam while sweeping
      if (xr < 0.98) {
        c.strokeStyle = isJackpot ? '#fde047' : '#38bdf8';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(-r, scanY);
        c.lineTo(r, scanY);
        c.stroke();
      }
    }

    // glass reflection arc
    c.fillStyle = 'rgba(255,255,255,0.16)';
    c.beginPath();
    c.ellipse(-28, -38, 40, 15, -0.65, 0, TAU);
    c.fill();
    c.restore();

    // lens rim (cyan/gold glow during X-Ray)
    c.strokeStyle = xr > 0.3 ? (isJackpot ? '#fde047' : '#38bdf8') : '#fbbf24';
    c.lineWidth = 7;
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();
    c.strokeStyle = '#78350f';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(0, 0, r + 4, 0, TAU);
    c.stroke();

    // Top X-Ray Gag Badge above lens (once scanned)
    if (gag && xr > 0.25) {
      c.save();
      c.globalAlpha *= clamp((xr - 0.25) / 0.35, 0, 1);
      c.font = '900 17px "Be Vietnam Pro", sans-serif';
      const bw = Math.min(340, Math.max(170, c.measureText(gag.badge).width + 28));
      rr(c, -bw / 2, -r - 40, bw, 32, 16);
      c.fillStyle = isJackpot ? '#15803d' : '#991b1b';
      c.fill();
      c.strokeStyle = isJackpot ? '#fde047' : '#fca5a5';
      c.lineWidth = 2.5;
      c.stroke();
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(gag.badge, 0, -r - 23, bw - 16);
      c.restore();
    }

    // Full student name pill below lens
    c.font = '900 21px "Be Vietnam Pro", sans-serif';
    const label = `🔍 ${it.name}`;
    const pw = Math.min(390, Math.max(190, c.measureText(label).width + 34));
    rr(c, -pw / 2, r + 12, pw, 38, 19);
    c.fillStyle = 'rgba(15, 23, 42, 0.94)';
    c.fill();
    c.strokeStyle = '#fbbf24';
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = '#fef08a';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(label, 0, r + 32, pw - 20);

    c.restore();
  }

  // ------- choreography
  function itemCenterPoint(it) {
    return it.type === 'stock'
      ? { x: it.x, y: it.y + 62 * it.baseScale }
      : { x: it.x, y: it.y - 42 * it.baseScale };
  }
  function standX(it, fromX) {
    const dir = Math.sign(it.x - fromX) || 1;
    return { x: clamp(it.x - dir * 82, W + 95, WORLD_W - 95), face: dir };
  }
  function reachPoint(it) {
    return it.type === 'stock'
      ? { x: it.x, y: it.y + 64 * it.baseScale }
      : { x: it.x, y: FLOOR_Y - 38 * it.baseScale };
  }
  function carryPos() {
    const x = th.x - th.face * 34 * U * th.sx;
    return { x, y: th.y - 98 * U * th.sy };
  }
  function revealAnchor(it) {
    return it.type === 'stock' ? { x: 640, y: 118, s: 2.15 } : { x: 640, y: 414, s: 2.65 };
  }

  const resetPose = () => {
    th.pose = 'idle';
    th.reach = 0;
    th.armsUp = 0;
    th.squint = 0;
    th.alert = 0;
    th.look = 0;
    th.lookY = 0;
    th.tilt = 0;
    th.sx = 1;
    th.sy = 1;
    th.rot = 0;
    th.mouth = 'smirk';
    th.flashlight = 0;
    th.sick = 0;
    th.starEyes = 0;
  };

  function pickDecoys() {
    const others = items.filter((i) => i !== winner);
    if (others.length <= 3) return shuffle(others);
    const sorted = [...others].sort((a, b) => a.x - b.x);
    const chosen = [
      sorted[Math.floor(Math.random() * Math.floor(sorted.length / 3))],
      sorted[Math.floor(sorted.length / 3) + Math.floor(Math.random() * Math.floor(sorted.length / 3))],
      sorted[Math.floor((sorted.length * 2) / 3) + Math.floor(Math.random() * Math.ceil(sorted.length / 3))]
    ].filter(Boolean);
    return shuffle(chosen);
  }

  function buildSequence() {
    const S = [];
    const add = (dur, o) => S.push({ dur, ...o });
    const decoys = pickDecoys();
    decoys.forEach((d) => {
      d._gag = nextEscapeGag();
    });
    winner._gag = TREASURE_GAG;
    const route = [...decoys, winner];

    // ==== ACT 1: TUỘT ỐNG KHÓI RƠI THẲNG VÀO ĐỐNG LỬA (ROOM 1) ====
    // 1.1 Chimney rumble + kicking boots inside upper firebox
    add(0.85, {
      start() {
        th = newThief();
        th.visible = true;
        th.clip = 'firebox';
        th.x = CHIM_X;
        th.y = 408;
        th.face = 1;
        th.mouth = 'o';
        th.armsUp = 1;
        camX = 0;
        camTarget = 0;
        doorOpen = 0;
        sfxSlideDown();
      },
      update(p, dt) {
        shake = Math.sin(p * 42) * 3;
        th.y = lerp(408, 434, p);
        th.rot = Math.sin(p * 28) * 0.14;
        puffTimer -= dt;
        if (puffTimer <= 0) {
          puff(CHIM_X + rand(-24, 24), 430, 3, 'rgba(90,82,78,', 1.0);
          puffTimer = 0.08;
        }
      },
      end() {
        shake = 0;
        th.rot = 0;
      }
    });

    // 1.2 Plummet straight down into the blazing fire!
    add(0.42, {
      start() {
        th.clip = 'firebox';
        th.mouth = 'o';
        th.alert = 1;
        th.armsUp = 1;
        sfxWhoosh();
      },
      update(p) {
        if (p < 0.65) {
          const q = p / 0.65;
          th.y = lerp(434, 558, q * q);
          th.sx = 0.85;
          th.sy = 1.25;
          th.soot = q;
        } else {
          const q = (p - 0.65) / 0.35;
          th.y = 558;
          th.sx = lerp(1.42, 1.12, q);
          th.sy = lerp(0.58, 0.85, q);
          th.soot = 1;
          shake = (1 - q) * 8;
        }
      },
      end() {
        shake = 0;
        th.clip = null;
        th.speech = 'Á! NÓNG QUÁ!! 🔥';
        burstWorld(CHIM_X, 536, 28);
        puff(CHIM_X, 530, 12, 'rgba(120,113,108,', 1.2);
        sfxThud();
        sfxSizzle();
      }
    });

    // 1.3 Frantic comic "hot bottom" hops across Room 1 rug!
    add(1.45, {
      start() {
        th.shadowY = FLOOR_Y + 8;
        th.pose = 'run';
        th.alert = 1;
        th.mouth = 'o';
        th.armsUp = 1;
        th.face = 1;
        th.speech = 'Á! NÓNG QUÁ!! 🔥';
        lastStep = -1;
      },
      update(p, dt) {
        const hops = 3;
        const hp = (p * hops) % 1;
        const hopIdx = Math.min(hops - 1, Math.floor(p * hops));
        th.x = lerp(CHIM_X, 885, easeOut(p));
        th.y = lerp(558, FLOOR_Y, clamp(p * 1.4, 0, 1)) - Math.sin(hp * Math.PI) * 105;
        th.walk += dt * 18;
        th.sx = 1 - 0.14 * Math.sin(hp * Math.PI);
        th.sy = 1 + 0.2 * Math.sin(hp * Math.PI);
        th.rot = Math.sin(p * Math.PI * 6) * 0.16;
        th.hatLag = -16 + Math.sin(p * 24) * 6;
        puffTimer -= dt;
        if (puffTimer <= 0) {
          puff(th.x - 16, th.y - 18, 2, 'rgba(220,220,220,', 0.7);
          puffTimer = 0.08;
        }
        if (hopIdx !== lastStep) {
          lastStep = hopIdx;
          burstWorld(th.x, th.y - 12, 8);
          sfxYelp();
        }
      },
      end() {
        th.y = FLOOR_Y;
        th.rot = 0;
        th.armsUp = 0;
        th.sx = 1;
        th.sy = 1;
      }
    });

    // 1.4 Dust off soot & spot the Stocking Vault door!
    let spottedDoor = false;
    add(1.05, {
      start() {
        resetPose();
        th.y = FLOOR_Y;
        th.face = 1;
        th.speech = null;
        spottedDoor = false;
        puff(th.x, th.y - 60, 8, 'rgba(168,162,158,', 0.9);
      },
      update(p) {
        th.soot = lerp(1, 0.3, easeOut(clamp(p / 0.5, 0, 1)));
        th.rot = p < 0.4 ? Math.sin(p * 36) * 0.1 : 0;
        th.look = p < 0.4 ? 0 : 0.9;
        th.squint = p > 0.45 ? 0.65 : 0;
        th.mouth = p > 0.45 ? 'grin' : 'smirk';
        if (p > 0.45) {
          th.speech = 'Ồ! Cả kho tất kia rồi! 😏';
          if (!spottedDoor) {
            spottedDoor = true;
            sfxGasp();
          }
        }
      },
      end() {
        th.rot = 0;
        th.speech = null;
      }
    });

    // 1.5 Sprint through Room 1 doorway & smooth camera pan into Room 2!
    add(1.55, {
      start() {
        resetPose();
        th.pose = 'run';
        th.face = 1;
        th.mouth = 'grin';
        th.squint = 0.4;
        th.soot = 0.25;
        sfxWhoosh();
      },
      update(p, dt) {
        doorOpen = easeOut(clamp(p / 0.45, 0, 1));
        th.x = lerp(885, W + 150, easeInOut(p));
        camX = lerp(0, W, easeInOut(clamp((p - 0.18) / 0.82, 0, 1)));
        camTarget = camX;
        th.walk += dt * 15;
        th.look = 0.85;
        th.hatLag = -16 + Math.sin(th.walk) * 4;
        if (Math.floor(th.walk / Math.PI) !== lastStep) {
          lastStep = Math.floor(th.walk / Math.PI);
          stepSfx();
        }
      },
      end() {
        camX = W;
        camTarget = W;
        th.pose = 'idle';
        th.hatLag = 0;
      }
    });

    // ==== ACT 2: RÓN RÉN SOI KÍNH LÚP TRONG PHÒNG ĐẦY TẤT (ROOM 2) ====
    route.forEach((it, idx) => {
      const isReal = idx === route.length - 1;
      let from = W + 150;
      let stand = { x: W + 150, face: 1 };

      add(0.01, {
        start() {
          from = th.x;
          stand = standX(it, from);
          resetPose();
          th.shadowY = FLOOR_Y + 8;
        }
      });

      const walkStep = {
        dur: 0.9,
        start() {
          const dist = Math.abs(stand.x - from);
          walkStep.dur = clamp(dist / 210, 0.55, 2.2);
          th.face = stand.face;
          th.pose = 'tiptoe';
          th.look = 0.85;
          th.mouth = 'smirk';
          th.y = FLOOR_Y;
          target = null;
        },
        update(p, dt) {
          th.x = lerp(from, stand.x, easeInOut(p));
          th.walk += dt * 6.8;
          th.sy = 1 - 0.03 * Math.abs(Math.sin(th.walk));
          th.hatLag = Math.sin(th.walk) * 5 * -th.face;
        }
      };
      S.push(walkStep);

      // Inspect with flashlight + X-Ray Magnifier Lens (reveals what's inside!)
      let scanned = false;
      let reacted = false;
      add(isReal ? 1.85 : 1.65, {
        start() {
          target = it;
          mag.xray = 0;
          scanned = false;
          reacted = false;
          th.speech = null;
          th.pose = 'idle';
          th.face = Math.sign(it.x - th.x) || 1;
          const cp = itemCenterPoint(it);
          th.flashTx = cp.x;
          th.flashTy = cp.y;
          sfx(() => tone(isReal ? 440 : 349, 0.14, { type: 'triangle', vol: 0.12 }));
        },
        update(p) {
          th.flashlight = easeOut(clamp(p / 0.2, 0, 1));
          th.look = 0.9;
          th.lookY = it.type === 'stock' ? clamp((it.y - 450) / 380, -0.95, 0.1) : 0.45;
          th.tilt = Math.sin(p * 10) * 0.05;

          // Sweep X-Ray beam inside magnifier at p = 0.18..0.42
          mag.xray = clamp((p - 0.18) / 0.24, 0, 1);
          if (p >= 0.18 && !scanned) {
            scanned = true;
            sfxXrayScan();
          }

          // Trigger reaction once X-Ray reveals the gag inside!
          if (p >= 0.38 && !reacted) {
            reacted = true;
            const gag = it._gag;
            if (gag) th.speech = gag.speech;
            if (isReal) {
              sfxJackpot();
            } else if (gag) {
              sfxFunnyReject(gag.id);
            }
          }

          if (isReal) {
            th.starEyes = clamp((p - 0.38) / 0.2, 0, 1);
            th.mouth = p >= 0.38 ? 'grin' : 'smirk';
            th.squint = p < 0.38 ? 0.3 : 0;
          } else {
            const gid = it._gag && it._gag.id;
            if (p >= 0.38) {
              th.mouth = 'o';
              th.alert = clamp((p - 0.38) / 0.18, 0, 1);
              if (gid === 'smelly') th.sick = clamp((p - 0.38) / 0.2, 0, 1);
            } else {
              th.mouth = 'smirk';
            }
          }
        }
      });

      if (!isReal) {
        add(0.95, {
          start() {
            sfxGasp();
            th.flashlight = 0;
            th.pose = 'idle';
          },
          update(p) {
            th.alert = p < 0.75 ? 1 : 1 - (p - 0.75) / 0.25;
            th.mouth = 'o';
            th.squint = 0;
            const back = Math.sin(clamp(p / 0.32, 0, 1) * Math.PI);
            th.y = FLOOR_Y - 30 * back;
            th.x = clamp(stand.x - stand.face * 28 * easeOut(clamp(p / 0.35, 0, 1)), W + 75, WORLD_W - 75);
            th.sy = 1 + 0.12 * back;
            th.armsUp = back * 0.6;
            th.face = p < 0.35 ? stand.face : -stand.face;
            th.look = Math.sin(p * 18) * 0.85;
          },
          end() {
            th.armsUp = 0;
            th.alert = 0;
            th.sick = 0;
            th.speech = null;
            mag.xray = 0;
            target = null;
          }
        });
      } else {
        add(0.05, {
          end() {
            th.speech = null;
            th.starEyes = 0;
          }
        });
      }
    });

    // ==== ACT 3: NHẢY VỌT GIẬT TẤT, TẨU THOÁT & LÀM RƠI ====
    add(0.8, {
      start() {
        resetPose();
        th.shadowY = null;
        sfxBoing();
        th.face = Math.sign(winner.x - th.x) || 1;
        const rp = reachPoint(winner);
        th.reachTx = rp.x;
        th.reachTy = rp.y;
        target = winner;
      },
      update(p) {
        th.reach = p < 0.52 ? 1 : 1 - (p - 0.52) / 0.48;
        const rp = reachPoint(winner);
        const hop = Math.max(68, FLOOR_Y - rp.y + 42);
        th.y = FLOOR_Y - hop * Math.sin(p * Math.PI);
        th.x = lerp(th.x, clamp(winner.x - th.face * 48, W + 70, WORLD_W - 70), 0.14);
        th.sy = 1 + 0.18 * Math.sin(p * Math.PI);
        th.sx = 1 - 0.09 * Math.sin(p * Math.PI);
        th.mouth = 'grin';
        th.squint = 0.6;
        if (p >= 0.48 && winner.state === 'hang') {
          winner.state = 'carried';
          th.carry = winner;
          target = null;
          sfxPop();
          const cp = itemCenterPoint(winner);
          burstWorld(cp.x, cp.y, 16, ['#fde047', '#ffffff', '#fb7185']);
        }
      },
      end() {
        th.y = FLOOR_Y;
        th.sx = 1;
        th.sy = 1;
        th.reach = 0;
      }
    });

    // Sprint left toward Room 2 exit doorway
    let runFrom = 0;
    let dustT = 0;
    add(1.05, {
      start() {
        runFrom = th.x;
        th.face = -1;
        th.pose = 'run';
        th.shadowY = FLOOR_Y + 8;
        th.mouth = 'grin';
        th.squint = 0.3;
      },
      update(p, dt) {
        th.x = lerp(runFrom, DOOR_R2_X + 60, easeInOut(p));
        th.walk += dt * 15;
        th.y = FLOOR_Y;
        th.look = 0.85;
        th.hatLag = -16 + Math.sin(th.walk) * 4;
        th.sackSwing = Math.sin(th.walk) * 0.18;
        dustT -= dt;
        if (dustT <= 0) {
          puff(th.x + 26, FLOOR_Y - 4, 2, 'rgba(214,190,160,', 0.55);
          dustT = 0.07;
        }
        if (Math.floor(th.walk / Math.PI) !== lastStep) {
          lastStep = Math.floor(th.walk / Math.PI);
          sfx(() => tone(220 + (lastStep % 2) * 50, 0.06, { type: 'triangle', vol: 0.12 }));
        }
      },
      end() {
        th.pose = 'idle';
        th.sackSwing = 0;
      }
    });

    // Trip & drop loot to center screen + thief bolts through doorway!
    add(1.15, {
      start() {
        winner.state = 'flying';
        th.carry = null;
        winner.fly = { ...carryPos(), s: 0.6 };
        sfxPop();
        sfxGasp();
        th.speech = 'Ối! Rơi mất rồi!! 😱';
      },
      update(p) {
        const a = revealAnchor(winner);
        const e = easeInOut(p);
        winner.pos = {
          x: lerp(winner.fly.x, W + a.x, e),
          y: lerp(winner.fly.y, a.y, e) - 140 * Math.sin(p * Math.PI),
          s: lerp(winner.fly.s, a.s, e),
          rot: Math.sin(p * Math.PI) * 0.6
        };
        th.alert = 1;
        th.mouth = 'o';
        th.pose = p > 0.35 ? 'run' : 'idle';
        th.face = -1;
        th.x = lerp(DOOR_R2_X + 60, W - 110, easeInOut(clamp((p - 0.35) / 0.65, 0, 1)));
        th.walk += 0.25;
        th.hatLag = -18;
      },
      end() {
        th.visible = false;
        th.speech = null;
        puff(DOOR_R2_X - 40, FLOOR_Y - 60, 10, 'rgba(168,162,158,', 1.1);
        sfxPop();
      }
    });

    add(0.2, {
      end() {
        beginReveal();
      }
    });

    return S;
  }

  function beginReveal() {
    phase = 'reveal';
    camX = W;
    camTarget = W;
    rv = 0;
    th.visible = false;
    th.speech = null;
    target = null;
    mag = { alpha: 0, xray: 0, item: null };
    if (winner) {
      winner.state = 'reveal';
      const a = revealAnchor(winner);
      winner.pos = { x: a.x, y: a.y, s: a.s, rot: 0 };
    }
    burstTimer = 0;
    spawnConfetti(140);
    burst(420, 200);
    burst(860, 220);
    sfxJingle();
    goBtn.disabled = false;
    goBtn.textContent = '🕵️ Canh Trộm Lượt Mới!';
    skipBtn.style.display = 'none';
    peekBtn.style.display = 'none';
    if (winner) onReveal(winner.name);
  }

  function startShow() {
    if (phase === 'show') return;
    syncSndBtn();
    getAudio();
    const all = (getAll() || []).filter(Boolean);
    if (!all.length) {
      noRoster = true;
      return;
    }
    if (phase === 'reveal' || !items.length || totalCount !== all.length) {
      rebuildItems();
      fade = 0.85;
    }
    const pickedName = pickStudent();
    if (!pickedName) return;
    winner = items.find((i) => i.name === pickedName);
    if (!winner) {
      winner = items[Math.floor(Math.random() * items.length)];
      winner.name = pickedName;
      winner.tag = smartTag(pickedName, all);
    }
    items.forEach((i) => {
      i.state = 'hang';
      i.glow = 0;
      i.pos = null;
      i._gag = null;
    });
    confetti.length = 0;
    sparks.length = 0;
    worldSparks.length = 0;
    smoke.length = 0;
    camX = 0;
    camTarget = 0;
    doorOpen = 0;
    shake = 0;
    target = null;
    mag = { alpha: 0, xray: 0, item: null };
    th = newThief();
    seq = buildSequence();
    seqIdx = 0;
    seqT = 0;
    lastStep = -1;
    phase = 'show';
    goBtn.disabled = true;
    goBtn.textContent = '🤫 Suỵt... kẻ trộm đang tuột ống khói!';
    skipBtn.style.display = '';
    peekBtn.style.display = 'none';
  }

  function skipShow() {
    if (phase !== 'show') return;
    th.visible = false;
    th.carry = null;
    th.speech = null;
    target = null;
    mag = { alpha: 0, xray: 0, item: null };
    seqIdx = seq.length;
    if (winner) winner.state = 'flying';
    beginReveal();
  }

  function runSeq(dt) {
    if (seqIdx >= seq.length) return;
    const s = seq[seqIdx];
    if (!s._started) {
      s._started = true;
      if (s.start) s.start();
    }
    seqT += dt;
    const p = clamp(seqT / s.dur, 0, 1);
    if (s.update) s.update(p, dt);
    if (amp(th) && Math.floor(th.walk / Math.PI) !== lastStep && th.pose === 'tiptoe') {
      lastStep = Math.floor(th.walk / Math.PI);
      stepSfx();
    }
    if (seqT >= s.dur) {
      if (s.end) s.end();
      seqIdx++;
      seqT = 0;
    }
  }
  const amp = (o) => o.pose === 'tiptoe' || o.pose === 'run' || o.pose === 'walk';

  // ------- frame
  function frame(ts) {
    raf = requestAnimationFrame(frame);
    const dt = clamp((ts - (lastTs || ts)) / 1000, 0, 0.05);
    lastTs = ts;
    t += dt;

    if (phase === 'idle') {
      camX += (camTarget - camX) * Math.min(1, dt * 6);
    }
    if (phase === 'show') {
      runSeq(dt);
      if (camX > W * 0.5) goBtn.textContent = '🕵️ Kẻ trộm đang rình trong Phòng Đầy Tất!';
    }
    if (phase === 'reveal') {
      rv += dt;
      burstTimer -= dt;
      if (burstTimer <= 0 && rv > 0.3) {
        burst(rand(220, 1060), rand(110, 330));
        sfx(() => tone(rand(500, 900), 0.1, { type: 'triangle', vol: 0.07 }));
        burstTimer = rand(0.5, 0.95);
      }
      if (confetti.length < 60 && Math.random() < 0.3) spawnConfetti(2);
    }

    for (const it of items) {
      const gt = it === target ? 1 : 0;
      it.glow += (gt - it.glow) * Math.min(1, dt * 9);
    }
    if (target && phase === 'show' && camX > W * 0.85) {
      mag.item = target;
      mag.alpha = Math.min(1, mag.alpha + dt * 6);
    } else {
      mag.alpha = Math.max(0, mag.alpha - dt * 8);
      if (mag.alpha <= 0.01) {
        mag.item = null;
        mag.xray = 0;
      }
    }
    if (fade > 0) fade = Math.max(0, fade - dt * 1.8);

    // ---- render backgrounds with camera pan
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, cv.width, cv.height);
    const sx = shake ? rand(-shake, shake) * scale : 0;
    const sy = shake ? rand(-shake, shake) * scale : 0;
    const camPx = Math.round(camX * scale);
    if (camX < W) g.drawImage(staticR1, -camPx + sx, sy);
    if (camX > 0) g.drawImage(staticR2, Math.round((W - camX) * scale) + sx, sy);

    // ---- world-space dynamic layer (0..WORLD_W)
    g.setTransform(scale, 0, 0, scale, -camX * scale + sx, sy);

    if (camX < W) {
      drawWindowSnowR1(g, dt);
      drawFireR1(g);
      // warm firelight glow
      g.save();
      g.globalCompositeOperation = 'lighter';
      const flick = 0.28 + Math.sin(t * 9) * 0.04 + Math.sin(t * 13.7) * 0.03;
      const gl = g.createRadialGradient(640, 520, 10, 640, 520, 420);
      gl.addColorStop(0, `rgba(255,150,60,${flick})`);
      gl.addColorStop(1, 'rgba(255,120,40,0)');
      g.fillStyle = gl;
      g.fillRect(0, 160, W, 560);
      g.restore();
      drawDoorR1(g);
    }

    if (camX > 0) {
      drawLightsR2(g);
      for (const it of items) {
        if (it.state !== 'hang' || it.type !== 'stock') continue;
        drawItem(g, it, it.x, it.y, it.baseScale, 0, t, 15, it.tag);
      }
      for (const it of items) {
        if (it.state !== 'hang' || it.type !== 'gift') continue;
        drawItem(g, it, it.x, it.y, it.baseScale, 0, t, 14, it.tag);
      }
    }

    // thief
    if (th.visible) {
      if (th.shadowY != null) {
        const air = Math.max(0, th.shadowY - th.y);
        g.fillStyle = `rgba(0,0,0,${0.32 * clamp(1 - air / 220, 0.15, 1)})`;
        g.beginPath();
        g.ellipse(th.x, th.shadowY, 46 * th.sx * (1 - air / 600), 9, 0, 0, TAU);
        g.fill();
      }
      g.save();
      if (th.clip === 'firebox') {
        g.beginPath();
        g.moveTo(558, 560);
        g.lineTo(558, 448);
        g.quadraticCurveTo(558, 392, 640, 392);
        g.quadraticCurveTo(722, 392, 722, 448);
        g.lineTo(722, 560);
        g.closePath();
        g.clip();
      }
      drawThief(g, th, t);
      g.restore();

      if (th.alert > 0.05) {
        const a = clamp(th.alert, 0, 1);
        const bx = th.x + th.face * 36;
        const by = th.y - 205 * U * th.sy;
        g.save();
        g.translate(bx, by);
        g.scale(0.4 + 0.6 * a, 0.4 + 0.6 * a);
        g.fillStyle = '#ffffff';
        g.strokeStyle = '#dc2626';
        g.lineWidth = 4;
        g.beginPath();
        g.arc(0, 0, 22, 0, TAU);
        g.fill();
        g.stroke();
        g.fillStyle = '#dc2626';
        g.font = '900 30px "Be Vietnam Pro", sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText('!', 0, 2);
        g.restore();
      }
    }

    // carried item
    if (th.carry && th.visible) {
      const cp = carryPos();
      const it = th.carry;
      const ay = it.type === 'stock' ? cp.y - 52 : cp.y + 8;
      drawItem(g, { ...it, glow: 0 }, cp.x, ay, 0.55, -0.25 + Math.sin(th.walk) * 0.05, t, 17, it.tag);
    }
    // flying item (slipping from sack)
    if (winner && winner.state === 'flying' && winner.pos && phase !== 'reveal') {
      const p = winner.pos;
      drawItem(g, { ...winner, glow: 0.55 }, p.x, p.y, p.s, p.rot, t, 15, winner.tag);
    }

    drawWorldFx(g, dt);

    // ---- screen-space overlay layer (0..W)
    g.setTransform(scale, 0, 0, scale, 0, 0);

    drawSpeechBubble(g, th, camX);
    drawMagnifier(g);

    if (phase === 'idle') {
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '900 32px "Be Vietnam Pro", sans-serif';
      g.lineWidth = 7;
      g.strokeStyle = 'rgba(20,6,30,0.85)';
      const msg = noRoster
        ? 'Hãy thêm danh sách lớp ở tab 📋 Danh sách Lớp'
        : camTarget > W * 0.5
        ? `🧦 Cả lớp ${totalCount} bạn đều có tất/quà riêng trên tường!`
        : '🎄 Đêm Giáng Sinh — Canh kẻ trộm chui ống khói!';
      g.strokeText(msg, W / 2, 58);
      g.fillStyle = '#fde68a';
      g.fillText(msg, W / 2, 58);
      g.font = '700 20px "Be Vietnam Pro", sans-serif';
      const sm = `Tổng sĩ số: ${totalCount} bạn • Còn ${getRemainingCount()} bạn chưa bị trộm`;
      g.strokeText(sm, W / 2, 96);
      g.fillStyle = '#ffffff';
      g.fillText(sm, W / 2, 96);
    }

    if (phase === 'reveal' && winner) {
      const a = clamp(rv / 0.7, 0, 1);
      g.fillStyle = `rgba(6,8,28,${0.68 * a})`;
      g.fillRect(0, 0, W, H);
      g.save();
      g.globalCompositeOperation = 'lighter';
      g.translate(640, 275);
      g.rotate(rv * 0.3);
      g.fillStyle = `rgba(253,224,71,${0.11 * a})`;
      for (let i = 0; i < 14; i++) {
        g.beginPath();
        g.moveTo(0, 0);
        g.arc(0, 0, 900, i * (TAU / 14), i * (TAU / 14) + TAU / 28);
        g.closePath();
        g.fill();
      }
      g.restore();

      const an = revealAnchor(winner);
      const pop = easeOut(clamp(rv / 0.6, 0, 1));
      const bounce = 1 + 0.035 * Math.sin(rv * 3.2);
      drawItem(
        g,
        { ...winner, glow: 0.7 },
        an.x,
        an.y,
        an.s * lerp(0.8, 1, pop) * bounce,
        Math.sin(rv * 2) * 0.03,
        t,
        15,
        winner.tag
      );

      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const slide = (1 - easeOut(clamp((rv - 0.3) / 0.6, 0, 1))) * -90;
      g.globalAlpha = clamp((rv - 0.3) / 0.5, 0, 1);
      g.font = '900 34px "Be Vietnam Pro", sans-serif';
      g.lineWidth = 8;
      g.strokeStyle = '#7f1d1d';
      g.strokeText('🚨 KẺ TRỘM ĐÃ CUỖM QUÀ CỦA BẠN:', 640, 60 + slide);
      g.fillStyle = '#fef08a';
      g.fillText('🚨 KẺ TRỘM ĐÃ CUỖM QUÀ CỦA BẠN:', 640, 60 + slide);

      g.globalAlpha = clamp((rv - 0.7) / 0.5, 0, 1);
      const nameScale = 1 + 0.025 * Math.sin(rv * 4);
      g.save();
      g.translate(640, 502);
      g.scale(nameScale, nameScale);
      g.font = '900 78px "Be Vietnam Pro", sans-serif';
      g.lineWidth = 14;
      g.strokeStyle = '#7c2d12';
      g.strokeText(winner.name, 0, 0, 1180);
      const ng = g.createLinearGradient(0, -40, 0, 40);
      ng.addColorStop(0, '#fff7cc');
      ng.addColorStop(1, '#fbbf24');
      g.fillStyle = ng;
      g.fillText(winner.name, 0, 0, 1180);
      g.restore();

      g.globalAlpha = clamp((rv - 1.3) / 0.5, 0, 1);
      g.font = '800 25px "Be Vietnam Pro", sans-serif';
      g.lineWidth = 6;
      g.strokeStyle = 'rgba(20,6,30,0.9)';
      g.strokeText('🎁 Mời bạn lên trả lời câu hỏi để giải cứu món quà nhé!', 640, 574);
      g.fillStyle = '#ffffff';
      g.fillText('🎁 Mời bạn lên trả lời câu hỏi để giải cứu món quà nhé!', 640, 574);
      g.globalAlpha = 1;
      drawScreenFx(g, dt);
    }

    // vignette
    const vg = g.createRadialGradient(640, 360, 360, 640, 360, 820);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(5,2,15,0.48)');
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);

    if (fade > 0) {
      g.fillStyle = `rgba(0,0,0,${fade})`;
      g.fillRect(0, 0, W, H);
    }
  }

  // ------- controls
  goBtn.addEventListener('click', startShow);
  skipBtn.addEventListener('click', skipShow);
  peekBtn.addEventListener('click', () => {
    if (phase !== 'idle') return;
    camTarget = camTarget > W * 0.5 ? 0 : W;
    peekBtn.textContent = camTarget > W * 0.5 ? '🔥 Lò sưởi' : '👀 Phòng tất';
    peekBtn.blur();
  });
  sndBtn.addEventListener('click', () => {
    if (setSoundOn) setSoundOn(isMuted());
    else localMuted = !localMuted;
    syncSndBtn();
    sndBtn.blur();
  });

  const isFs = () => document.fullscreenElement === wrap || wrap.classList.contains('fake-fs');
  fsBtn.addEventListener('click', async () => {
    fsBtn.blur();
    if (isFs()) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
      wrap.classList.remove('fake-fs');
      fsBtn.textContent = '⛶ Toàn màn hình';
      resize();
      return;
    }
    try {
      if (wrap.requestFullscreen) await wrap.requestFullscreen();
      else wrap.classList.add('fake-fs');
    } catch {
      wrap.classList.add('fake-fs');
    }
    fsBtn.textContent = '🗗 Thu nhỏ';
    setTimeout(resize, 60);
  });

  const onFsChange = () => {
    if (!document.fullscreenElement) {
      wrap.classList.remove('fake-fs');
      fsBtn.textContent = '⛶ Toàn màn hình';
    } else {
      fsBtn.textContent = '🗗 Thu nhỏ';
    }
    setTimeout(resize, 60);
  };
  document.addEventListener('fullscreenchange', onFsChange);

  const onKey = (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (e.key === 'Escape' && wrap.classList.contains('fake-fs')) {
      wrap.classList.remove('fake-fs');
      fsBtn.textContent = '⛶ Toàn màn hình';
      resize();
      return;
    }
    if (e.code === 'Space' || e.key === 'Enter') {
      if (isFs() || document.activeElement === document.body || document.activeElement === goBtn) {
        e.preventDefault();
        if (phase !== 'show') startShow();
      }
    }
  };
  document.addEventListener('keydown', onKey);
  window.addEventListener('resize', resize);

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => resize());
    ro.observe(wrap);
  }

  resize();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    document.removeEventListener('fullscreenchange', onFsChange);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', resize);
    if (ro) ro.disconnect();
    if (document.fullscreenElement === wrap) document.exitFullscreen().catch(() => {});
  };
}
