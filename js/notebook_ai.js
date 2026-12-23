// Sổ Tay Scan Vở AI — Chụp/tải nhiều ảnh vở → Làm nét → Ghép 1 tệp PDF (A4)
// → OCR / Tóm tắt bài học → Tạo câu hỏi 3 dạng (MCQ, Đúng/Sai 4 ý, Trả lời ngắn) → Hỏi đáp trực tiếp với Gia sư AI
import {
  buildPdfFromJpegs,
  downloadBlob,
  loadImageFromFile,
  renderProcessedPage,
  dataUrlToBase64
} from './pdf_builder.js';

const AI_KEY_STORAGE = 'thtm_gemini_client_key_v1';
const SAVED_NOTES_KEY = 'thtm_scanned_notebooks_v1';

const SUBJECT_LIST = [
  'Toán học', 'Vật lí', 'Hóa học', 'Sinh học',
  'Ngữ văn', 'Lịch sử', 'Địa lí', 'GDKT & PL',
  'Tiếng Anh', 'Tin học', 'Công nghệ'
];

function getClientApiKey() {
  try { return localStorage.getItem(AI_KEY_STORAGE) || ''; } catch { return ''; }
}
function setClientApiKey(k) {
  try {
    const c = String(k || '').trim();
    if (c) localStorage.setItem(AI_KEY_STORAGE, c);
    else localStorage.removeItem(AI_KEY_STORAGE);
  } catch { /* ignore */ }
}

function loadSavedNotes() {
  try {
    const raw = localStorage.getItem(SAVED_NOTES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}
function saveNotesList(list) {
  try { localStorage.setItem(SAVED_NOTES_KEY, JSON.stringify(list.slice(0, 12))); } catch { /* ignore */ }
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMdLite(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="nb-code">$1</code>')
    .replace(/\n/g, '<br/>');
}

async function checkAiStatus() {
  try {
    const r = await fetch('/api/ai/status');
    const d = await r.json();
    return { serverConfigured: Boolean(d.configured), model: d.model || 'gemini-2.5-flash' };
  } catch {
    return { serverConfigured: false, model: 'gemini-2.5-flash' };
  }
}

async function callAiApi({ prompt, systemPrompt, images = [], history = [], jsonMode = false, temperature = 0.4 }) {
  const clientApiKey = getClientApiKey();
  const res = await fetch('/api/ai/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, systemPrompt, images, history, jsonMode, temperature, clientApiKey })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    const err = new Error(data.error || 'Chưa kết nối được AI.');
    err.needKey = Boolean(data.needKey);
    throw err;
  }
  return data.text || '';
}

// ============================================================================
// OFFLINE SMART FALLBACKS (Hoạt động bình thường ngay cả khi chưa nhập API Key)
// ============================================================================
function buildOfflineSummary(rawText, title, subject) {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 6);
  const sentences = lines.length
    ? lines
    : ['Chưa có nội dung chữ để tóm tắt. Hãy bấm "🔍 Đọc chữ OCR" (cần AI key) hoặc dán/gõ nội dung bài học vào ô bên trên!'];

  const bullets = sentences.slice(0, 6).map((s) => s.replace(/^[-*•\d.)]+\s*/, ''));
  const formulas = sentences.filter((s) => /[=→⇒≈±²³πΔλΩ%]|\b\d{4}\b|\b\d+\s*(cm|m|kg|N|J|W|V|A|mol|Hz)\b/i.test(s)).slice(0, 5);
  const stop = new Set(['những', 'được', 'trong', 'công', 'thức', 'không', 'người', 'chúng', 'bằng', 'theo', 'với', 'hoặc', 'nhưng', 'trên', 'dưới', 'của', 'cho', 'các', 'một', 'này', 'khi', 'như', 'rất', 'hơn', 'đến', 'tại']);
  const freq = {};
  for (const w of String(rawText || '').toLowerCase().match(/[\p{L}]{4,}/gu) || []) {
    if (!stop.has(w)) freq[w] = (freq[w] || 0) + 1;
  }
  const keywords = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([w]) => w);

  return {
    title: title || `Tóm tắt ${subject}`,
    bullets,
    formulas: formulas.length ? formulas : ['(Hãy nhập/dán thêm công thức hoặc mốc số liệu quan trọng để nổi bật ở đây)'],
    keywords: keywords.length ? keywords : [subject.toLowerCase(), 'trọng tâm', 'ôn thi'],
    source: 'offline'
  };
}

function buildOfflineQuiz(rawText, subject, counts) {
  const sents = String(rawText || '')
    .split(/[\n.!?]+/)
    .map((s) => s.trim().replace(/^[-*•\d.)]+\s*/, ''))
    .filter((s) => s.length >= 16);

  const fallbackPool = [
    `Nội dung trọng tâm môn ${subject} cần nắm vững khái niệm cốt lõi trước khi làm bài tập vận dụng`,
    `Khi giải bài toán ${subject}, cần kiểm tra kỹ điều kiện xác định và đơn vị đo chuẩn`,
    `Vận dụng sơ đồ tư duy và tự kiểm tra bằng câu hỏi ngắn giúp ghi nhớ kiến thức lâu hơn`
  ];
  const pool = sents.length >= 3 ? sents : [...sents, ...fallbackPool];

  const mcq = [];
  for (let i = 0; i < counts.mcq; i++) {
    const fact = pool[i % pool.length];
    const words = fact.split(/\s+/);
    const keyIdx = Math.max(0, Math.min(words.length - 1, Math.floor(words.length * 0.6)));
    const answerWord = words[keyIdx].replace(/[.,;:!?()"]/g, '');
    const masked = words.map((w, idx) => (idx === keyIdx ? '______' : w)).join(' ');
    const distractors = ['yếu tố phụ ngẫu nhiên', 'giá trị không đổi bằng 0', 'trường hợp ngược lại hoàn toàn'];
    const opts = [answerWord, ...distractors];
    mcq.push({
      q: `Điền cụm từ thích hợp theo bài học ${subject}: "${masked}"`,
      opts,
      ans: 0,
      explain: `Câu gốc trong bài vở: "${fact}"`
    });
  }

  const tf = [];
  for (let i = 0; i < counts.tf; i++) {
    const base = [0, 1, 2, 3].map((k) => pool[(i * 2 + k) % pool.length]);
    tf.push({
      stem: `Dựa vào bài chép môn ${subject}, xét tính Đúng / Sai của các mệnh đề sau:`,
      items: [
        { label: 'a', text: base[0], answer: true },
        { label: 'b', text: `${base[1]} (khẳng định đúng với nội dung bài học).`, answer: true },
        { label: 'c', text: `Không cần ghi nhớ hoặc áp dụng ý: "${base[2].slice(0, 70)}..." khi làm bài.`, answer: false },
        { label: 'd', text: `Có thể kết hợp ý "${base[3].slice(0, 65)}..." để giải bài tập tổng hợp.`, answer: true }
      ],
      explain: 'Các ý Đúng bám sát bài chép của bạn; hãy bật Gemini AI trong Cài đặt để AI sinh đề phản biện sắc bén hơn!'
    });
  }

  const short = [];
  for (let i = 0; i < counts.short; i++) {
    const fact = pool[(i + 1) % pool.length];
    const nums = fact.match(/\d+(?:[.,]\d+)?/);
    const ans = nums ? nums[0] : (fact.split(/\s+/).slice(-2).join(' ').replace(/[.,;:!?]/g, ''));
    short.push({
      q: nums
        ? `Theo bài học ${subject}, con số nào xuất hiện trong ý: "${fact.replace(nums[0], '___')}"?`
        : `Hoàn thiện từ cuối trong ý trọng tâm sau: "${fact.split(/\s+/).slice(0, -2).join(' ')} ___"`,
      answer: ans,
      explain: `Đáp án tham chiếu từ bài học: "${fact}"`
    });
  }

  return { mcq, tf, short, source: 'offline' };
}

function safeParseJson(raw) {
  const s = String(raw || '').trim().replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  return JSON.parse(s);
}

// ============================================================================
// MAIN UI: SỔ TAY SCAN VỞ AI
// ============================================================================
export function mountNotebookAiHub(container, ctx = {}) {
  let activeTab = 'scan'; // 'scan' | 'study' | 'chat'
  let pages = []; // { id, img, rotation, filter, processed: {dataUrl, width, height}, aiThumb: {dataUrl} }
  let lessonTitle = 'Bài ghi chép mới';
  let subject = 'Toán học';
  let grade = 11;
  let lessonText = '';
  let summaryData = null;
  let quizData = null;
  let quizCounts = { mcq: 4, tf: 2, short: 2 };
  let userAnswers = { mcq: {}, tf: {}, short: {} };
  let quizChecked = false;
  let chatMessages = [
    {
      role: 'model',
      text: 'Chào bạn! Mình là **Gia sư AI Trường Học Trên Mây** ✨\nHãy chụp/tải ảnh vở ở tab **📸 Chụp ảnh & PDF**, hoặc dán nội dung bài học rồi hỏi mình bất cứ điều gì nhé!'
    }
  ];
  let socraticMode = true;
  let attachImages = true;
  let showSettings = false;
  let busyMsg = '';
  let serverStatus = { serverConfigured: false, model: 'gemini-2.5-flash' };
  let savedNotes = loadSavedNotes();

  const notify = (msg) => {
    if (typeof ctx.showToast === 'function') ctx.showToast(msg);
  };

  checkAiStatus().then((st) => {
    serverStatus = st;
    const badge = container.querySelector('#nb-ai-badge');
    if (badge) badge.textContent = aiReady() ? '🟢 AI Sẵn sàng' : '🟡 Chế độ Offline (Cài key để bật AI)';
  });

  function aiReady() {
    return serverStatus.serverConfigured || Boolean(getClientApiKey());
  }

  function buildPageProcessed(p) {
    p.processed = renderProcessedPage(p.img, { rotation: p.rotation, filter: p.filter, maxSide: 1350, quality: 0.82 });
    p.aiThumb = renderProcessedPage(p.img, { rotation: p.rotation, filter: p.filter === 'original' ? 'original' : 'scan', maxSide: 960, quality: 0.72 });
  }

  function getAiImagesPayload() {
    return pages.slice(0, 4).map((p) => ({
      mimeType: 'image/jpeg',
      data: dataUrlToBase64((p.aiThumb || p.processed).dataUrl)
    }));
  }

  async function addImageFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    busyMsg = `Đang xử lý & làm nét ${files.length} trang vở...`;
    render();
    for (const f of files) {
      try {
        const { img } = await loadImageFromFile(f);
        const page = {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          img,
          rotation: 0,
          filter: 'scan',
          processed: null,
          aiThumb: null
        };
        buildPageProcessed(page);
        pages.push(page);
      } catch (e) {
        notify(`⚠️ ${e.message}`);
      }
    }
    busyMsg = '';
    notify(`📸 Đã thêm ${files.length} trang vở! Bạn có thể xoay, đổi bộ lọc hoặc Xuất PDF ngay.`);
    render();
  }

  function handleExportPdf() {
    if (!pages.length) {
      notify('⚠️ Hãy chụp hoặc tải ít nhất 1 ảnh trang vở trước nhé!');
      return;
    }
    try {
      const blob = buildPdfFromJpegs(pages.map((p) => p.processed));
      const safeName = (lessonTitle || 'so-vo-scan').replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '_') || 'so-vo-scan';
      downloadBlob(blob, `${safeName}.pdf`);
      notify(`📄 Đã xuất tệp PDF "${safeName}.pdf" (${pages.length} trang khổ A4)!`);
      if (typeof ctx.addReward === 'function') {
        ctx.addReward(60, 1, '📄 Đã đóng gói vở thành tệp PDF! (+60 Xu • +1 Sao)');
      }
    } catch (e) {
      notify(`⚠️ Lỗi xuất PDF: ${e.message}`);
    }
  }

  function handleSaveToShelf() {
    if (!pages.length && !lessonText.trim()) {
      notify('⚠️ Chưa có ảnh vở hoặc nội dung bài học để lưu!');
      return;
    }
    const entry = {
      id: String(Date.now()),
      title: lessonTitle || 'Bài ghi chép',
      subject,
      grade,
      pageCount: pages.length,
      date: new Date().toLocaleDateString('vi-VN'),
      text: lessonText.slice(0, 6000),
      summary: summaryData,
      thumb: pages[0]?.aiThumb?.dataUrl ? pages[0].aiThumb.dataUrl.slice(0, 220000) : ''
    };
    // Keep storage compact
    if (entry.thumb.length > 200000) entry.thumb = '';
    savedNotes.unshift(entry);
    saveNotesList(savedNotes);
    notify(`💾 Đã lưu "${entry.title}" vào Tủ Vở Đã Quét!`);
    render();
  }

  async function handleOcrExtract() {
    if (!pages.length) {
      notify('⚠️ Hãy chụp hoặc tải ít nhất 1 ảnh vở để AI đọc chữ!');
      return;
    }
    if (!aiReady()) {
      showSettings = true;
      activeTab = 'study';
      notify('🔑 Để AI đọc chữ viết tay từ ảnh vở, hãy cấu hình GEMINI_API_KEY trong nút Cài đặt AI (hoặc tự gõ/dán nội dung vào ô).');
      render();
      return;
    }
    busyMsg = '🔍 AI đang đọc chữ viết tay trên các trang vở...';
    render();
    try {
      const text = await callAiApi({
        systemPrompt: 'Bạn là trợ lý OCR chuyên đọc vở ghi chép học sinh THPT Việt Nam. Giữ nguyên công thức toán/lý/hóa bằng ký hiệu dễ đọc (x^2, H2SO4, →). Không bịa thêm nội dung ngoài ảnh.',
        prompt: `Hãy chép lại chính xác và gọn gàng toàn bộ nội dung chữ viết trong ${Math.min(pages.length, 4)} trang vở này (môn ${subject}, lớp ${grade}). Chia theo đề mục rõ ràng.`,
        images: getAiImagesPayload(),
        temperature: 0.15
      });
      lessonText = text;
      activeTab = 'study';
      notify('✅ AI đã đọc xong chữ trong vở! Hãy bấm Tóm tắt hoặc Tạo câu hỏi nhé!');
    } catch (e) {
      notify(`⚠️ ${e.message}`);
    } finally {
      busyMsg = '';
      render();
    }
  }

  async function handleSummarize() {
    if (!lessonText.trim() && !pages.length) {
      notify('⚠️ Hãy chụp ảnh vở hoặc dán nội dung bài học trước khi tóm tắt!');
      return;
    }
    busyMsg = '🧠 Đang tóm tắt trọng tâm bài học...';
    render();
    try {
      if (aiReady()) {
        const prompt = `Hãy tóm tắt bài học môn ${subject} (Lớp ${grade}), tiêu đề "${lessonTitle}".
Nội dung chữ (nếu có):
${lessonText || '(Đọc trực tiếp từ ảnh vở đính kèm)'}

Trả về JSON đúng cấu trúc:
{
  "title": "Tiêu đề ngắn gọn",
  "bullets": ["Ý chính 1", "Ý chính 2", "... (4 đến 7 ý ngắn gọn dễ thuộc)"],
  "formulas": ["Công thức / mốc thời gian / định nghĩa quan trọng"],
  "keywords": ["từ khóa 1", "từ khóa 2", "... (5 đến 8 từ)"]
}`;
        const raw = await callAiApi({
          systemPrompt: 'Bạn là giáo viên THPT Việt Nam tóm tắt bài học theo chương trình mới Kết nối tri thức. Luôn trả JSON hợp lệ.',
          prompt,
          images: lessonText.trim() ? [] : getAiImagesPayload(),
          jsonMode: true,
          temperature: 0.3
        });
        const parsed = safeParseJson(raw);
        summaryData = {
          title: parsed.title || lessonTitle,
          bullets: Array.isArray(parsed.bullets) ? parsed.bullets : [],
          formulas: Array.isArray(parsed.formulas) ? parsed.formulas : [],
          keywords: Array.isArray(parsed.keywords) ? parsed.keywords : [],
          source: 'ai'
        };
      } else {
        summaryData = buildOfflineSummary(lessonText, lessonTitle, subject);
      }
      notify(summaryData.source === 'ai' ? '✨ AI đã tóm tắt xong bài học!' : '🧠 Đã tóm tắt nhanh (Chế độ Offline)!');
    } catch (e) {
      summaryData = buildOfflineSummary(lessonText, lessonTitle, subject);
      notify(`⚠️ Chưa gọi được AI (${e.message}) — đã dùng tóm tắt Offline!`);
    } finally {
      busyMsg = '';
      render();
    }
  }

  async function handleGenerateQuiz() {
    if (!lessonText.trim() && !pages.length) {
      notify('⚠️ Hãy chụp ảnh vở hoặc dán nội dung bài học để tạo câu hỏi!');
      return;
    }
    busyMsg = '📝 Đang biên soạn bộ câu hỏi 3 dạng chuẩn thi THPT mới...';
    render();
    userAnswers = { mcq: {}, tf: {}, short: {} };
    quizChecked = false;
    try {
      if (aiReady()) {
        const prompt = `Hãy tạo bộ câu hỏi ôn tập môn ${subject} (Lớp ${grade}) bám sát bài học "${lessonTitle}":
- ${quizCounts.mcq} câu Trắc nghiệm 4 lựa chọn (mcq)
- ${quizCounts.tf} câu Đúng/Sai gồm ĐÚNG 4 ý a, b, c, d (tf)
- ${quizCounts.short} câu Trả lời ngắn (short, đáp án ngắn gọn 1-3 từ hoặc số)

Nội dung bài học:
${lessonText || '(Đọc trực tiếp từ ảnh vở đính kèm)'}

Trả về JSON đúng cấu trúc:
{
  "mcq": [{ "q": "...", "opts": ["A", "B", "C", "D"], "ans": 0, "explain": "..." }],
  "tf": [{ "stem": "...", "items": [{"label":"a","text":"...","answer":true},{"label":"b","text":"...","answer":false},{"label":"c","text":"...","answer":true},{"label":"d","text":"...","answer":false}], "explain": "..." }],
  "short": [{ "q": "...", "answer": "...", "explain": "..." }]
}`;
        const raw = await callAiApi({
          systemPrompt: 'Bạn là giáo viên THPT Việt Nam ra đề theo đúng cấu trúc đề thi tốt nghiệp THPT mới (Phần I MCQ, Phần II Đúng/Sai 4 ý, Phần III Trả lời ngắn). Luôn trả JSON hợp lệ.',
          prompt,
          images: lessonText.trim() ? [] : getAiImagesPayload(),
          jsonMode: true,
          temperature: 0.45
        });
        const parsed = safeParseJson(raw);
        quizData = {
          mcq: Array.isArray(parsed.mcq) ? parsed.mcq : [],
          tf: Array.isArray(parsed.tf) ? parsed.tf : [],
          short: Array.isArray(parsed.short) ? parsed.short : [],
          source: 'ai'
        };
      } else {
        quizData = buildOfflineQuiz(lessonText, subject, quizCounts);
      }
      notify(quizData.source === 'ai' ? '🎉 AI đã tạo xong bộ câu hỏi 3 dạng!' : '📝 Đã tạo bộ câu hỏi khung (Chế độ Offline)!');
    } catch (e) {
      quizData = buildOfflineQuiz(lessonText, subject, quizCounts);
      notify(`⚠️ Lỗi AI (${e.message}) — đã tạo bộ câu hỏi dự phòng!`);
    } finally {
      busyMsg = '';
      render();
    }
  }

  async function handleSendChat(questionText) {
    const q = String(questionText || '').trim();
    if (!q) return;
    chatMessages.push({ role: 'user', text: q });
    busyMsg = '🤖 Gia sư AI đang suy nghĩ...';
    render();
    scrollChatBottom();

    try {
      if (aiReady()) {
        const sys = socraticMode
          ? `Bạn là Gia sư AI thân thiện của Học viện THPT "Trường Học Trên Mây" (môn ${subject}, lớp ${grade}). Áp dụng phương pháp gợi mở: giải thích dễ hiểu, ngắn gọn, dùng bullet rõ ràng, gợi ý từng bước để học sinh tự hiểu thay vì giải hộ máy móc.`
          : `Bạn là Gia sư AI của Học viện THPT "Trường Học Trên Mây" (môn ${subject}, lớp ${grade}). Trả lời chính xác, súc tích, dễ hiểu, có ví dụ minh họa thực tế.`;
        const contextPrefix = lessonText.trim()
          ? `[Ngữ cảnh bài vở "${lessonTitle}"]:\n${lessonText.slice(0, 4000)}\n\n[Câu hỏi học sinh]: `
          : '';
        const history = chatMessages.slice(-8, -1).map((m) => ({ role: m.role, text: m.text }));
        const reply = await callAiApi({
          systemPrompt: sys,
          prompt: `${contextPrefix}${q}`,
          images: attachImages && pages.length ? getAiImagesPayload().slice(0, 2) : [],
          history,
          temperature: 0.5
        });
        chatMessages.push({ role: 'model', text: reply });
      } else {
        const sum = buildOfflineSummary(lessonText, lessonTitle, subject);
        chatMessages.push({
          role: 'model',
          text: `🟡 **Đang ở chế độ Offline** (chưa nhập Gemini API Key trong nút **⚙️ Cài đặt AI**).\nDựa trên ghi chép hiện có của bạn:\n• ${sum.bullets.slice(0, 3).join('\n• ')}\n\n💡 Bấm **⚙️ Cài đặt AI** phía trên để dán API Key miễn phí — khi đó mình có thể đọc chữ viết tay và trả lời sâu mọi câu hỏi!`
        });
      }
    } catch (e) {
      chatMessages.push({ role: 'model', text: `⚠️ Không gọi được AI: ${e.message}` });
    } finally {
      busyMsg = '';
      render();
      scrollChatBottom();
    }
  }

  function scrollChatBottom() {
    setTimeout(() => {
      const box = container.querySelector('#nb-chat-log');
      if (box) box.scrollTop = box.scrollHeight;
    }, 30);
  }

  function renderQuizHtml() {
    if (!quizData) return '';
    let html = `<div class="nb-quiz-wrap">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <strong>📝 Bộ Câu Hỏi Ôn Tập ${quizData.source === 'ai' ? '(AI Gemini)' : '(Offline)'}</strong>
        <button type="button" class="primary-game-btn" id="nb-check-quiz" style="padding:5px 14px;font-size:0.76rem;">✅ Nộp bài &amp; Chấm điểm</button>
      </div>`;

    if (quizData.mcq.length) {
      html += `<div class="nb-q-sec-title">Phần I — Trắc nghiệm 4 lựa chọn (${quizData.mcq.length} câu)</div>`;
      quizData.mcq.forEach((q, qi) => {
        const chosen = userAnswers.mcq[qi];
        html += `<div class="nb-q-card">
          <div class="nb-q-text">Câu ${qi + 1}: ${escapeHtml(q.q)}</div>
          <div class="nb-opts-grid">
            ${(q.opts || []).map((opt, oi) => {
              let cls = 'quiz-opt-btn nb-mcq-opt';
              if (quizChecked) {
                if (oi === q.ans) cls += ' correct';
                else if (chosen === oi) cls += ' wrong';
              } else if (chosen === oi) {
                cls += ' selected-opt';
              }
              return `<button type="button" class="${cls}" data-qi="${qi}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${quizChecked ? `<div class="nb-explain">💡 ${escapeHtml(q.explain || '')}</div>` : ''}
        </div>`;
      });
    }

    if (quizData.tf.length) {
      html += `<div class="nb-q-sec-title">Phần II — Đúng / Sai 4 ý (${quizData.tf.length} câu)</div>`;
      quizData.tf.forEach((q, qi) => {
        const ansObj = userAnswers.tf[qi] || {};
        html += `<div class="nb-q-card">
          <div class="nb-q-text">Câu ${qi + 1}: ${escapeHtml(q.stem)}</div>
          <div style="display:grid;gap:5px;margin-top:6px;">
            ${(q.items || []).map((it, ii) => {
              const cur = ansObj[ii];
              const isOk = quizChecked && cur === it.answer;
              const isBad = quizChecked && cur !== undefined && cur !== it.answer;
              return `<div class="nb-tf-row ${isOk ? 'ok' : isBad ? 'bad' : ''}">
                <span style="flex:1;font-size:0.8rem;"><strong>${it.label})</strong> ${escapeHtml(it.text)}</span>
                <div style="display:flex;gap:4px;">
                  <button type="button" class="nb-tf-btn ${cur === true ? 'picked-t' : ''}" data-qi="${qi}" data-ii="${ii}" data-val="true">Đúng</button>
                  <button type="button" class="nb-tf-btn ${cur === false ? 'picked-f' : ''}" data-qi="${qi}" data-ii="${ii}" data-val="false">Sai</button>
                </div>
                ${quizChecked ? `<span style="font-size:0.74rem;font-weight:900;">${it.answer ? '✓ Đ' : '✗ S'}</span>` : ''}
              </div>`;
            }).join('')}
          </div>
          ${quizChecked ? `<div class="nb-explain">💡 ${escapeHtml(q.explain || '')}</div>` : ''}
        </div>`;
      });
    }

    if (quizData.short.length) {
      html += `<div class="nb-q-sec-title">Phần III — Trả lời ngắn (${quizData.short.length} câu)</div>`;
      quizData.short.forEach((q, qi) => {
        const val = userAnswers.short[qi] || '';
        const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, '');
        const ok = quizChecked && norm(val) === norm(q.answer);
        html += `<div class="nb-q-card">
          <div class="nb-q-text">Câu ${qi + 1}: ${escapeHtml(q.q)}</div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap;">
            <input type="text" class="lab-input nb-short-inp" data-qi="${qi}" value="${escapeHtml(val)}" placeholder="Nhập câu trả lời ngắn..." style="max-width:240px;" />
            ${quizChecked ? `<span style="font-size:0.78rem;font-weight:900;color:${ok ? '#15803d' : '#dc2626'};">${ok ? '✅ Chính xác!' : `❌ Đáp án: ${escapeHtml(q.answer)}`}</span>` : ''}
          </div>
          ${quizChecked ? `<div class="nb-explain">💡 ${escapeHtml(q.explain || '')}</div>` : ''}
        </div>`;
      });
    }

    html += `</div>`;
    return html;
  }

  function render() {
    container.innerHTML = `
      <div class="nb-header-bar">
        <div>
          <h2 class="modal-title" style="margin:0;">📓 Sổ Tay Scan Vở &amp; Gia Sư AI</h2>
          <p class="modal-subtitle" style="margin:3px 0 0;">Chụp ảnh vở → Xuất 1 tệp PDF → Tóm tắt bài → Tạo đề 3 dạng → Hỏi đáp AI trực tiếp</p>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
          <span id="nb-ai-badge" class="nb-status-pill">${aiReady() ? '🟢 AI Sẵn sàng' : '🟡 Chế độ Offline'}</span>
          <button type="button" class="quiz-opt-btn" id="nb-cfg-toggle" style="padding:5px 10px;font-size:0.74rem;">⚙️ Cài đặt AI</button>
        </div>
      </div>

      ${showSettings ? `
        <div class="nb-settings-box">
          <div style="font-size:0.8rem;font-weight:900;color:#0f172a;margin-bottom:4px;">⚙️ Cấu hình Gemini AI (Đọc chữ viết tay, Tóm tắt, Tạo đề &amp; Hỏi đáp)</div>
          <div style="font-size:0.74rem;color:#475569;margin-bottom:6px;">
            • Trạng thái máy chủ (<code>.env GEMINI_API_KEY</code>): <strong>${serverStatus.serverConfigured ? '✅ Đã cấu hình (bảo mật cho cả lớp)' : 'Chưa đặt trên server'}</strong><br/>
            • Hoặc nhập API Key cá nhân bên dưới để thử nghiệm ngay (chỉ lưu trong trình duyệt của máy này):
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <input type="password" id="nb-key-inp" class="lab-input" style="flex:1;min-width:220px;" value="${escapeHtml(getClientApiKey())}" placeholder="Dán Gemini API Key (AIza...)" />
            <button type="button" class="primary-game-btn" id="nb-key-save" style="padding:6px 14px;font-size:0.76rem;">Lưu Key</button>
            <button type="button" class="quiz-opt-btn" id="nb-key-clear" style="padding:6px 11px;font-size:0.75rem;">Xóa Key</button>
          </div>
        </div>
      ` : ''}

      <div class="hub-tabs-bar" style="margin:10px 0;">
        <button type="button" class="hub-tab-btn ${activeTab === 'scan' ? 'active' : ''}" data-nbtab="scan">📸 Chụp ảnh &amp; Xuất PDF (${pages.length})</button>
        <button type="button" class="hub-tab-btn ${activeTab === 'study' ? 'active' : ''}" data-nbtab="study">🧠 Tóm tắt &amp; Đề 3 dạng</button>
        <button type="button" class="hub-tab-btn ${activeTab === 'chat' ? 'active' : ''}" data-nbtab="chat">💬 Hỏi đáp Gia sư AI</button>
      </div>

      ${busyMsg ? `<div class="nb-busy-banner">⏳ ${escapeHtml(busyMsg)}</div>` : ''}

      <div id="nb-tab-body"></div>
    `;

    container.querySelector('#nb-cfg-toggle')?.addEventListener('click', () => {
      showSettings = !showSettings;
      render();
    });
    container.querySelector('#nb-key-save')?.addEventListener('click', () => {
      setClientApiKey(container.querySelector('#nb-key-inp').value);
      showSettings = false;
      notify(aiReady() ? '🟢 Đã bật Gemini AI thành công!' : '🟡 Chưa có API Key — đang dùng chế độ Offline.');
      render();
    });
    container.querySelector('#nb-key-clear')?.addEventListener('click', () => {
      setClientApiKey('');
      notify('Đã xóa API Key cá nhân khỏi trình duyệt.');
      render();
    });
    container.querySelectorAll('[data-nbtab]').forEach((b) => {
      b.addEventListener('click', () => {
        activeTab = b.dataset.nbtab;
        render();
        if (activeTab === 'chat') scrollChatBottom();
      });
    });

    const body = container.querySelector('#nb-tab-body');

    if (activeTab === 'scan') {
      body.innerHTML = `
        <div class="lab-box">
          <div class="nb-meta-row">
            <input type="text" id="nb-title" class="lab-input" style="flex:2;min-width:170px;" value="${escapeHtml(lessonTitle)}" placeholder="Tên bài học (VD: Định luật II Newton)..." />
            <select id="nb-subj" class="lab-select" style="flex:1;min-width:120px;">
              ${SUBJECT_LIST.map((s) => `<option value="${s}" ${s === subject ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
            <select id="nb-grade" class="lab-select" style="max-width:110px;">
              ${[10, 11, 12].map((g) => `<option value="${g}" ${g === grade ? 'selected' : ''}>Lớp ${g}</option>`).join('')}
            </select>
          </div>

          <div class="nb-upload-row">
            <label class="primary-game-btn nb-file-btn">
              📷 Chụp ảnh vở
              <input type="file" id="nb-cam-inp" accept="image/*" capture="environment" multiple hidden />
            </label>
            <label class="quiz-opt-btn nb-file-btn">
              🖼️ Tải nhiều ảnh
              <input type="file" id="nb-file-inp" accept="image/*" multiple hidden />
            </label>
            <button type="button" class="primary-game-btn" id="nb-export-pdf" style="background:linear-gradient(135deg,#dc2626,#ea580c);">📄 Xuất 1 tệp PDF (A4)</button>
            <button type="button" class="primary-game-btn" id="nb-ocr-btn" style="background:linear-gradient(135deg,#7c3aed,#2563eb);">🔍 Đọc chữ OCR AI</button>
            <button type="button" class="quiz-opt-btn" id="nb-save-shelf" style="padding:7px 12px;font-size:0.76rem;">💾 Lưu Tủ vở</button>
          </div>

          ${pages.length === 0 ? `
            <div class="nb-empty-drop">
              <div style="font-size:2.3rem;">📸📄</div>
              <strong>Chưa có trang vở nào</strong>
              <span>Bấm <b>📷 Chụp ảnh vở</b> (trên điện thoại/webcam) hoặc <b>🖼️ Tải nhiều ảnh</b> để ghép thành 1 tệp PDF khổ A4 sắc nét!</span>
            </div>
          ` : `
            <div class="nb-pages-grid">
              ${pages.map((p, idx) => `
                <div class="nb-page-card">
                  <div class="nb-page-num">Trang ${idx + 1}</div>
                  <img src="${p.aiThumb ? p.aiThumb.dataUrl : p.processed.dataUrl}" alt="Trang ${idx + 1}" />
                  <div class="nb-page-actions">
                    <button type="button" class="nb-mini-btn" data-act="left" data-i="${idx}" title="Sang trái" ${idx === 0 ? 'disabled' : ''}>◀</button>
                    <button type="button" class="nb-mini-btn" data-act="right" data-i="${idx}" title="Sang phải" ${idx === pages.length - 1 ? 'disabled' : ''}>▶</button>
                    <button type="button" class="nb-mini-btn" data-act="rot" data-i="${idx}" title="Xoay 90°">↻</button>
                    <button type="button" class="nb-mini-btn" data-act="flt" data-i="${idx}" title="Đổi bộ lọc: Gốc / Scan sáng / Trắng đen">
                      ${p.filter === 'scan' ? '✨' : p.filter === 'bw' ? '◼️' : '🖼️'}
                    </button>
                    <button type="button" class="nb-mini-btn del" data-act="del" data-i="${idx}" title="Xóa trang">✕</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}

          ${savedNotes.length ? `
            <div style="margin-top:14px;padding-top:10px;border-top:1.5px dashed #cbd5e1;">
              <div style="font-size:0.78rem;font-weight:900;color:#334155;margin-bottom:6px;">📚 Tủ Vở Đã Lưu (${savedNotes.length})</div>
              <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;">
                ${savedNotes.map((n, ni) => `
                  <div class="nb-shelf-card">
                    <div style="font-weight:900;font-size:0.78rem;color:#0f172a;">${escapeHtml(n.title)}</div>
                    <div style="font-size:0.7rem;color:#64748b;">${escapeHtml(n.subject)} • Lớp ${n.grade} • ${n.pageCount} trang • ${n.date}</div>
                    <div style="display:flex;gap:5px;margin-top:5px;">
                      <button type="button" class="quiz-opt-btn nb-load-note" data-ni="${ni}" style="padding:3px 8px;font-size:0.7rem;">Mở ôn</button>
                      <button type="button" class="quiz-opt-btn nb-del-note" data-ni="${ni}" style="padding:3px 8px;font-size:0.7rem;color:#dc2626;">Xóa</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      body.querySelector('#nb-title')?.addEventListener('input', (e) => { lessonTitle = e.target.value; });
      body.querySelector('#nb-subj')?.addEventListener('change', (e) => { subject = e.target.value; });
      body.querySelector('#nb-grade')?.addEventListener('change', (e) => { grade = Number(e.target.value); });
      body.querySelector('#nb-cam-inp')?.addEventListener('change', (e) => addImageFiles(e.target.files));
      body.querySelector('#nb-file-inp')?.addEventListener('change', (e) => addImageFiles(e.target.files));
      body.querySelector('#nb-export-pdf')?.addEventListener('click', handleExportPdf);
      body.querySelector('#nb-ocr-btn')?.addEventListener('click', handleOcrExtract);
      body.querySelector('#nb-save-shelf')?.addEventListener('click', handleSaveToShelf);

      body.querySelectorAll('.nb-mini-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.i);
          const act = btn.dataset.act;
          if (act === 'left' && i > 0) [pages[i - 1], pages[i]] = [pages[i], pages[i - 1]];
          else if (act === 'right' && i < pages.length - 1) [pages[i + 1], pages[i]] = [pages[i], pages[i + 1]];
          else if (act === 'rot') {
            pages[i].rotation = (pages[i].rotation + 90) % 360;
            buildPageProcessed(pages[i]);
          } else if (act === 'flt') {
            const order = ['scan', 'bw', 'original'];
            pages[i].filter = order[(order.indexOf(pages[i].filter) + 1) % order.length];
            buildPageProcessed(pages[i]);
          } else if (act === 'del') {
            pages.splice(i, 1);
          }
          render();
        });
      });

      body.querySelectorAll('.nb-load-note').forEach((b) => {
        b.addEventListener('click', () => {
          const n = savedNotes[Number(b.dataset.ni)];
          if (!n) return;
          lessonTitle = n.title;
          subject = n.subject;
          grade = n.grade;
          lessonText = n.text || '';
          summaryData = n.summary || null;
          activeTab = 'study';
          notify(`📖 Đã mở lại "${n.title}"!`);
          render();
        });
      });
      body.querySelectorAll('.nb-del-note').forEach((b) => {
        b.addEventListener('click', () => {
          savedNotes.splice(Number(b.dataset.ni), 1);
          saveNotesList(savedNotes);
          render();
        });
      });
    } else if (activeTab === 'study') {
      body.innerHTML = `
        <div class="lab-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <strong style="font-size:0.84rem;">📄 Nội dung bài học (từ OCR ảnh vở hoặc dán trực tiếp)</strong>
            ${pages.length ? `<button type="button" class="quiz-opt-btn" id="nb-ocr-btn2" style="padding:4px 10px;font-size:0.73rem;">🔍 Đọc chữ từ ${pages.length} ảnh vở</button>` : ''}
          </div>
          <textarea id="nb-text" rows="5" class="lab-input" placeholder="Bấm 'Đọc chữ OCR AI' từ ảnh vở đã chụp, hoặc dán/gõ nội dung bài học vào đây...">${escapeHtml(lessonText)}</textarea>

          <div class="nb-upload-row" style="margin-top:9px;align-items:center;">
            <button type="button" class="primary-game-btn" id="nb-btn-sum" style="background:linear-gradient(135deg,#0284c7,#2563eb);">🧠 Tóm tắt bài</button>
            <div class="nb-count-group">
              <label>MCQ <input type="number" id="nb-c-mcq" min="0" max="10" value="${quizCounts.mcq}" /></label>
              <label>Đ/S <input type="number" id="nb-c-tf" min="0" max="5" value="${quizCounts.tf}" /></label>
              <label>TLN <input type="number" id="nb-c-short" min="0" max="8" value="${quizCounts.short}" /></label>
            </div>
            <button type="button" class="primary-game-btn" id="nb-btn-quiz" style="background:linear-gradient(135deg,#16a34a,#0d9488);">⚡ Tạo đề 3 dạng</button>
          </div>

          ${summaryData ? `
            <div class="nb-summary-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong style="color:#0369a1;">📌 ${escapeHtml(summaryData.title)} ${summaryData.source === 'ai' ? '✨ (AI)' : '(Offline)'}</strong>
                <button type="button" class="quiz-opt-btn" id="nb-copy-sum" style="padding:3px 9px;font-size:0.72rem;">📋 Sao chép</button>
              </div>
              <div style="margin-top:6px;font-size:0.82rem;line-height:1.55;">
                <div style="font-weight:900;color:#0f172a;">Ý chính cốt lõi:</div>
                <ul style="margin:3px 0 8px 18px;padding:0;">
                  ${summaryData.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
                </ul>
                ${summaryData.formulas?.length ? `
                  <div style="font-weight:900;color:#b45309;">Công thức / Mốc cần nhớ:</div>
                  <div class="nb-formula-box">${summaryData.formulas.map((f) => `• ${escapeHtml(f)}`).join('<br/>')}</div>
                ` : ''}
                ${summaryData.keywords?.length ? `
                  <div style="margin-top:7px;display:flex;gap:5px;flex-wrap:wrap;">
                    ${summaryData.keywords.map((k) => `<span class="nb-kw-chip">#${escapeHtml(k)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          ` : ''}

          ${renderQuizHtml()}
        </div>
      `;

      body.querySelector('#nb-text')?.addEventListener('input', (e) => { lessonText = e.target.value; });
      body.querySelector('#nb-ocr-btn2')?.addEventListener('click', handleOcrExtract);
      body.querySelector('#nb-btn-sum')?.addEventListener('click', handleSummarize);
      body.querySelector('#nb-btn-quiz')?.addEventListener('click', () => {
        quizCounts = {
          mcq: Math.max(0, Math.min(10, Number(body.querySelector('#nb-c-mcq').value) || 0)),
          tf: Math.max(0, Math.min(5, Number(body.querySelector('#nb-c-tf').value) || 0)),
          short: Math.max(0, Math.min(8, Number(body.querySelector('#nb-c-short').value) || 0))
        };
        handleGenerateQuiz();
      });
      body.querySelector('#nb-copy-sum')?.addEventListener('click', () => {
        const plain = `${summaryData.title}\n\nÝ chính:\n- ${summaryData.bullets.join('\n- ')}\n\nCông thức/Mốc nhớ:\n- ${summaryData.formulas.join('\n- ')}`;
        navigator.clipboard?.writeText(plain).catch(() => {});
        notify('📋 Đã sao chép bản tóm tắt bài học!');
      });

      // Interactive quiz bindings
      body.querySelectorAll('.nb-mcq-opt').forEach((b) => {
        b.addEventListener('click', () => {
          if (quizChecked) return;
          userAnswers.mcq[Number(b.dataset.qi)] = Number(b.dataset.oi);
          render();
        });
      });
      body.querySelectorAll('.nb-tf-btn').forEach((b) => {
        b.addEventListener('click', () => {
          if (quizChecked) return;
          const qi = Number(b.dataset.qi), ii = Number(b.dataset.ii);
          if (!userAnswers.tf[qi]) userAnswers.tf[qi] = {};
          userAnswers.tf[qi][ii] = b.dataset.val === 'true';
          render();
        });
      });
      body.querySelectorAll('.nb-short-inp').forEach((inp) => {
        inp.addEventListener('input', () => {
          userAnswers.short[Number(inp.dataset.qi)] = inp.value;
        });
      });
      body.querySelector('#nb-check-quiz')?.addEventListener('click', () => {
        quizChecked = true;
        let correct = 0, total = 0;
        const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, '');
        (quizData.mcq || []).forEach((q, qi) => { total++; if (userAnswers.mcq[qi] === q.ans) correct++; });
        (quizData.tf || []).forEach((q, qi) => {
          (q.items || []).forEach((it, ii) => { total++; if (userAnswers.tf[qi]?.[ii] === it.answer) correct++; });
        });
        (quizData.short || []).forEach((q, qi) => { total++; if (norm(userAnswers.short[qi]) === norm(q.answer)) correct++; });
        const xu = 50 + correct * 25;
        const sao = Math.max(1, Math.round(correct / 2));
        if (typeof ctx.addReward === 'function') {
          ctx.addReward(xu, sao, `🎉 Hoàn thành đề tự tạo: đúng ${correct}/${total} ý (+${xu} Xu • +${sao} Sao)!`);
        } else {
          notify(`🎉 Kết quả: đúng ${correct}/${total} ý!`);
        }
        render();
      });
    } else {
      // CHAT TAB
      body.innerHTML = `
        <div class="lab-box nb-chat-shell">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:0.76rem;font-weight:800;">
              <label style="display:flex;align-items:center;gap:4px;cursor:pointer;">
                <input type="checkbox" id="nb-soc" ${socraticMode ? 'checked' : ''} /> 🎓 Gia sư gợi mở (hướng dẫn từng bước)
              </label>
              <label style="display:flex;align-items:center;gap:4px;cursor:pointer;">
                <input type="checkbox" id="nb-att" ${attachImages ? 'checked' : ''} /> 📎 Đính kèm ảnh vở (${Math.min(pages.length, 2)})
              </label>
            </div>
            <button type="button" class="quiz-opt-btn" id="nb-chat-clear" style="padding:3px 9px;font-size:0.72rem;">Xóa hội thoại</button>
          </div>

          <div id="nb-chat-log" class="nb-chat-log">
            ${chatMessages.map((m) => `
              <div class="nb-msg ${m.role === 'user' ? 'user' : 'bot'}">
                <div class="nb-msg-bubble">${formatMdLite(m.text)}</div>
              </div>
            `).join('')}
          </div>

          <div class="nb-quick-chips">
            <button type="button" class="nb-qchip" data-q="Giải thích lại bài học này thật đơn giản dễ hiểu giúp em!">💡 Giải thích dễ hiểu</button>
            <button type="button" class="nb-qchip" data-q="Cho em 1 ví dụ thực tế tương tự bài này nhé!">🌟 Ví dụ tương tự</button>
            <button type="button" class="nb-qchip" data-q="Bài này học sinh hay mắc lỗi sai nào nhất?">⚠️ Lỗi hay sai</button>
            <button type="button" class="nb-qchip" data-q="Tóm tắt ngắn gọn bài này trong đúng 3 gạch đầu dòng.">📌 Tóm tắt 3 dòng</button>
          </div>

          <div style="display:flex;gap:7px;margin-top:8px;">
            <input type="text" id="nb-chat-inp" class="lab-input" style="flex:1;" placeholder="Hỏi Gia sư AI về trang vở hoặc bài học bất kỳ..." />
            <button type="button" class="primary-game-btn" id="nb-chat-send" style="padding:7px 16px;">Gửi ➤</button>
          </div>
        </div>
      `;

      body.querySelector('#nb-soc')?.addEventListener('change', (e) => { socraticMode = e.target.checked; });
      body.querySelector('#nb-att')?.addEventListener('change', (e) => { attachImages = e.target.checked; });
      body.querySelector('#nb-chat-clear')?.addEventListener('click', () => {
        chatMessages = [{ role: 'model', text: 'Đã làm mới hội thoại! Hãy hỏi mình về bài học của bạn nhé.' }];
        render();
      });
      body.querySelectorAll('.nb-qchip').forEach((b) => {
        b.addEventListener('click', () => handleSendChat(b.dataset.q));
      });
      const inp = body.querySelector('#nb-chat-inp');
      const send = () => {
        const val = inp.value;
        inp.value = '';
        handleSendChat(val);
      };
      body.querySelector('#nb-chat-send')?.addEventListener('click', send);
      inp?.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
    }
  }

  render();
  return null;
}

