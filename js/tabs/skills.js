/* ==========================================================================
   Tab 2 — Skills & Question Bank (Agent 02)
   ========================================================================== */

import { getState, getSeedData, saveState } from '../core/store.js';
import { openModal, closeModal, showToast, switchTab } from '../core/ui.js';
import { escapeHtml } from '../core/utils.js';
import { tr, tText, tEnum, isEnglish } from '../core/i18n.js';

const ETIQUETTE_DEMOS = [
  {
    id: 'knock',
    stepNum: 1,
    title: '1. 敲門進場',
    titleEn: '1. Knock & Enter',
    mnemonic: '口訣：敲・等・輕',
    mnemonicEn: 'Cue: Knock · Wait · Gently',
    durationSec: 9,
    image: 'assets/etiquette/01-knock.webp',
    video: 'assets/etiquette/01-knock.mp4',
    summary: '先輕敲門 2 至 3 下，待考官說「請進」才緩緩推門進入，隨手輕輕關門，不發出巨響。',
    summaryEn: 'Knock softly 2–3 times, wait for "Please come in," push the door gently, and close it quietly with both hands.',
    speechText: '第一步，敲門進場。口訣係敲、等、輕。先輕輕敲門兩至三下，聽到老師講請進先緩緩推門，入去之後轉身雙手輕輕關門。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', rangeEn: '0–3s', label: '輕敲木門 2–3 下', labelEn: 'Knock gently 2–3 times' },
      { start: 3, end: 6, range: '3–6 秒', rangeEn: '3–6s', label: '聽到「請進」才緩緩推門', labelEn: 'Wait for "Come in" & open gently' },
      { start: 6, end: 9, range: '6–9 秒', rangeEn: '6–9s', label: '轉身雙手輕輕關門', labelEn: 'Turn & close door quietly' }
    ],
    dos: ['指關節輕敲 2 至 3 下，節奏不急不徐', '等老師回應「請進」才開門，進房後雙手輕手關門'],
    dosEn: ['Knock lightly with your knuckles 2–3 times at a calm pace', 'Wait for permission to enter, then close the door gently with both hands'],
    donts: ['未等老師回應就直接推門衝入課室', '背向木門大力「砰」一聲甩門'],
    dontsEn: ['Pushing the door open before the teacher invites you in', 'Slamming the door shut behind you']
  },
  {
    id: 'greet',
    stepNum: 2,
    title: '2. 親切問好',
    titleEn: '2. Warm Greeting',
    mnemonic: '口訣：站・笑・問',
    mnemonicEn: 'Cue: Stand · Smile · Greet',
    durationSec: 8,
    image: 'assets/etiquette/02-greet.webp',
    video: 'assets/etiquette/02-greet.mp4',
    summary: '站定後向考官微微點頭，面帶微笑說：「各位老師早晨／Good morning」，待示意才就坐。',
    summaryEn: 'Stop beside your chair, smile, nod politely, greet the teachers clearly, and wait to be invited to sit.',
    speechText: '第二步，親切問好。口訣係站、笑、問。行到椅邊企定，望住老師微笑點頭，清晰講各位老師早晨，等老師示意請坐先坐低。',
    beats: [
      { start: 0, end: 2.5, range: '0–2.5 秒', rangeEn: '0–2.5s', label: '走到椅旁自然站定', labelEn: 'Stand still beside the chair' },
      { start: 2.5, end: 5.5, range: '2.5–5.5 秒', rangeEn: '2.5–5.5s', label: '微笑點頭清晰問好', labelEn: 'Smile, nod & greet clearly' },
      { start: 5.5, end: 8, range: '5.5–8 秒', rangeEn: '5.5–8s', label: '待老師示意「請坐」才就坐', labelEn: 'Wait to be seated' }
    ],
    dos: ['企定先開聲，語氣清晰大方、面帶自然微笑', '老師示意「請坐」時輕聲回應「多謝老師」再入座'],
    dosEn: ['Stand steady before speaking clearly with a natural smile', 'Say "Thank you" before taking your seat'],
    donts: ['一邊行路一邊低頭細聲打招呼', '未等老師邀請就急忙自己拉椅坐下'],
    dontsEn: ['Mumbling a greeting while still walking and looking down', 'Pulling out the chair and sitting before being invited']
  },
  {
    id: 'posture',
    stepNum: 3,
    title: '3. 端正坐姿',
    titleEn: '3. Upright Posture',
    mnemonic: '口訣：坐 2/3・挺背・手放膝',
    mnemonicEn: 'Cue: 2/3 Seat · Straight · Hands on Lap',
    durationSec: 9,
    image: 'assets/etiquette/03-posture.webp',
    video: 'assets/etiquette/03-posture.mp4',
    summary: '坐椅子前三分之二，腰背挺直不挨靠背，雙腳平放地面，雙手輕放膝上，切忌抖腳或轉筆。',
    summaryEn: 'Sit on the front two-thirds of the chair with a straight back, feet flat on the floor, and hands resting gently on your lap.',
    speechText: '第三步，端正坐姿。口訣係坐三分之二、挺背、手放膝。坐喺張椅前三分之二，腰背自然挺直唔挨椅背，雙腳平放地面，雙手輕放膝頭。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', rangeEn: '0–3s', label: '坐椅子前 2/3、腰背挺直', labelEn: 'Front 2/3 seat, straight back' },
      { start: 3, end: 6, range: '3–6 秒', rangeEn: '3–6s', label: '雙腳平放地面不抖腳', labelEn: 'Feet flat, no leg shaking' },
      { start: 6, end: 9, range: '6–9 秒', rangeEn: '6–9s', label: '雙手輕放膝上不轉筆', labelEn: 'Hands on lap, no fidgeting' }
    ],
    dos: ['背部與椅背留少許空隙，顯得有精神又專注', '雙腳踏實平放地面，雙手自然交疊或輕放膝上'],
    dosEn: ['Keep a slight gap from the backrest to look attentive', 'Rest both feet firmly on the floor and hands lightly on your lap'],
    donts: ['向後攤坐挨靠椅背，或寒背縮肩', '緊張時抖腳、翹腳、轉筆或不停摸頭髮'],
    dontsEn: ['Slouching back against the chair or hunching your shoulders', 'Shaking legs, crossing legs, spinning pens, or touching your hair']
  },
  {
    id: 'eyecontact',
    stepNum: 4,
    title: '4. 眼神接觸',
    titleEn: '4. Eye Contact',
    mnemonic: '口訣：望提問・輪流看',
    mnemonicEn: 'Cue: Look · Share Gaze',
    durationSec: 9,
    image: 'assets/etiquette/04-eyecontact.webp',
    video: 'assets/etiquette/04-eyecontact.mp4',
    summary: '聆聽與回答時眼神自然望向提問老師，若有多位考官可輪流照顧每位老師的眼神，顯得真誠大方。',
    summaryEn: 'Look naturally at the teacher asking the question, and gently share eye contact with all examiners when answering.',
    speechText: '第四步，眼神接觸。口訣係望提問、輪流看。聽題目嗰陣專注望住老師輕輕點頭，回答時保持微笑，如果有幾位考官就自然輪流望下每位老師。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', rangeEn: '0–3s', label: '聆聽時專注望老師微點頭', labelEn: 'Look & nod while listening' },
      { start: 3, end: 6, range: '3–6 秒', rangeEn: '3–6s', label: '回答時保持柔和目光微笑', labelEn: 'Gentle gaze & smile when speaking' },
      { start: 6, end: 9, range: '6–9 秒', rangeEn: '6–9s', label: '多位考官自然輪流照顧', labelEn: 'Include all interviewers' }
    ],
    dos: ['緊張時可柔和望向老師眉心位置，同樣顯得真誠', '回答長問題時順帶眼神掃視其他考官，展現自信'],
    dosEn: ['If nervous, look gently near the bridge of the nose — it feels natural', 'Glance warmly at the other interviewers during longer answers'],
    donts: ['全程低頭看地板、看雙手或望向天花板思考', '只盯著其中一位老師，完全忽略旁邊的考官'],
    dontsEn: ['Staring at the floor, your hands, or the ceiling', 'Focusing on only one teacher and ignoring the others']
  },
  {
    id: 'farewell',
    stepNum: 5,
    title: '5. 結束致謝',
    titleEn: '5. Thank & Farewell',
    mnemonic: '口訣：謝・推椅・道別',
    mnemonicEn: 'Cue: Thank · Push Chair · Farewell',
    durationSec: 9,
    image: 'assets/etiquette/05-farewell.webp',
    video: 'assets/etiquette/05-farewell.mp4',
    summary: '完成回答後輕說「多謝老師／Thank you」，離開時把椅子輕輕推回原位，再有禮道別。',
    summaryEn: 'Thank the teachers warmly when finished, push your chair in quietly with both hands, nod, and say goodbye.',
    speechText: '第五步，結束致謝。口訣係謝、推椅、道別。答完問題微笑講多謝老師，起身用雙手將張椅輕輕推返原位，面向老師微微點頭再見先離開。',
    beats: [
      { start: 0, end: 3, range: '0–3 秒', rangeEn: '0–3s', label: '微笑說「多謝老師 / Thank you」', labelEn: 'Smile and say "Thank you"' },
      { start: 3, end: 6, range: '3–6 秒', rangeEn: '3–6s', label: '雙手將椅子輕輕推回原位', labelEn: 'Push chair in quietly' },
      { start: 6, end: 9, range: '6–9 秒', rangeEn: '6–9s', label: '面向考官點頭道別輕聲離開', labelEn: 'Face teachers, nod & leave softly' }
    ],
    dos: ['起身後用雙手輕提或輕推椅子歸位，不刮花地板發聲', '離開前再面向考官點頭微笑說「各位老師再見」'],
    dosEn: ['Lift or slide the chair quietly back into place with both hands', 'Face the examiners one last time and say goodbye warmly'],
    donts: ['聽到面試結束就鬆一口氣直接轉身急步衝出門', '忘記把椅子推回原位，或大力拉扯撞出巨響'],
    dontsEn: ['Rushing straight out the door once the interview ends', 'Leaving the chair out or scraping it loudly across the floor']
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
      ? tr('🎬 連續示範模式 · 正在播放最後一步（第 5 / 5 步）', '🎬 Auto-play · Playing final step (5 / 5)')
      : tr(
          `🎬 連續示範模式（${activeEtiquetteIdx + 1} / ${ETIQUETTE_DEMOS.length}）· 播完自動進入下一步`,
          `🎬 Auto-play (${activeEtiquetteIdx + 1} / ${ETIQUETTE_DEMOS.length}) · advances automatically`
        );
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
  btn.textContent = isSpeechEnabled
    ? tr('🔊 廣東話朗讀：已開啟', '🔊 Cantonese Audio: On')
    : tr('🔊 廣東話口訣朗讀', '🔊 Read Cue Aloud');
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
    const titleText = tr(demo.title, demo.titleEn);
    const mnemonicText = tr(demo.mnemonic, demo.mnemonicEn);
    const summaryText = tr(demo.summary, demo.summaryEn);
    const card = document.createElement('article');
    card.className = `etiquette-card${watched ? ' is-watched' : ''}`;
    card.dataset.etiquetteId = demo.id;
    card.innerHTML = `
      <div class="etiquette-thumb-wrap">
        <img
          class="etiquette-thumb-img"
          src="${escapeHtml(demo.image)}"
          alt="${escapeHtml(tr(`${demo.title}示範圖解`, `${demo.titleEn} demo`))}"
          width="768"
          height="432"
          loading="lazy"
        >
        <div class="etiquette-thumb-scrim" aria-hidden="true"></div>
        <span class="etiquette-step-chip">${escapeHtml(tr(`步驟 ${demo.stepNum} / ${ETIQUETTE_DEMOS.length}`, `Step ${demo.stepNum} / ${ETIQUETTE_DEMOS.length}`))}</span>
        <span class="etiquette-play-center" aria-hidden="true">▶</span>
        <span class="etiquette-duration-chip">${escapeHtml(tr(`▶ ${demo.durationSec}秒示範`, `▶ ${demo.durationSec}s clip`))}</span>
      </div>
      <div class="etiquette-card-body">
        <div class="etiquette-card-head">
          <h3>${escapeHtml(titleText)}</h3>
          ${watched ? `<span class="etiquette-watched-tag">${escapeHtml(tr('✓ 已看示範', '✓ Watched'))}</span>` : ''}
        </div>
        <span class="etiquette-mnemonic-pill">${escapeHtml(mnemonicText)}</span>
        <p>${escapeHtml(summaryText)}</p>
        <div class="etiquette-card-footer">
          <button type="button" class="btn btn-soft btn-sm etiquette-demo-btn" data-open-etiquette="${idx}">
            ${escapeHtml(tr(`▶ 觀看 ${demo.durationSec} 秒動作示範`, `▶ Watch ${demo.durationSec}s Demo`))}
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

function renderEtiquetteModalText() {
  const demo = ETIQUETTE_DEMOS[activeEtiquetteIdx];
  if (!demo) return;
  const enMode = isEnglish();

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

  if (stepEl) stepEl.textContent = tr(`步驟 ${demo.stepNum} / ${ETIQUETTE_DEMOS.length}`, `Step ${demo.stepNum} / ${ETIQUETTE_DEMOS.length}`);
  if (titleEl) titleEl.textContent = tr(demo.title, demo.titleEn);
  if (mnemonicEl) mnemonicEl.textContent = tr(demo.mnemonic, demo.mnemonicEn);
  if (durEl) durEl.textContent = tr(`${demo.durationSec} 秒示範短片`, `${demo.durationSec}s demo clip`);
  if (descEl) descEl.textContent = tr(demo.summary, demo.summaryEn);
  if (doList) doList.innerHTML = (enMode ? demo.dosEn : demo.dos).map(item => `<li>${escapeHtml(tr(item, item))}</li>`).join('');
  if (dontList) dontList.innerHTML = (enMode ? demo.dontsEn : demo.donts).map(item => `<li>${escapeHtml(tr(item, item))}</li>`).join('');

  if (beatsWrap) {
    beatsWrap.innerHTML = demo.beats.map((beat, idx) => `
      <button type="button" class="etiquette-beat-btn${idx === 0 ? ' is-active' : ''}" data-beat-start="${beat.start}">
        <span class="etiquette-beat-time">${escapeHtml(tr(beat.range, beat.rangeEn))}</span>
        <span class="etiquette-beat-label">${escapeHtml(tr(beat.label, beat.labelEn))}</span>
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

  if (prevBtn) prevBtn.disabled = activeEtiquetteIdx === 0;
  if (nextBtn) {
    nextBtn.textContent = activeEtiquetteIdx === ETIQUETTE_DEMOS.length - 1
      ? tr('✓ 完成示範', '✓ Done')
      : tr('下一步 →', 'Next →');
  }
  updateAutoNextBar();
  updateSpeechButtonUI();
}

function loadEtiquetteStep(index, autoPlay = true) {
  const safeIdx = ((index % ETIQUETTE_DEMOS.length) + ETIQUETTE_DEMOS.length) % ETIQUETTE_DEMOS.length;
  activeEtiquetteIdx = safeIdx;
  const demo = ETIQUETTE_DEMOS[safeIdx];
  clearAutoNextTimer();
  stopEtiquetteSpeech();

  watchedEtiquetteIds.add(demo.id);
  renderEtiquetteGrid();
  renderEtiquetteModalText();

  const video = document.getElementById('etiquette-video');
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
      showToast(tr('已開啟廣東話口訣朗讀 🔊', 'Cantonese cue narration enabled 🔊'));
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
      showToast(tr('已看完 5 步升中面試禮儀示範，記住口訣就充滿自信！✨', 'All 5 etiquette steps watched — you look confident and ready! ✨'));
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
      showToast(tr('5 步儀態示範已全部播放完畢！🎉', 'All 5 etiquette clips finished! 🎉'));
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
  document.querySelectorAll('#questions-list .btn-speak-inline').forEach(btn => {
    const key = btn.dataset.speakKey;
    const isSpeaking = Boolean(activeSpeakKey && key === activeSpeakKey);
    const defaultLabel = btn.dataset.defaultLabel || tr('🔊 朗讀', '🔊 Listen');
    btn.classList.toggle('is-speaking', isSpeaking);
    btn.setAttribute('aria-pressed', isSpeaking ? 'true' : 'false');
    btn.textContent = isSpeaking ? tr('⏹ 停止', '⏹ Stop') : defaultLabel;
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
    showToast(tr('此瀏覽器暫不支援語音朗讀功能', 'Speech synthesis is not supported in this browser.'));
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
      schoolNoteEl.textContent = tr(
        `🏫 已套用你就讀的小學：${primarySchool}（在自我介紹與小學介紹題目中可直接代入回答）`,
        `🏫 Your primary school is set to: ${primarySchool} (mention it naturally in intro & school prompts)`
      );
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

  statsEl.textContent = tr(
    `顯示 ${filtered.length} / ${allQuestions.length} 題 · 已練習 ${state.practicedQuestionIds.length} 題`,
    `Showing ${filtered.length} / ${allQuestions.length} · Practised ${state.practicedQuestionIds.length}`
  );
  listEl.innerHTML = '';

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state">${escapeHtml(tr('找不到符合條件的題目，試試切換分類或清除搜尋關鍵字吧！', 'No matching questions found — try another category or clear your search!'))}</div>`;
    return;
  }

  filtered.forEach(q => {
    const practiced = state.practicedQuestionIds.includes(q.id);
    const isExpanded = expandedQuestionIds.has(q.id);
    const card = document.createElement('article');
    card.className = `question-card${practiced ? ' is-practiced' : ''}`;
    card.dataset.questionId = q.id;
    const isEnQ = q.lang === 'en';
    const langLabel = isEnQ ? 'English' : tr('中文／廣東話', 'Chinese / Cantonese');
    const txt = s => (isEnQ ? s : tText(s));
    const frameworkItems = (q.framework || []).map(item => `<li>${escapeHtml(txt(item))}</li>`).join('');
    const qSpeakKey = `${q.id}:q`;
    const aSpeakKey = `${q.id}:a`;
    const subtopicBadge = q.subtopic ? `<span class="badge badge-subtopic">${escapeHtml(txt(q.subtopic))}</span>` : '';
    const schoolChip = primarySchool && (q.id === 'q60' || q.id === 'q63')
      ? `<span class="q-school-chip">${escapeHtml(tr(`🏫 我的小學：${primarySchool}`, `🏫 My School: ${primarySchool}`))}</span>`
      : '';
    const speakQLabel = tr('🔊 朗讀題目', '🔊 Read Prompt');
    const speakALabel = tr('🔊 朗讀答案', '🔊 Read Answer');

    card.innerHTML = `
      <div class="question-card-top">
        <div class="question-badges">
          <span class="badge badge-forest">${escapeHtml(langLabel)}</span>
          <span class="badge badge-amber">${escapeHtml(tEnum('questionCategory', q.category))}</span>
          ${subtopicBadge}
          ${schoolChip}
        </div>
        <button type="button" class="btn btn-sm ${practiced ? 'btn-soft' : 'btn-outline'} btn-toggle-practiced">
          ${escapeHtml(practiced ? tr('✓ 已練習', '✓ Practised') : tr('○ 標記已練習', '○ Mark Practised'))}
        </button>
      </div>
      <div class="question-text-row">
        <p class="question-text">${escapeHtml(txt(q.question))}</p>
        <button
          type="button"
          class="btn btn-outline btn-sm btn-speak-inline"
          data-speak-key="${escapeHtml(qSpeakKey)}"
          data-default-label="${escapeHtml(speakQLabel)}"
          aria-pressed="false"
          aria-label="${escapeHtml(tr('示範朗讀題目', 'Read question aloud'))}"
          title="${escapeHtml(tr('以適中語速示範朗讀題目', 'Read question at selected pace'))}"
        >${escapeHtml(speakQLabel)}</button>
      </div>
      <div class="question-actions">
        <button type="button" class="btn btn-soft btn-sm btn-toggle-hint" aria-expanded="${isExpanded ? 'true' : 'false'}">
          ${escapeHtml(isExpanded ? tr('🙈 收合建議答案與思路', '🙈 Hide Sample & Framework') : tr('💡 顯示建議答案與答題思路', '💡 Show Sample & Framework'))}
        </button>
      </div>
      <div class="question-hint-box${isExpanded ? '' : ' hidden'}">
        ${q.suggestedAnswer ? `
          <div class="suggested-answer-box">
            <div class="suggested-answer-head">
              <span class="suggested-answer-title">${escapeHtml(tr('⭐ 建議參考答案', '⭐ Suggested Answer'))}</span>
              <button
                type="button"
                class="btn btn-soft btn-sm btn-speak-inline"
                data-speak-key="${escapeHtml(aSpeakKey)}"
                data-default-label="${escapeHtml(speakALabel)}"
                aria-pressed="false"
                aria-label="${escapeHtml(tr('示範朗讀建議答案', 'Read suggested answer aloud'))}"
                title="${escapeHtml(tr('以適中語速示範朗讀建議答案', 'Read answer at selected pace'))}"
              >${escapeHtml(speakALabel)}</button>
            </div>
            <p class="suggested-answer-text">${escapeHtml(txt(q.suggestedAnswer))}</p>
          </div>
        ` : ''}
        <div class="framework-section-title">${escapeHtml(tr('📋 答題思路 / 參考框架', '📋 Answer Framework'))}</div>
        <ul class="framework-list">${frameworkItems}</ul>
        ${q.tip ? `<p class="tip-callout">${escapeHtml(tr('🌟 小貼士：', '🌟 Tip: '))}${escapeHtml(txt(q.tip))}</p>` : ''}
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
      hintBtn.textContent = isHidden
        ? tr('💡 顯示建議答案與答題思路', '💡 Show Sample & Framework')
        : tr('🙈 收合建議答案與思路', '🙈 Hide Sample & Framework');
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
    categoryEn: 'Interview Format',
    items: [
      '<strong>個人面見（1 對 1 或 2 對 1）</strong>：佔比最廣，多數官津名校採用，時長約 10–15 分鐘。',
      '<strong>小組討論（4–6 人一組）</strong>：直資及部分官津中學採用，分為「個人短講＋自由討論」或合作解難任務。',
      '<strong>家長面談（部分學校）</strong>：多見於直資或部分教會學校，了解家庭教育理念與支援。'
    ],
    itemsEn: [
      '<strong>Individual Interview (1-on-1 or 2-on-1)</strong>: Most common format across government & aided schools (~10–15 mins).',
      '<strong>Group Discussion (4–6 students)</strong>: Used by DSS & some aided schools — short speech + open discussion or team task.',
      '<strong>Parent Interview (selected schools)</strong>: Common at DSS or faith-based schools to understand family support & values.'
    ]
  },
  {
    category: '語文能力',
    categoryEn: 'Language Skills',
    items: [
      '<strong>中英文自我介紹</strong>：各約 30 秒至 1 分鐘。',
      '<strong>即席朗讀及理解</strong>：朗讀一段約 100–150 字的中／英文短文，並即時回答理解及延伸意見題。',
      '<strong>看圖說故事／描述</strong>：以英語或普通話描述圖畫內容或編寫結局。'
    ],
    itemsEn: [
      '<strong>Bilingual Self-Intro</strong>: About 30–60 seconds each in Chinese and English.',
      '<strong>Reading Aloud & Comprehension</strong>: Read a 100–150 word passage and answer comprehension & opinion questions.',
      '<strong>Picture Description / Storytelling</strong>: Describe a scene or invent an ending in English or Putonghua.'
    ]
  },
  {
    category: '個人與學校認知',
    categoryEn: 'Self & School Fit',
    items: [
      '學習經歷、強弱項及克服挫折的經驗。',
      '<strong>報讀動機</strong>：具體詢問對該校辦學理念、特色課程或課外活動的認識。'
    ],
    itemsEn: [
      'Learning journey, strengths, areas to improve, and overcoming setbacks.',
      '<strong>Why This School</strong>: Specific knowledge of the school’s vision, programmes, and activities.'
    ]
  },
  {
    category: '思維與學術潛能',
    categoryEn: 'Thinking & Aptitude',
    items: [
      '<strong>數理邏輯／心算題</strong>：不設紙筆，要求口頭推演生活數學或邏輯推理題，解釋思考步驟。',
      '<strong>創意解難題</strong>：假設性問題（如「假如一天有 26 小時」），測試多角度思維。'
    ],
    itemsEn: [
      '<strong>Maths & Logic (Mental)</strong>: Solve real-life maths or logic puzzles aloud without paper and explain your steps.',
      '<strong>Creative Problem-Solving</strong>: Hypothetical prompts (e.g. "If a day had 26 hours") testing flexible thinking.'
    ]
  },
  {
    category: '時事與處境題',
    categoryEn: 'News & Scenarios',
    items: [
      '<strong>社會及科技議題</strong>：如 AI 輔助學習的利弊、校園手機規管、環保減廢、網絡安全等。',
      '<strong>校園處境與價值觀</strong>：如面對組員不合作、朋友作弊、學業壓力時的處理方式。'
    ],
    itemsEn: [
      '<strong>Society & Tech</strong>: AI in homework, phone-free campuses, waste reduction, and online safety.',
      '<strong>School Scenarios & Values</strong>: Handling uncooperative teammates, cheating, or study stress.'
    ]
  }
];

const PERSONAL_QA_DOMAINS = [
  { title: '1. 學業方面', titleEn: '1. Academics', desc: '最喜歡或覺得最具挑戰性的科目、原因及溫習方法。', descEn: 'Favourite or toughest subjects, why, and your study habits.' },
  { title: '2. 教育與學習模式', titleEn: '2. Learning Modes', desc: '對英語教學（EMI）與母語教學的看法；對小學分拆「科學科」及「人文科」的學習體驗；對直資或津貼中學的認識。', descEn: 'Views on EMI vs CMI, Science & Humanities subjects, and DSS vs Aided schools.' },
  { title: '3. 家庭方面', titleEn: '3. Family', desc: '介紹家庭成員、平日與家人的相處點滴、遇上煩惱時會與哪位家人傾訴。', descEn: 'Family members, everyday moments, and who you talk to when worried.' },
  { title: '4. 興趣與體藝方面', titleEn: '4. Interests & Arts/Sports', desc: '喜愛的課外活動、運動或樂器，喜愛原因及過程中的得著。', descEn: 'Favourite activities, sports, or instruments and what you learned.' },
  { title: '5. 性格與成長方面', titleEn: '5. Character & Growth', desc: '自我評價（優點與需要改善的地方）、師長及同學對自己的評價、克服困難的經歷。', descEn: 'Strengths & areas to grow, how others describe you, and overcoming challenges.' },
  { title: '6. 時事與社會方面', titleEn: '6. Current Affairs', desc: '近期關注的本港或國際新聞、國家與香港的發展（如大灣區交流、創科發展）、環保減廢及民生議題。', descEn: 'Recent HK/world news, Greater Bay Area innovation, eco-living & community.' },
  { title: '7. 資訊科技與 AI 方面', titleEn: '7. Tech & AI', desc: '平日使用電子產品的習慣、如何善用人工智能（AI）輔助學習及注意事項、網絡安全與防騙意識。', descEn: 'Screen habits, responsible AI use for learning, online safety & scam awareness.' },
  { title: '8. 創意與數理邏輯方面', titleEn: '8. Creativity & Logic', desc: '「假如我是……」假設性問題、口頭數理推理題、創意思維題。', descEn: '"What if..." prompts, mental maths puzzles, and creative ideas.' },
  { title: '9. 宗教與品德方面', titleEn: '9. Faith & Values', desc: '個人或家庭的宗教信仰、對校訓及價值觀的理解。', descEn: 'Personal/family beliefs and understanding of the school motto & values.' },
  { title: '10. 對面試中學的認識', titleEn: '10. Target School Knowledge', desc: '該校的辦學理念、校風、特色課程、課外活動、宗教背景及報讀原因。', descEn: 'Vision, ethos, programmes, clubs, religion, and reasons for applying.' }
];

const GROUP_FIVE_STEPS = [
  { num: 1, title: '審題', titleEn: 'Analyse', desc: '小心閱讀題目，釐清討論範圍與關鍵字（探討性 vs 爭辯性）。', descEn: 'Read carefully and identify key terms (Exploratory vs Debate).', isKey: false },
  { num: 2, title: '表態', titleEn: 'Stance', desc: '清晰表明立場；如屬探討性題目，則點出核心分析方向。', descEn: 'State your view clearly — or outline key angles for exploratory prompts.', isKey: false },
  { num: 3, title: '舉證', titleEn: 'Support', desc: '提出具體理由及生活事例支持觀點，避免空泛口號。', descEn: 'Give concrete reasons and daily examples instead of vague slogans.', isKey: false },
  { num: 4, title: '互動 ★', titleEn: 'Interact ★', desc: '關鍵得分點！積極聆聽、和應或禮貌補充／反駁組員意見，推進討論。', descEn: 'Top scoring point! Listen, build on, or politely challenge teammates.', isKey: true },
  { num: 5, title: '總結', titleEn: 'Summarise', desc: '在時間結束前，嘗試歸納小組共識或各人的主要觀點。', descEn: 'Wrap up by combining the group’s shared consensus or main points.', isKey: false }
];

const GROUP_ROLES = [
  { cls: 'role-lead', badge: '開展對話・破冰者', badgeEn: 'Start · Icebreaker', title: '領頭（破冰者）', titleEn: 'Opener (Icebreaker)', desc: '開展對話，釐清題目重點與討論方向，拋磚引玉讓其他組員順利接力。', descEn: 'Kick off the chat, clarify the prompt, and invite teammates in smoothly.' },
  { cls: 'role-mid', badge: '延伸觀點・推進者', badgeEn: 'Extend · Builder', title: '中場（推進者）', titleEn: 'Midfielder (Builder)', desc: '分析多角度，回應並延伸組員觀點、補充新論據。遇滔滔不絕者，微笑點頭禮貌切入。', descEn: 'Add new angles, build on peers’ ideas, and politely bridge long speakers.' },
  { cls: 'role-def', badge: '收合共識・總結者', badgeEn: 'Wrap · Summariser', title: '後衛（總結者）', titleEn: 'Defender (Summariser)', desc: '整合各方意見；遇冷場時主動禮貌邀請未發言的組員分享，並在尾聲作清晰總結。', descEn: 'Invite quiet peers during pauses and deliver a clear closing summary.' }
];

const GROUP_TYPE_QUIZ = [
  { id: 1, question: '有家長以金錢或獎品鼓勵孩子做家務，你認同嗎？', questionEn: 'Do you agree with parents paying or rewarding kids for chores?', answer: 'debate', explain: '題目問「你認同嗎？」，需要從贊成或反對立場提出論據，屬爭辯性討論（○）。', explainEn: 'Asks "Do you agree?" — takes a clear for/against side, so it is a Debate (○).' },
  { id: 2, question: '應否立法規定成年子女必須供養父母？', questionEn: 'Should the law require adult children to support their parents?', answer: 'debate', explain: '「應否立法」屬具爭議的二元立場題，須分析支持或反對理據，屬爭辯性討論（○）。', explainEn: '"Should the law..." is a binary agree/disagree issue — Debate (○).' },
  { id: 3, question: '你在排隊時，一位長者詢問可否讓她先排，你會如何處理？', questionEn: 'An elderly person asks to cut ahead in your queue. How would you handle it?', answer: 'explore', explain: '情境處理題著重多角度思考與實際做法（同理心、公平與安全），不設單一正反立場，屬探討性討論（✓）。', explainEn: 'Scenario prompt exploring empathy, fairness & safety — Exploratory (✓).' },
  { id: 4, question: '試分享你最欣賞的一位運動員或名人的三個成功特質。', questionEn: 'Share 3 traits of an athlete or role model you admire.', answer: 'explore', explain: '開放式分享及歸納特質，沒有贊成或反對之爭，屬探討性討論（✓）。', explainEn: 'Open sharing with no for/against side — Exploratory (✓).' },
  { id: 5, question: '與同學合作完成專題研習時，你認為組員具備哪項質素最重要（能力、責任感、真誠）？', questionEn: 'In a group project, which trait matters most: ability, responsibility, or sincerity?', answer: 'explore', explain: '多元比較並闡述背後原因，著重分析不同質素的價值與影響，屬探討性討論（✓）。', explainEn: 'Compares multiple values and reasons — Exploratory (✓).' },
  { id: 6, question: '有人說：「讀萬卷書不如行萬里路」，你同意這個說法嗎？', questionEn: 'Some say travelling teaches more than reading. Do you agree?', answer: 'debate', explain: '問「你同意這個說法嗎？」，須表明立場並比較書本與實踐論據，屬爭辯性討論（○）。', explainEn: 'Asks "Do you agree?" comparing two sides — Debate (○).' },
  { id: 7, question: '人工智能（AI）將來會否取代老師？', questionEn: 'Will artificial intelligence (AI) replace teachers in the future?', answer: 'debate', explain: '屬「會否」爭議性預測議題，可從贊成（會）或反對（不會）角度舉證辯論，屬爭辯性討論（○）。', explainEn: 'Yes/No controversial prediction — Debate (○).' },
  { id: 8, question: '學校應否全面用電子教科書取代傳統紙本課本？', questionEn: 'Should schools completely replace paper textbooks with e-books?', answer: 'debate', explain: '「應否全面取代」具清晰正反立場，屬爭辯性討論（○）。', explainEn: 'Clear yes/no stance question — Debate (○).' },
  { id: 9, question: '小學生使用社交媒體或即時通訊軟件有甚麼好處和壞處？', questionEn: 'What are the pros and cons of primary students using social media?', answer: 'explore', explain: '要求全面分析好處與壞處，不設單一贊成或反對立場，屬探討性討論（✓）。', explainEn: 'Asks to examine both pros and cons openly — Exploratory (✓).' },
  { id: 10, question: '你贊成在學校推行「無手機校園」嗎？', questionEn: 'Are you in favour of a "phone-free campus" policy at school?', answer: 'debate', explain: '明確詢問「你贊成……嗎？」，須清晰表態並提出論據支持，屬爭辯性討論（○）。', explainEn: 'Directly asks if you support a policy — Debate (○).' }
];

const GROUP_SAMPLE_TOPICS = [
  { id: 'gd-1', lang: 'zh', badge: '廣東話討論', badgeEn: 'Cantonese Discussion', prompt: '現時不少學校推行電子學習，你認為電子教科書能否完全取代傳統紙本書籍？請討論其利弊。', hints: ['審題：重點在「能否完全取代」與「利弊比較」', '舉證：比較輕便互動 vs 護眼專注度與做筆記習慣', '總結：可歸納為「紙電並行、互補優點」'], hintsEn: ['Focus: Can e-books COMPLETELY replace paper? Compare pros & cons.', 'Support: portability & interactivity vs eye comfort & note-taking focus.', 'Wrap: conclude with a balanced "both together" approach.'] },
  { id: 'gd-2', lang: 'en', badge: 'English Discussion', badgeEn: 'English Discussion', prompt: 'Should social media platforms impose a minimum age limit of 16 for all users? Discuss the pros and cons.', hints: ['Pros: protect young users from cyberbullying, fake news, and sleep loss', 'Cons: some students use online platforms for learning and family contact', 'Useful phrase: "I agree with what my classmate said, and I would like to add..."'], hintsEn: ['Pros: protect young users from cyberbullying, fake news, and sleep loss', 'Cons: some students use online platforms for learning and family contact', 'Useful phrase: "I agree with what my classmate said, and I would like to add..."'] },
  { id: 'gd-3', lang: 'zh', badge: '廣東話討論', badgeEn: 'Cantonese Discussion', prompt: '為了培養學生的自主學習能力，學校應否取消定期測驗？試談談你的看法。', hints: ['先表態：支持保留、取消，或改用多元評估取代', '分析：測驗可檢視進度 vs 過度測驗增加壓力', '建議：結合專題研習、口頭匯報與自我反思'], hintsEn: ['Stance: keep, cancel, or mix with diverse assessments.', 'Analysis: tracking progress vs exam stress.', 'Idea: combine projects, oral sharing & self-reflection.'] },
  { id: 'gd-4', lang: 'zh', badge: '廣東話／英語討論', badgeEn: 'Cantonese / English', prompt: '有意見認為學校應規定學生每年必須完成一定時數的社區義工服務，你同意這個做法嗎？', hints: ['正面：培養同理心、責任感與溝通技巧，更了解社區', '顧慮：若強制「湊時數」，可能流於形式或增加學業負擔', '進階：嘗試先用廣東話討論，再用簡單英文總結立場'], hintsEn: ['Pros: builds empathy, responsibility & community awareness.', 'Cons: forced hours may feel shallow or add pressure.', 'Bonus: discuss in Cantonese, then summarise in simple English.'] },
  { id: 'gd-5', lang: 'zh', badge: '廣東話討論', badgeEn: 'Cantonese Discussion', prompt: '面對書包過重及學生運動量不足的問題，你認為學校可以如何改善？', hints: ['審題：緊記同時回應「書包過重」與「運動量不足」兩個問題', '書包減重：儲物櫃、分冊、善用電子課本、每日執書包', '增加運動：延長小息活動、開放操場、舉辦趣味午間比賽'], hintsEn: ['Address BOTH heavy schoolbags AND lack of exercise.', 'Lighter bags: lockers, split volumes, e-textbooks, daily packing.', 'More movement: active recess, open courts, fun lunch games.'] }
];

let activeSkillsSubtab = 'overview';
const groupQuizAnswers = new Map();

function setActiveSkillsSubtab(subtabKey) {
  const validKeys = ['overview', 'etiquette', 'group', 'qbank'];
  const next = validKeys.includes(subtabKey) ? subtabKey : 'overview';

  if (activeSkillsSubtab !== next) {
    if (activeSkillsSubtab === 'etiquette') {
      stopEtiquetteMedia();
      closeModal('etiquette-modal');
    }
    if (activeSkillsSubtab === 'qbank') {
      stopQuestionSpeech();
    }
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
  const enMode = isEnglish();
  const modesWrap = document.getElementById('interview-modes-table');
  if (modesWrap) {
    modesWrap.innerHTML = `
      <table class="modes-table">
        <thead>
          <tr>
            <th>${escapeHtml(tr('考核範疇', 'Assessment Area'))}</th>
            <th>${escapeHtml(tr('常見方式及具體內容', 'Common Formats & Focus'))}</th>
          </tr>
        </thead>
        <tbody>
          ${INTERVIEW_MODES_DATA.map(row => `
            <tr>
              <td><span class="badge badge-forest">${escapeHtml(tr(row.category, row.categoryEn))}</span></td>
              <td>
                <ul class="modes-table-list">
                  ${(enMode ? row.itemsEn : row.items).map(it => `<li>${tr(it, it)}</li>`).join('')}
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
        <h3>${escapeHtml(tr('🎯 面試的 3 大目的', '🎯 3 Core Interview Purposes'))}</h3>
        <ul class="principle-list">
          <li>${tr('<strong>觀察</strong>：觀察同學的儀容、禮貌態度和談吐舉止。', '<strong>Observe</strong>: Grooming, politeness, attitude, and manner.')}</li>
          <li>${tr('<strong>評估</strong>：透過多元題型評估同學的品格、溝通應對、自信、邏輯思維、解難與應變能力，以及兩文三語和課外才能。', '<strong>Assess</strong>: Character, communication, confidence, logic, problem-solving, languages, and talents.')}</li>
          <li>${tr('<strong>判斷</strong>：考慮同學是否具備能力、誠意及合適特質就讀該校，作為收生之重要參考。', '<strong>Decide</strong>: Fit, sincerity, and readiness for the school community.')}</li>
        </ul>
      </article>

      <article class="principle-card">
        <h3>${escapeHtml(tr('👔 儀容與態度要點', '👔 Grooming & Attitude'))}</h3>
        <ul class="principle-list">
          <li>${tr('<strong>整齊儀容</strong>：服飾樸素、整齊、潔淨，穿著整齊冬季小學校服；男生宜短髮、女生長髮應束起，不宜配戴手鍊、戒指或誇張耳環。', '<strong>Tidy Uniform</strong>: Clean, neat winter school uniform, tidy hair, no bulky jewellery.')}</li>
          <li>${tr('<strong>進退有禮</strong>：進門前先敲門，微笑點頭問好；待老師示意後才坐下；完畢後道謝並輕輕關門。', '<strong>Polite Entry & Exit</strong>: Knock, smile & greet, sit when invited, thank & close door quietly.')}</li>
          <li>${tr('<strong>坐姿與眼神</strong>：坐姿端正，身體可稍微傾前以示專注；目光自然正視主考官，說話響亮、咬字清楚，切勿單以點頭或搖頭作答。', '<strong>Posture & Eye Contact</strong>: Sit upright, look naturally at examiners, speak clearly — never just nod or shake head.')}</li>
          <li>${tr('<strong>戒除小動作</strong>：避免搔癢、咬手指、托腮、撥弄頭髮或搖晃雙腳；小組討論切忌霸道、打斷別人或全程沉默。', '<strong>No Fidgeting</strong>: Avoid shaking legs, touching hair, interrupting others, or staying silent.')}</li>
        </ul>
      </article>

      <article class="principle-card">
        <h3>${escapeHtml(tr('💡 6 大答題技巧心法', '💡 6 Answer Mindsets'))}</h3>
        <ul class="principle-list">
          <li>${tr('自然向老師介紹自己，<strong>切忌像背書般生硬背誦</strong>。', 'Introduce yourself naturally — <strong>never sound memorised</strong>.')}</li>
          <li>${tr('運用<strong>「立場／觀點 ＋ 原因 ＋ 生活例子」</strong>展開說明，避免只答一兩句。', 'Use <strong>Stance + Reason + Daily Example</strong> instead of 1-line replies.')}</li>
          <li>${tr('不宜停頓過久，減少口頭禪或助語詞：<strong>「呃」、「咁」、「囉」、「即係」</strong>。', 'Avoid long silences and filler words (e.g. "um", "like").')}</li>
          <li>${tr('結合小學真實經歷（如服務崗位、STEAM 活動或比賽心得），加深印象。', 'Include real primary school stories (service, STEAM, contests).')}</li>
          <li>${tr('小組面談主動發言，同時留心聆聽組員意見，適時和應或補充。', 'In groups, speak up while actively listening and building on peers.')}</li>
          <li>${tr('細心聽畢問題再作答；未聽清楚可<strong>禮貌請主考官重複</strong>；遇上不懂應<strong>坦誠表示並嘗試從另一角度分析</strong>，切勿胡亂作答。', 'Listen fully; politely ask to repeat if unsure, and reason calmly rather than guessing wildly.')}</li>
        </ul>
      </article>

      <article class="principle-card">
        <h3>${escapeHtml(tr('📝 面試前的 9 項準備工夫', '📝 Pre-Interview Preparation'))}</h3>
        <ul class="principle-list">
          <li>${tr('擬備中、英文各一份（約 1 分鐘）自我介紹，熟記重點自然表達。', 'Prepare both Chinese and English 1-minute self-intros.')}</li>
          <li>${tr('多閱讀中、英文課外書；留意本港及國際時事（特別與青少年、教育及科技相關）。', 'Read Chinese & English books; follow HK/world youth & tech news.')}</li>
          <li>${tr('與家長出席中學開放日、升中講座或資訊日；瀏覽目標中學網頁及《中學概覽》。', 'Visit open days and browse target school websites & SSP.')}</li>
          <li>${tr('以「觀點＋原因＋例子」預備常見問題答案。', 'Outline common prompts using View + Reason + Example.')}</li>
          <li>${tr('按中學指引整理成績表、比賽證書及課外活動紀錄（<strong>留意部分中學不收取厚重個人檔案</strong>）。', 'Prepare report cards & certificates per school rules (avoid bulky portfolios if discouraged).')}</li>
          <li>${tr('前一晚早點休息保持充足睡眠，預早檢查校服與所需證件。', 'Sleep early the night before and check uniform & documents.')}</li>
        </ul>
        <div class="principle-jumps">
          <button type="button" class="btn btn-soft btn-sm" data-overview-tab="profile">${escapeHtml(tr('👤 準備自我介紹', '👤 Prep Self-Intro'))}</button>
          <button type="button" class="btn btn-soft btn-sm" data-overview-tab="schools">${escapeHtml(tr('🏫 整理目標中學', '🏫 Target Schools'))}</button>
          <button type="button" class="btn btn-soft btn-sm" data-overview-tab="prep">${escapeHtml(tr('📰 時事與好書', '📰 News & Books'))}</button>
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
        <span class="domain-title">${escapeHtml(tr(d.title, d.titleEn))}</span>
        <span class="domain-desc">${escapeHtml(tr(d.desc, d.descEn))}</span>
      </div>
    `).join('');
  }
}

function renderGroupBasics() {
  const basicsEl = document.getElementById('group-basics-container');
  if (basicsEl) {
    basicsEl.innerHTML = `
      <div class="group-basic-card">
        <h3>${escapeHtml(tr('🎯 對準目標與精神面貌', '🎯 Goals & Attitude'))}</h3>
        <ul class="principle-list">
          <li>${tr('展現<strong>多角度思維能力</strong>與理性溝通技巧。', 'Show <strong>multi-angle thinking</strong> and calm communication.')}</li>
          <li>${tr('重視<strong>團隊協作與傾聽</strong>，不是個人辯論比賽，也不是日常閒聊。', 'Focus on <strong>teamwork & listening</strong>, not winning a debate.')}</li>
          <li>${tr('保持禮貌與笑容，發言時與組員及老師保持眼神接觸。', 'Smile warmly and share eye contact with peers and examiners.')}</li>
          <li>${tr('尊重不同意見，切忌搶話、打斷別人或全程沉默不語；坐姿端正不蹺腳。', 'Respect differing views; avoid interrupting, dominating, or staying silent.')}</li>
        </ul>
      </div>
      <div class="group-basic-card">
        <h3>${escapeHtml(tr('🗣️ 說話秘訣與萬用句型', '🗣️ Useful Phrases'))}</h3>
        <div class="group-phrase-box">
          ${tr('<strong>組織公式：</strong>立場 ＋ 論點／原因 ＋ 例子 ＋ 小結<br><strong>常用關聯詞：</strong>「首先」、「此外」、「然而」、「總括而言」', '<strong>Structure:</strong> Stance + Reason + Example + Wrap-up<br><strong>Connectors:</strong> First, Moreover, However, To sum up')}
        </div>
        <div class="group-phrase-box">
          ${tr('<strong>聆聽和應句型：</strong>「我認同剛才同學提到的……，我想從另一角度補充……」', '<strong>Building on peers:</strong> "I agree with what my classmate shared, and I would like to add..."')}
        </div>
      </div>
      <div class="group-basic-card">
        <h3>${escapeHtml(tr('⚡ 3 大臨場應變與協作', '⚡ 3 Live Scenarios'))}</h3>
        <ul class="principle-list">
          <li>${tr('<strong>遇上冷場時</strong>：主動禮貌地邀請尚未發言的同學分享意見。', '<strong>During silence</strong>: politely invite a quiet teammate to share.')}</li>
          <li>${tr('<strong>遇上組員滔滔不絕時</strong>：待對方換氣停頓時，微笑點頭並禮貌切入。', '<strong>Dominant speaker</strong>: wait for a pause, smile, and gently bridge in.')}</li>
          <li>${tr('<strong>意見被誤解時</strong>：保持冷靜，心平氣和地澄清自己的原意。', '<strong>If misunderstood</strong>: stay calm and clarify kindly.')}</li>
        </ul>
      </div>
    `;
  }

  const stepsEl = document.getElementById('group-five-steps');
  if (stepsEl) {
    stepsEl.innerHTML = GROUP_FIVE_STEPS.map(st => `
      <article class="discussion-step-card${st.isKey ? ' is-key' : ''}">
        <span class="discussion-step-num">${escapeHtml(tr(`第 ${st.num} 步${st.isKey ? ' · 關鍵得分點' : ''}`, `Step ${st.num}${st.isKey ? ' · Key Score' : ''}`))}</span>
        <h3 class="discussion-step-title">${escapeHtml(tr(st.title, st.titleEn))}</h3>
        <p class="discussion-step-desc">${escapeHtml(tr(st.desc, st.descEn))}</p>
      </article>
    `).join('');
  }

  const rolesEl = document.getElementById('group-roles-grid');
  if (rolesEl) {
    rolesEl.innerHTML = GROUP_ROLES.map(r => `
      <article class="role-card ${r.cls}">
        <span class="role-card-badge">${escapeHtml(tr(r.badge, r.badgeEn))}</span>
        <h3>${escapeHtml(tr(r.title, r.titleEn))}</h3>
        <p>${escapeHtml(tr(r.desc, r.descEn))}</p>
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
      ? tr(
          `已作答 ${answeredCount} / ${GROUP_TYPE_QUIZ.length} 題 · 答對 ${correctCount} 題`,
          `Answered ${answeredCount} / ${GROUP_TYPE_QUIZ.length} · Correct ${correctCount}`
        )
      : tr(`已作答 0 / ${GROUP_TYPE_QUIZ.length} 題`, `Answered 0 / ${GROUP_TYPE_QUIZ.length}`);
  }

  container.innerHTML = '';
  GROUP_TYPE_QUIZ.forEach(item => {
    const pick = groupQuizAnswers.get(item.id) || '';
    const isCorrect = pick && pick === item.answer;
    const isWrong = pick && pick !== item.answer;
    const answerLabel = item.answer === 'explore'
      ? tr('探討性 ✓', 'Exploratory ✓')
      : tr('爭辯性 ○', 'Debate ○');

    const row = document.createElement('div');
    row.className = `quiz-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`;
    row.dataset.quizId = String(item.id);
    row.innerHTML = `
      <div class="quiz-row-main">
        <div class="quiz-q-text"><strong>${item.id}.</strong> ${escapeHtml(tr(item.question, item.questionEn))}</div>
        <div class="quiz-btn-group">
          <button
            type="button"
            class="btn btn-outline btn-sm quiz-choice-btn${pick === 'explore' ? (isCorrect ? ' is-selected-correct' : ' is-selected-wrong') : ''}"
            data-choice="explore"
            aria-pressed="${pick === 'explore' ? 'true' : 'false'}"
          >${escapeHtml(tr('✓ 探討性', '✓ Exploratory'))}</button>
          <button
            type="button"
            class="btn btn-outline btn-sm quiz-choice-btn${pick === 'debate' ? (isCorrect ? ' is-selected-correct' : ' is-selected-wrong') : ''}"
            data-choice="debate"
            aria-pressed="${pick === 'debate' ? 'true' : 'false'}"
          >${escapeHtml(tr('○ 爭辯性', '○ Debate'))}</button>
        </div>
      </div>
      ${pick ? `
        <div class="quiz-feedback">
          ${isCorrect
            ? `<strong class="fb-ok">${escapeHtml(tr('✓ 答對了！', '✓ Correct!'))}</strong>`
            : `<strong class="fb-no">${escapeHtml(tr(`✕ 再想想喔！參考答案：${answerLabel}。`, `✕ Try again! Answer: ${answerLabel}.`))}</strong>`}
          ${escapeHtml(tr(item.explain, item.explainEn))}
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
  const enMode = isEnglish();
  grid.innerHTML = '';

  GROUP_SAMPLE_TOPICS.forEach((tp, idx) => {
    const hintsList = enMode ? tp.hintsEn : tp.hints;
    const card = document.createElement('article');
    card.className = 'group-topic-card';
    card.innerHTML = `
      <div class="question-badges">
        <span class="badge badge-forest">${escapeHtml(tr(`參考題 ${idx + 1}`, `Prompt ${idx + 1}`))}</span>
        <span class="badge badge-amber">${escapeHtml(tr(tp.badge, tp.badgeEn))}</span>
      </div>
      <p class="group-topic-prompt">${escapeHtml(tp.lang === 'en' ? tp.prompt : tText(tp.prompt))}</p>
      <details class="group-topic-details">
        <summary>${escapeHtml(tr('💡 展開五步曲討論提示', '💡 Show 5-Step Hints'))}</summary>
        <ul>${hintsList.map(h => `<li>${escapeHtml(enMode ? h : tText(h))}</li>`).join('')}</ul>
      </details>
      <div class="group-topic-footer">
        <button type="button" class="btn btn-soft btn-sm btn-practice-group">${escapeHtml(tr('⏱️ 帶去實戰中心 5 分鐘模擬', '⏱️ Practise 5-min Mock'))}</button>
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
          framework: hintsList,
          tip: tr('記住黃金鐵三角分工與「互動和應」關鍵得分點！', 'Remember the 3 team roles and build on each other!')
        }
      });
    });

    grid.appendChild(card);
  });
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

  document.getElementById('btn-reset-group-quiz')?.addEventListener('click', () => {
    groupQuizAnswers.clear();
    renderGroupQuiz();
    showToast(tr('已重設辨題小測驗，再挑戰一次吧！', 'Quiz reset — try again!'));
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

  document.querySelectorAll('#qbank-rate-group .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextRate = Number(btn.dataset.rate);
      if (!Number.isFinite(nextRate)) return;
      qSpeechRate = nextRate;
      document.querySelectorAll('#qbank-rate-group .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      showToast(tr(`已切換示範朗讀語速：${btn.textContent.trim()}`, `Speech rate set to: ${btn.textContent.trim()}`));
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
  renderEtiquetteGrid();
  const modal = document.getElementById('etiquette-modal');
  if (modal && !modal.classList.contains('hidden')) {
    renderEtiquetteModalText();
  } else {
    updateSpeechButtonUI();
  }
  renderGroupBasics();
  renderGroupQuiz();
  renderGroupSampleTopics();
  renderQuestionBank();
}

export const skillsTab = {
  id: 'skills',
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



