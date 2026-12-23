import * as THREE from 'three';
import { LANDMARK_DATA, DAILY_QUESTS, SHOP_ITEMS, LEADERBOARD_DATA } from './data.js';
import { CLOUD_TIERS, KNOWLEDGE_HUB } from './knowledge.js';
import {
  BUILDING_SUBJECT_MAP,
  KNTT_SUBJECTS,
  getFilteredQuestionsForSubject
} from './kntt_curriculum.js';
import { renderLandmarkLab, cleanupActiveLab } from './labs.js';
import { mountNotebookAiHub } from './notebook_ai.js';

const CUSTOM_QUIZ_STORAGE_KEY = 'thtm_custom_quizzes_v2';

function loadCustomQuizzes() {
  try {
    const raw = localStorage.getItem(CUSTOM_QUIZ_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCustomQuizzes(list) {
  try {
    localStorage.setItem(CUSTOM_QUIZ_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function initGameHUD({
  anchors,
  camera,
  flyToLandmark,
  resetCamera,
  weather,
  changeSceneCloudTier
}) {
  const labelsLayer = document.getElementById('labels-layer');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBox = document.getElementById('game-modal-box');
  const modalBody = document.getElementById('modal-body-content');
  const btnModalClose = document.getElementById('btn-modal-close');
  const toastContainer = document.getElementById('toast-container');

  const statXuEl = document.getElementById('stat-xu');
  const statSaoEl = document.getElementById('stat-sao');
  const statEnergyEl = document.getElementById('stat-energy');
  const gradeTextEl = document.getElementById('hud-grade-text');
  const weatherTextEl = document.getElementById('hud-weather-text');
  const altitudeBadgeEl = document.getElementById('hud-altitude-badge');
  const cloudVeil = document.getElementById('cloud-transition-veil');
  const cloudVeilText = document.getElementById('cloud-veil-text');

  const state = {
    xu: 68250,
    sao: 450,
    energy: 100,
    cloudTier: 2,
    checkedInToday: false,
    mailClaimed: false,
    wheelAngle: 0,
    ownedItems: new Set(),
    rewardedLabs: new Set(),
    solvedQuizzes: new Set(),
    mastery: {},
    wrongLogs: [],
    teacherPinnedBuildings: new Set(),
    teacherMails: [],
    customQuizzes: loadCustomQuizzes(),
    quests: DAILY_QUESTS.map((q) => ({ ...q }))
  };

  function formatNumber(n) {
    return n.toLocaleString('en-US');
  }

  function getTierMeta(tierNum = state.cloudTier) {
    return CLOUD_TIERS.find((t) => t.tier === tierNum) || CLOUD_TIERS[1];
  }

  function renderStats() {
    const tMeta = getTierMeta();
    const isCompact = window.innerWidth <= 960 || window.innerHeight <= 540;
    statXuEl.textContent = isCompact
      ? `${state.xu >= 1000 ? `${(state.xu / 1000).toFixed(1)}k` : state.xu}`
      : `${formatNumber(state.xu)} Xu`;
    statSaoEl.textContent = isCompact ? `${formatNumber(state.sao)}★` : `${formatNumber(state.sao)} Sao`;
    statEnergyEl.textContent = `${state.energy}% Năng lượng`;
    gradeTextEl.textContent = tMeta.gradeLabel;
    weatherTextEl.textContent = tMeta.weatherLabel;
    if (altitudeBadgeEl) altitudeBadgeEl.textContent = tMeta.altitude;
    const mTierEl = document.getElementById('mobile-tier-text');
    if (mTierEl) mTierEl.textContent = `Tầng ${state.cloudTier}`;

    document.querySelectorAll('.cloud-tier-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.tier) === state.cloudTier);
    });
  }

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'game-toast';
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s ease';
      setTimeout(() => el.remove(), 320);
    }, 2700);
  }

  function addMastery(key, pts = 18) {
    state.mastery[key] = Math.min(100, (state.mastery[key] || 15) + pts);
  }

  // Cloud Fly-Through Switcher
  let veilTimer = null;
  function switchCloudTier(newTier) {
    const next = Number(newTier);
    if (!next || next === state.cloudTier) return;
    const prev = state.cloudTier;
    state.cloudTier = next;
    const meta = getTierMeta(next);

    if (cloudVeil && cloudVeilText) {
      clearTimeout(veilTimer);
      const verb = next > prev ? 'Đang bay vút lên' : 'Đang hạ độ cao xuống';
      cloudVeilText.textContent = `${meta.icon} ${verb} ${meta.realmName} (${meta.altitude})`;
      cloudVeil.classList.remove('hidden');
      requestAnimationFrame(() => cloudVeil.classList.add('active'));
      veilTimer = setTimeout(() => {
        cloudVeil.classList.remove('active');
        setTimeout(() => cloudVeil.classList.add('hidden'), 380);
      }, 780);
    }

    if (typeof changeSceneCloudTier === 'function') {
      changeSceneCloudTier(next, prev);
    } else {
      weather.setCloudTier(next);
    }

    renderStats();
    showToast(`${meta.icon} Đã chuyển sang ${meta.shortLabel} — ${meta.summary}`);
  }

  document.querySelectorAll('.cloud-tier-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchCloudTier(Number(btn.dataset.tier)));
  });

  function openModal(html, isWide = false) {
    cleanupActiveLab();
    modalBox?.classList.toggle('wide-hub', isWide);
    modalBody.innerHTML = html;
    modalBackdrop.classList.remove('hidden');
  }

  function closeModal() {
    cleanupActiveLab();
    modalBackdrop.classList.add('hidden');
  }

  btnModalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 1. Floating 3D White Pill Labels
  const pillEntries = [];
  const SHORT_LABELS = {
    'dau-truong': 'Đấu trường',
    'tin-hoc': 'Tin & AI',
    'toan-hoc': 'Toán',
    'ly-hoa-sinh': 'Lý-Hóa-Sinh',
    'van-hoc': 'Văn & NT',
    'goc-giao-vien': 'Giáo viên',
    'su-dia-gdkt': 'Sử-Địa',
    'tieng-anh': 'Tiếng Anh',
    'huong-nghiep': 'H.nghiệp',
    'khu-giai-tri': 'Giải trí',
    'cua-hang': 'Shop'
  };

  for (const anchor of anchors) {
    const meta = LANDMARK_DATA[anchor.id];
    if (!meta) continue;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'landmark-pill';
    btn.dataset.id = anchor.id;
    btn.innerHTML = `
      <span class="landmark-pill-icon" style="background:${meta.iconBg}">
        ${meta.iconSvg}
      </span>
      <span class="landmark-pill-text landmark-text-full">${meta.title}</span>
      <span class="landmark-pill-text landmark-text-short">${SHORT_LABELS[anchor.id] || meta.title}</span>
    `;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleSelectLandmark(anchor.id);
    });

    labelsLayer.appendChild(btn);
    pillEntries.push({ anchor, el: btn });
  }

  const labContext = {
    showToast,
    addReward(xu, sao, msg) {
      state.xu += xu;
      state.sao += sao;
      renderStats();
      if (msg) showToast(msg);
    },
    rewardOnce(key, xu, sao, msg) {
      if (state.rewardedLabs.has(key)) return;
      state.rewardedLabs.add(key);
      state.xu += xu;
      state.sao += sao;
      renderStats();
      showToast(`✨ ${msg} (+${xu} Xu • +${sao} Sao)`);
    },
    restoreEnergy() {
      state.energy = 100;
      renderStats();
    },
    isOwned(itemId) {
      return state.ownedItems.has(itemId);
    },
    purchaseItem(itemId, price, title, isEnergyDrink = false) {
      if (state.xu < price) {
        showToast('⚠️ Chưa đủ Xu! Hãy làm thử thách các Bài học SGK để tích thêm Xu.');
        return false;
      }
      state.xu -= price;
      if (isEnergyDrink) state.energy = 100;
      else state.ownedItems.add(itemId);
      renderStats();
      showToast(`🎁 Đã mở khóa "${title}" thành công!`);
      return true;
    },
    getCustomQuizzes() {
      return state.customQuizzes;
    },
    addCustomQuiz(qObj) {
      state.customQuizzes.push(qObj);
      saveCustomQuizzes(state.customQuizzes);
    },
    clearCustomQuizzes() {
      state.customQuizzes = [];
      saveCustomQuizzes([]);
    },
    getMasteryMap() {
      return state.mastery;
    },
    getWrongLogs() {
      return state.wrongLogs;
    },
    assignTeacherQuest({ buildingId, title, desc, rewardXu, rewardSao }) {
      const bTitle = LANDMARK_DATA[buildingId]?.title || buildingId;
      state.quests.unshift({
        id: 'tq-' + Date.now(),
        buildingId,
        title: `📌 [GV] ${title}`,
        desc: `${bTitle}: ${desc}`,
        rewardXu,
        rewardSao,
        done: false,
        claimed: false
      });
      state.teacherPinnedBuildings.add(buildingId);
      state.teacherMails.unshift({
        title: `📌 Nhiệm vụ mới từ Góc Giáo viên (${bTitle})`,
        body: `${title} — ${desc} (Thưởng: +${rewardXu} Xu • +${rewardSao} Sao)`
      });
      refreshPillPins();
      const qBadge = document.querySelector('[data-modal="nhiem-vu"] .side-btn-badge');
      if (qBadge) qBadge.textContent = String(state.quests.filter((q) => !q.done).length);
      showToast(`📌 Đã gắn cờ nhiệm vụ lên "${bTitle}" & gửi vào Hộp thư!`);
    }
  };

  function refreshPillPins() {
    for (const { anchor, el } of pillEntries) {
      let pin = el.querySelector('.pill-quest-pin');
      if (state.teacherPinnedBuildings.has(anchor.id)) {
        if (!pin) {
          pin = document.createElement('span');
          pin.className = 'pill-quest-pin';
          pin.textContent = '📌';
          el.appendChild(pin);
        }
      } else if (pin) {
        pin.remove();
      }
    }
  }

  function recordWrongAnswer(subjectLabel, questionText) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    state.wrongLogs.push({ subject: subjectLabel, question: questionText, time: timeStr });
    if (state.wrongLogs.length > 25) state.wrongLogs.shift();
  }

  // =========================================================================
  // 2. SEPARATED SUBJECT PORTALS & SGK "KẾT NỐI TRI THỨC" LESSON QUESTION BANK
  // =========================================================================
  function handleSelectLandmark(id, initialTab = null) {
    const meta = LANDMARK_DATA[id];
    const hub = KNOWLEDGE_HUB[id];
    if (!meta || !hub) return;

    flyToLandmark(id);

    const subjectIds = BUILDING_SUBJECT_MAP[id] || [];
    const hasSubjectPortals = subjectIds.length > 0;

    let activeSubjectId = subjectIds[0] || null;
    let activeTab =
      initialTab ||
      (id === 'cua-hang' || id === 'goc-giao-vien' || id === 'dau-truong' || id === 'khu-giai-tri'
        ? 'lab'
        : 'lessons');
    let viewTier = state.cloudTier;
    let selectedChapterId = 'all';
    let selectedLessonId = 'all';
    let quizIdx = 0;
    let flashIdx = 0;
    let flashFlipped = false;
    let viewingLessonDetail = null; // { chapter, lesson } for drill-down lesson page

    function renderHubModal() {
      const tMeta = getTierMeta(viewTier);
      const subj = activeSubjectId ? KNTT_SUBJECTS[activeSubjectId] : null;
      const masteryKey = activeSubjectId || id;
      const masteryPct = state.mastery[masteryKey] || 20;

      const subjectBarHtml =
        subjectIds.length > 1
          ? `
        <div style="font-size:0.75rem;font-weight:900;color:#475569;margin-bottom:5px;">
          🚪 Chọn Môn học riêng biệt trong công trình này:
        </div>
        <div class="subject-portal-bar">
          ${subjectIds
            .map((sId) => {
              const s = KNTT_SUBJECTS[sId];
              const mPct = state.mastery[sId] || 15;
              return `
                <button class="subject-portal-card ${sId === activeSubjectId ? 'active' : ''}" data-subj="${sId}" type="button" style="--subj-color:${s.color}">
                  <span class="subject-portal-icon" style="background:${s.bg}">${s.icon}</span>
                  <div>
                    <div style="font-size:0.84rem;font-weight:900;color:#0f172a;">${s.name}</div>
                    <div style="font-size:0.7rem;font-weight:700;color:#64748b;">Thông thạo: ${mPct}%</div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : '';

      const labTabLabel = subj ? subj.labName.split('(')[0].trim() : hub.labTitle.split('&')[0].trim();

      openModal(
        `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;padding-right:34px;">
          <div>
            <div class="modal-header-badge" style="background:${subj ? subj.bg : meta.iconBg}; color:#0f172a;">
              <span>${subj ? subj.icon + ' ' + subj.bookName : meta.zone}</span>
            </div>
            <h2 class="modal-title">${subj ? `${subj.name} — ${meta.title}` : meta.title}</h2>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.74rem;font-weight:800;color:#475569;margin-bottom:4px;">
              Tiến độ môn: <strong style="color:#0284c7;">${masteryPct}%</strong>
            </div>
            <div class="mastery-track"><div class="mastery-fill" style="width:${masteryPct}%"></div></div>
          </div>
        </div>

        ${subjectBarHtml}

        <!-- 4 Experience Tabs -->
        <div class="hub-tabs-bar">
          <button class="hub-tab-btn ${activeTab === 'lessons' ? 'active' : ''}" data-tab="lessons" type="button">
            📖 ${hasSubjectPortals ? 'Mục lục Bài học SGK' : 'Kho Tri thức'}
          </button>
          <button class="hub-tab-btn ${activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz" type="button">
            🧠 ${hasSubjectPortals ? 'Câu hỏi theo Bài SGK' : 'Thử thách'}
          </button>
          <button class="hub-tab-btn ${activeTab === 'lab' ? 'active' : ''}" data-tab="lab" type="button">
            🔬 ${labTabLabel}
          </button>
          <button class="hub-tab-btn ${activeTab === 'flashcards' ? 'active' : ''}" data-tab="flashcards" type="button">
            🃏 Flashcard
          </button>
        </div>

        <div id="hub-tab-stage"></div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:13px;padding-top:10px;border-top:1.5px solid #e2e8f0;">
          <span style="font-size:0.76rem;color:#64748b;font-weight:700;">
            ${tMeta.icon} Đang học tại <strong>${tMeta.realmName} (${tMeta.altitude})</strong>
          </span>
          <div style="display:flex;gap:7px;">
            ${
              hasSubjectPortals
                ? `<button class="quiz-opt-btn" id="btn-jump-add-q" type="button" style="padding:6px 12px;font-size:0.75rem;">➕ Nạp thêm câu hỏi Bài SGK</button>`
                : ''
            }
            <button class="quiz-opt-btn" id="btn-back-island" type="button" style="padding:6px 13px;font-size:0.76rem;">🗺️ Về Bản đồ Đảo bay</button>
          </div>
        </div>
      `,
        true
      );

      modalBody.querySelectorAll('.subject-portal-card').forEach((card) => {
        card.addEventListener('click', () => {
          activeSubjectId = card.dataset.subj;
          selectedChapterId = 'all';
          selectedLessonId = 'all';
          quizIdx = 0;
          renderHubModal();
        });
      });

      modalBody.querySelectorAll('.hub-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.dataset.tab;
          renderHubModal();
        });
      });

      modalBody.querySelector('#btn-jump-add-q')?.addEventListener('click', () => {
        handleSelectLandmark('goc-giao-vien', 'lab');
      });

      modalBody.querySelector('#btn-back-island')?.addEventListener('click', () => {
        closeModal();
        resetCamera();
      });

      const stage = modalBody.querySelector('#hub-tab-stage');
      if (activeTab === 'lessons') renderLessonsStage(stage, subj);
      else if (activeTab === 'quiz') renderQuizStage(stage, subj);
      else if (activeTab === 'lab') {
        renderLandmarkLab(subj ? subj.labMode : id, stage, {
          ...labContext,
          rewardOnce(key, xu, sao, msg) {
            addMastery(masteryKey, 20);
            labContext.rewardOnce(key, xu, sao, msg);
          }
        });
      } else if (activeTab === 'flashcards') {
        renderFlashcardStage(stage);
      }
    }

    // TAB 1: MỤC LỤC CHƯƠNG -> TỪNG BÀI HỌC SGK KẾT NỐI TRI THỨC + KIẾN THỨC MỞ RỘNG
    function renderLessonsStage(stage, subj) {
      const tierPills = CLOUD_TIERS.map(
        (t) => `
        <button class="tier-sub-btn ${t.tier === viewTier ? 'active' : ''}" data-t="${t.tier}" type="button">
          ${t.icon} ${t.shortLabel}
        </button>
      `
      ).join('');

      const generalLesson = hub.lessons[`tier${viewTier}`] || hub.lessons.tier1;

      if (!subj) {
        stage.innerHTML = `
          <div class="tier-sub-pills">${tierPills}</div>
          <div class="knowledge-lesson-card">
            <div class="lesson-topic-title">📌 ${generalLesson.topic}</div>
            <div class="lesson-core-text">${generalLesson.core}</div>
            <div class="lesson-example-box"><strong>💡 Ví dụ minh họa:</strong> ${generalLesson.example}</div>
            <div class="world-expand-callout">${generalLesson.worldExpand}</div>
          </div>
        `;
      } else {
        const chapters = subj.grades[viewTier] || subj.grades[1] || [];

        // Dedicated Lesson Detail Page (avoids cramming all lessons on one screen)
        if (viewingLessonDetail) {
          const { chapter, lesson } = viewingLessonDetail;
          stage.innerHTML = `
            <div class="page-breadcrumb-bar">
              <button class="page-back-btn" id="btn-back-toc" type="button">← Quay lại Mục lục ${subj.shortName}</button>
              <div class="page-crumb-trail">📘 ${chapter.title}</div>
            </div>
            <div class="lesson-detail-page">
              <div style="font-size:0.75rem;font-weight:900;color:${subj.color};margin-bottom:4px;">${subj.icon} ${subj.bookName}</div>
              <h3 class="lesson-topic-title" style="font-size:1.08rem;">${lesson.title}</h3>
              <div class="lesson-example-box" style="border-left-color:${subj.color};margin:10px 0;">
                <strong>🎯 Trọng tâm kiến thức cốt lõi:</strong><br/>${lesson.keyPoint}
              </div>
              <div class="world-expand-callout" style="margin-bottom:12px;">${generalLesson.worldExpand}</div>
              <div style="display:flex;gap:9px;flex-wrap:wrap;">
                <button class="primary-game-btn" id="btn-ld-quiz" type="button">🧠 Làm câu hỏi Bài này →</button>
                <button class="quiz-opt-btn" id="btn-ld-lab" type="button" style="padding:8px 15px;">🔬 Mở Phòng Thí nghiệm ${subj.shortName}</button>
              </div>
            </div>
          `;
          stage.querySelector('#btn-back-toc').addEventListener('click', () => {
            viewingLessonDetail = null;
            renderLessonsStage(stage, subj);
          });
          stage.querySelector('#btn-ld-quiz').addEventListener('click', () => {
            selectedChapterId = chapter.id;
            selectedLessonId = lesson.id;
            quizIdx = 0;
            activeTab = 'quiz';
            viewingLessonDetail = null;
            addMastery(subj.id, 6);
            renderHubModal();
          });
          stage.querySelector('#btn-ld-lab').addEventListener('click', () => {
            viewingLessonDetail = null;
            activeTab = 'lab';
            renderHubModal();
          });
          return;
        }

        const chaptersHtml = chapters
          .map(
            (ch) => `
            <div class="chapter-block">
              <div class="chapter-block-title">📘 ${ch.title}</div>
              ${ch.lessons
                .map(
                  (ls) => `
                <div class="lesson-item-row">
                  <div>
                    <div style="font-size:0.84rem;font-weight:900;color:#0f172a;">${ls.title}</div>
                  </div>
                  <div style="display:flex;gap:6px;flex-shrink:0;">
                    <button class="quiz-opt-btn open-lesson-page-btn" data-chap="${ch.id}" data-less="${ls.id}" type="button" style="padding:6px 11px;font-size:0.74rem;">📖 Xem bài</button>
                    <button class="primary-game-btn practice-lesson-btn" data-chap="${ch.id}" data-less="${ls.id}" type="button" style="padding:6px 12px;font-size:0.74rem;white-space:nowrap;">
                      🧠 Luyện →
                    </button>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          `
          )
          .join('');

        stage.innerHTML = `
          <div class="tier-sub-pills">${tierPills}</div>
          ${chaptersHtml}
        `;

        stage.querySelectorAll('.open-lesson-page-btn').forEach((b) => {
          b.addEventListener('click', () => {
            const ch = chapters.find((c) => c.id === b.dataset.chap);
            const ls = ch?.lessons.find((l) => l.id === b.dataset.less);
            if (ch && ls) {
              viewingLessonDetail = { chapter: ch, lesson: ls };
              renderLessonsStage(stage, subj);
            }
          });
        });

        stage.querySelectorAll('.practice-lesson-btn').forEach((b) => {
          b.addEventListener('click', () => {
            selectedChapterId = b.dataset.chap;
            selectedLessonId = b.dataset.less;
            quizIdx = 0;
            activeTab = 'quiz';
            addMastery(subj.id, 6);
            renderHubModal();
          });
        });
      }

      stage.querySelectorAll('.tier-sub-btn').forEach((b) => {
        b.addEventListener('click', () => {
          viewTier = Number(b.dataset.t);
          selectedChapterId = 'all';
          selectedLessonId = 'all';
          quizIdx = 0;
          renderHubModal();
        });
      });
    }

    // TAB 2: NGÂN HÀNG CÂU HỎI LỌC THEO CHƯƠNG & TỪNG BÀI SGK (HỖ TRỢ MCQ + ĐÚNG/SAI + TRẢ LỜI NGẮN)
    function renderQuizStage(stage, subj) {
      const tierPills = CLOUD_TIERS.map(
        (t) => `
        <button class="tier-sub-btn ${t.tier === viewTier ? 'active' : ''}" data-t="${t.tier}" type="button">
          ${t.icon} ${t.shortLabel}
        </button>
      `
      ).join('');

      let filterBarHtml = '';
      let list = [];

      if (subj) {
        const chapters = subj.grades[viewTier] || [];
        if (selectedChapterId !== 'all' && !chapters.some((c) => c.id === selectedChapterId)) {
          selectedChapterId = 'all';
          selectedLessonId = 'all';
        }
        const activeChap = chapters.find((c) => c.id === selectedChapterId);
        const lessonsPool = activeChap
          ? activeChap.lessons
          : chapters.flatMap((c) => c.lessons);

        filterBarHtml = `
          <div class="kntt-filter-bar">
            <select id="flt-chap" class="lab-select" style="width:100%;">
              <option value="all">📚 Tất cả Chương (${subj.shortName} - ${getTierMeta(viewTier).shortLabel})</option>
              ${chapters.map((c) => `<option value="${c.id}" ${c.id === selectedChapterId ? 'selected' : ''}>${c.title}</option>`).join('')}
            </select>
            <select id="flt-less" class="lab-select" style="width:100%;">
              <option value="all">📑 Tất cả các Bài học trong phạm vi</option>
              ${lessonsPool.map((l) => `<option value="${l.id}" ${l.id === selectedLessonId ? 'selected' : ''}>${l.title}</option>`).join('')}
            </select>
          </div>
        `;

        list = getFilteredQuestionsForSubject(
          subj.id,
          viewTier,
          selectedChapterId,
          selectedLessonId,
          state.customQuizzes
        );
      } else {
        list = hub.quizzes.map((q) => ({ ...q, type: 'mcq' }));
      }

      const cur = list[quizIdx % list.length];
      const qType = cur.type || 'mcq';
      const typeLabel =
        qType === 'tf'
          ? '📋 Dạng II: Trắc nghiệm Đúng / Sai (4 mệnh đề)'
          : qType === 'short'
          ? '✍️ Dạng III: Trả lời ngắn (Điền đáp số)'
          : '🔘 Dạng I: Trắc nghiệm 4 lựa chọn';

      let interactiveBodyHtml = '';
      if (qType === 'mcq') {
        interactiveBodyHtml = `
          <div class="quiz-options" id="hub-quiz-opts">
            ${cur.opts
              .map(
                (opt, idx) =>
                  `<button class="quiz-opt-btn" data-idx="${idx}" type="button">${String.fromCharCode(65 + idx)}. ${opt}</button>`
              )
              .join('')}
          </div>
        `;
      } else if (qType === 'tf') {
        interactiveBodyHtml = `
          <div id="tf-rows-box">
            ${cur.statements
              .map(
                (st, idx) => `
              <div class="tf-statement-row" data-row="${idx}">
                <span>${st.text}</span>
                <div class="tf-toggle-group">
                  <button class="tf-choice-btn" data-idx="${idx}" data-val="true" type="button">Đúng</button>
                  <button class="tf-choice-btn" data-idx="${idx}" data-val="false" type="button">Sai</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
          <button class="primary-game-btn" id="btn-grade-tf" type="button" style="margin-top:8px;padding:8px 16px;font-size:0.8rem;">✓ Chấm điểm câu Đúng / Sai</button>
        `;
      } else if (qType === 'short') {
        interactiveBodyHtml = `
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <input id="short-ans-input" type="text" class="lab-input" style="max-width:220px;" placeholder="Nhập đáp số của bạn..." />
            ${cur.unit ? `<span style="font-size:0.83rem;font-weight:800;color:#475569;">(${cur.unit})</span>` : ''}
            <button class="primary-game-btn" id="btn-grade-short" type="button" style="padding:8px 16px;font-size:0.8rem;">✓ Kiểm tra đáp số</button>
          </div>
        `;
      }

      stage.innerHTML = `
        <div class="tier-sub-pills">${tierPills}</div>
        ${filterBarHtml}
        <div class="quiz-card" style="margin-bottom:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;">
            <span style="background:#e0f2fe;color:#0369a1;padding:3px 10px;border-radius:999px;font-size:0.73rem;font-weight:800;">
              ${typeLabel}
            </span>
            <span style="font-size:0.78rem;font-weight:900;color:#475569;">Câu ${(quizIdx % list.length) + 1} / ${list.length}</span>
          </div>
          <div class="quiz-question">💡 ${cur.q}</div>
          ${interactiveBodyHtml}
          <div id="hub-quiz-explain" style="margin-top:11px;"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
            <button class="quiz-opt-btn" id="qz-prev" type="button" style="padding:6px 13px;font-size:0.76rem;">← Câu trước</button>
            <button class="primary-game-btn" id="qz-next" type="button" style="padding:7px 15px;font-size:0.78rem;">Câu tiếp theo →</button>
          </div>
        </div>
      `;

      stage.querySelectorAll('.tier-sub-btn').forEach((b) => {
        b.addEventListener('click', () => {
          viewTier = Number(b.dataset.t);
          selectedChapterId = 'all';
          selectedLessonId = 'all';
          quizIdx = 0;
          renderQuizStage(stage, subj);
        });
      });

      stage.querySelector('#flt-chap')?.addEventListener('change', (e) => {
        selectedChapterId = e.target.value;
        selectedLessonId = 'all';
        quizIdx = 0;
        renderQuizStage(stage, subj);
      });

      stage.querySelector('#flt-less')?.addEventListener('change', (e) => {
        selectedLessonId = e.target.value;
        quizIdx = 0;
        renderQuizStage(stage, subj);
      });

      const explainBox = stage.querySelector('#hub-quiz-explain');
      const masteryKey = subj ? subj.id : id;

      function grantSuccessReward(xuGain = 250, saoGain = 5) {
        const qKey = `${masteryKey}-${cur.q}`;
        if (!state.solvedQuizzes.has(qKey)) {
          state.solvedQuizzes.add(qKey);
          state.xu += xuGain;
          state.sao += saoGain;
          addMastery(masteryKey, 20);
          if (id === 'toan-hoc' || id === 'dau-truong') state.quests[0].done = true;
          if (id === 'ly-hoa-sinh') state.quests[1].done = true;
          for (const qItem of state.quests) {
            if (qItem.buildingId === id) {
              qItem.done = true;
              state.teacherPinnedBuildings.delete(id);
              refreshPillPins();
            }
          }
          renderStats();
          showToast(`✨ Xuất sắc! +${xuGain} Xu • +${saoGain} Sao (${subj ? subj.shortName : meta.title})`);
        }
      }

      // Wire MCQ
      if (qType === 'mcq') {
        const btns = stage.querySelectorAll('#hub-quiz-opts .quiz-opt-btn');
        btns.forEach((b) => {
          b.addEventListener('click', () => {
            const chosen = Number(b.dataset.idx);
            btns.forEach((btn) => (btn.disabled = true));
            if (chosen === cur.ans) {
              b.classList.add('correct');
              grantSuccessReward(250, 5);
              explainBox.innerHTML = `<div class="lab-result-pill" style="border-color:#22c55e;background:#f0fdf4;"><strong style="color:#15803d;">🎉 Chính xác!</strong> ${cur.explain}</div>`;
            } else {
              b.classList.add('wrong');
              btns[cur.ans].classList.add('correct');
              recordWrongAnswer(subj ? subj.shortName : meta.title, cur.q);
              explainBox.innerHTML = `<div class="lab-result-pill" style="border-color:#f97316;background:#fff7ed;"><strong style="color:#c2410c;">📖 Giải thích SGK:</strong> ${cur.explain}</div>`;
            }
          });
        });
      }

      // Wire True/False (4 statements)
      if (qType === 'tf') {
        const picks = {};
        stage.querySelectorAll('.tf-choice-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const rIdx = Number(btn.dataset.idx);
            picks[rIdx] = btn.dataset.val === 'true';
            stage
              .querySelectorAll(`.tf-choice-btn[data-idx="${rIdx}"]`)
              .forEach((x) => x.classList.toggle('picked', x === btn));
          });
        });

        stage.querySelector('#btn-grade-tf')?.addEventListener('click', (e) => {
          if (Object.keys(picks).length < cur.statements.length) {
            showToast('⚠️ Hãy chọn Đúng hoặc Sai cho đủ cả 4 ý a, b, c, d trước khi chấm!');
            return;
          }
          e.currentTarget.disabled = true;
          let correctCount = 0;
          cur.statements.forEach((st, idx) => {
            const row = stage.querySelector(`.tf-statement-row[data-row="${idx}"]`);
            if (picks[idx] === st.ans) {
              correctCount++;
              row.style.borderColor = '#22c55e';
              row.style.background = '#f0fdf4';
            } else {
              row.style.borderColor = '#ef4444';
              row.style.background = '#fef2f2';
            }
          });
          if (correctCount === cur.statements.length) {
            grantSuccessReward(350, 8);
            explainBox.innerHTML = `<div class="lab-result-pill" style="border-color:#22c55e;background:#f0fdf4;"><strong style="color:#15803d;">🏆 Tuyệt đối 4/4 mệnh đề chính xác!</strong> ${cur.explain}</div>`;
          } else {
            recordWrongAnswer(subj ? subj.shortName : meta.title, cur.q);
            explainBox.innerHTML = `<div class="lab-result-pill" style="border-color:#f97316;background:#fff7ed;"><strong style="color:#c2410c;">Đúng ${correctCount}/4 mệnh đề!</strong> ${cur.explain}</div>`;
          }
        });
      }

      // Wire Short Answer
      if (qType === 'short') {
        const inp = stage.querySelector('#short-ans-input');
        const checkShort = () => {
          const val = (inp.value || '').trim().toLowerCase();
          if (!val) return;
          const ok = cur.accepted.some((a) => a.toLowerCase() === val);
          inp.disabled = true;
          stage.querySelector('#btn-grade-short').disabled = true;
          if (ok) {
            grantSuccessReward(300, 6);
            explainBox.innerHTML = `<div class="lab-result-pill" style="border-color:#22c55e;background:#f0fdf4;"><strong style="color:#15803d;">🎯 Đáp số chính xác (${cur.accepted[0]})!</strong> ${cur.explain}</div>`;
          } else {
            recordWrongAnswer(subj ? subj.shortName : meta.title, cur.q);
            explainBox.innerHTML = `<div class="lab-result-pill" style="border-color:#ef4444;background:#fef2f2;"><strong style="color:#b91c1c;">Đáp số chuẩn là: ${cur.accepted[0]} ${cur.unit || ''}</strong><br/>${cur.explain}</div>`;
          }
        };
        stage.querySelector('#btn-grade-short')?.addEventListener('click', checkShort);
        inp?.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter') checkShort();
        });
      }

      stage.querySelector('#qz-prev').addEventListener('click', () => {
        quizIdx = (quizIdx - 1 + list.length) % list.length;
        renderQuizStage(stage, subj);
      });
      stage.querySelector('#qz-next').addEventListener('click', () => {
        quizIdx = (quizIdx + 1) % list.length;
        renderQuizStage(stage, subj);
      });
    }

    function renderFlashcardStage(stage) {
      const cards = hub.flashcards;
      const cur = cards[flashIdx % cards.length];
      stage.innerHTML = `
        <div class="flashcard-stage">
          <div style="font-size:0.78rem;font-weight:800;color:#64748b;">
            Thẻ ${flashIdx + 1} / ${cards.length} • Bấm vào thẻ để lật Mặt trước ↔ Mặt sau
          </div>
          <div class="flashcard-box ${flashFlipped ? 'flipped' : ''}" id="fc-card">
            <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.06em;opacity:0.8;margin-bottom:8px;">
              ${flashFlipped ? '✅ GIẢI NGHĨA & GHI NHỚ' : '❓ CÂU HỎI GỢI NHỚ'}
            </div>
            <div style="font-size:1.02rem;font-weight:800;line-height:1.5;">
              ${flashFlipped ? cur.back : cur.front}
            </div>
          </div>
          <div style="display:flex;gap:10px;">
            <button class="quiz-opt-btn" id="fc-prev" type="button" style="padding:7px 15px;">← Thẻ trước</button>
            <button class="primary-game-btn" id="fc-flip" type="button" style="padding:7px 18px;">🔄 Lật thẻ</button>
            <button class="quiz-opt-btn" id="fc-next" type="button" style="padding:7px 15px;">Thẻ tiếp →</button>
          </div>
        </div>
      `;
      const toggle = () => {
        flashFlipped = !flashFlipped;
        renderFlashcardStage(stage);
      };
      stage.querySelector('#fc-card').addEventListener('click', toggle);
      stage.querySelector('#fc-flip').addEventListener('click', toggle);
      stage.querySelector('#fc-prev').addEventListener('click', () => {
        flashIdx = (flashIdx - 1 + cards.length) % cards.length;
        flashFlipped = false;
        renderFlashcardStage(stage);
      });
      stage.querySelector('#fc-next').addEventListener('click', () => {
        flashIdx = (flashIdx + 1) % cards.length;
        flashFlipped = false;
        renderFlashcardStage(stage);
      });
    }

    renderHubModal();
  }

  // =========================================================================
  // 3. SIDEBAR & TOP-BAR HUD MODALS
  // =========================================================================
  function openCheckInModal() {
    const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    const grid = days
      .map((d, i) => {
        const done = i < 4 || (i === 4 && state.checkedInToday);
        const isToday = i === 4;
        return `
          <div class="mini-card" style="align-items:center;text-align:center;border-color:${isToday ? '#f43f5e' : '#e2e8f0'};background:${done ? '#fff1f2' : '#ffffff'};">
            <div class="mini-card-title">${d}</div>
            <div style="font-size:1.3rem;">${done ? '✅' : '🎁'}</div>
            <div class="mini-card-desc">${i === 6 ? '+1,000 Xu' : '+500 Xu'}</div>
          </div>
        `;
      })
      .join('');

    openModal(`
      <div class="modal-header-badge" style="background:#ffe4e6; color:#be123c;">
        <span>📅 Chuỗi chuyên cần THPT</span>
      </div>
      <h2 class="modal-title">Điểm danh Học viện</h2>
      <p class="modal-subtitle">Duy trì chuỗi học tập mỗi ngày trên Trường Học Trên Mây để nhận Xu và Sao thưởng!</p>
      <div class="modal-grid" style="grid-template-columns:repeat(4,1fr);">${grid}</div>
      <button class="primary-game-btn" id="btn-claim-checkin" type="button" ${state.checkedInToday ? 'disabled' : ''}>
        ${state.checkedInToday ? '✓ Đã điểm danh hôm nay' : '✨ Điểm danh nhận +500 Xu & +10 Sao'}
      </button>
    `);

    document.getElementById('btn-claim-checkin')?.addEventListener('click', () => {
      if (state.checkedInToday) return;
      state.checkedInToday = true;
      state.xu += 500;
      state.sao += 10;
      renderStats();
      document.querySelector('[data-modal="diem-danh"] .side-btn-badge')?.remove();
      showToast('🎉 Điểm danh thành công! +500 Xu • +10 Sao');
      openCheckInModal();
    });
  }

  function openQuestsModal() {
    const list = state.quests
      .map(
        (q) => `
        <div class="mini-card" style="flex-direction:row;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div class="mini-card-title">${q.done ? '✅' : '📜'} ${q.title}</div>
            <div class="mini-card-desc">${q.desc} (+${q.rewardXu} Xu • +${q.rewardSao} Sao)</div>
          </div>
          <button class="primary-game-btn quest-claim-btn" data-id="${q.id}" type="button" ${q.claimed ? 'disabled' : ''} style="padding:7px 13px;font-size:0.76rem;white-space:nowrap;">
            ${q.claimed ? 'Đã nhận' : q.done ? 'Nhận thưởng' : 'Đến làm ngay'}
          </button>
        </div>
      `
      )
      .join('');

    openModal(`
      <div class="modal-header-badge" style="background:#fef3c7; color:#b45309;">
        <span>📜 Sổ tay Nhiệm vụ Học tập</span>
      </div>
      <h2 class="modal-title">Nhiệm vụ Ngày hôm nay</h2>
      <div style="display:grid;gap:10px;margin-top:10px;">${list}</div>
    `);

    modalBody.querySelectorAll('.quest-claim-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = state.quests.find((item) => item.id === btn.dataset.id);
        if (!q) return;
        if (!q.done) {
          closeModal();
          handleSelectLandmark(q.buildingId || (q.id === 'q1' ? 'toan-hoc' : 'ly-hoa-sinh'), 'quiz');
          return;
        }
        q.claimed = true;
        state.xu += q.rewardXu;
        state.sao += q.rewardSao;
        renderStats();
        showToast(`🏆 Hoàn thành nhiệm vụ: +${q.rewardXu} Xu • +${q.rewardSao} Sao!`);
        openQuestsModal();
      });
    });
  }

  function openWheelModal() {
    openModal(`
      <div class="modal-header-badge" style="background:#ede9fe; color:#6d28d9;">
        <span>🎡 Vòng quay May mắn</span>
      </div>
      <h2 class="modal-title">Vòng quay Tri thức</h2>
      <div class="wheel-stage">
        <div style="font-size:1.3rem;margin-bottom:-10px;z-index:2;">🔻</div>
        <svg viewBox="0 0 200 200" class="lucky-wheel-disc" id="svg-lucky-wheel" style="transform:rotate(${state.wheelAngle}deg)">
          <path d="M100,100 L100,0 A100,100 0 0,1 186.6,50 Z" fill="#ff5964"/>
          <path d="M100,100 L186.6,50 A100,100 0 0,1 186.6,150 Z" fill="#ffbe0b"/>
          <path d="M100,100 L186.6,150 A100,100 0 0,1 100,200 Z" fill="#34d399"/>
          <path d="M100,100 L100,200 A100,100 0 0,1 13.4,150 Z" fill="#38bdf8"/>
          <path d="M100,100 L13.4,150 A100,100 0 0,1 13.4,50 Z" fill="#a855f7"/>
          <path d="M100,100 L13.4,50 A100,100 0 0,1 100,0 Z" fill="#fb7185"/>
          <circle cx="100" cy="100" r="22" fill="#ffffff" stroke="#f59e0b" stroke-width="5"/>
          <text x="132" y="46" font-size="11" font-weight="800" fill="#fff">+300 Xu</text>
          <text x="142" y="104" font-size="11" font-weight="800" fill="#1e293b">+15 Sao</text>
          <text x="126" y="162" font-size="11" font-weight="800" fill="#064e3b">+500 Xu</text>
          <text x="36" y="160" font-size="11" font-weight="800" fill="#0c4a6e">+200 Xu</text>
          <text x="20" y="104" font-size="11" font-weight="800" fill="#fff">+10 Sao</text>
          <text x="38" y="46" font-size="11" font-weight="800" fill="#fff">+800 Xu</text>
        </svg>
        <button class="primary-game-btn" id="btn-spin-now" type="button">🎰 Quay ngay!</button>
      </div>
    `);
    const wheelSvg = document.getElementById('svg-lucky-wheel');
    const spinBtn = document.getElementById('btn-spin-now');
    spinBtn?.addEventListener('click', () => {
      spinBtn.disabled = true;
      const prizes = [
        { label: '+500 Xu', xu: 500, sao: 0 },
        { label: '+15 Sao', xu: 0, sao: 15 },
        { label: '+800 Xu', xu: 800, sao: 0 },
        { label: '+10 Sao & +200 Xu', xu: 200, sao: 10 }
      ];
      const reward = prizes[Math.floor(Math.random() * prizes.length)];
      state.wheelAngle += 1080 + Math.floor(Math.random() * 360);
      wheelSvg.style.transform = `rotate(${state.wheelAngle}deg)`;
      setTimeout(() => {
        state.xu += reward.xu;
        state.sao += reward.sao;
        renderStats();
        showToast(`🎊 Vòng quay trao thưởng ${reward.label}!`);
        spinBtn.disabled = false;
      }, 3250);
    });
  }

  function openLeaderboardModal() {
    const rows = LEADERBOARD_DATA.map((r) => {
      const stars = r.isMe ? state.sao : r.stars;
      return `
        <div class="mini-card" style="flex-direction:row;align-items:center;justify-content:space-between;background:${r.isMe ? '#eff6ff' : '#ffffff'};border-color:${r.isMe ? '#60a5fa' : '#e2e8f0'};">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:1.3rem;">${r.badge}</span>
            <div>
              <div class="mini-card-title">${r.name}</div>
              <div class="mini-card-desc">${r.isMe ? getTierMeta().gradeLabel : r.grade}</div>
            </div>
          </div>
          <div style="font-weight:900;color:#d97706;">⭐ ${formatNumber(stars)} Sao</div>
        </div>
      `;
    }).join('');
    openModal(`<h2 class="modal-title">🏆 Bảng Xếp hạng Học viện</h2><div style="display:grid;gap:8px;margin-top:12px;">${rows}</div>`);
  }

  function openMailModal() {
    const teacherMailCards = state.teacherMails
      .map(
        (m) => `
      <div class="mini-card" style="border-color:#fbbf24;background:#fffbeb;">
        <div class="mini-card-title">${m.title}</div>
        <div class="mini-card-desc">${m.body}</div>
      </div>
    `
      )
      .join('');

    openModal(`
      <h2 class="modal-title">✉️ Hộp thư Học viện</h2>
      <div style="display:grid;gap:9px;margin-top:10px;">
        ${teacherMailCards}
        <div class="mini-card">
          <div class="mini-card-title">📚 Cập nhật SGK "Kết nối tri thức với cuộc sống" &amp; Sương Mây Tương Tác!</div>
          <div class="mini-card-desc">Các môn Lý-Hóa-Sinh, Sử-Địa-GDKT, Văn-Nghệ thuật, Toán Đại-Hình, Tin CS-ICT đã được tách độc lập kèm mục lục từng Bài SGK và hiệu ứng vuốt tay vén sương mây!</div>
          <button class="primary-game-btn" id="btn-claim-mail" type="button" ${state.mailClaimed ? 'disabled' : ''} style="width:fit-content;margin-top:8px;">
            ${state.mailClaimed ? '✓ Đã nhận quà' : '🎁 Nhận +500 Xu & +10 Sao'}
          </button>
        </div>
      </div>
    `);
    document.getElementById('btn-claim-mail')?.addEventListener('click', () => {
      if (state.mailClaimed) return;
      state.mailClaimed = true;
      state.xu += 500;
      state.sao += 10;
      renderStats();
      document.querySelector('[data-modal="hop-thu"] .side-btn-badge')?.remove();
      showToast('✉️ Đã nhận +500 Xu & +10 Sao!');
      openMailModal();
    });
  }

  function openClassModal() {
    openModal(`
      <h2 class="modal-title">👥 Không gian Lớp học &amp; Tổ đội</h2>
      <p class="modal-subtitle">24 học viên đang dạo bước ở độ cao <strong>${getTierMeta().altitude}</strong> (thử chạm hoặc vuốt chuột trên mặt đảo để vén làn sương mây nhé!).</p>
      <div class="modal-grid">
        <div class="mini-card"><div class="mini-card-title">⚡ Tổ Vật lí - Hóa - Sinh</div><div class="mini-card-desc">Đang giải câu Đúng/Sai &amp; Trả lời ngắn SGK Kết nối tri thức</div></div>
        <div class="mini-card"><div class="mini-card-title">📐 Tổ Toán &amp; Tin học AI</div><div class="mini-card-desc">Đang khảo sát hàm số &amp; thực hành Web HTML/CSS</div></div>
      </div>
    `);
  }

  function openProfileModal() {
    const cards = CLOUD_TIERS.map(
      (t) => `
      <button class="quiz-opt-btn profile-tier-pick ${state.cloudTier === t.tier ? 'correct' : ''}" data-tier="${t.tier}" type="button">
        <div style="font-weight:900;">${t.icon} ${t.realmName} (${t.altitude})</div>
        <div style="font-size:0.76rem;font-weight:600;opacity:0.85;margin-top:2px;">${t.summary}</div>
      </button>
    `
    ).join('');
    openModal(`
      <h2 class="modal-title">🎓 Hồ sơ Học viên &amp; Chọn Tầng Mây</h2>
      <p class="modal-subtitle">Tài sản: <strong>${formatNumber(state.xu)} Xu</strong> • <strong>${formatNumber(state.sao)} Sao</strong> • Đã vượt qua <strong>${state.solvedQuizzes.size}</strong> câu hỏi SGK</p>
      <div style="display:grid;gap:8px;">${cards}</div>
    `);
    modalBody.querySelectorAll('.profile-tier-pick').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchCloudTier(Number(btn.dataset.tier));
        openProfileModal();
      });
    });
  }

  document.getElementById('btn-profile-card')?.addEventListener('click', openProfileModal);
  document.getElementById('btn-teacher-top')?.addEventListener('click', () => {
    handleSelectLandmark('goc-giao-vien', 'lab');
  });
  document.getElementById('btn-weather-widget')?.addEventListener('click', () => {
    switchCloudTier((state.cloudTier % 4) + 1);
  });

  // Mobile Collapsible Drawers (prevent left/right overlap on phones)
  const gameHudEl = document.getElementById('game-hud');
  const btnMobileTier = document.getElementById('btn-mobile-tier');
  const btnMobileMenu = document.getElementById('btn-mobile-menu');
  const closeMobileDrawers = () => {
    gameHudEl?.classList.remove('mobile-tier-open', 'mobile-menu-open');
  };
  btnMobileTier?.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = !gameHudEl?.classList.contains('mobile-tier-open');
    closeMobileDrawers();
    if (opening) gameHudEl?.classList.add('mobile-tier-open');
  });
  btnMobileMenu?.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = !gameHudEl?.classList.contains('mobile-menu-open');
    closeMobileDrawers();
    if (opening) gameHudEl?.classList.add('mobile-menu-open');
  });
  document.querySelectorAll('.cloud-tier-btn').forEach((b) => {
    b.addEventListener('click', () => closeMobileDrawers());
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('#cloud-tier-switcher, .hud-sidebar, #mobile-quick-toggles')) {
      closeMobileDrawers();
    }
  });

  // Global Fullscreen Toggle (hides Chrome UI on Android/Desktop; guides iOS to Add to Home Screen)
  const btnGlobalFs = document.getElementById('btn-global-fs');
  const globalFsIcon = document.getElementById('global-fs-icon');
  const syncGlobalFsIcon = () => {
    if (globalFsIcon) globalFsIcon.textContent = document.fullscreenElement ? '🗗' : '⛶';
  };
  btnGlobalFs?.addEventListener('click', async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      syncGlobalFsIcon();
      return;
    }
    const el = document.documentElement;
    if (el.requestFullscreen) {
      try {
        await el.requestFullscreen({ navigationUI: 'hide' });
        syncGlobalFsIcon();
        showToast('⛶ Đã bật Toàn màn hình!');
      } catch {
        showToast('💡 Trên iPhone/iPad: bấm Chia sẻ (↑) → "Thêm vào Màn hình chính" để chạy toàn màn hình không còn thanh Chrome!');
      }
    } else if (el.webkitRequestFullscreen) {
      try {
        el.webkitRequestFullscreen();
      } catch {
        showToast('💡 Trên iPhone/iPad: bấm Chia sẻ (↑) → "Thêm vào Màn hình chính" để ẩn sạch thanh trình duyệt!');
      }
    } else {
      showToast('💡 Trên iPhone/iPad: bấm Chia sẻ (↑) → "Thêm vào Màn hình chính" để chạy toàn màn hình như App thật!');
    }
  });
  document.addEventListener('fullscreenchange', syncGlobalFsIcon);
  window.addEventListener('resize', renderStats);

  document.querySelectorAll('.side-float-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileDrawers();
      const target = btn.dataset.modal;
      if (target === 'diem-danh') openCheckInModal();
      else if (target === 'nhiem-vu') openQuestsModal();
      else if (target === 'vong-quay') openWheelModal();
      else if (target === 'xep-hang') openLeaderboardModal();
      else if (target === 'hop-thu') openMailModal();
      else if (target === 'lop-hoc') openClassModal();
    });
  });

  const dockButtons = document.querySelectorAll('.dock-item');
  dockButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dockButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const action = btn.dataset.dock;
      if (action === 'ban-do') {
        closeModal();
        resetCamera();
        showToast('🗺️ Đã đưa camera về Toàn cảnh Bản đồ Đảo bay');
      } else if (action === 'dau-truong') {
        handleSelectLandmark('dau-truong', 'lab');
      } else if (action === 'nhiem-vu') {
        openQuestsModal();
      } else if (action === 'so-vo-ai') {
        openModal('<div id="nb-ai-root"></div>');
        const root = modalBody.querySelector('#nb-ai-root');
        if (root) {
          mountNotebookAiHub(root, {
            addReward: (xu, sao, msg) => {
              state.xu += xu;
              state.sao += sao;
              renderStats();
              if (msg) showToast(msg);
            },
            showToast
          });
        }
      } else if (action === 'cua-hang') {
        handleSelectLandmark('cua-hang', 'lab');
      } else if (action === 'ca-nhan') {
        openProfileModal();
      }
    });
  });

  const tempVec = new THREE.Vector3();
  function updateFloatingLabels(time) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < pillEntries.length; i++) {
      const { anchor, el } = pillEntries[i];
      anchor.getWorldLabelPos(tempVec);
      tempVec.y += Math.sin(time * 2.0 + i * 0.7) * 0.22;
      tempVec.project(camera);
      if (tempVec.z > 1.0 || tempVec.z < -1.0) {
        el.style.display = 'none';
        continue;
      }
      const x = (tempVec.x * 0.5 + 0.5) * w;
      const y = (-tempVec.y * 0.5 + 0.5) * h;
      el.style.opacity = x < -120 || x > w + 120 || y < 52 || y > h - 55 ? '0.22' : '1';
      el.style.display = 'inline-flex';
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.style.zIndex = String(Math.round((1 - tempVec.z) * 1000));
    }
  }

  function setHoveredLandmark(id) {
    for (const { anchor, el } of pillEntries) {
      el.classList.toggle('pill-hovered', anchor.id === id);
    }
  }

  renderStats();

  return {
    updateFloatingLabels,
    handleSelectLandmark,
    setHoveredLandmark,
    showToast
  };
}
