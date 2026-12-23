// Bộ xử lý ảnh vở (xoay, làm nét kiểu CamScanner) & Ghép nhiều ảnh JPEG thành 1 tệp PDF 1.4 chuẩn khổ A4
// Hoạt động 100% ngay trên trình duyệt, không phụ thuộc thư viện CDN bên ngoài.

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export function dataUrlToBase64(dataUrl) {
  const idx = String(dataUrl || '').indexOf(',');
  return idx >= 0 ? dataUrl.slice(idx + 1) : String(dataUrl || '');
}

function concatUint8(chunks) {
  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return out;
}

function strBytes(str) {
  const arr = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) arr[i] = str.charCodeAt(i) & 0xff;
  return arr;
}

/**
 * Ghép danh sách trang ảnh JPEG thành 1 tệp PDF 1.4 hợp lệ (khổ A4 dọc 595.28 x 841.89 pt).
 * @param {Array<{ dataUrl: string, width: number, height: number }>} pages
 * @returns {Blob}
 */
export function buildPdfFromJpegs(pages) {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error('Chưa có trang ảnh nào để xuất PDF!');
  }

  const pageW = 595.28;
  const pageH = 841.89;
  const margin = 18;
  const objects = []; // 1-indexed via objects[id - 1]
  const pushObj = (bodyBytes) => {
    objects.push(bodyBytes);
    return objects.length;
  };

  // Reserve slots 1 (Catalog) and 2 (Pages)
  objects.push(null); // id 1
  objects.push(null); // id 2
  const pageIds = [];

  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    const iw = Math.max(1, Math.round(p.width || 1200));
    const ih = Math.max(1, Math.round(p.height || 1600));
    const imgBytes = base64ToBytes(dataUrlToBase64(p.dataUrl));

    // Image XObject
    const imgHeader = strBytes(
      `<< /Type /XObject /Subtype /Image /Width ${iw} /Height ${ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
    );
    const imgFooter = strBytes('\nendstream');
    const imgId = pushObj(concatUint8([imgHeader, imgBytes, imgFooter]));

    // Fit image proportionally inside A4 page with margin
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;
    const ratio = Math.min(maxW / iw, maxH / ih);
    const drawW = iw * ratio;
    const drawH = ih * ratio;
    const x = (pageW - drawW) / 2;
    const y = (pageH - drawH) / 2;

    const contentStr = `q\n${drawW.toFixed(2)} 0 0 ${drawH.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm\n/Im0 Do\nQ\n`;
    const contentBytes = strBytes(contentStr);
    const contentId = pushObj(
      concatUint8([
        strBytes(`<< /Length ${contentBytes.length} >>\nstream\n`),
        contentBytes,
        strBytes('\nendstream')
      ])
    );

    const pageId = pushObj(
      strBytes(
        `<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] /Contents ${contentId} 0 R >>`
      )
    );
    pageIds.push(pageId);
  }

  objects[0] = strBytes('<< /Type /Catalog /Pages 2 0 R >>');
  objects[1] = strBytes(
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`
  );

  // Assemble PDF bytes with accurate xref offsets
  const chunks = [strBytes('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n')];
  let offset = chunks[0].length;
  const offsets = [0];

  for (let id = 1; id <= objects.length; id++) {
    offsets.push(offset);
    const head = strBytes(`${id} 0 obj\n`);
    const body = objects[id - 1];
    const tail = strBytes('\nendobj\n');
    chunks.push(head, body, tail);
    offset += head.length + body.length + tail.length;
  }

  const xrefOffset = offset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let id = 1; id <= objects.length; id++) {
    xref += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  chunks.push(strBytes(xref));

  return new Blob(chunks, { type: 'application/pdf' });
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 1500);
}

export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve({ img, rawDataUrl: reader.result });
      img.onerror = () => reject(new Error('Không đọc được ảnh này!'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('Không mở được tệp ảnh!'));
    reader.readAsDataURL(file);
  });
}

/**
 * Xoay ảnh & áp dụng bộ lọc làm nét chữ viết giống máy scan CamScanner.
 * @param {HTMLImageElement} img
 * @param {{ rotation?: number, filter?: 'original' | 'scan' | 'bw', maxSide?: number, quality?: number }} opts
 */
export function renderProcessedPage(img, opts = {}) {
  const rotation = ((opts.rotation || 0) % 360 + 360) % 360;
  const filter = opts.filter || 'scan';
  const maxSide = opts.maxSide || 1400;
  const quality = opts.quality || 0.84;

  const swap = rotation === 90 || rotation === 270;
  const srcW = img.naturalWidth || img.width || 1200;
  const srcH = img.naturalHeight || img.height || 1600;
  const scale = Math.min(1, maxSide / Math.max(srcW, srcH));
  const w = Math.max(1, Math.round((swap ? srcH : srcW) * scale));
  const h = Math.max(1, Math.round((swap ? srcW : srcH) * scale));

  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  if (filter === 'scan') {
    ctx.filter = 'contrast(1.38) brightness(1.12) saturate(0.88)';
  } else if (filter === 'bw') {
    ctx.filter = 'grayscale(1) contrast(1.85) brightness(1.18)';
  }
  const dw = Math.round(srcW * scale);
  const dh = Math.round(srcH * scale);
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();

  return {
    dataUrl: cv.toDataURL('image/jpeg', quality),
    width: w,
    height: h
  };
}

