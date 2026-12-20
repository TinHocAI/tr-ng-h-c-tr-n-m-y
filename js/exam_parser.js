// Bộ đọc & phân tích file đề kiểm tra (.docx Word, .txt, .json) thuần trình duyệt

async function inflateRawBytes(uint8) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('Trình duyệt chưa hỗ trợ giải nén .docx trực tiếp; hãy lưu sang .txt hoặc dán trực tiếp từ Word.');
  }
  const ds = new DecompressionStream('deflate-raw');
  const stream = new Blob([uint8]).stream().pipeThrough(ds);
  return await new Response(stream).text();
}

async function extractDocxParagraphs(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  const decoder = new TextDecoder('utf-8');
  let xmlText = null;

  // Scan ZIP Local File Headers (PK\x03\x04) for word/document.xml
  let offset = 0;
  while (offset + 30 < bytes.length) {
    if (view.getUint32(offset, true) !== 0x04034b50) {
      offset++;
      continue;
    }
    const method = view.getUint16(offset + 8, true);
    const compSize = view.getUint32(offset + 18, true);
    const nameLen = view.getUint16(offset + 26, true);
    const extraLen = view.getUint16(offset + 28, true);
    const fileName = decoder.decode(bytes.subarray(offset + 30, offset + 30 + nameLen));
    const dataStart = offset + 30 + nameLen + extraLen;

    if (fileName === 'word/document.xml') {
      let dataEnd = dataStart + compSize;
      // Handle data descriptor (flag bit 3) if compSize === 0
      if (compSize === 0) {
        let scan = dataStart;
        while (scan + 4 < bytes.length && view.getUint32(scan, true) !== 0x04034b50 && view.getUint32(scan, true) !== 0x02014b50) {
          scan++;
        }
        dataEnd = scan;
      }
      const slice = bytes.subarray(dataStart, dataEnd);
      xmlText = method === 0 ? decoder.decode(slice) : await inflateRawBytes(slice);
      break;
    }
    offset = compSize > 0 ? dataStart + compSize : offset + 4;
  }

  if (!xmlText) {
    throw new Error('Không tìm thấy nội dung word/document.xml trong file .docx.');
  }

  const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const paragraphs = [...doc.getElementsByTagNameNS('*', 'p')];
  const lines = [];

  for (const p of paragraphs) {
    const runs = [...p.getElementsByTagNameNS('*', 'r')];
    let lineText = '';
    let hasHighlightMark = false;

    for (const r of runs) {
      const rPr = r.getElementsByTagNameNS('*', 'rPr')[0];
      let isMarked = false;
      if (rPr) {
        const uEl = rPr.getElementsByTagNameNS('*', 'u')[0];
        const colEl = rPr.getElementsByTagNameNS('*', 'color')[0];
        const colVal = (colEl?.getAttribute('w:val') || colEl?.getAttribute('val') || '').toUpperCase();
        const uVal = uEl?.getAttribute('w:val') || uEl?.getAttribute('val') || '';
        if ((uEl && uVal !== 'none') || (colVal && (colVal.startsWith('FF00') || colVal.startsWith('C000') || colVal.startsWith('E') || colVal === 'RED'))) {
          isMarked = true;
        }
      }
      const tNodes = [...r.getElementsByTagNameNS('*', 't')];
      const txt = tNodes.map((t) => t.textContent).join('');
      if (isMarked && /^\s*[A-D]\s*[.):]/i.test(txt)) {
        hasHighlightMark = true;
      }
      lineText += txt;
    }

    const clean = lineText.trim();
    if (!clean) continue;
    if (hasHighlightMark && !clean.startsWith('*')) {
      lines.push('*' + clean);
    } else {
      lines.push(clean);
    }
  }

  return lines.join('\n');
}

export function parseExamText(rawText) {
  const lines = rawText
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  // Extract optional trailing answer key e.g. "Đáp án: 1A 2C 3D" or "1.A 2.B"
  const answerKeyMap = {};
  const filteredLines = [];
  for (const ln of lines) {
    if (/^(?:Đáp án|Bảng đáp án|Key)\s*[:\-]/i.test(ln) || /^(\d+\s*[.\-:]?\s*[A-D]\s*[,;\s]*){3,}$/i.test(ln)) {
      const pairs = ln.matchAll(/(\d+)\s*[.\-:]?\s*([A-D])/gi);
      for (const m of pairs) {
        answerKeyMap[Number(m[1])] = m[2].toUpperCase().charCodeAt(0) - 65;
      }
    } else {
      filteredLines.push(ln);
    }
  }

  // Group into question blocks starting with "Câu X:" or "1."
  const blocks = [];
  let curBlock = null;
  for (const ln of filteredLines) {
    if (/^(?:Câu|Bài)\s*\d+\s*[:.)]/i.test(ln) || /^\d+\s*[.)]\s+\S/.test(ln)) {
      if (curBlock) blocks.push(curBlock);
      curBlock = [ln];
    } else if (curBlock) {
      curBlock.push(ln);
    }
  }
  if (curBlock) blocks.push(curBlock);

  const questions = [];
  blocks.forEach((blk, idx) => {
    const qNumMatch = blk[0].match(/^(?:Câu|Bài)?\s*(\d+)/i);
    const qNum = qNumMatch ? Number(qNumMatch[1]) : idx + 1;
    const qTitle = blk[0].replace(/^(?:(?:Câu|Bài)\s*\d+\s*[:.)]|\d+\s*[.)])\s*/i, '').trim();

    // Join remaining lines and split inline options like "A. ... B. ... C. ... D. ..."
    const restLines = blk.slice(1);
    const opts = [];
    const statements = [];
    let ans = answerKeyMap[qNum] ?? 0;

    for (const rln of restLines) {
      // Check True/False a) b) c) d)
      if (/^[a-d]\)\s+/i.test(rln)) {
        const isTrue = /\(Đ\)|\[Đ\]|Đúng$/i.test(rln);
        statements.push({
          text: rln.replace(/\((Đ|S)\)|\[(Đ|S)\]/gi, '').trim(),
          ans: isTrue
        });
        continue;
      }

      // Split if multiple options are on the same line (e.g. "A. 10   B. 20   C. 30   D. 40")
      const splitInline = rln.split(/(?=(?:\*\s*)?[A-D][.):]\s+)/g).map((s) => s.trim()).filter(Boolean);
      for (const seg of splitInline) {
        if (/^(?:\*\s*)?[A-D][.):]\s+/i.test(seg)) {
          if (seg.startsWith('*')) ans = opts.length;
          opts.push(seg.replace(/^\*?\s*[A-D][.):]\s*/i, '').trim());
        }
      }
    }

    if (statements.length >= 2) {
      questions.push({ type: 'tf', q: qTitle, statements, explain: 'Câu hỏi Đúng/Sai từ file của Thầy/Cô.' });
    } else if (opts.length >= 2) {
      while (opts.length < 4) opts.push('Phương án khác');
      questions.push({
        type: 'mcq',
        q: qTitle,
        opts: opts.slice(0, 4),
        ans: Math.min(ans, 3),
        explain: 'Câu hỏi từ file đề của Thầy/Cô.'
      });
    } else if (qTitle.length > 4) {
      questions.push({
        type: 'short',
        q: qTitle,
        accepted: ['Đáp án GV'],
        unit: '',
        explain: 'Câu hỏi tự luận / trả lời ngắn từ file của Thầy/Cô.'
      });
    }
  });

  return questions;
}

export async function parseUploadedExamFile(file) {
  const name = (file.name || '').toLowerCase();
  if (name.endsWith('.json')) {
    const raw = await file.text();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : parsed.quizzes || [];
  }
  if (name.endsWith('.docx')) {
    const buf = await file.arrayBuffer();
    const text = await extractDocxParagraphs(buf);
    return parseExamText(text);
  }
  // .txt or other plain text
  const text = await file.text();
  return parseExamText(text);
}

