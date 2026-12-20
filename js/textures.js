import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
  }
  return t;
}

export function createCampusTextures() {
  // 1. Wet glistening stone pathway color + bump texture
  const stoneCanvas = makeCanvas(256, 256);
  const sctx = stoneCanvas.getContext('2d');
  sctx.fillStyle = '#9aaec4';
  sctx.fillRect(0, 0, 256, 256);

  const stoneBump = makeCanvas(256, 256);
  const bctx = stoneBump.getContext('2d');
  bctx.fillStyle = '#555555';
  bctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const cols = 6;
  const cellH = 256 / rows;
  const cellW = 256 / cols;
  const tones = ['#c8d5e3', '#bccbd9', '#d6e0eb', '#b3c4d6', '#cfdbe8'];

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cellW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cellW + offset + 2;
      const y = r * cellH + 2;
      const w = cellW - 4;
      const h = cellH - 4;
      sctx.fillStyle = tones[(r * 7 + c * 3 + 10) % tones.length];
      sctx.beginPath();
      sctx.roundRect(x, y, w, h, 5);
      sctx.fill();

      const grad = sctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, 'rgba(255,255,255,0.28)');
      grad.addColorStop(1, 'rgba(50,75,110,0.12)');
      sctx.fillStyle = grad;
      sctx.fill();

      bctx.fillStyle = '#dcdcdc';
      bctx.beginPath();
      bctx.roundRect(x, y, w, h, 5);
      bctx.fill();
    }
  }

  const wetStoneMap = toTex(stoneCanvas, 14, 14);
  const wetStoneBump = new THREE.CanvasTexture(stoneBump);
  wetStoneBump.wrapS = wetStoneBump.wrapT = THREE.RepeatWrapping;
  wetStoneBump.repeat.set(14, 14);

  // 2. Shiny glazed roof tiles texture
  const roofCanvas = makeCanvas(128, 128);
  const rctx = roofCanvas.getContext('2d');
  rctx.fillStyle = '#d93829';
  rctx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 16) {
    const g = rctx.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0, '#a82318');
    g.addColorStop(0.45, '#f2523d');
    g.addColorStop(0.7, '#ff7b66');
    g.addColorStop(1, '#9e2016');
    rctx.fillStyle = g;
    rctx.fillRect(x, 0, 16, 128);
  }
  for (let y = 0; y < 128; y += 22) {
    rctx.fillStyle = 'rgba(85, 12, 8, 0.28)';
    rctx.fillRect(0, y, 128, 3);
  }
  const redRoofMap = toTex(roofCanvas, 4, 3);

  // 3. Vietnamese National Flag texture
  const flagCanvas = makeCanvas(256, 170);
  const fctx = flagCanvas.getContext('2d');
  fctx.fillStyle = '#da251d';
  fctx.fillRect(0, 0, 256, 170);
  fctx.fillStyle = '#ffea00';
  fctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 50 : 19.5;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = 128 + Math.cos(angle) * r;
    const py = 85 + Math.sin(angle) * r;
    if (i === 0) fctx.moveTo(px, py);
    else fctx.lineTo(px, py);
  }
  fctx.closePath();
  fctx.fill();
  const vnFlagMap = toTex(flagCanvas);

  // 4. Warm lighted window grid texture
  const winCanvas = makeCanvas(128, 128);
  const wctx = winCanvas.getContext('2d');
  wctx.fillStyle = '#f8fafc';
  wctx.fillRect(0, 0, 128, 128);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const wx = 8 + c * 30;
      const wy = 10 + r * 30;
      const g = wctx.createLinearGradient(wx, wy, wx, wy + 20);
      g.addColorStop(0, '#fff3b0');
      g.addColorStop(1, '#ffb703');
      wctx.fillStyle = g;
      wctx.beginPath();
      wctx.roundRect(wx, wy, 20, 20, 3);
      wctx.fill();
      wctx.strokeStyle = '#cbd5e1';
      wctx.lineWidth = 2;
      wctx.stroke();
    }
  }
  const warmWindowMap = toTex(winCanvas, 1, 1);
  warmWindowMap.wrapS = warmWindowMap.wrapT = THREE.RepeatWrapping;

  // 5. Clock face texture
  const clkCanvas = makeCanvas(128, 128);
  const cctx = clkCanvas.getContext('2d');
  cctx.fillStyle = '#fffbeb';
  cctx.beginPath();
  cctx.arc(64, 64, 60, 0, Math.PI * 2);
  cctx.fill();
  cctx.strokeStyle = '#d97706';
  cctx.lineWidth = 8;
  cctx.stroke();
  cctx.strokeStyle = '#1e293b';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    cctx.lineWidth = i % 3 === 0 ? 4.5 : 2;
    cctx.beginPath();
    cctx.moveTo(64 + Math.cos(a) * 41, 64 + Math.sin(a) * 41);
    cctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
    cctx.stroke();
  }
  cctx.lineWidth = 5;
  cctx.lineCap = 'round';
  cctx.beginPath();
  cctx.moveTo(64, 64);
  cctx.lineTo(64, 30);
  cctx.moveTo(64, 64);
  cctx.lineTo(88, 64);
  cctx.stroke();
  const clockMap = toTex(clkCanvas);

  // 6. Soft mist / steam puff sprite
  const mistCanvas = makeCanvas(128, 128);
  const mctx = mistCanvas.getContext('2d');
  const mgrad = mctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  mgrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
  mgrad.addColorStop(0.45, 'rgba(240, 249, 255, 0.42)');
  mgrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  mctx.fillStyle = mgrad;
  mctx.fillRect(0, 0, 128, 128);
  const mistSprite = new THREE.CanvasTexture(mistCanvas);

  // 7. Blossom petal sprite
  const petalCanvas = makeCanvas(64, 64);
  const pctx = petalCanvas.getContext('2d');
  const pgrad = pctx.createRadialGradient(28, 28, 2, 32, 32, 26);
  pgrad.addColorStop(0, '#fff0f5');
  pgrad.addColorStop(0.55, '#ff8fab');
  pgrad.addColorStop(1, '#fb6f92');
  pctx.fillStyle = pgrad;
  pctx.beginPath();
  pctx.moveTo(32, 6);
  pctx.bezierCurveTo(52, 16, 54, 44, 32, 58);
  pctx.bezierCurveTo(10, 44, 12, 16, 32, 6);
  pctx.fill();
  const petalSprite = toTex(petalCanvas);

  // 8. High-contrast Terrestrial Globe texture
  const globeCanvas = makeCanvas(256, 128);
  const gctx = globeCanvas.getContext('2d');
  gctx.fillStyle = '#0284c7';
  gctx.fillRect(0, 0, 256, 128);
  gctx.fillStyle = '#22c55e';
  const continents = [
    [32, 22, 46, 36], [58, 60, 28, 48], [114, 20, 36, 34],
    [120, 52, 36, 48], [152, 20, 68, 48], [198, 78, 34, 26]
  ];
  for (const [x, y, w, h] of continents) {
    gctx.beginPath();
    gctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0.22, 0, Math.PI * 2);
    gctx.fill();
  }
  gctx.strokeStyle = 'rgba(255,255,255,0.38)';
  gctx.lineWidth = 2;
  for (let x = 32; x < 256; x += 32) {
    gctx.beginPath(); gctx.moveTo(x, 0); gctx.lineTo(x, 128); gctx.stroke();
  }
  for (let y = 32; y < 128; y += 32) {
    gctx.beginPath(); gctx.moveTo(0, y); gctx.lineTo(256, y); gctx.stroke();
  }
  const globeMap = toTex(globeCanvas);

  // =========================================================================
  // NEW SUBJECT-IDENTITY HERO TEXTURES
  // =========================================================================

  // 9. TIN HỌC & AI: Holographic Code & AI Screen ("</> AI")
  const codeC = makeCanvas(256, 160);
  const cdx = codeC.getContext('2d');
  cdx.fillStyle = '#09152b';
  cdx.fillRect(0, 0, 256, 160);
  cdx.strokeStyle = '#00f0ff';
  cdx.lineWidth = 6;
  cdx.strokeRect(6, 6, 244, 148);
  cdx.fillStyle = '#00f0ff';
  cdx.font = '900 54px sans-serif';
  cdx.textAlign = 'center';
  cdx.fillText('</> AI', 128, 74);
  cdx.fillStyle = '#4ade80';
  cdx.font = '700 24px monospace';
  cdx.fillText('01101 • PYTHON', 128, 115);
  // Status dots
  ['#ff5964', '#ffbe0b', '#34d399'].forEach((col, idx) => {
    cdx.fillStyle = col;
    cdx.beginPath();
    cdx.arc(26 + idx * 18, 24, 6, 0, Math.PI * 2);
    cdx.fill();
  });
  const aiCodeScreenMap = toTex(codeC);

  // 10. TIN HỌC & AI: CPU Silicon Microchip Top
  const cpuC = makeCanvas(256, 256);
  const cpx = cpuC.getContext('2d');
  cpx.fillStyle = '#0f766e';
  cpx.fillRect(0, 0, 256, 256);
  cpx.strokeStyle = '#ffd43b';
  cpx.lineWidth = 5;
  for (let i = 36; i <= 220; i += 30) {
    cpx.beginPath(); cpx.moveTo(i, 10); cpx.lineTo(i, 70); cpx.stroke();
    cpx.beginPath(); cpx.moveTo(i, 186); cpx.lineTo(i, 246); cpx.stroke();
    cpx.beginPath(); cpx.moveTo(10, i); cpx.lineTo(70, i); cpx.stroke();
    cpx.beginPath(); cpx.moveTo(186, i); cpx.lineTo(246, i); cpx.stroke();
  }
  cpx.fillStyle = '#1e293b';
  cpx.beginPath();
  cpx.roundRect(62, 62, 132, 132, 16);
  cpx.fill();
  cpx.strokeStyle = '#38bdf8';
  cpx.lineWidth = 6;
  cpx.stroke();
  cpx.fillStyle = '#00f0ff';
  cpx.font = '900 58px sans-serif';
  cpx.textAlign = 'center';
  cpx.textBaseline = 'middle';
  cpx.fillText('AI', 128, 130);
  const cpuChipMap = toTex(cpuC);

  // 11. SỬ - ĐỊA - GDKT: Vietnamese Đông Sơn Bronze Drum (Trống đồng Đông Sơn)
  const drumC = makeCanvas(256, 256);
  const drx = drumC.getContext('2d');
  drx.fillStyle = '#b45309';
  drx.fillRect(0, 0, 256, 256);
  const dGrad = drx.createRadialGradient(128, 128, 8, 128, 128, 124);
  dGrad.addColorStop(0, '#fde047');
  dGrad.addColorStop(0.55, '#f59e0b');
  dGrad.addColorStop(1, '#92400e');
  drx.fillStyle = dGrad;
  drx.beginPath();
  drx.arc(128, 128, 122, 0, Math.PI * 2);
  drx.fill();
  drx.strokeStyle = '#78350f';
  for (const rad of [38, 62, 88, 112]) {
    drx.lineWidth = 4;
    drx.beginPath();
    drx.arc(128, 128, rad, 0, Math.PI * 2);
    drx.stroke();
  }
  // 12-ray central bronze sun star
  drx.fillStyle = '#fffbeb';
  drx.beginPath();
  for (let i = 0; i < 24; i++) {
    const r = i % 2 === 0 ? 34 : 13;
    const a = (i * Math.PI) / 12;
    const x = 128 + Math.cos(a) * r;
    const y = 128 + Math.sin(a) * r;
    if (i === 0) drx.moveTo(x, y);
    else drx.lineTo(x, y);
  }
  drx.closePath();
  drx.fill();
  const dongSonDrumMap = toTex(drumC);

  // 12. VĂN HỌC & NGHỆ THUẬT: Open Book Page with Poems & Red Seal
  const bookC = makeCanvas(256, 180);
  const bkx = bookC.getContext('2d');
  bkx.fillStyle = '#fffdf5';
  bkx.fillRect(0, 0, 256, 180);
  bkx.strokeStyle = '#d97706';
  bkx.lineWidth = 6;
  bkx.strokeRect(4, 4, 248, 172);
  bkx.fillStyle = '#334155';
  for (let y = 28; y <= 144; y += 22) {
    bkx.fillRect(26, y, y === 138 ? 120 : 196, 7);
  }
  // Red literary seal stamp
  bkx.fillStyle = '#e11d48';
  bkx.beginPath();
  bkx.roundRect(178, 116, 44, 42, 6);
  bkx.fill();
  bkx.fillStyle = '#ffffff';
  bkx.font = '900 22px serif';
  bkx.textAlign = 'center';
  bkx.fillText('VĂN', 200, 145);
  const openBookPageMap = toTex(bookC);

  // 13. GÓC GIÁO VIÊN: Green School Chalkboard ("BẢNG XANH + PHẤN TRẮNG")
  const chalkC = makeCanvas(256, 160);
  const chx = chalkC.getContext('2d');
  chx.fillStyle = '#14532d';
  chx.fillRect(0, 0, 256, 160);
  chx.strokeStyle = '#b45309';
  chx.lineWidth = 14;
  chx.strokeRect(7, 7, 242, 146);
  chx.fillStyle = '#ffffff';
  chx.font = '900 34px sans-serif';
  chx.textAlign = 'center';
  chx.fillText('BÀI GIẢNG', 128, 60);
  chx.fillStyle = '#fde047';
  chx.font = '800 28px sans-serif';
  chx.fillText('A+ ★ THPT', 128, 106);
  chx.strokeStyle = 'rgba(255,255,255,0.75)';
  chx.lineWidth = 3;
  chx.beginPath();
  chx.moveTo(42, 128);
  chx.lineTo(214, 128);
  chx.stroke();
  const chalkboardMap = toTex(chalkC);

  // 14. TIẾNG ANH: Iconic World Flags (UK Union Jack, USA, Australia/Intl) + Speech Bubble
  const ukC = makeCanvas(160, 100);
  const ukx = ukC.getContext('2d');
  ukx.fillStyle = '#1e3a8a';
  ukx.fillRect(0, 0, 160, 100);
  ukx.strokeStyle = '#ffffff';
  ukx.lineWidth = 18;
  ukx.beginPath();
  ukx.moveTo(0, 0); ukx.lineTo(160, 100);
  ukx.moveTo(160, 0); ukx.lineTo(0, 100);
  ukx.stroke();
  ukx.strokeStyle = '#dc2626';
  ukx.lineWidth = 9;
  ukx.stroke();
  ukx.fillStyle = '#ffffff';
  ukx.fillRect(64, 0, 32, 100);
  ukx.fillRect(0, 34, 160, 32);
  ukx.fillStyle = '#dc2626';
  ukx.fillRect(70, 0, 20, 100);
  ukx.fillRect(0, 40, 160, 20);
  const ukFlagMap = toTex(ukC);

  const usC = makeCanvas(160, 100);
  const usx = usC.getContext('2d');
  for (let s = 0; s < 9; s++) {
    usx.fillStyle = s % 2 === 0 ? '#dc2626' : '#ffffff';
    usx.fillRect(0, s * (100 / 9), 160, 100 / 9 + 1);
  }
  usx.fillStyle = '#1e3a8a';
  usx.fillRect(0, 0, 72, 56);
  usx.fillStyle = '#ffffff';
  for (let r = 10; r < 50; r += 14) {
    for (let c = 12; c < 66; c += 16) {
      usx.beginPath(); usx.arc(c, r, 2.6, 0, Math.PI * 2); usx.fill();
    }
  }
  const usFlagMap = toTex(usC);

  const helloC = makeCanvas(256, 128);
  const hlx = helloC.getContext('2d');
  hlx.fillStyle = '#ffffff';
  hlx.beginPath();
  hlx.roundRect(6, 6, 244, 116, 28);
  hlx.fill();
  hlx.strokeStyle = '#2563eb';
  hlx.lineWidth = 10;
  hlx.stroke();
  hlx.fillStyle = '#dc2626';
  hlx.font = '900 50px sans-serif';
  hlx.textAlign = 'center';
  hlx.textBaseline = 'middle';
  hlx.fillText('HELLO!', 128, 66);
  const helloBubbleMap = toTex(helloC);

  // 15. HƯỚNG NGHIỆP: Ornate Compass Rose Dial Face
  const compC = makeCanvas(256, 256);
  const cmx = compC.getContext('2d');
  cmx.fillStyle = '#fffbeb';
  cmx.beginPath();
  cmx.arc(128, 128, 122, 0, Math.PI * 2);
  cmx.fill();
  cmx.strokeStyle = '#d97706';
  cmx.lineWidth = 10;
  cmx.stroke();
  // 8-point star rose
  const dirs = [
    [0, '#ef4444', 'N'],
    [Math.PI / 2, '#0284c7', 'E'],
    [Math.PI, '#1e293b', 'S'],
    [-Math.PI / 2, '#0284c7', 'W']
  ];
  for (const [ang, col, lbl] of dirs) {
    cmx.save();
    cmx.translate(128, 128);
    cmx.rotate(ang);
    cmx.fillStyle = col;
    cmx.beginPath();
    cmx.moveTo(0, -82);
    cmx.lineTo(18, 0);
    cmx.lineTo(-18, 0);
    cmx.closePath();
    cmx.fill();
    cmx.fillStyle = '#0f172a';
    cmx.font = '900 26px sans-serif';
    cmx.textAlign = 'center';
    cmx.fillText(lbl, 0, -90);
    cmx.restore();
  }
  const compassDialMap = toTex(compC);

  // 16. KHU GIẢI TRÍ: Basketball / Multi-Sport Court Markings
  const courtC = makeCanvas(256, 160);
  const ctx2 = courtC.getContext('2d');
  ctx2.fillStyle = '#2563eb';
  ctx2.fillRect(0, 0, 256, 160);
  ctx2.fillStyle = '#f97316';
  ctx2.fillRect(14, 14, 228, 132);
  ctx2.strokeStyle = '#ffffff';
  ctx2.lineWidth = 5;
  ctx2.strokeRect(14, 14, 228, 132);
  ctx2.beginPath();
  ctx2.moveTo(128, 14); ctx2.lineTo(128, 146);
  ctx2.stroke();
  ctx2.beginPath();
  ctx2.arc(128, 80, 26, 0, Math.PI * 2);
  ctx2.stroke();
  ctx2.beginPath();
  ctx2.arc(14, 80, 44, -Math.PI / 2, Math.PI / 2);
  ctx2.stroke();
  ctx2.beginPath();
  ctx2.arc(242, 80, 44, Math.PI / 2, -Math.PI / 2);
  ctx2.stroke();
  const courtMap = toTex(courtC);

  // 17. CỬA HÀNG: Candy-Striped Market Awning Texture
  const awnC = makeCanvas(128, 128);
  const awx = awnC.getContext('2d');
  for (let i = 0; i < 8; i++) {
    awx.fillStyle = i % 2 === 0 ? '#ef4444' : '#ffffff';
    awx.fillRect(i * 16, 0, 16, 128);
  }
  const stripedAwningMap = toTex(awnC, 2, 1);

  return {
    wetStoneMap,
    wetStoneBump,
    redRoofMap,
    vnFlagMap,
    warmWindowMap,
    clockMap,
    mistSprite,
    petalSprite,
    globeMap,
    aiCodeScreenMap,
    cpuChipMap,
    dongSonDrumMap,
    openBookPageMap,
    chalkboardMap,
    ukFlagMap,
    usFlagMap,
    helloBubbleMap,
    compassDialMap,
    courtMap,
    stripedAwningMap
  };
}
