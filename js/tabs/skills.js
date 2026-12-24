/* ==========================================================================
   Tab 2 — Skills & Question Bank (Agent 02)
   ========================================================================== */

import { getState, getSeedData, saveState } from '../core/store.js';
import { openModal, closeModal, showToast, switchTab } from '../core/ui.js';
import { escapeHtml, fetchJsonSafe } from '../core/utils.js';

const ETIQUETTE_DEMOS = [
  {
    id: 'knock',
    stepNum: 1,
    title: '1. 敲門進場',
    mnemonic: '口訣：敲・等・輕',
    durationSec: 9,
    image: 'assets/etiquette/01-knock.webp',
    video: 'assets/etiquette/01-knock.mp4',
    summary: '先輕敲門 2 至 3 下，待考官說「請進」才緩緩推門進入，隨手輕輕關門，不發出巨響。',
    speechText: '第一步，敲門進場。口訣係敲、等、輕。先輕輕敲門兩至三下，聽到老師講請進先緩緩推門，入去之後轉身雙手輕輕關門。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', label: '輕敲木門 2–3 下' },
      { start: 3, end: 6, range: '3–6 秒', label: '聽到「請進」才緩緩推門' },
      { start: 6, end: 9, range: '6–9 秒', label: '轉身雙手輕輕關門' }
    ],
    dos: [
      '指關節輕敲 2 至 3 下，節奏不急不徐',
      '等老師回應「請進」才開門，進房後雙手輕手關門'
    ],
    donts: [
      '未等老師回應就直接推門衝入課室',
      '背向木門大力「砰」一聲甩門'
    ]
  },
  {
    id: 'greet',
    stepNum: 2,
    title: '2. 親切問好',
    mnemonic: '口訣：站・笑・問',
    durationSec: 8,
    image: 'assets/etiquette/02-greet.webp',
    video: 'assets/etiquette/02-greet.mp4',
    summary: '站定後向考官微微點頭，面帶微笑說：「各位老師早晨／Good morning」，待示意才就坐。',
    speechText: '第二步，親切問好。口訣係站、笑、問。行到椅邊企定，望住老師微笑點頭，清晰講各位老師早晨，等老師示意請坐先坐低。',
    beats: [
      { start: 0, end: 2.5, range: '0–2.5 秒', label: '走到椅旁自然站定' },
      { start: 2.5, end: 5.5, range: '2.5–5.5 秒', label: '微笑點頭清晰問好' },
      { start: 5.5, end: 8, range: '5.5–8 秒', label: '待老師示意「請坐」才就坐' }
    ],
    dos: [
      '企定先開聲，語氣清晰大方、面帶自然微笑',
      '老師示意「請坐」時輕聲回應「多謝老師」再入座'
    ],
    donts: [
      '一邊行路一邊低頭細聲打招呼',
      '未等老師邀請就急忙自己拉椅坐下'
    ]
  },
  {
    id: 'posture',
    stepNum: 3,
    title: '3. 端正坐姿',
    mnemonic: '口訣：坐 2/3・挺背・手放膝',
    durationSec: 9,
    image: 'assets/etiquette/03-posture.webp',
    video: 'assets/etiquette/03-posture.mp4',
    summary: '坐椅子前三分之二，腰背挺直不挨靠背，雙腳平放地面，雙手輕放膝上，切忌抖腳或轉筆。',
    speechText: '第三步，端正坐姿。口訣係坐三分之二、挺背、手放膝。坐喺張椅前三分之二，腰背自然挺直唔挨椅背，雙腳平放地面，雙手輕放膝頭。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', label: '坐椅子前 2/3、腰背挺直' },
      { start: 3, end: 6, range: '3–6 秒', label: '雙腳平放地面不抖腳' },
      { start: 6, end: 9, range: '6–9 秒', label: '雙手輕放膝上不轉筆' }
    ],
    dos: [
      '背部與椅背留少許空隙，顯得有精神又專注',
      '雙腳踏實平放地面，雙手自然交疊或輕放膝上'
    ],
    donts: [
      '向後攤坐挨靠椅背，或寒背縮肩',
      '緊張時抖腳、翹腳、轉筆或不停摸頭髮'
    ]
  },
  {
    id: 'eyecontact',
    stepNum: 4,
    title: '4. 眼神接觸',
    mnemonic: '口訣：望提問・輪流看',
    durationSec: 9,
    image: 'assets/etiquette/04-eyecontact.webp',
    video: 'assets/etiquette/04-eyecontact.mp4',
    summary: '聆聽與回答時眼神自然望向提問老師，若有多位考官可輪流照顧每位老師的眼神，顯得真誠大方。',
    speechText: '第四步，眼神接觸。口訣係望提問、輪流看。聽題目嗰陣專注望住老師輕輕點頭，回答時保持微笑，如果有幾位考官就自然輪流望下每位老師。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', label: '聆聽時專注望老師微點頭' },
      { start: 3, end: 6, range: '3–6 秒', label: '回答時保持柔和目光微笑' },
      { start: 6, end: 9, range: '6–9 秒', label: '多位考官自然輪流照顧' }
    ],
    dos: [
      '緊張時可柔和望向老師眉心位置，同樣顯得真誠',
      '回答長問題時順帶眼神掃視其他考官，展現自信'
    ],
    donts: [
      '全程低頭看地板、看雙手或望向天花板思考',
      '只盯著其中一位老師，完全忽略旁邊的考官'
    ]
  },
  {
    id: 'farewell',
    stepNum: 5,
    title: '5. 結束致謝',
    mnemonic: '口訣：謝・推椅・道別',
    durationSec: 9,
    image: 'assets/etiquette/05-farewell.webp',
    video: 'assets/etiquette/05-farewell.mp4',
    summary: '完成回答後輕說「多謝老師／Thank you」，離開時把椅子輕輕推回原位，再有禮道別。',
    speechText: '第五步，結束致謝。口訣係謝、推椅、道別。答完問題微笑講多謝老師，起身用雙手將張椅輕輕推返原位，面向老師微微點頭再見先離開。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', label: '微笑說「多謝老師 / Thank you」' },
      { start: 3, end: 6, range: '3–6 秒', label: '雙手將椅子輕輕推回原位' },
      { start: 6, end: 9, range: '6–9 秒', label: '面向考官點頭道別輕聲離開' }
    ],
    dos: [
      '起身後用雙手輕提或輕推椅子歸位，不刮花地板發聲',
      '離開前再面向考官點頭微笑說「各位老師再見」'
    ],
    donts: [
      '聽到面試結束就鬆一口氣直接轉身急步衝出門',
      '忘記把椅子推回原位，或大力拉扯撞出巨響'
    ]
  }
];

let qFilterLang = 'all';
let qFilterCat = 'all';
let qSearchText = '';
let qUnpracticedOnly = false;

let activeEtiquetteIdx = 0;
let isPlayAllMode = false;
let isSpeechEnabled = false;
let autoNextTimer = null;
const watchedEtiquetteIds = new Set();

function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
}

function stopEtiquetteSpeech() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

function speakEtiquetteDemo(demo) {
  stopEtiquetteSpeech();
  if (!isSpeechEnabled || !isSpeechSupported() || !demo?.speechText) return;

  const utter = new SpeechSynthesisUtterance(demo.speechText);
  utter.lang = 'zh-HK';
  utter.rate = 1.05;
  const voices = window.speechSynthesis.getVoices?.() || [];
  const preferredVoice =
    voices.find(v => /zh[-_]HK/i.test(v.lang)) ||
    voices.find(v => /yue/i.test(v.lang)) ||
    voices.find(v => /zh[-_]TW/i.test(v.lang)) ||
    voices.find(v => /^zh/i.test(v.lang));
  if (preferredVoice) utter.voice = preferredVoice;
  window.speechSynthesis.speak(utter);
}

function clearAutoNextTimer() {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer);
    autoNextTimer = null;
  }
}

function updateAutoNextBar() {
  const bar = document.getElementById('etiquette-autonext-bar');
  const textEl = document.getElementById('etiquette-autonext-text');
  if (!bar) return;
  if (!isPlayAllMode) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  if (textEl) {
    const isLast = activeEtiquetteIdx >= ETIQUETTE_DEMOS.length - 1;
    textEl.textContent = isLast
      ? '🎬 連續示範模式 · 正在播放最後一步（第 5 / 5 步）'
      : `🎬 連續示範模式（${activeEtiquetteIdx + 1} / ${ETIQUETTE_DEMOS.length}）· 播完自動進入下一步`;
  }
}

function updateSpeechButtonUI() {
  const btn = document.getElementById('btn-etiquette-speech');
  if (!btn) return;
  if (!isSpeechSupported()) {
    btn.classList.add('hidden');
    return;
  }
  btn.setAttribute('aria-pressed', isSpeechEnabled ? 'true' : 'false');
  btn.textContent = isSpeechEnabled ? '🔊 廣東話朗讀：已開啟' : '🔊 廣東話口訣朗讀';
}

function highlightActiveBeat(currentTime) {
  const demo = ETIQUETTE_DEMOS[activeEtiquetteIdx];
  const beatsWrap = document.getElementById('etiquette-beats');
  if (!demo || !beatsWrap) return;

  let activeBeatIndex = 0;
  demo.beats.forEach((beat, idx) => {
    if (currentTime + 0.08 >= beat.start) {
      activeBeatIndex = idx;
    }
  });

  beatsWrap.querySelectorAll('.etiquette-beat-btn').forEach((btn, idx) => {
    btn.classList.toggle('is-active', idx === activeBeatIndex);
  });
}

function stopEtiquetteMedia() {
  clearAutoNextTimer();
  stopEtiquetteSpeech();
  const video = document.getElementById('etiquette-video');
  if (video) {
    video.pause();
  }
  isPlayAllMode = false;
  updateAutoNextBar();
}

export function renderEtiquetteGrid() {
  const grid = document.getElementById('etiquette-grid');
  if (!grid) return;

  grid.innerHTML = '';
  ETIQUETTE_DEMOS.forEach((demo, idx) => {
    const watched = watchedEtiquetteIds.has(demo.id);
    const card = document.createElement('article');
    card.className = `etiquette-card${watched ? ' is-watched' : ''}`;
    card.dataset.etiquetteId = demo.id;
    card.innerHTML = `
      <div class="etiquette-thumb-wrap">
        <img
          class="etiquette-thumb-img"
          src="${escapeHtml(demo.image)}"
          alt="${escapeHtml(demo.title)}示範圖解"
          width="768"
          height="432"
          loading="lazy"
        >
        <div class="etiquette-thumb-scrim" aria-hidden="true"></div>
        <span class="etiquette-step-chip">步驟 ${demo.stepNum} / ${ETIQUETTE_DEMOS.length}</span>
        <span class="etiquette-play-center" aria-hidden="true">▶</span>
        <span class="etiquette-duration-chip">▶ ${demo.durationSec}秒示範</span>
      </div>
      <div class="etiquette-card-body">
        <div class="etiquette-card-head">
          <h3>${escapeHtml(demo.title)}</h3>
          ${watched ? '<span class="etiquette-watched-tag">✓ 已看示範</span>' : ''}
        </div>
        <span class="etiquette-mnemonic-pill">${escapeHtml(demo.mnemonic)}</span>
        <p>${escapeHtml(demo.summary)}</p>
        <div class="etiquette-card-footer">
          <button type="button" class="btn btn-soft btn-sm etiquette-demo-btn" data-open-etiquette="${idx}">
            ▶ 觀看 ${demo.durationSec} 秒動作示範
          </button>
        </div>
      </div>
    `;

    card.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      openEtiquetteModal(idx, false);
    });

    card.querySelector('[data-open-etiquette]')?.addEventListener('click', () => {
      openEtiquetteModal(idx, false);
    });

    grid.appendChild(card);
  });
}

function loadEtiquetteStep(index, autoPlay = true) {
  const safeIdx = ((index % ETIQUETTE_DEMOS.length) + ETIQUETTE_DEMOS.length) % ETIQUETTE_DEMOS.length;
  activeEtiquetteIdx = safeIdx;
  const demo = ETIQUETTE_DEMOS[safeIdx];
  clearAutoNextTimer();
  stopEtiquetteSpeech();

  watchedEtiquetteIds.add(demo.id);
  renderEtiquetteGrid();

  const stepEl = document.getElementById('etiquette-modal-step');
  const titleEl = document.getElementById('etiquette-modal-title');
  const mnemonicEl = document.getElementById('etiquette-modal-mnemonic');
  const durEl = document.getElementById('etiquette-modal-duration');
  const descEl = document.getElementById('etiquette-modal-desc');
  const doList = document.getElementById('etiquette-do-list');
  const dontList = document.getElementById('etiquette-dont-list');
  const beatsWrap = document.getElementById('etiquette-beats');
  const prevBtn = document.getElementById('btn-etiquette-prev');
  const nextBtn = document.getElementById('btn-etiquette-next');
  const video = document.getElementById('etiquette-video');

  if (stepEl) stepEl.textContent = `步驟 ${demo.stepNum} / ${ETIQUETTE_DEMOS.length}`;
  if (titleEl) titleEl.textContent = demo.title;
  if (mnemonicEl) mnemonicEl.textContent = demo.mnemonic;
  if (durEl) durEl.textContent = `${demo.durationSec} 秒示範短片`;
  if (descEl) descEl.textContent = demo.summary;
  if (doList) doList.innerHTML = demo.dos.map(item => `<li>${escapeHtml(item)}</li>`).join('');
  if (dontList) dontList.innerHTML = demo.donts.map(item => `<li>${escapeHtml(item)}</li>`).join('');

  if (beatsWrap) {
    beatsWrap.innerHTML = demo.beats.map((beat, idx) => `
      <button type="button" class="etiquette-beat-btn${idx === 0 ? ' is-active' : ''}" data-beat-start="${beat.start}">
        <span class="etiquette-beat-time">${escapeHtml(beat.range)}</span>
        <span class="etiquette-beat-label">${escapeHtml(beat.label)}</span>
      </button>
    `).join('');

    beatsWrap.querySelectorAll('.etiquette-beat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const startSec = Number(btn.dataset.beatStart || 0);
        if (video) {
          video.currentTime = startSec;
          highlightActiveBeat(startSec);
          video.play().catch(() => {});
        }
      });
    });
  }

  if (prevBtn) prevBtn.disabled = safeIdx === 0;
  if (nextBtn) {
    nextBtn.textContent = safeIdx === ETIQUETTE_DEMOS.length - 1 ? '✓ 完成示範' : '下一步 →';
  }

  updateAutoNextBar();
  updateSpeechButtonUI();

  if (video) {
    video.pause();
    video.poster = demo.image;
    video.src = demo.video;
    video.currentTime = 0;
    video.load();
    highlightActiveBeat(0);

    if (autoPlay) {
      video.play().catch(() => {});
      if (isSpeechEnabled) {
        speakEtiquetteDemo(demo);
      }
    }
  }
}

function openEtiquetteModal(index, playAll = false) {
  stopQuestionSpeech();
  isPlayAllMode = Boolean(playAll);
  openModal('etiquette-modal');
  loadEtiquetteStep(index, true);
}

function setupEtiquetteDemoModal() {
  const modal = document.getElementById('etiquette-modal');
  const video = document.getElementById('etiquette-video');
  const playAllBtn = document.getElementById('btn-play-all-etiquette');
  const stopAutoNextBtn = document.getElementById('btn-stop-autonext');
  const replayBtn = document.getElementById('btn-etiquette-replay');
  const speechBtn = document.getElementById('btn-etiquette-speech');
  const prevBtn = document.getElementById('btn-etiquette-prev');
  const nextBtn = document.getElementById('btn-etiquette-next');

  playAllBtn?.addEventListener('click', () => {
    openEtiquetteModal(0, true);
  });

  stopAutoNextBtn?.addEventListener('click', () => {
    clearAutoNextTimer();
    isPlayAllMode = false;
    updateAutoNextBar();
  });

  replayBtn?.addEventListener('click', () => {
    if (!video) return;
    clearAutoNextTimer();
    video.currentTime = 0;
    highlightActiveBeat(0);
    video.play().catch(() => {});
    if (isSpeechEnabled) {
      speakEtiquetteDemo(ETIQUETTE_DEMOS[activeEtiquetteIdx]);
    }
  });

  speechBtn?.addEventListener('click', () => {
    if (!isSpeechSupported()) return;
    isSpeechEnabled = !isSpeechEnabled;
    updateSpeechButtonUI();
    if (isSpeechEnabled) {
      speakEtiquetteDemo(ETIQUETTE_DEMOS[activeEtiquetteIdx]);
      showToast('已開啟廣東話口訣朗讀 🔊');
    } else {
      stopEtiquetteSpeech();
    }
  });

  prevBtn?.addEventListener('click', () => {
    if (activeEtiquetteIdx > 0) {
      loadEtiquetteStep(activeEtiquetteIdx - 1, true);
    }
  });

  nextBtn?.addEventListener('click', () => {
    if (activeEtiquetteIdx < ETIQUETTE_DEMOS.length - 1) {
      loadEtiquetteStep(activeEtiquetteIdx + 1, true);
    } else {
      stopEtiquetteMedia();
      closeModal('etiquette-modal');
      showToast('已看完 5 步升中面試禮儀示範，記住口訣就充滿自信！✨');
    }
  });

  video?.addEventListener('timeupdate', () => {
    highlightActiveBeat(video.currentTime);
  });

  video?.addEventListener('ended', () => {
    if (!isPlayAllMode) return;
    if (activeEtiquetteIdx < ETIQUETTE_DEMOS.length - 1) {
      clearAutoNextTimer();
      autoNextTimer = setTimeout(() => {
        if (modal && !modal.classList.contains('hidden') && isPlayAllMode) {
          loadEtiquetteStep(activeEtiquetteIdx + 1, true);
        }
      }, 750);
    } else {
      isPlayAllMode = false;
      updateAutoNextBar();
      showToast('5 步儀態示範已全部播放完畢！🎉');
    }
  });

  // Guarantee media & speech stop whenever #etiquette-modal is hidden (✕ button, backdrop click, or closeModal)
  if (modal && typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(() => {
      if (modal.classList.contains('hidden')) {
        stopEtiquetteMedia();
      }
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
  }

  document.addEventListener('keydown', e => {
    if (!modal || modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      stopEtiquetteMedia();
      closeModal('etiquette-modal');
    } else if (e.key === 'ArrowLeft' && activeEtiquetteIdx > 0) {
      loadEtiquetteStep(activeEtiquetteIdx - 1, true);
    } else if (e.key === 'ArrowRight' && activeEtiquetteIdx < ETIQUETTE_DEMOS.length - 1) {
      loadEtiquetteStep(activeEtiquetteIdx + 1, true);
    }
  });

  updateSpeechButtonUI();
}

/* ---------- Question Bank TTS (Moderate Pace Demonstration) ---------- */
let qSpeechRate = 0.9;
let activeSpeakKey = null;
const expandedQuestionIds = new Set();

function pickBestVoice(lang) {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices?.() || [];
  if (!voices.length) return null;

  if (lang === 'en') {
    return (
      voices.find(v => /en[-_]GB/i.test(v.lang) && /Google UK|Libby|Sonia|Serena|Daniel|Martha/i.test(v.name)) ||
      voices.find(v => /en[-_]GB/i.test(v.lang)) ||
      voices.find(v => /en[-_]AU/i.test(v.lang)) ||
      voices.find(v => /en[-_]US/i.test(v.lang) && /Google US|Samantha|Aria|Jenny/i.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  }

  return (
    voices.find(v => /zh[-_]HK/i.test(v.lang)) ||
    voices.find(v => /yue/i.test(v.lang)) ||
    voices.find(v => /zh[-_]TW/i.test(v.lang)) ||
    voices.find(v => /^zh/i.test(v.lang)) ||
    null
  );
}

function sanitizeTextForSpeech(text, lang) {
  let clean = String(text || '').trim();
  if (lang === 'en') {
    clean = clean
      .replace(/\bhis\/her\b/gi, 'his or her')
      .replace(/\bhim\/her\b/gi, 'him or her')
      .replace(/\bhe\/she\b/gi, 'he or she')
      .replace(/subject\(s\)/gi, 'subjects')
      .replace(/\s*\/\s*/g, '. ');
  } else {
    clean = clean.replace(/\s*[／/]\s*/g, '，');
  }
  return clean;
}

function syncSpeakButtonsUI() {
  document.querySelectorAll('#tab-skills .btn-speak-inline').forEach(btn => {
    const key = btn.dataset.speakKey;
    const isSpeaking = Boolean(activeSpeakKey && key === activeSpeakKey);
    const defaultLabel = btn.dataset.defaultLabel || '🔊 朗讀';
    btn.classList.toggle('is-speaking', isSpeaking);
    btn.setAttribute('aria-pressed', isSpeaking ? 'true' : 'false');
    btn.textContent = isSpeaking ? '⏹ 停止' : defaultLabel;
  });
}

function stopQuestionSpeech() {
  activeSpeakKey = null;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  syncSpeakButtonsUI();
}

function toggleQuestionSpeech(key, rawText, lang) {
  if (!isSpeechSupported()) {
    showToast('此瀏覽器暫不支援語音朗讀功能');
    return;
  }

  if (activeSpeakKey === key) {
    stopQuestionSpeech();
    return;
  }

  stopEtiquetteSpeech();
  window.speechSynthesis.cancel();
  activeSpeakKey = key;
  syncSpeakButtonsUI();

  const utter = new SpeechSynthesisUtterance(sanitizeTextForSpeech(rawText, lang));
  utter.lang = lang === 'en' ? 'en-GB' : 'zh-HK';
  utter.rate = qSpeechRate;
  utter.pitch = 1.0;

  const voice = pickBestVoice(lang);
  if (voice) utter.voice = voice;

  const clearIfCurrent = () => {
    if (activeSpeakKey === key) {
      activeSpeakKey = null;
      syncSpeakButtonsUI();
    }
  };

  utter.onend = clearIfCurrent;
  utter.onerror = clearIfCurrent;

  window.speechSynthesis.speak(utter);
}

export function renderQuestionBank() {
  const state = getState();
  const seedData = getSeedData();
  const listEl = document.getElementById('questions-list');
  const statsEl = document.getElementById('qbank-stats');
  const schoolNoteEl = document.getElementById('qbank-school-note');
  if (!listEl) return;

  const primarySchool = (state.settings?.primarySchool || '').trim();
  if (schoolNoteEl) {
    if (primarySchool) {
      schoolNoteEl.classList.remove('hidden');
      schoolNoteEl.textContent = `🏫 已套用你就讀的小學：${primarySchool}（在自我介紹與小學介紹題目中可直接代入回答）`;
    } else {
      schoolNoteEl.classList.add('hidden');
      schoolNoteEl.textContent = '';
    }
  }

  const allQuestions = seedData.questions.questions || [];
  const filtered = allQuestions.filter(q => {
    if (qFilterLang !== 'all' && q.lang !== qFilterLang) return false;
    if (qFilterCat !== 'all' && q.category !== qFilterCat) return false;
    const isPracticed = state.practicedQuestionIds.includes(q.id);
    if (qUnpracticedOnly && isPracticed) return false;
    if (qSearchText) {
      const hay = `${q.question} ${q.category} ${q.subtopic || ''} ${q.suggestedAnswer || ''} ${(q.framework || []).join(' ')} ${q.tip || ''}`.toLowerCase();
      if (!hay.includes(qSearchText)) return false;
    }
    return true;
  });

  const qPracticedCount = allQuestions.filter(q => state.practicedQuestionIds.includes(q.id)).length;
  statsEl.textContent = `顯示 ${filtered.length} / ${allQuestions.length} 題 · 已練習 ${qPracticedCount} 題`;
  listEl.innerHTML = '';

  if (filtered.length === 0) {
    listEl.innerHTML = '<div class="empty-state">找不到符合條件的題目，試試切換分類或清除搜尋關鍵字吧！</div>';
    return;
  }

  filtered.forEach(q => {
    const practiced = state.practicedQuestionIds.includes(q.id);
    const isExpanded = expandedQuestionIds.has(q.id);
    const card = document.createElement('article');
    card.className = `question-card${practiced ? ' is-practiced' : ''}`;
    card.dataset.questionId = q.id;
    const langLabel = q.lang === 'en' ? 'English' : '中文／廣東話';
    const frameworkItems = (q.framework || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
    const qSpeakKey = `${q.id}:q`;
    const aSpeakKey = `${q.id}:a`;
    const subtopicBadge = q.subtopic ? `<span class="badge badge-subtopic">${escapeHtml(q.subtopic)}</span>` : '';
    const schoolChip = primarySchool && (q.id === 'q60' || q.id === 'q63')
      ? `<span class="q-school-chip">🏫 我的小學：${escapeHtml(primarySchool)}</span>`
      : '';

    card.innerHTML = `
      <div class="question-card-top">
        <div class="question-badges">
          <span class="badge badge-forest">${langLabel}</span>
          <span class="badge badge-amber">${escapeHtml(q.category)}</span>
          ${subtopicBadge}
          ${schoolChip}
        </div>
        <button type="button" class="btn btn-sm ${practiced ? 'btn-soft' : 'btn-outline'} btn-toggle-practiced">
          ${practiced ? '✓ 已練習' : '○ 標記已練習'}
        </button>
      </div>
      <div class="question-text-row">
        <p class="question-text">${escapeHtml(q.question)}</p>
        <button
          type="button"
          class="btn btn-outline btn-sm btn-speak-inline"
          data-speak-key="${escapeHtml(qSpeakKey)}"
          data-default-label="🔊 朗讀題目"
          aria-pressed="false"
          aria-label="示範朗讀題目"
          title="以適中語速示範朗讀題目"
        >🔊 朗讀題目</button>
      </div>
      <div class="question-actions">
        <button type="button" class="btn btn-soft btn-sm btn-toggle-hint" aria-expanded="${isExpanded ? 'true' : 'false'}">
          ${isExpanded ? '🙈 收合建議答案與思路' : '💡 顯示建議答案與答題思路'}
        </button>
      </div>
      <div class="question-hint-box${isExpanded ? '' : ' hidden'}">
        ${q.suggestedAnswer ? `
          <div class="suggested-answer-box">
            <div class="suggested-answer-head">
              <span class="suggested-answer-title">⭐ 建議參考答案</span>
              <button
                type="button"
                class="btn btn-soft btn-sm btn-speak-inline"
                data-speak-key="${escapeHtml(aSpeakKey)}"
                data-default-label="🔊 朗讀答案"
                aria-pressed="false"
                aria-label="示範朗讀建議答案"
                title="以適中語速示範朗讀建議答案"
              >🔊 朗讀答案</button>
            </div>
            <p class="suggested-answer-text">${escapeHtml(q.suggestedAnswer)}</p>
          </div>
        ` : ''}
        <div class="framework-section-title">📋 答題思路 / 參考框架</div>
        <ul class="framework-list">${frameworkItems}</ul>
        ${q.tip ? `<p class="tip-callout">🌟 小貼士：${escapeHtml(q.tip)}</p>` : ''}
      </div>
    `;

    card.querySelector(`[data-speak-key="${qSpeakKey}"]`)?.addEventListener('click', () => {
      toggleQuestionSpeech(qSpeakKey, q.question, q.lang);
    });

    if (q.suggestedAnswer) {
      card.querySelector(`[data-speak-key="${aSpeakKey}"]`)?.addEventListener('click', () => {
        toggleQuestionSpeech(aSpeakKey, q.suggestedAnswer, q.lang);
      });
    }

    const hintBtn = card.querySelector('.btn-toggle-hint');
    const hintBox = card.querySelector('.question-hint-box');
    hintBtn.addEventListener('click', () => {
      const isHidden = hintBox.classList.toggle('hidden');
      if (isHidden) {
        expandedQuestionIds.delete(q.id);
        if (activeSpeakKey === aSpeakKey) stopQuestionSpeech();
      } else {
        expandedQuestionIds.add(q.id);
      }
      hintBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      hintBtn.textContent = isHidden ? '💡 顯示建議答案與答題思路' : '🙈 收合建議答案與思路';
    });

    card.querySelector('.btn-toggle-practiced').addEventListener('click', () => {
      const idx = state.practicedQuestionIds.indexOf(q.id);
      if (idx >= 0) {
        state.practicedQuestionIds.splice(idx, 1);
      } else {
        state.practicedQuestionIds.push(q.id);
      }
      saveState();
      renderQuestionBank();
    });

    listEl.appendChild(card);
  });

  syncSpeakButtonsUI();
}

/* ---------- Tab 2 Subtabs, Overview Guide & Group Discussion Hub ---------- */

const INTERVIEW_MODES_DATA = [
  {
    category: '面試模式',
    items: [
      '<strong>個人面見（1 對 1 或 2 對 1）</strong>：佔比最廣，多數官津名校採用，時長約 10–15 分鐘。',
      '<strong>小組討論（4–6 人一組）</strong>：直資及部分官津中學採用，分為「個人短講＋自由討論」或合作解難任務。',
      '<strong>家長面談（部分學校）</strong>：多見於直資或部分教會學校，了解家庭教育理念與支援。'
    ]
  },
  {
    category: '語文能力',
    items: [
      '<strong>中英文自我介紹</strong>：各約 30 秒至 1 分鐘。',
      '<strong>即席朗讀及理解</strong>：朗讀一段約 100–150 字的中／英文短文，並即時回答理解及延伸意見題。',
      '<strong>看圖說故事／描述</strong>：以英語或普通話描述圖畫內容或編寫結局。'
    ]
  },
  {
    category: '個人與學校認知',
    items: [
      '學習經歷、強弱項及克服挫折的經驗。',
      '<strong>報讀動機</strong>：具體詢問對該校辦學理念、特色課程或課外活動的認識。'
    ]
  },
  {
    category: '思維與學術潛能',
    items: [
      '<strong>數理邏輯／心算題</strong>：不設紙筆，要求口頭推演生活數學或邏輯推理題，解釋思考步驟。',
      '<strong>創意解難題</strong>：假設性問題（如「假如一天有 26 小時」），測試多角度思維。'
    ]
  },
  {
    category: '時事與處境題',
    items: [
      '<strong>社會及科技議題</strong>：如 AI 輔助學習的利弊、校園手機規管、環保減廢、網絡安全等。',
      '<strong>校園處境與價值觀</strong>：如面對組員不合作、朋友作弊、學業壓力時的處理方式。'
    ]
  }
];

const PERSONAL_QA_DOMAINS = [
  { title: '1. 學業方面', desc: '最喜歡或覺得最具挑戰性的科目、原因及溫習方法。' },
  { title: '2. 教育與學習模式', desc: '對英語教學（EMI）與母語教學的看法；對小學分拆「科學科」及「人文科」的學習體驗；對直資或津貼中學的認識。' },
  { title: '3. 家庭方面', desc: '介紹家庭成員、平日與家人的相處點滴、遇上煩惱時會與哪位家人傾訴。' },
  { title: '4. 興趣與體藝方面', desc: '喜愛的課外活動、運動或樂器，喜愛原因及過程中的得著。' },
  { title: '5. 性格與成長方面', desc: '自我評價（優點與需要改善的地方）、師長及同學對自己的評價、克服困難的經歷。' },
  { title: '6. 時事與社會方面', desc: '近期關注的本港或國際新聞、國家與香港的發展（如大灣區交流、創科發展）、環保減廢及民生議題。' },
  { title: '7. 資訊科技與 AI 方面', desc: '平日使用電子產品的習慣、如何善用人工智能（AI）輔助學習及注意事項、網絡安全與防騙意識。' },
  { title: '8. 創意與數理邏輯方面', desc: '「假如我是……」假設性問題、口頭數理推理題、創意思維題。' },
  { title: '9. 宗教與品德方面', desc: '個人或家庭的宗教信仰、對校訓及價值觀的理解。' },
  { title: '10. 對面試中學的認識', desc: '該校的辦學理念、校風、特色課程、課外活動、宗教背景及報讀原因。' }
];

const GROUP_FIVE_STEPS = [
  { num: 1, title: '審題', desc: '小心閱讀題目，釐清討論範圍與關鍵字（探討性 vs 爭辯性）。', isKey: false },
  { num: 2, title: '表態', desc: '清晰表明立場；如屬探討性題目，則點出核心分析方向。', isKey: false },
  { num: 3, title: '舉證', desc: '提出具體理由及生活事例支持觀點，避免空泛口號。', isKey: false },
  { num: 4, title: '互動 ★', desc: '關鍵得分點！積極聆聽、和應或禮貌補充／反駁組員意見，推進討論。', isKey: true },
  { num: 5, title: '總結', desc: '在時間結束前，嘗試歸納小組共識或各人的主要觀點。', isKey: false }
];

const GROUP_ROLES = [
  {
    cls: 'role-lead',
    badge: '開展對話・破冰者',
    title: '領頭（破冰者）',
    desc: '開展對話，釐清題目重點與討論方向，拋磚引玉讓其他組員順利接力。'
  },
  {
    cls: 'role-mid',
    badge: '延伸觀點・推進者',
    title: '中場（推進者）',
    desc: '分析多角度，回應並延伸組員觀點、補充新論據。遇滔滔不絕者，微笑點頭禮貌切入。'
  },
  {
    cls: 'role-def',
    badge: '收合共識・總結者',
    title: '後衛（總結者）',
    desc: '整合各方意見；遇冷場時主動禮貌邀請未發言的組員分享，並在尾聲作清晰總結。'
  }
];

const GROUP_TYPE_QUIZ = [
  {
    id: 1,
    question: '有家長以金錢或獎品鼓勵孩子做家務，你認同嗎？',
    answer: 'debate',
    explain: '題目問「你認同嗎？」，需要從贊成或反對立場提出論據，屬爭辯性討論（○）。'
  },
  {
    id: 2,
    question: '應否立法規定成年子女必須供養父母？',
    answer: 'debate',
    explain: '「應否立法」屬具爭議的二元立場題，須分析支持或反對理據，屬爭辯性討論（○）。'
  },
  {
    id: 3,
    question: '你在排隊時，一位長者詢問可否讓她先排，你會如何處理？',
    answer: 'explore',
    explain: '情境處理題著重多角度思考與實際做法（同理心、公平與安全），不設單一正反立場，屬探討性討論（✓）。'
  },
  {
    id: 4,
    question: '試分享你最欣賞的一位運動員或名人的三個成功特質。',
    answer: 'explore',
    explain: '開放式分享及歸納特質，沒有贊成或反對之爭，屬探討性討論（✓）。'
  },
  {
    id: 5,
    question: '與同學合作完成專題研習時，你認為組員具備哪項質素最重要（能力、責任感、真誠）？',
    answer: 'explore',
    explain: '多元比較並闡述背後原因，著重分析不同質素的價值與影響，屬探討性討論（✓）。'
  },
  {
    id: 6,
    question: '有人說：「讀萬卷書不如行萬里路」，你同意這個說法嗎？',
    answer: 'debate',
    explain: '問「你同意這個說法嗎？」，須表明立場並比較書本與實踐論據，屬爭辯性討論（○）。'
  },
  {
    id: 7,
    question: '人工智能（AI）將來會否取代老師？',
    answer: 'debate',
    explain: '屬「會否」爭議性預測議題，可從贊成（會）或反對（不會）角度舉證辯論，屬爭辯性討論（○）。'
  },
  {
    id: 8,
    question: '學校應否全面用電子教科書取代傳統紙本課本？',
    answer: 'debate',
    explain: '「應否全面取代」具清晰正反立場，屬爭辯性討論（○）。'
  },
  {
    id: 9,
    question: '小學生使用社交媒體或即時通訊軟件有甚麼好處和壞處？',
    answer: 'explore',
    explain: '要求全面分析好處與壞處，不設單一贊成或反對立場，屬探討性討論（✓）。'
  },
  {
    id: 10,
    question: '你贊成在學校推行「無手機校園」嗎？',
    answer: 'debate',
    explain: '明確詢問「你贊成……嗎？」，須清晰表態並提出論據支持，屬爭辯性討論（○）。'
  }
];

const GROUP_SAMPLE_TOPICS = [
  {
    id: 'gd-1',
    lang: 'zh',
    badge: '廣東話討論',
    prompt: '現時不少學校推行電子學習，你認為電子教科書能否完全取代傳統紙本書籍？請討論其利弊。',
    hints: [
      '審題：重點在「能否完全取代」與「利弊比較」',
      '舉證：比較輕便互動 vs 護眼專注度與做筆記習慣',
      '總結：可歸納為「紙電並行、互補優點」'
    ]
  },
  {
    id: 'gd-2',
    lang: 'en',
    badge: 'English Discussion',
    prompt: 'Should social media platforms impose a minimum age limit of 16 for all users? Discuss the pros and cons.',
    hints: [
      'Pros: protect young users from cyberbullying, fake news, and sleep loss',
      'Cons: some students use online platforms for learning and family contact',
      'Useful phrase: "I agree with what my classmate said, and I would like to add..."'
    ]
  },
  {
    id: 'gd-3',
    lang: 'zh',
    badge: '廣東話討論',
    prompt: '為了培養學生的自主學習能力，學校應否取消定期測驗？試談談你的看法。',
    hints: [
      '先表態：支持保留、取消，或改用多元評估取代',
      '分析：測驗可檢視進度 vs 過度測驗增加壓力',
      '建議：結合專題研習、口頭匯報與自我反思'
    ]
  },
  {
    id: 'gd-4',
    lang: 'zh',
    badge: '廣東話／英語討論',
    prompt: '有意見認為學校應規定學生每年必須完成一定時數的社區義工服務，你同意這個做法嗎？',
    hints: [
      '正面：培養同理心、責任感與溝通技巧，更了解社區',
      '顧慮：若強制「湊時數」，可能流於形式或增加學業負擔',
      '進階：嘗試先用廣東話討論，再用簡單英文總結立場'
    ]
  },
  {
    id: 'gd-5',
    lang: 'zh',
    badge: '廣東話討論',
    prompt: '面對書包過重及學生運動量不足的問題，你認為學校可以如何改善？',
    hints: [
      '審題：緊記同時回應「書包過重」與「運動量不足」兩個問題',
      '書包減重：儲物櫃、分冊、善用電子課本、每日執書包',
      '增加運動：延長小息活動、開放操場、舉辦趣味午間比賽'
    ]
  }
];

let activeSkillsSubtab = 'overview';
let readingFilterLang = 'all';
let pictureFilterLang = 'all';
let showReadingPauseMarks = true;
const groupQuizAnswers = new Map();
const expandedReadingIds = new Set();
const expandedPictureIds = new Set();

function setActiveSkillsSubtab(subtabKey) {
  const validKeys = ['overview', 'etiquette', 'group', 'qbank', 'reading-picture'];
  const next = validKeys.includes(subtabKey) ? subtabKey : 'overview';

  if (activeSkillsSubtab !== next) {
    if (activeSkillsSubtab === 'etiquette') {
      stopEtiquetteMedia();
      closeModal('etiquette-modal');
    }
    stopQuestionSpeech();
  }
  activeSkillsSubtab = next;

  document.querySelectorAll('#skills-subtab-bar .pill-btn').forEach(btn => {
    const match = btn.dataset.skillsSubtab === next;
    btn.classList.toggle('active', match);
    btn.setAttribute('aria-selected', match ? 'true' : 'false');
  });

  validKeys.forEach(key => {
    const panel = document.getElementById(`skills-panel-${key}`);
    panel?.classList.toggle('hidden', key !== next);
  });
}

function renderOverviewGuide() {
  const modesWrap = document.getElementById('interview-modes-table');
  if (modesWrap) {
    modesWrap.innerHTML = `
      <table class="modes-table">
        <thead>
          <tr>
            <th>考核範疇</th>
            <th>常見方式及具體內容</th>
          </tr>
        </thead>
        <tbody>
          ${INTERVIEW_MODES_DATA.map(row => `
            <tr>
              <td><span class="badge badge-forest">${escapeHtml(row.category)}</span></td>
              <td>
                <ul class="modes-table-list">
                  ${row.items.map(it => `<li>${it}</li>`).join('')}
                </ul>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  const principlesEl = document.getElementById('interview-principles-grid');
  if (principlesEl) {
    principlesEl.innerHTML = `
      <article class="principle-card">
        <h3>🎯 面試的 3 大目的</h3>
        <ul class="principle-list">
          <li><strong>觀察</strong>：觀察同學的儀容、禮貌態度和談吐舉止。</li>
          <li><strong>評估</strong>：透過多元題型評估同學的品格、溝通應對、自信、邏輯思維、解難與應變能力，以及兩文三語和課外才能。</li>
          <li><strong>判斷</strong>：考慮同學是否具備能力、誠意及合適特質就讀該校，作為收生之重要參考。</li>
        </ul>
      </article>

      <article class="principle-card">
        <h3>👔 儀容與態度要點</h3>
        <ul class="principle-list">
          <li><strong>整齊儀容</strong>：服飾樸素、整齊、潔淨，穿著整齊冬季小學校服；男生宜短髮、女生長髮應束起，不宜配戴手鍊、戒指或誇張耳環。</li>
          <li><strong>進退有禮</strong>：進門前先敲門，微笑點頭問好；待老師示意後才坐下；完畢後道謝並輕輕關門。</li>
          <li><strong>坐姿與眼神</strong>：坐姿端正，身體可稍微傾前以示專注；目光自然正視主考官，說話響亮、咬字清楚，切勿單以點頭或搖頭作答。</li>
          <li><strong>戒除小動作</strong>：避免搔癢、咬手指、托腮、撥弄頭髮或搖晃雙腳；小組討論切忌霸道、打斷別人或全程沉默。</li>
        </ul>
      </article>

      <article class="principle-card">
        <h3>💡 6 大答題技巧心法</h3>
        <ul class="principle-list">
          <li>自然向老師介紹自己，<strong>切忌像背書般生硬背誦</strong>。</li>
          <li>運用<strong>「立場／觀點 ＋ 原因 ＋ 生活例子」</strong>展開說明，避免只答一兩句。</li>
          <li>不宜停頓過久，減少口頭禪或助語詞：<strong>「呃」、「咁」、「囉」、「即係」</strong>。</li>
          <li>結合小學真實經歷（如服務崗位、STEAM 活動或比賽心得），加深印象。</li>
          <li>小組面談主動發言，同時留心聆聽組員意見，適時和應或補充。</li>
          <li>細心聽畢問題再作答；未聽清楚可<strong>禮貌請主考官重複</strong>；遇上不懂應<strong>坦誠表示並嘗試從另一角度分析</strong>，切勿胡亂作答。</li>
        </ul>
      </article>

      <article class="principle-card">
        <h3>📝 面試前的 9 項準備工夫</h3>
        <ul class="principle-list">
          <li>擬備中、英文各一份（約 1 分鐘）自我介紹，熟記重點自然表達。</li>
          <li>多閱讀中、英文課外書；留意本港及國際時事（特別與青少年、教育及科技相關）。</li>
          <li>與家長出席中學開放日、升中講座或資訊日；瀏覽目標中學網頁及《中學概覽》。</li>
          <li>以「觀點＋原因＋例子」預備常見問題答案。</li>
          <li>按中學指引整理成績表、比賽證書及課外活動紀錄（<strong>留意部分中學不收取厚重個人檔案</strong>）。</li>
          <li>前一晚早點休息保持充足睡眠，預早檢查校服與所需證件。</li>
        </ul>
        <div class="principle-jumps">
          <button type="button" class="btn btn-soft btn-sm" data-overview-tab="profile">👤 準備自我介紹</button>
          <button type="button" class="btn btn-soft btn-sm" data-overview-tab="schools">🏫 整理目標中學</button>
          <button type="button" class="btn btn-soft btn-sm" data-overview-tab="prep">📰 時事與好書</button>
        </div>
      </article>
    `;

    principlesEl.querySelectorAll('[data-overview-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.overviewTab));
    });
  }

  const domainsEl = document.getElementById('personal-qa-domains');
  if (domainsEl) {
    domainsEl.innerHTML = PERSONAL_QA_DOMAINS.map(d => `
      <div class="domain-item">
        <span class="domain-title">${escapeHtml(d.title)}</span>
        <span class="domain-desc">${escapeHtml(d.desc)}</span>
      </div>
    `).join('');
  }
}

function renderGroupBasics() {
  const basicsEl = document.getElementById('group-basics-container');
  if (basicsEl) {
    basicsEl.innerHTML = `
      <div class="group-basic-card">
        <h3>🎯 對準目標與精神面貌</h3>
        <ul class="principle-list">
          <li>展現<strong>多角度思維能力</strong>與理性溝通技巧。</li>
          <li>重視<strong>團隊協作與傾聽</strong>，不是個人辯論比賽，也不是日常閒聊。</li>
          <li>保持禮貌與笑容，發言時與組員及老師保持眼神接觸。</li>
          <li>尊重不同意見，切忌搶話、打斷別人或全程沉默不語；坐姿端正不蹺腳。</li>
        </ul>
      </div>
      <div class="group-basic-card">
        <h3>🗣️ 說話秘訣與萬用句型</h3>
        <div class="group-phrase-box">
          <strong>組織公式：</strong>立場 ＋ 論點／原因 ＋ 例子 ＋ 小結<br>
          <strong>常用關聯詞：</strong>「首先」、「此外」、「然而」、「總括而言」
        </div>
        <div class="group-phrase-box">
          <strong>聆聽和應句型：</strong>「我認同剛才同學提到的……，我想從另一角度補充……」
        </div>
      </div>
      <div class="group-basic-card">
        <h3>⚡ 3 大臨場應變與協作</h3>
        <ul class="principle-list">
          <li><strong>遇上冷場時</strong>：主動禮貌地邀請尚未發言的同學分享意見。</li>
          <li><strong>遇上組員滔滔不絕時</strong>：待對方換氣停頓時，微笑點頭並禮貌切入。</li>
          <li><strong>意見被誤解時</strong>：保持冷靜，心平氣和地澄清自己的原意。</li>
        </ul>
      </div>
    `;
  }

  const stepsEl = document.getElementById('group-five-steps');
  if (stepsEl) {
    stepsEl.innerHTML = GROUP_FIVE_STEPS.map(st => `
      <article class="discussion-step-card${st.isKey ? ' is-key' : ''}">
        <span class="discussion-step-num">第 ${st.num} 步${st.isKey ? ' · 關鍵得分點' : ''}</span>
        <h3 class="discussion-step-title">${escapeHtml(st.title)}</h3>
        <p class="discussion-step-desc">${escapeHtml(st.desc)}</p>
      </article>
    `).join('');
  }

  const rolesEl = document.getElementById('group-roles-grid');
  if (rolesEl) {
    rolesEl.innerHTML = GROUP_ROLES.map(r => `
      <article class="role-card ${r.cls}">
        <span class="role-card-badge">${escapeHtml(r.badge)}</span>
        <h3>${escapeHtml(r.title)}</h3>
        <p>${escapeHtml(r.desc)}</p>
      </article>
    `).join('');
  }
}

function renderGroupQuiz() {
  const container = document.getElementById('group-quiz-container');
  const scoreEl = document.getElementById('group-quiz-score');
  if (!container) return;

  let answeredCount = 0;
  let correctCount = 0;
  GROUP_TYPE_QUIZ.forEach(item => {
    const pick = groupQuizAnswers.get(item.id);
    if (pick) {
      answeredCount += 1;
      if (pick === item.answer) correctCount += 1;
    }
  });

  if (scoreEl) {
    scoreEl.textContent = answeredCount > 0
      ? `已作答 ${answeredCount} / ${GROUP_TYPE_QUIZ.length} 題 · 答對 ${correctCount} 題`
      : `已作答 0 / ${GROUP_TYPE_QUIZ.length} 題`;
  }

  container.innerHTML = '';
  GROUP_TYPE_QUIZ.forEach(item => {
    const pick = groupQuizAnswers.get(item.id) || '';
    const isCorrect = pick && pick === item.answer;
    const isWrong = pick && pick !== item.answer;
    const answerLabel = item.answer === 'explore' ? '探討性 ✓' : '爭辯性 ○';

    const row = document.createElement('div');
    row.className = `quiz-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`;
    row.dataset.quizId = String(item.id);
    row.innerHTML = `
      <div class="quiz-row-main">
        <div class="quiz-q-text"><strong>${item.id}.</strong> ${escapeHtml(item.question)}</div>
        <div class="quiz-btn-group">
          <button
            type="button"
            class="btn btn-outline btn-sm quiz-choice-btn${pick === 'explore' ? (isCorrect ? ' is-selected-correct' : ' is-selected-wrong') : ''}"
            data-choice="explore"
            aria-pressed="${pick === 'explore' ? 'true' : 'false'}"
          >✓ 探討性</button>
          <button
            type="button"
            class="btn btn-outline btn-sm quiz-choice-btn${pick === 'debate' ? (isCorrect ? ' is-selected-correct' : ' is-selected-wrong') : ''}"
            data-choice="debate"
            aria-pressed="${pick === 'debate' ? 'true' : 'false'}"
          >○ 爭辯性</button>
        </div>
      </div>
      ${pick ? `
        <div class="quiz-feedback">
          ${isCorrect
            ? `<strong class="fb-ok">✓ 答對了！</strong>`
            : `<strong class="fb-no">✕ 再想想喔！參考答案：${answerLabel}。</strong>`}
          ${escapeHtml(item.explain)}
        </div>
      ` : ''}
    `;

    row.querySelectorAll('.quiz-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        groupQuizAnswers.set(item.id, btn.dataset.choice);
        renderGroupQuiz();
      });
    });

    container.appendChild(row);
  });
}

function renderGroupSampleTopics() {
  const grid = document.getElementById('group-sample-topics');
  if (!grid) return;
  grid.innerHTML = '';

  GROUP_SAMPLE_TOPICS.forEach((tp, idx) => {
    const card = document.createElement('article');
    card.className = 'group-topic-card';
    card.innerHTML = `
      <div class="question-badges">
        <span class="badge badge-forest">參考題 ${idx + 1}</span>
        <span class="badge badge-amber">${escapeHtml(tp.badge)}</span>
      </div>
      <p class="group-topic-prompt">${escapeHtml(tp.prompt)}</p>
      <details class="group-topic-details">
        <summary>💡 展開五步曲討論提示</summary>
        <ul>${tp.hints.map(h => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      </details>
      <div class="group-topic-footer">
        <button type="button" class="btn btn-soft btn-sm btn-practice-group">⏱️ 帶去實戰中心 5 分鐘模擬</button>
      </div>
    `;

    card.querySelector('.btn-practice-group')?.addEventListener('click', () => {
      switchTab('practice', {
        timerSeconds: 300,
        focusQuestion: {
          id: tp.id,
          lang: tp.lang,
          category: '小組討論',
          question: tp.prompt,
          framework: tp.hints,
          tip: '記住黃金鐵三角分工與「互動和應」關鍵得分點！'
        }
      });
    });

    grid.appendChild(card);
  });
}

/* ---------- Rescue Phrases & Ask-Interviewer Guide (Overview) ---------- */

const RESCUE_PHRASES = [
  {
    id: 'rescue-repeat',
    badge: '情境 1・聽不清題目',
    title: '禮貌請考官重複一次',
    zh: '唔好意思老師，可唔可以請你再重複一次條問題？我想聽得更清楚，答得更完整。',
    en: 'Pardon me, could you please repeat the question? I would like to make sure I answer it clearly.',
    tip: '眼神保持微笑專注，請求重複完全不會扣分，反而顯示認真態度！'
  },
  {
    id: 'rescue-think',
    badge: '情境 2・需要 3 秒思考',
    title: '自然爭取組織時間',
    zh: '呢條問題好有意思，可唔可以俾我幾秒鐘整理一下思路？',
    en: 'That is a very interesting question. Could I have a few seconds to organise my thoughts?',
    tip: '用禮貌句子取代「呃……」、「咁……」，3 秒後立刻用「首先……」開頭。'
  },
  {
    id: 'rescue-hard',
    badge: '情境 3・遇上超深或不懂的題目',
    title: '坦誠回應＋嘗試推理',
    zh: '我暫時未太熟悉呢個詞語／細節，不過如果從我嘅生活經驗出發，我會覺得……',
    en: 'I am not completely sure about the exact answer, but based on what I have learned, I think...',
    tip: '切忌胡亂作答或直接說「唔識」就沉默！考官最看重面對未知的邏輯與勇氣。'
  },
  {
    id: 'rescue-restart',
    badge: '情境 4・緊張講錯或忘詞',
    title: '從容修正重新接上',
    zh: '對唔住，等我再講清楚啲——我想表達嘅重點其實係……',
    en: 'Sorry, let me rephrase that. What I mean is...',
    tip: '深呼吸半拍，微笑更正一句就好，千萬不要一路自責或慌亂。'
  },
  {
    id: 'rescue-group',
    badge: '情境 5・小組討論禮貌切入',
    title: '順暢和應＋邀請組員',
    zh: '我好認同剛才同學講嘅重點，我想補充多一個角度……另外唔知呢位同學有冇其他睇法？',
    en: 'I agree with my classmate’s point, and I would like to add another idea... What do you think?',
    tip: '在討論中主動肯定他人並邀請沉默的組員，是拿高分的「互動黃金句」。'
  }
];

const ASK_INTERVIEWER_GUIDE = {
  themes: [
    {
      id: 'ask-adapt',
      badge: '方向 1・中一適應',
      title: '表達渴望融入與早作準備',
      zh: '請問貴校會有甚麼活動或師兄師姐計劃，幫助中一新生更快適應中學生活呢？',
      en: 'What programmes or buddy schemes does the school offer to help Secondary One students settle in smoothly?',
      whyGood: '展現你積極期待新階段，而且重視學校的關顧文化。'
    },
    {
      id: 'ask-club',
      badge: '方向 2・特色課程與學會',
      title: '顯示做足功課與個人熱情',
      zh: '我在網頁見到貴校有 STEAM 學會／口琴隊（按目標校替換），請問中一同學可以如何報名參加？',
      en: 'I read about your STEAM club on the school website. How can Secondary One students get involved in it?',
      whyGood: '老師一聽就知道你真的瀏覽過學校網頁，並對校內活動充滿興趣。'
    },
    {
      id: 'ask-prep',
      badge: '方向 3・暑假自我裝備',
      title: '展示主動學習與自律態度',
      zh: '如果我有幸入讀貴校，請問在升中前的暑假可以先加強哪方面的閱讀或準備？',
      en: 'If I am fortunate enough to join your school, what should I read or practise during the summer holiday?',
      whyGood: '不問空泛好處，而是問「我能怎樣準備得更好」，非常討老師喜歡。'
    },
    {
      id: 'ask-reading',
      badge: '方向 4・閱讀與英語語境',
      title: '反映對學習氛圍的重視',
      zh: '我很喜歡閱讀英文故事，請問貴校在課外閱讀或英語活動方面有甚麼特別推介？',
      en: 'I enjoy reading English stories. Are there any special reading activities or English clubs I could look forward to?',
      whyGood: '把自己的強項與目標中學特色自然連結，收尾乾淨又深刻！'
    }
  ],
  avoidTips: [
    '避免問「幾點放學？」「功課多唔多？」「可唔可以帶手機？」等只著眼福利或輕鬆程度的問題。',
    '避免問官網首頁寫得一清二楚的基本資料（例如「學校有冇英文班？」「學費幾多？」），以免像沒做準備。',
    '如果考官問完你確實沒有特別疑問，切忌冷淡說「冇」，可以微笑答：「謝謝老師，我之前已瀏覽貴校網頁及簡介，目前很清楚了。非常期待有機會成為貴校一份子！／Thank you very much. I have already learned a lot from the school website and today’s interview, and I really hope to join your school.」'
  ]
};

/* ---------- Reading Aloud & Picture Description (Subtab 5) ---------- */

const FALLBACK_READING_PICTURE = {
  readingPassages: [
    {
      id: 'rd-en-01',
      lang: 'en',
      level: 'EMI 熱門',
      theme: '校園閱讀與 AI 輔助',
      title: 'A Smart Library Helper',
      recommendedSec: 90,
      passage: 'This year, our school library introduced a friendly AI helper on a tablet near the entrance. Whenever students cannot find a story, they can type the topic they enjoy. Within seconds, the helper suggests three suitable books. Technology gives us speed, while teachers give us warmth and inspiration.',
      markedPassage: 'This year, / our school library introduced a friendly AI helper / on a tablet near the entrance. // Whenever students cannot find a story, / they can type the topic they enjoy. // Within seconds, / the helper suggests three suitable books. // Technology gives us speed, / while teachers give us warmth and inspiration. //',
      pronunciationTips: [
        { word: 'introduced', phonetic: '/ˌɪntrəˈdjuːst/', tip: '重音在 -djuːst，尾音 -ed 讀輕 /t/。' },
        { word: 'inspiration', phonetic: '/ˌɪnspəˈreɪʃn/', tip: '結尾 -tion 讀清晰 /ʃn/。' }
      ],
      readingTip: '遇到逗號短停、句號長停，語調自然清晰。',
      comprehensionQA: [
        {
          q: 'What can students do with the AI helper in the library?',
          a: 'They can type a topic they like on the tablet to get three suitable book suggestions.'
        }
      ]
    },
    {
      id: 'rd-zh-01',
      lang: 'zh',
      level: '官津高頻',
      theme: '環保重用與珍惜資源',
      title: '舊單車的新旅程',
      recommendedSec: 90,
      passage: '上個月，哥哥長高了不少，他的舊單車變得有點小。爸爸提議一起把它清潔乾淨，再送給社區中心的環保交換角。看見一位小三妹妹開心地推走單車，我才明白舊物件並不代表沒有價值，只要願意修理與分享，就能減少浪費，讓快樂傳遞下去。',
      markedPassage: '上個月，/ 哥哥長高了不少，/ 他的舊單車變得有點小。// 爸爸提議一起把它清潔乾淨，/ 再送給社區中心的環保交換角。// 看見一位小三妹妹 / 開心地推走單車，/ 我才明白舊物件並不代表沒有價值，/ 只要願意修理與分享，/ 就能減少浪費，/ 讓快樂傳遞下去。//',
      pronunciationTips: [
        { word: '價值', phonetic: 'gaa3 zik6', tip: '「值」為入聲字，收音短促乾淨。' },
        { word: '傳遞', phonetic: 'cyun4 dai6', tip: '咬字清晰連貫，切忌太急。' }
      ],
      readingTip: '在重點詞語稍微放慢，讓感情自然流露。',
      comprehensionQA: [
        {
          q: '為什麼作者說舊單車展開了「新旅程」？',
          a: '因為他們清潔修理後轉贈社區交換角，讓另一位同學繼續快樂使用。'
        }
      ]
    }
  ],
  picturePrompts: [
    {
      id: 'pic-en-01',
      lang: 'en',
      theme: '港鐵禮讓',
      title: 'A Polite Moment on the MTR',
      sceneKey: 'mtr-seat',
      sceneAlt: 'Illustration of a student offering a seat to an elderly man inside an MTR carriage.',
      prompt: 'Describe what is happening in English, and explain what you would do in this situation.',
      fourSteps: {
        setting: 'Inside a busy MTR train carriage.',
        action: 'A smiling student stands up and offers her seat to an elderly man.',
        feeling: 'The elderly man looks grateful and the student feels happy to help.',
        reflection: 'Small acts of politeness make public transport warmer for everyone.'
      },
      usefulVocab: ['MTR carriage', 'offer one\'s seat', 'elderly passenger', 'grateful'],
      modelAnswer: 'This picture shows a kind student inside an MTR carriage offering her seat to an elderly man carrying a shopping bag. He looks very grateful, and I would do the same to help keep everyone safe.',
      followupQ: 'Have you ever offered help to a stranger in public?',
      followupTip: '分享一個真實的生活小經歷。'
    },
    {
      id: 'pic-zh-01',
      lang: 'zh',
      theme: '愛護環境',
      title: '公園裡的清潔小隊',
      sceneKey: 'park-cleanup',
      sceneAlt: '插圖顯示幾名小學生戴著手套在公園拾起膠樽並分類回收。',
      prompt: '請描述圖中的情景，並說出你的感受與反思。',
      fourSteps: {
        setting: '週末早上陽光普照的社區公園。',
        action: '三位小學生戴手套拾起膠樽，放入分類回收箱。',
        feeling: '大家臉上都掛著燦爛滿足的笑容。',
        reflection: '美好社區需要大家身體力行，做好減廢回收。'
      },
      usefulVocab: ['分工合作', '源頭減廢', '分類回收', '愛護社區'],
      modelAnswer: '圖中有三位小學生在公園分工拾起膠樽並放進三色回收箱，他們看起來很開心。這提醒我們要自備水樽、不亂拋垃圾，一起守護社區。',
      followupQ: '如果看見朋友在公園隨手丟下紙巾，你會怎樣提醒他？',
      followupTip: '強調有禮提醒及主動示範。'
    }
  ]
};

let readingPictureData = structuredClone(FALLBACK_READING_PICTURE);

function getPracticedReadingIds() {
  const state = getState();
  if (!Array.isArray(state.practicedReadingIds)) {
    state.practicedReadingIds = [];
  }
  return state.practicedReadingIds;
}

function syncSpeechRateGroups() {
  document.querySelectorAll('#qbank-rate-group .pill-btn, #reading-rate-group .pill-btn').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.rate) === qSpeechRate);
  });
}

function formatPassageWithPauses(item) {
  if (!showReadingPauseMarks || !item.markedPassage) {
    return escapeHtml(item.passage || '');
  }
  return escapeHtml(item.markedPassage).replace(/\s*(\/\/|\/)\s*/g, (_, mark) => (
    mark === '//'
      ? ' <span class="pause-mark is-long" aria-hidden="true">//</span> '
      : ' <span class="pause-mark" aria-hidden="true">/</span> '
  ));
}

function buildPictureSceneSvg(sceneKey) {
  const scenes = {
    'mtr-seat': `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="400" height="250" fill="#EAF3FF"/>
        <rect x="0" y="182" width="400" height="68" fill="#CBD5E1"/>
        <rect x="0" y="176" width="400" height="8" fill="#94A3B8"/>
        <!-- MTR Windows -->
        <rect x="26" y="34" width="102" height="74" rx="10" fill="#BAE6FD" stroke="#64748B" stroke-width="3"/>
        <rect x="148" y="34" width="104" height="74" rx="10" fill="#BAE6FD" stroke="#64748B" stroke-width="3"/>
        <rect x="272" y="34" width="102" height="74" rx="10" fill="#BAE6FD" stroke="#64748B" stroke-width="3"/>
        <!-- Route map strip -->
        <rect x="44" y="18" width="312" height="10" rx="5" fill="#1D3B8B"/>
        <circle cx="90" cy="23" r="3" fill="#FDE047"/>
        <circle cx="160" cy="23" r="3" fill="#34D399"/>
        <circle cx="230" cy="23" r="3" fill="#FFFFFF"/>
        <circle cx="300" cy="23" r="3" fill="#F87171"/>
        <!-- Handrails & straps -->
        <line x1="0" y1="62" x2="400" y2="62" stroke="#94A3B8" stroke-width="4"/>
        <g stroke="#64748B" stroke-width="2.5" fill="none">
          <line x1="90" y1="62" x2="90" y2="82"/><circle cx="90" cy="90" r="8"/>
          <line x1="200" y1="62" x2="200" y2="82"/><circle cx="200" cy="90" r="8"/>
          <line x1="310" y1="62" x2="310" y2="82"/><circle cx="310" cy="90" r="8"/>
        </g>
        <!-- Priority seat bench -->
        <rect x="28" y="128" width="150" height="48" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
        <rect x="28" y="160" width="150" height="22" rx="6" fill="#F59E0B"/>
        <text x="103" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">PRIORITY SEAT</text>
        <!-- Standing student offering seat -->
        <g transform="translate(132, 76)">
          <rect x="18" y="54" width="34" height="42" rx="8" fill="#FFFFFF" stroke="#1D3B8B" stroke-width="2"/>
          <path d="M18 68 L52 68 L56 100 L14 100 Z" fill="#1D3B8B"/>
          <rect x="22" y="100" width="8" height="22" fill="#FDE2C4"/>
          <rect x="40" y="100" width="8" height="22" fill="#FDE2C4"/>
          <rect x="20" y="118" width="12" height="7" rx="3" fill="#1E293B"/>
          <rect x="38" y="118" width="12" height="7" rx="3" fill="#1E293B"/>
          <circle cx="35" cy="34" r="19" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M16 32 Q35 10 54 32 Q50 18 35 18 Q20 18 16 32 Z" fill="#1E293B"/>
          <circle cx="29" cy="34" r="2.1" fill="#1E293B"/>
          <circle cx="41" cy="34" r="2.1" fill="#1E293B"/>
          <path d="M29 42 Q35 47 41 42" stroke="#DC2626" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Offering hand gesture -->
          <path d="M52 62 Q72 60 80 72" stroke="#FDE2C4" stroke-width="7" stroke-linecap="round" fill="none"/>
          <circle cx="80" cy="72" r="4" fill="#FDE2C4"/>
        </g>
        <!-- Elderly man with shopping bag & walking stick -->
        <g transform="translate(240, 70)">
          <rect x="20" y="54" width="40" height="52" rx="10" fill="#10B981" stroke="#047857" stroke-width="2"/>
          <rect x="24" y="106" width="12" height="26" rx="4" fill="#334155"/>
          <rect x="44" y="106" width="12" height="26" rx="4" fill="#334155"/>
          <circle cx="40" cy="33" r="20" fill="#FDE2C4" stroke="#334155" stroke-width="1.8"/>
          <path d="M20 29 Q40 10 60 29 Q55 14 40 14 Q25 14 20 29 Z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
          <circle cx="33" cy="33" r="2.1" fill="#1E293B"/>
          <circle cx="47" cy="33" r="2.1" fill="#1E293B"/>
          <path d="M33 42 Q40 48 47 42" stroke="#B45309" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- Walking stick -->
          <line x1="66" y1="84" x2="72" y2="134" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
          <path d="M58 84 Q66 76 70 84" stroke="#78350F" stroke-width="4" fill="none" stroke-linecap="round"/>
          <!-- Shopping bag -->
          <rect x="-10" y="84" width="28" height="32" rx="4" fill="#F87171" stroke="#B91C1C" stroke-width="2"/>
          <path d="M-2 84 Q4 72 10 84" stroke="#B91C1C" stroke-width="2.5" fill="none"/>
        </g>
        <!-- Heart spark -->
        <path d="M236 88 C236 81 245 79 248 85 C251 79 260 81 260 88 C260 96 248 103 248 103 C248 103 236 96 236 88 Z" fill="#FB7185"/>
      </svg>`,
    'rainy-umbrella': `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="rainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="100%" stop-color="#DBEAFE"/>
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#rainSky)"/>
        <rect x="0" y="188" width="400" height="62" fill="#94A3B8"/>
        <!-- Clouds -->
        <g fill="#E2E8F0">
          <circle cx="80" cy="40" r="24"/><circle cx="110" cy="36" r="28"/><circle cx="140" cy="42" r="22"/>
          <circle cx="285" cy="38" r="22"/><circle cx="315" cy="34" r="26"/><circle cx="345" cy="42" r="20"/>
        </g>
        <!-- School gate background -->
        <rect x="28" y="102" width="16" height="88" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <rect x="96" y="102" width="16" height="88" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
        <path d="M44 128 H96 M44 148 H96 M44 168 H96 M56 116 V186 M70 116 V186 M84 116 V186" stroke="#1D3B8B" stroke-width="2.5"/>
        <!-- Puddles -->
        <ellipse cx="90" cy="218" rx="44" ry="9" fill="#60A5FA" opacity="0.7"/>
        <ellipse cx="322" cy="222" rx="38" ry="8" fill="#60A5FA" opacity="0.7"/>
        <!-- Rain streaks -->
        <g stroke="#3B82F6" stroke-width="2" stroke-linecap="round" opacity="0.55">
          <line x1="30" y1="70" x2="22" y2="90"/><line x1="74" y1="78" x2="66" y2="98"/>
          <line x1="150" y1="60" x2="142" y2="80"/><line x1="250" y1="66" x2="242" y2="86"/>
          <line x1="312" y1="74" x2="304" y2="94"/><line x1="365" y1="88" x2="357" y2="108"/>
          <line x1="340" y1="138" x2="332" y2="158"/><line x1="56" y1="158" x2="48" y2="178"/>
        </g>
        <!-- Two students under big umbrella -->
        <!-- Student 1 (holding umbrella) -->
        <g transform="translate(154, 98)">
          <rect x="14" y="48" width="32" height="44" rx="8" fill="#FFFFFF" stroke="#1D3B8B" stroke-width="2"/>
          <rect x="14" y="76" width="32" height="16" rx="4" fill="#1D3B8B"/>
          <rect x="17" y="92" width="10" height="22" rx="3" fill="#334155"/>
          <rect x="33" y="92" width="10" height="22" rx="3" fill="#334155"/>
          <circle cx="30" cy="28" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M12 26 Q30 6 48 26 Q42 14 30 14 Q18 14 12 26 Z" fill="#1E293B"/>
          <circle cx="24" cy="28" r="2" fill="#1E293B"/><circle cx="36" cy="28" r="2" fill="#1E293B"/>
          <path d="M24 35 Q30 40 36 35" stroke="#DC2626" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Student 2 (friend sharing) -->
        <g transform="translate(216, 100)">
          <rect x="14" y="48" width="32" height="44" rx="8" fill="#FFFFFF" stroke="#1D3B8B" stroke-width="2"/>
          <rect x="14" y="76" width="32" height="16" rx="4" fill="#1D3B8B"/>
          <rect x="17" y="92" width="10" height="22" rx="3" fill="#334155"/>
          <rect x="33" y="92" width="10" height="22" rx="3" fill="#334155"/>
          <circle cx="30" cy="28" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M12 27 Q30 8 48 27 Q42 15 30 15 Q18 15 12 27 Z" fill="#451A03"/>
          <circle cx="24" cy="28" r="2" fill="#1E293B"/><circle cx="36" cy="28" r="2" fill="#1E293B"/>
          <path d="M24 36 Q30 41 36 36" stroke="#DC2626" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
        <!-- Big blue umbrella -->
        <line x1="210" y1="60" x2="210" y2="156" stroke="#1E3A8A" stroke-width="4" stroke-linecap="round"/>
        <path d="M210 156 Q210 166 201 164" stroke="#1E3A8A" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M126 106 Q210 26 294 106 Q273 96 252 106 Q231 96 210 106 Q189 96 168 106 Q147 96 126 106 Z" fill="#2563EB" stroke="#1E3A8A" stroke-width="2.5"/>
        <circle cx="210" cy="59" r="4" fill="#FDE047"/>
      </svg>`,
    'library-team': `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="400" height="250" fill="#FEF9EC"/>
        <!-- Bookshelves -->
        <rect x="24" y="24" width="352" height="106" rx="8" fill="#B45309" opacity="0.22" stroke="#D97706" stroke-width="2"/>
        <line x1="24" y1="59" x2="376" y2="59" stroke="#D97706" stroke-width="3"/>
        <line x1="24" y1="94" x2="376" y2="94" stroke="#D97706" stroke-width="3"/>
        <g>
          <rect x="38" y="34" width="14" height="25" rx="2" fill="#EF4444"/><rect x="55" y="32" width="16" height="27" rx="2" fill="#3B82F6"/>
          <rect x="74" y="36" width="13" height="23" rx="2" fill="#10B981"/><rect x="90" y="32" width="15" height="27" rx="2" fill="#F59E0B"/>
          <rect x="284" y="34" width="14" height="25" rx="2" fill="#8B5CF6"/><rect x="301" y="32" width="16" height="27" rx="2" fill="#14B8A6"/>
          <rect x="320" y="35" width="14" height="24" rx="2" fill="#F43F5E"/><rect x="337" y="33" width="16" height="26" rx="2" fill="#3B82F6"/>
          <rect x="44" y="68" width="15" height="26" rx="2" fill="#10B981"/><rect x="62" y="70" width="15" height="24" rx="2" fill="#F59E0B"/>
          <rect x="296" y="69" width="16" height="25" rx="2" fill="#3B82F6"/><rect x="315" y="67" width="14" height="27" rx="2" fill="#EF4444"/>
        </g>
        <!-- Left Student -->
        <g transform="translate(86, 86)">
          <circle cx="28" cy="24" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M10 22 Q28 4 46 22 Q41 12 28 12 Q15 12 10 22 Z" fill="#1E293B"/>
          <rect x="12" y="42" width="32" height="36" rx="8" fill="#3B82F6"/>
          <circle cx="22" cy="24" r="2" fill="#1E293B"/><circle cx="34" cy="24" r="2" fill="#1E293B"/>
          <path d="M23 31 Q28 35 33 31" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Center Student -->
        <g transform="translate(172, 78)">
          <circle cx="28" cy="24" r="19" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M9 22 Q28 4 47 22 Q41 11 28 11 Q15 11 9 22 Z" fill="#451A03"/>
          <rect x="10" y="43" width="36" height="42" rx="8" fill="#10B981"/>
          <circle cx="22" cy="24" r="2" fill="#1E293B"/><circle cx="34" cy="24" r="2" fill="#1E293B"/>
          <path d="M22 32 Q28 36 34 32" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Right Student -->
        <g transform="translate(260, 86)">
          <circle cx="28" cy="24" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M10 23 Q28 5 46 23 Q40 13 28 13 Q16 13 10 23 Z" fill="#1E293B"/>
          <rect x="12" y="42" width="32" height="36" rx="8" fill="#F59E0B"/>
          <circle cx="22" cy="24" r="2" fill="#1E293B"/><circle cx="34" cy="24" r="2" fill="#1E293B"/>
          <path d="M23 31 Q28 35 33 31" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Library table -->
        <rect x="44" y="158" width="312" height="22" rx="8" fill="#D97706"/>
        <rect x="64" y="180" width="16" height="58" fill="#92400E"/>
        <rect x="320" y="180" width="16" height="58" fill="#92400E"/>
        <!-- Book, poster, tablet on table -->
        <rect x="78" y="146" width="52" height="14" rx="3" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
        <rect x="162" y="144" width="76" height="16" rx="3" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
        <line x1="170" y1="150" x2="226" y2="150" stroke="#10B981" stroke-width="2.5"/>
        <line x1="170" y1="155" x2="210" y2="155" stroke="#3B82F6" stroke-width="2"/>
        <rect x="272" y="138" width="46" height="22" rx="4" fill="#1E293B"/>
        <rect x="276" y="141" width="38" height="16" rx="2" fill="#38BDF8"/>
        <!-- Idea lightbulb -->
        <circle cx="200" cy="48" r="13" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
        <rect x="195" y="60" width="10" height="5" rx="2" fill="#94A3B8"/>
      </svg>`,
    'park-cleanup': `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="400" height="250" fill="#DBEAFE"/>
        <circle cx="340" cy="46" r="24" fill="#FDE047"/>
        <!-- Trees -->
        <rect x="50" y="96" width="18" height="66" fill="#92400E"/>
        <circle cx="59" cy="76" r="38" fill="#16A34A"/>
        <rect x="316" y="106" width="16" height="56" fill="#92400E"/>
        <circle cx="324" cy="88" r="30" fill="#22C55E"/>
        <!-- Lawn -->
        <path d="M0 154 Q200 132 400 154 V250 H0 Z" fill="#86EFAC"/>
        <rect x="0" y="196" width="400" height="54" fill="#4ADE80"/>
        <!-- Three recycling bins -->
        <g transform="translate(260, 146)">
          <rect x="0" y="0" width="34" height="52" rx="4" fill="#2563EB" stroke="#1E3A8A" stroke-width="2"/>
          <rect x="40" y="0" width="34" height="52" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
          <rect x="80" y="0" width="34" height="52" rx="4" fill="#92400E" stroke="#451A03" stroke-width="2"/>
          <text x="17" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">紙</text>
          <text x="57" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">鋁</text>
          <text x="97" y="30" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">膠</text>
        </g>
        <!-- Kid 1 picking bottle -->
        <g transform="translate(76, 122)">
          <circle cx="24" cy="20" r="16" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M8 18 Q24 2 40 18 Z" fill="#1E293B"/>
          <rect x="10" y="36" width="28" height="36" rx="8" fill="#10B981"/>
          <rect x="13" y="72" width="9" height="20" fill="#1E3A8A"/>
          <rect x="26" y="72" width="9" height="20" fill="#1E3A8A"/>
          <circle cx="19" cy="20" r="1.8" fill="#1E293B"/><circle cx="29" cy="20" r="1.8" fill="#1E293B"/>
          <path d="M19 26 Q24 30 29 26" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Kid 2 holding green bag -->
        <g transform="translate(132, 118)">
          <circle cx="24" cy="20" r="16" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M8 19 Q24 3 40 19 Z" fill="#451A03"/>
          <rect x="10" y="36" width="28" height="38" rx="8" fill="#3B82F6"/>
          <rect x="13" y="74" width="9" height="20" fill="#334155"/>
          <rect x="26" y="74" width="9" height="20" fill="#334155"/>
          <circle cx="19" cy="20" r="1.8" fill="#1E293B"/><circle cx="29" cy="20" r="1.8" fill="#1E293B"/>
          <path d="M19 26 Q24 30 29 26" stroke="#DC2626" stroke-width="2" fill="none"/>
          <ellipse cx="48" cy="70" rx="14" ry="18" fill="#16A34A" stroke="#14532D" stroke-width="2"/>
        </g>
        <!-- Kid 3 sorting bottle into bins -->
        <g transform="translate(198, 122)">
          <circle cx="22" cy="19" r="15" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M7 17 Q22 2 37 17 Z" fill="#1E293B"/>
          <rect x="9" y="34" width="26" height="36" rx="8" fill="#F59E0B"/>
          <rect x="12" y="70" width="8" height="20" fill="#334155"/>
          <rect x="24" y="70" width="8" height="20" fill="#334155"/>
          <circle cx="17" cy="19" r="1.8" fill="#1E293B"/><circle cx="27" cy="19" r="1.8" fill="#1E293B"/>
          <path d="M17 25 Q22 29 27 25" stroke="#DC2626" stroke-width="2" fill="none"/>
          <rect x="35" y="42" width="12" height="18" rx="4" transform="rotate(20 35 42)" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
        </g>
        <!-- Plastic bottles on grass -->
        <rect x="44" y="206" width="22" height="10" rx="4" transform="rotate(-18 44 206)" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
        <rect x="122" y="216" width="20" height="9" rx="4" transform="rotate(14 122 216)" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.5"/>
      </svg>`,
    'canteen-spill': `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="400" height="250" fill="#FFF7ED"/>
        <rect x="0" y="180" width="400" height="70" fill="#FED7AA"/>
        <!-- Canteen banner -->
        <rect x="128" y="18" width="144" height="28" rx="8" fill="#F97316"/>
        <text x="200" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">SCHOOL CANTEEN</text>
        <!-- Boy worried on left -->
        <g transform="translate(88, 76)">
          <circle cx="28" cy="24" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M10 22 Q28 4 46 22 Z" fill="#1E293B"/>
          <rect x="12" y="42" width="32" height="44" rx="8" fill="#FFFFFF" stroke="#1D3B8B" stroke-width="2"/>
          <circle cx="22" cy="24" r="2" fill="#1E293B"/><circle cx="34" cy="24" r="2" fill="#1E293B"/>
          <path d="M23 34 Q28 30 33 34" stroke="#B45309" stroke-width="2" fill="none"/>
        </g>
        <!-- Helpful classmate 1 -->
        <g transform="translate(186, 74)">
          <circle cx="28" cy="24" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M10 23 Q28 5 46 23 Z" fill="#451A03"/>
          <rect x="12" y="42" width="32" height="44" rx="8" fill="#10B981"/>
          <circle cx="22" cy="24" r="2" fill="#1E293B"/><circle cx="34" cy="24" r="2" fill="#1E293B"/>
          <path d="M22 32 Q28 36 34 32" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Helpful classmate 2 -->
        <g transform="translate(262, 78)">
          <circle cx="26" cy="22" r="17" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M9 21 Q26 4 43 21 Z" fill="#1E293B"/>
          <rect x="10" y="39" width="32" height="42" rx="8" fill="#3B82F6"/>
          <circle cx="20" cy="22" r="2" fill="#1E293B"/><circle cx="32" cy="22" r="2" fill="#1E293B"/>
          <path d="M20 30 Q26 34 32 30" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Table & spilled cup -->
        <rect x="50" y="156" width="300" height="22" rx="8" fill="#FDBA74" stroke="#C2410C" stroke-width="2"/>
        <ellipse cx="164" cy="160" rx="34" ry="7" fill="#38BDF8" opacity="0.85"/>
        <rect x="116" y="140" width="22" height="16" rx="4" transform="rotate(-70 116 140)" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
        <!-- Tissue box offered -->
        <rect x="214" y="138" width="38" height="18" rx="4" fill="#F472B6" stroke="#BE185D" stroke-width="1.5"/>
        <path d="M224 138 Q232 126 242 138 Z" fill="#FFFFFF"/>
        <!-- Heart spark -->
        <path d="M180 62 C180 57 186 55 189 60 C192 55 198 57 198 62 C198 68 189 73 189 73 C189 73 180 68 180 62 Z" fill="#FB7185"/>
      </svg>`,
    'family-dinner': `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="400" height="250" fill="#FEF3C7"/>
        <!-- Warm pendant lamp -->
        <line x1="200" y1="0" x2="200" y2="38" stroke="#92400E" stroke-width="3"/>
        <path d="M168 58 Q200 28 232 58 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
        <ellipse cx="200" cy="64" rx="40" ry="12" fill="#FDE68A" opacity="0.7"/>
        <!-- Phone basket in corner -->
        <g transform="translate(318, 108)">
          <rect x="0" y="20" width="60" height="32" rx="8" fill="#D97706" stroke="#92400E" stroke-width="2"/>
          <rect x="10" y="6" width="14" height="24" rx="3" fill="#1E293B"/>
          <rect x="28" y="8" width="14" height="22" rx="3" fill="#334155"/>
          <text x="30" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">手機休息籃</text>
        </g>
        <!-- Dad, Mom, Kid 1, Kid 2 -->
        <g transform="translate(54, 84)">
          <circle cx="24" cy="22" r="18" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M6 20 Q24 2 42 20 Z" fill="#1E293B"/>
          <rect x="6" y="40" width="36" height="44" rx="10" fill="#2563EB"/>
          <circle cx="18" cy="22" r="2" fill="#1E293B"/><circle cx="30" cy="22" r="2" fill="#1E293B"/>
          <path d="M18 30 Q24 35 30 30" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <g transform="translate(118, 88)">
          <circle cx="24" cy="20" r="16" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M8 18 Q24 2 40 18 Z" fill="#451A03"/>
          <rect x="8" y="36" width="32" height="42" rx="9" fill="#10B981"/>
          <circle cx="18" cy="20" r="2" fill="#1E293B"/><circle cx="30" cy="20" r="2" fill="#1E293B"/>
          <path d="M18 28 Q24 32 30 28" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <g transform="translate(182, 86)">
          <circle cx="24" cy="22" r="17" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M7 20 Q24 2 41 20 Z" fill="#451A03"/>
          <rect x="8" y="39" width="32" height="44" rx="9" fill="#EC4899"/>
          <circle cx="18" cy="22" r="2" fill="#1E293B"/><circle cx="30" cy="22" r="2" fill="#1E293B"/>
          <path d="M18 30 Q24 34 30 30" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <g transform="translate(242, 89)">
          <circle cx="22" cy="20" r="15" fill="#FDE2C4" stroke="#1E293B" stroke-width="1.8"/>
          <path d="M7 18 Q22 3 37 18 Z" fill="#1E293B"/>
          <rect x="8" y="35" width="28" height="40" rx="8" fill="#8B5CF6"/>
          <circle cx="17" cy="20" r="2" fill="#1E293B"/><circle cx="27" cy="20" r="2" fill="#1E293B"/>
          <path d="M17 27 Q22 31 27 27" stroke="#DC2626" stroke-width="2" fill="none"/>
        </g>
        <!-- Round dining table -->
        <ellipse cx="176" cy="184" rx="134" ry="38" fill="#B45309" stroke="#78350F" stroke-width="3"/>
        <ellipse cx="176" cy="178" rx="126" ry="31" fill="#FDE68A"/>
        <!-- Home-cooked dishes -->
        <ellipse cx="136" cy="176" rx="22" ry="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="136" cy="175" r="5" fill="#16A34A"/>
        <ellipse cx="180" cy="184" rx="24" ry="11" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="180" cy="183" r="6" fill="#F97316"/>
        <ellipse cx="222" cy="174" rx="20" ry="9" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="222" cy="173" r="5" fill="#EAB308"/>
      </svg>`
  };
  return scenes[sceneKey] || scenes['mtr-seat'];
}

function renderRescuePhrases() {
  const grid = document.getElementById('rescue-phrases-grid');
  if (!grid) return;
  grid.innerHTML = '';

  RESCUE_PHRASES.forEach(item => {
    const zhKey = `${item.id}:zh`;
    const enKey = `${item.id}:en`;
    const card = document.createElement('article');
    card.className = 'rescue-card';
    card.innerHTML = `
      <div class="rescue-card-head">
        <span class="badge badge-sky">${escapeHtml(item.badge)}</span>
        <h3 class="rescue-card-title">${escapeHtml(item.title)}</h3>
      </div>
      <div class="rescue-lang-row">
        <div class="rescue-lang-copy">
          <span class="rescue-lang-pill">中</span>
          <p>${escapeHtml(item.zh)}</p>
        </div>
        <button
          type="button"
          class="btn btn-outline btn-sm btn-speak-inline"
          data-speak-key="${escapeHtml(zhKey)}"
          data-default-label="🔊"
          aria-pressed="false"
          aria-label="朗讀中文救場句"
          title="朗讀中文救場句"
        >🔊</button>
      </div>
      <div class="rescue-lang-row is-en">
        <div class="rescue-lang-copy">
          <span class="rescue-lang-pill is-en">EN</span>
          <p>${escapeHtml(item.en)}</p>
        </div>
        <button
          type="button"
          class="btn btn-outline btn-sm btn-speak-inline"
          data-speak-key="${escapeHtml(enKey)}"
          data-default-label="🔊"
          aria-pressed="false"
          aria-label="Read English rescue phrase aloud"
          title="Read English rescue phrase aloud"
        >🔊</button>
      </div>
      <p class="rescue-tip">💡 ${escapeHtml(item.tip)}</p>
    `;

    card.querySelector(`[data-speak-key="${zhKey}"]`)?.addEventListener('click', () => {
      toggleQuestionSpeech(zhKey, item.zh, 'zh');
    });
    card.querySelector(`[data-speak-key="${enKey}"]`)?.addEventListener('click', () => {
      toggleQuestionSpeech(enKey, item.en, 'en');
    });

    grid.appendChild(card);
  });
}

function renderAskInterviewerGuide() {
  const grid = document.getElementById('ask-interviewer-grid');
  const avoidEl = document.getElementById('ask-interviewer-avoid');
  if (grid) {
    grid.innerHTML = '';
    ASK_INTERVIEWER_GUIDE.themes.forEach(item => {
      const zhKey = `${item.id}:zh`;
      const enKey = `${item.id}:en`;
      const card = document.createElement('article');
      card.className = 'ask-card';
      card.innerHTML = `
        <div class="rescue-card-head">
          <span class="badge badge-amber">${escapeHtml(item.badge)}</span>
          <h3 class="rescue-card-title">${escapeHtml(item.title)}</h3>
        </div>
        <div class="rescue-lang-row">
          <div class="rescue-lang-copy">
            <span class="rescue-lang-pill">中</span>
            <p>${escapeHtml(item.zh)}</p>
          </div>
          <button
            type="button"
            class="btn btn-outline btn-sm btn-speak-inline"
            data-speak-key="${escapeHtml(zhKey)}"
            data-default-label="🔊"
            aria-pressed="false"
            aria-label="朗讀中文提問範例"
          >🔊</button>
        </div>
        <div class="rescue-lang-row is-en">
          <div class="rescue-lang-copy">
            <span class="rescue-lang-pill is-en">EN</span>
            <p>${escapeHtml(item.en)}</p>
          </div>
          <button
            type="button"
            class="btn btn-outline btn-sm btn-speak-inline"
            data-speak-key="${escapeHtml(enKey)}"
            data-default-label="🔊"
            aria-pressed="false"
            aria-label="Read English question aloud"
          >🔊</button>
        </div>
        <p class="ask-why-good">✨ 加分原因：${escapeHtml(item.whyGood)}</p>
      `;

      card.querySelector(`[data-speak-key="${zhKey}"]`)?.addEventListener('click', () => {
        toggleQuestionSpeech(zhKey, item.zh, 'zh');
      });
      card.querySelector(`[data-speak-key="${enKey}"]`)?.addEventListener('click', () => {
        toggleQuestionSpeech(enKey, item.en, 'en');
      });

      grid.appendChild(card);
    });
  }

  if (avoidEl) {
    avoidEl.innerHTML = `
      <h3 class="ask-avoid-title">⚠️ 提問避雷與「冇問題想問」優雅收尾</h3>
      <ul>
        ${ASK_INTERVIEWER_GUIDE.avoidTips.map(tip => `<li>${escapeHtml(tip)}</li>`).join('')}
      </ul>
    `;
  }
}

function renderReadingPassages() {
  const grid = document.getElementById('reading-passages-grid');
  const statsEl = document.getElementById('reading-stats');
  if (!grid) return;

  const allPassages = Array.isArray(readingPictureData.readingPassages) ? readingPictureData.readingPassages : [];
  const practicedIds = getPracticedReadingIds();
  const practicedCount = allPassages.filter(p => practicedIds.includes(p.id)).length;

  if (statsEl) {
    statsEl.textContent = `共 ${allPassages.length} 篇 · 已練習 ${practicedCount} 篇`;
  }

  const filtered = allPassages.filter(p => readingFilterLang === 'all' || p.lang === readingFilterLang);
  grid.innerHTML = '';

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">找不到符合語言的朗讀短文。</div>';
    return;
  }

  filtered.forEach(item => {
    const practiced = practicedIds.includes(item.id);
    const expanded = expandedReadingIds.has(item.id);
    const speakKey = `reading:${item.id}`;
    const card = document.createElement('article');
    card.className = `reading-card${practiced ? ' is-practiced' : ''}`;
    card.dataset.readingId = item.id;

    const pronItems = (item.pronunciationTips || []).map(pt => `
      <li>
        <strong>${escapeHtml(pt.word)}</strong>
        ${pt.phonetic ? `<span class="phonetic-pill">${escapeHtml(pt.phonetic)}</span>` : ''}
        <span>${escapeHtml(pt.tip)}</span>
      </li>
    `).join('');

    const qaItems = (item.comprehensionQA || []).map((qa, idx) => `
      <div class="comprehension-qa-item">
        <p class="comprehension-q"><strong>Q${idx + 1}.</strong> ${escapeHtml(qa.q)}</p>
        <p class="comprehension-a"><strong>參考回答：</strong>${escapeHtml(qa.a)}</p>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="question-card-top">
        <div class="question-badges">
          <span class="badge badge-forest">${item.lang === 'en' ? 'English' : '中文／廣東話'}</span>
          <span class="badge badge-amber">${escapeHtml(item.level || '高頻')}</span>
          <span class="badge badge-subtopic">${escapeHtml(item.theme || '')}</span>
        </div>
        <button type="button" class="btn btn-sm ${practiced ? 'btn-soft' : 'btn-outline'} btn-toggle-reading-practiced">
          ${practiced ? '✓ 已練習' : '○ 標記已練習'}
        </button>
      </div>

      <div class="reading-card-title-row">
        <h3 class="reading-card-title">${escapeHtml(item.title)}</h3>
        <button
          type="button"
          class="btn btn-soft btn-sm btn-speak-inline"
          data-speak-key="${escapeHtml(speakKey)}"
          data-default-label="🔊 領讀全文"
          aria-pressed="false"
        >🔊 領讀全文</button>
      </div>

      <div class="reading-passage-box" lang="${item.lang === 'en' ? 'en' : 'zh-Hant'}">${formatPassageWithPauses(item)}</div>

      ${item.readingTip ? `<p class="tip-callout">🎯 朗讀提示：${escapeHtml(item.readingTip)}</p>` : ''}

      <div class="reading-card-actions">
        <button type="button" class="btn btn-soft btn-sm btn-toggle-reading-qa" aria-expanded="${expanded ? 'true' : 'false'}">
          ${expanded ? '🙈 收合發音與理解追問' : `💡 發音提示與理解追問（${(item.comprehensionQA || []).length} 題）`}
        </button>
        <button type="button" class="btn btn-primary btn-sm btn-send-reading-practice">
          🎙️ 帶去實戰中心 2 分鐘計時
        </button>
      </div>

      <div class="reading-details-box${expanded ? '' : ' hidden'}">
        ${pronItems ? `
          <div class="reading-sub-section">
            <h4 class="reading-sub-heading">🔤 易讀錯字詞提示</h4>
            <ul class="pronunciation-list">${pronItems}</ul>
          </div>
        ` : ''}
        ${qaItems ? `
          <div class="reading-sub-section">
            <h4 class="reading-sub-heading">💬 朗讀後常見理解追問</h4>
            <div class="comprehension-qa-list">${qaItems}</div>
          </div>
        ` : ''}
      </div>
    `;

    card.querySelector(`[data-speak-key="${speakKey}"]`)?.addEventListener('click', () => {
      // Always speak the clean passage without pause slashes
      toggleQuestionSpeech(speakKey, item.passage, item.lang);
    });

    card.querySelector('.btn-toggle-reading-practiced')?.addEventListener('click', () => {
      const list = getPracticedReadingIds();
      const idx = list.indexOf(item.id);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(item.id);
      saveState();
      renderReadingPassages();
    });

    const qaBtn = card.querySelector('.btn-toggle-reading-qa');
    const qaBox = card.querySelector('.reading-details-box');
    qaBtn?.addEventListener('click', () => {
      const isHidden = qaBox.classList.toggle('hidden');
      if (isHidden) expandedReadingIds.delete(item.id);
      else expandedReadingIds.add(item.id);
      qaBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      qaBtn.textContent = isHidden
        ? `💡 發音提示與理解追問（${(item.comprehensionQA || []).length} 題）`
        : '🙈 收合發音與理解追問';
    });

    card.querySelector('.btn-send-reading-practice')?.addEventListener('click', () => {
      const timerSec = item.recommendedSec === 90 ? 120 : (Number(item.recommendedSec) || 120);
      switchTab('practice', {
        timerSeconds: timerSec,
        focusQuestion: {
          id: item.id,
          lang: item.lang,
          category: '朗讀短文',
          question: `${item.title} — ${item.passage}`,
          framework: (item.comprehensionQA || []).map(qa => qa.q),
          tip: item.readingTip || '留意停頓節奏，聲音清晰自然。'
        },
        practiceToast: item.lang === 'en'
          ? '📖 已載入英文朗讀短文與 2 分鐘計時，先微笑再開始朗讀！'
          : '📖 已載入中文朗讀短文與 2 分鐘計時，放慢速度清晰朗讀！'
      });
    });

    grid.appendChild(card);
  });

  syncSpeakButtonsUI();
}

function renderPicturePrompts() {
  const grid = document.getElementById('picture-prompts-grid');
  const statsEl = document.getElementById('picture-stats');
  if (!grid) return;

  const allPrompts = Array.isArray(readingPictureData.picturePrompts) ? readingPictureData.picturePrompts : [];
  const practicedIds = getPracticedReadingIds();
  const practicedCount = allPrompts.filter(p => practicedIds.includes(p.id)).length;

  if (statsEl) {
    statsEl.textContent = `共 ${allPrompts.length} 幅 · 已練習 ${practicedCount} 幅`;
  }

  const filtered = allPrompts.filter(p => pictureFilterLang === 'all' || p.lang === pictureFilterLang);
  grid.innerHTML = '';

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">找不到符合語言的看圖說話練習。</div>';
    return;
  }

  filtered.forEach(item => {
    const practiced = practicedIds.includes(item.id);
    const expanded = expandedPictureIds.has(item.id);
    const speakKey = `picture:${item.id}:model`;
    const card = document.createElement('article');
    card.className = `picture-card${practiced ? ' is-practiced' : ''}`;
    card.dataset.pictureId = item.id;

    const steps = item.fourSteps || {};
    const vocabChips = (item.usefulVocab || [])
      .map(v => `<span class="vocab-chip">${escapeHtml(v)}</span>`)
      .join('');

    card.innerHTML = `
      <div class="question-card-top">
        <div class="question-badges">
          <span class="badge badge-forest">${item.lang === 'en' ? 'English' : '中文／廣東話'}</span>
          <span class="badge badge-sky">${escapeHtml(item.theme || '生活情境')}</span>
        </div>
        <button type="button" class="btn btn-sm ${practiced ? 'btn-soft' : 'btn-outline'} btn-toggle-pic-practiced">
          ${practiced ? '✓ 已練習' : '○ 標記已練習'}
        </button>
      </div>

      <h3 class="picture-card-title">${escapeHtml(item.title)}</h3>

      <div class="picture-svg-stage" role="img" aria-label="${escapeHtml(item.sceneAlt || item.title)}">
        ${buildPictureSceneSvg(item.sceneKey)}
      </div>

      <p class="picture-prompt-text">${escapeHtml(item.prompt)}</p>

      <div class="picture-steps-grid">
        <div class="picture-step-box"><strong>1. 背景 Setting</strong><span>${escapeHtml(steps.setting || '')}</span></div>
        <div class="picture-step-box"><strong>2. 動作 Action</strong><span>${escapeHtml(steps.action || '')}</span></div>
        <div class="picture-step-box"><strong>3. 感受 Feeling</strong><span>${escapeHtml(steps.feeling || '')}</span></div>
        <div class="picture-step-box"><strong>4. 反思 Reflection</strong><span>${escapeHtml(steps.reflection || '')}</span></div>
      </div>

      ${vocabChips ? `<div class="vocab-chips" aria-label="有用詞彙">${vocabChips}</div>` : ''}

      <div class="reading-card-actions">
        <button type="button" class="btn btn-soft btn-sm btn-toggle-pic-model" aria-expanded="${expanded ? 'true' : 'false'}">
          ${expanded ? '🙈 收合示範與追問' : '💡 查看示範答案與考官追問'}
        </button>
        <button type="button" class="btn btn-primary btn-sm btn-send-pic-practice">
          🎙️ 帶去實戰中心 1 分鐘看圖說話
        </button>
      </div>

      <div class="reading-details-box${expanded ? '' : ' hidden'}">
        <div class="suggested-answer-box">
          <div class="suggested-answer-head">
            <span class="suggested-answer-title">⭐ 示範描述</span>
            <button
              type="button"
              class="btn btn-soft btn-sm btn-speak-inline"
              data-speak-key="${escapeHtml(speakKey)}"
              data-default-label="🔊 朗讀示範"
              aria-pressed="false"
            >🔊 朗讀示範</button>
          </div>
          <p class="suggested-answer-text">${escapeHtml(item.modelAnswer || '')}</p>
        </div>
        ${item.followupQ ? `
          <div class="comprehension-qa-item">
            <p class="comprehension-q"><strong>考官延伸追問：</strong>${escapeHtml(item.followupQ)}</p>
            ${item.followupTip ? `<p class="comprehension-a"><strong>💡 貼士：</strong>${escapeHtml(item.followupTip)}</p>` : ''}
          </div>
        ` : ''}
      </div>
    `;

    card.querySelector(`[data-speak-key="${speakKey}"]`)?.addEventListener('click', () => {
      toggleQuestionSpeech(speakKey, item.modelAnswer || '', item.lang);
    });

    card.querySelector('.btn-toggle-pic-practiced')?.addEventListener('click', () => {
      const list = getPracticedReadingIds();
      const idx = list.indexOf(item.id);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(item.id);
      saveState();
      renderPicturePrompts();
    });

    const modelBtn = card.querySelector('.btn-toggle-pic-model');
    const modelBox = card.querySelector('.reading-details-box');
    modelBtn?.addEventListener('click', () => {
      const isHidden = modelBox.classList.toggle('hidden');
      if (isHidden) {
        expandedPictureIds.delete(item.id);
        if (activeSpeakKey === speakKey) stopQuestionSpeech();
      } else {
        expandedPictureIds.add(item.id);
      }
      modelBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      modelBtn.textContent = isHidden ? '💡 查看示範答案與考官追問' : '🙈 收合示範與追問';
    });

    card.querySelector('.btn-send-pic-practice')?.addEventListener('click', () => {
      switchTab('practice', {
        timerSeconds: 60,
        focusQuestion: {
          id: item.id,
          lang: item.lang,
          category: '看圖說故事',
          question: `${item.title} — ${item.prompt}`,
          framework: [
            `背景：${steps.setting || ''}`,
            `動作：${steps.action || ''}`,
            `感受：${steps.feeling || ''}`,
            `反思：${steps.reflection || ''}`
          ],
          tip: item.followupTip || '依照「背景 → 動作 → 感受 → 反思」四步說滿 1 分鐘！'
        },
        practiceToast: item.lang === 'en'
          ? '🖼️ 已載入英文看圖說故事與 1 分鐘計時，開始練習吧！'
          : '🖼️ 已載入中文看圖說故事與 1 分鐘計時，開始練習吧！'
      });
    });

    grid.appendChild(card);
  });

  syncSpeakButtonsUI();
}

export function setupSkillsTab() {
  setupEtiquetteDemoModal();

  // Warm up browser voice list if supported
  if (isSpeechSupported() && typeof window.speechSynthesis.getVoices === 'function') {
    window.speechSynthesis.getVoices();
  }

  document.querySelectorAll('#skills-subtab-bar .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => setActiveSkillsSubtab(btn.dataset.skillsSubtab));
  });

  document.querySelectorAll('[data-skills-goto]').forEach(btn => {
    btn.addEventListener('click', () => setActiveSkillsSubtab(btn.dataset.skillsGoto));
  });

  document.getElementById('btn-qbank-jump-rescue')?.addEventListener('click', () => {
    setActiveSkillsSubtab('overview');
    setTimeout(() => {
      document.getElementById('rescue-phrases-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  });

  document.getElementById('btn-reset-group-quiz')?.addEventListener('click', () => {
    groupQuizAnswers.clear();
    renderGroupQuiz();
    showToast('已重設辨題小測驗，再挑戰一次吧！');
  });

  document.querySelectorAll('#filter-lang-group .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qFilterLang = btn.dataset.lang;
      document.querySelectorAll('#filter-lang-group .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      stopQuestionSpeech();
      renderQuestionBank();
    });
  });

  document.querySelectorAll('#filter-cat-group .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qFilterCat = btn.dataset.cat;
      document.querySelectorAll('#filter-cat-group .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      stopQuestionSpeech();
      renderQuestionBank();
    });
  });

  document.querySelectorAll('#qbank-rate-group .pill-btn, #reading-rate-group .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextRate = Number(btn.dataset.rate);
      if (!Number.isFinite(nextRate)) return;
      qSpeechRate = nextRate;
      syncSpeechRateGroups();
      showToast(`已切換示範朗讀語速：${btn.textContent.trim()}`);
    });
  });

  document.querySelectorAll('#reading-lang-filter .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      readingFilterLang = btn.dataset.readingLang || 'all';
      document.querySelectorAll('#reading-lang-filter .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      stopQuestionSpeech();
      renderReadingPassages();
    });
  });

  document.getElementById('chk-reading-pause-marks')?.addEventListener('change', e => {
    showReadingPauseMarks = Boolean(e.target.checked);
    renderReadingPassages();
  });

  document.querySelectorAll('#picture-lang-filter .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pictureFilterLang = btn.dataset.pictureLang || 'all';
      document.querySelectorAll('#picture-lang-filter .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      stopQuestionSpeech();
      renderPicturePrompts();
    });
  });

  document.getElementById('input-q-search')?.addEventListener('input', e => {
    qSearchText = e.target.value.trim().toLowerCase();
    renderQuestionBank();
  });

  document.getElementById('chk-unpracticed-only')?.addEventListener('change', e => {
    qUnpracticedOnly = e.target.checked;
    renderQuestionBank();
  });
}

export function renderSkillsTab() {
  renderOverviewGuide();
  renderRescuePhrases();
  renderAskInterviewerGuide();
  renderEtiquetteGrid();
  renderGroupBasics();
  renderGroupQuiz();
  renderGroupSampleTopics();
  renderQuestionBank();
  renderReadingPassages();
  renderPicturePrompts();
  syncSpeechRateGroups();
}

export const skillsTab = {
  id: 'skills',
  async load() {
    try {
      const loaded = await fetchJsonSafe('./data/reading-picture.json');
      if (loaded && typeof loaded === 'object') {
        readingPictureData = {
          readingPassages: Array.isArray(loaded.readingPassages) ? loaded.readingPassages : FALLBACK_READING_PICTURE.readingPassages,
          picturePrompts: Array.isArray(loaded.picturePrompts) ? loaded.picturePrompts : FALLBACK_READING_PICTURE.picturePrompts
        };
      }
    } catch (err) {
      console.info('reading-picture.json unavailable, using built-in fallback.', err);
      readingPictureData = structuredClone(FALLBACK_READING_PICTURE);
    }
  },
  init: setupSkillsTab,
  render: renderSkillsTab,
  onActivate(params) {
    if (params && typeof params.subtab === 'string') {
      setActiveSkillsSubtab(params.subtab);
    }
  },
  onDeactivate() {
    stopEtiquetteMedia();
    stopQuestionSpeech();
    closeModal('etiquette-modal');
  }
};




