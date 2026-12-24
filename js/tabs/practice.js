/* ==========================================================================
   Tab 6 — Practice Simulator (Randomizer, Timer, Web Audio, Recorder) (Agent 06)
   ========================================================================== */

import { getState, getSeedData, saveState } from '../core/store.js';
import { escapeHtml, formatSecondsMMSS, getDateOffsetISO } from '../core/utils.js';
import { showToast } from '../core/ui.js';
import { emit } from '../core/events.js';
import { tr, tText, tEnum } from '../core/i18n.js';

let lastRandomZhId = null;
let lastRandomEnId = null;
let lastRandomZh = null;
let lastRandomEn = null;

// Timer variables
let timerTotalSec = 30;
let timerRemainingSec = 30;
let timerRunning = false;
let timerEndEpoch = null;
let timerIntervalId = null;
let audioCtx = null;

// Recorder variables
let mediaRecorder = null;
let activeStream = null;
let recChunks = [];
let recIntervalId = null;
let recStartEpoch = 0;
let sessionRecordings = [];

function pickRandomFromList(list, lastId) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];
  const pool = list.filter(item => item.id !== lastId);
  return pool[Math.floor(Math.random() * pool.length)];
}

function applyQuestionToFlipCard(lang, q, { resetFlip = true } = {}) {
  if (!q || !q.question) return;
  const isEn = lang === 'en';
  const card = document.getElementById(isEn ? 'flip-card-en' : 'flip-card-zh');
  const catEl = document.getElementById(isEn ? 'random-en-cat' : 'random-zh-cat');
  const qEl = document.getElementById(isEn ? 'random-en-q' : 'random-zh-q');
  const fwEl = document.getElementById(isEn ? 'random-en-framework' : 'random-zh-framework');
  const tipEl = document.getElementById(isEn ? 'random-en-tip' : 'random-zh-tip');

  if (q.id) {
    if (isEn) {
      lastRandomEnId = q.id;
      lastRandomEn = q;
    } else {
      lastRandomZhId = q.id;
      lastRandomZh = q;
    }
  }

  if (resetFlip) card?.classList.remove('is-flipped');
  if (catEl) catEl.textContent = q.category ? tEnum('questionCategory', q.category) : (isEn ? 'General' : tr('綜合', 'General'));
  if (qEl) qEl.textContent = isEn ? q.question : tText(q.question);
  if (fwEl) {
    fwEl.innerHTML = (Array.isArray(q.framework) ? q.framework : [])
      .map(f => `<li>${escapeHtml(isEn ? f : tText(f))}</li>`)
      .join('');
  }
  if (tipEl) tipEl.textContent = q.tip ? `🌟 ${isEn ? q.tip : tText(q.tip)}` : '';
}

export function drawRandomQuestions() {
  const seedData = getSeedData();
  const all = seedData.questions.questions || [];
  const zhList = all.filter(q => q.lang === 'zh');
  const enList = all.filter(q => q.lang === 'en');

  const zh = pickRandomFromList(zhList, lastRandomZhId);
  const en = pickRandomFromList(enList, lastRandomEnId);

  const zhCard = document.getElementById('flip-card-zh');
  const enCard = document.getElementById('flip-card-en');
  const wasFlipped = (zhCard?.classList.contains('is-flipped')) || (enCard?.classList.contains('is-flipped'));

  zhCard?.classList.remove('is-flipped');
  enCard?.classList.remove('is-flipped');

  const applyContent = () => {
    if (zh) applyQuestionToFlipCard('zh', zh);
    if (en) applyQuestionToFlipCard('en', en);
  };

  if (wasFlipped) {
    setTimeout(applyContent, 240);
  } else {
    applyContent();
  }
}

// Web Audio gentle chime
function ensureAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playGentleChime() {
  if (!document.getElementById('chk-timer-sound')?.checked) return;
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 soft major triad chime
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + idx * 0.16;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  } catch (err) {
    console.warn('Web Audio chime unavailable:', err);
  }
}

export function updateTimerUI() {
  const digitsEl = document.getElementById('timer-display');
  const barEl = document.getElementById('timer-progress-bar');
  const statusEl = document.getElementById('timer-status-text');
  const startBtn = document.getElementById('btn-timer-start');
  if (!digitsEl) return;

  digitsEl.textContent = formatSecondsMMSS(timerRemainingSec);
  digitsEl.classList.toggle('timer-warning', timerRemainingSec > 0 && timerRemainingSec <= 10);

  const pct = timerTotalSec > 0 ? Math.max(0, Math.min(100, (timerRemainingSec / timerTotalSec) * 100)) : 0;
  barEl.style.width = `${pct}%`;

  if (timerRunning) {
    startBtn.textContent = tr('⏸ 暫停計時', '⏸ Pause');
    statusEl.textContent = timerRemainingSec <= 10
      ? tr('⏳ 最後 10 秒，準備簡潔收尾！', '⏳ Final 10 seconds — wrap up cleanly!')
      : tr('計時進行中，保持自然從容節奏...', 'Timer running — keep a calm, natural pace...');
  } else {
    startBtn.textContent = timerRemainingSec === 0
      ? tr('▶ 重新開始', '▶ Restart')
      : (timerRemainingSec < timerTotalSec ? tr('▶ 繼續計時', '▶ Resume') : tr('▶ 開始計時', '▶ Start Timer'));
    if (timerRemainingSec === 0) {
      statusEl.textContent = tr('🔔 時間到！做得非常好！', '🔔 Time is up! Great job!');
    } else if (timerRemainingSec < timerTotalSec) {
      statusEl.textContent = tr('已暫停', 'Paused');
    } else {
      statusEl.textContent = tr('準備好就按開始計時', 'Press Start when ready');
    }
  }
}

function stopTimerInterval() {
  if (timerIntervalId) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
  }
  timerRunning = false;
}

export function setTimerDuration(seconds) {
  stopTimerInterval();
  timerTotalSec = seconds;
  timerRemainingSec = seconds;
  document.querySelectorAll('#timer-mode-group .pill-btn').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.seconds) === seconds);
  });
  updateTimerUI();
}

function toggleTimer() {
  ensureAudioContext();
  if (timerRunning) {
    timerRemainingSec = Math.max(0, Math.ceil((timerEndEpoch - Date.now()) / 1000));
    stopTimerInterval();
    updateTimerUI();
    return;
  }

  if (timerRemainingSec <= 0) {
    timerRemainingSec = timerTotalSec;
  }
  timerRunning = true;
  timerEndEpoch = Date.now() + timerRemainingSec * 1000;
  updateTimerUI();

  timerIntervalId = setInterval(() => {
    const left = Math.ceil((timerEndEpoch - Date.now()) / 1000);
    if (left <= 0) {
      timerRemainingSec = 0;
      stopTimerInterval();
      updateTimerUI();
      playGentleChime();
    } else {
      timerRemainingSec = left;
      updateTimerUI();
    }
  }, 200);
}

// Voice Recorder via MediaRecorder API
function detectRecorderFormat() {
  if (typeof MediaRecorder === 'undefined') return { mimeType: '', ext: 'webm' };
  const candidates = [
    { mimeType: 'audio/webm;codecs=opus', ext: 'webm' },
    { mimeType: 'audio/webm', ext: 'webm' },
    { mimeType: 'audio/mp4', ext: 'm4a' },
    { mimeType: 'audio/ogg;codecs=opus', ext: 'ogg' }
  ];
  for (const c of candidates) {
    if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: '', ext: 'webm' };
}

function renderRecordings() {
  const listEl = document.getElementById('recordings-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  sessionRecordings.forEach((rec, index) => {
    const item = document.createElement('div');
    item.className = 'recording-item';
    item.innerHTML = `
      <div class="recording-item-top">
        <span>${escapeHtml(tr(`🎧 練習錄音 #${sessionRecordings.length - index}（${rec.durationStr}）`, `🎧 Recording #${sessionRecordings.length - index} (${rec.durationStr})`))}</span>
        <div class="form-actions">
          <a href="${rec.url}" download="${escapeHtml(rec.filename)}" class="btn btn-outline btn-sm">${escapeHtml(tr('⬇️ 下載', '⬇️ Download'))}</a>
          <button type="button" class="btn btn-danger-ghost btn-sm" aria-label="${escapeHtml(tr('刪除錄音', 'Delete recording'))}">✕</button>
        </div>
      </div>
      <audio controls src="${rec.url}"></audio>
    `;

    item.querySelector('.btn-danger-ghost').addEventListener('click', () => {
      URL.revokeObjectURL(rec.url);
      sessionRecordings.splice(index, 1);
      renderRecordings();
    });

    listEl.appendChild(item);
  });
}

async function toggleRecording() {
  const btn = document.getElementById('btn-record-toggle');
  const badge = document.getElementById('rec-status-badge');
  const statusText = document.getElementById('rec-status-text');
  const recDurEl = document.getElementById('rec-duration');
  const noteEl = document.getElementById('rec-compatibility-note');

  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
    noteEl.textContent = tr(
      '⚠️ 目前瀏覽環境不支援網頁錄音（請確認使用 HTTPS 或 localhost 並允許麥克風權限）。',
      '⚠️ Web audio recording is not supported here (use HTTPS or localhost with mic permission).'
    );
    showToast(tr('無法啟動錄音，請檢查瀏覽器安全環境與權限', 'Cannot start recording — check browser HTTPS & mic permissions.'));
    return;
  }

  try {
    activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const format = detectRecorderFormat();
    const options = format.mimeType ? { mimeType: format.mimeType } : undefined;
    mediaRecorder = options ? new MediaRecorder(activeStream, options) : new MediaRecorder(activeStream);
    recChunks = [];

    mediaRecorder.ondataavailable = e => {
      if (e.data && e.data.size > 0) {
        recChunks.push(e.data);
      }
    };

    mediaRecorder.onstop = () => {
      if (recIntervalId) {
        clearInterval(recIntervalId);
        recIntervalId = null;
      }
      const elapsedSec = Math.max(1, Math.round((Date.now() - recStartEpoch) / 1000));
      const blobType = mediaRecorder.mimeType || format.mimeType || 'audio/webm';
      const blob = new Blob(recChunks, { type: blobType });
      const url = URL.createObjectURL(blob);
      const nowStr = new Date().toISOString().slice(11, 19).replace(/:/g, '');

      sessionRecordings.unshift({
        url,
        filename: `road2secondary-practice-${nowStr}.${format.ext}`,
        durationStr: formatSecondsMMSS(elapsedSec)
      });

      if (activeStream) {
        activeStream.getTracks().forEach(t => t.stop());
        activeStream = null;
      }

      btn.textContent = tr('🎙️ 開始錄音', '🎙️ Start Recording');
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-accent');
      badge.classList.remove('recording');
      statusText.textContent = tr('已完成錄音', 'Recording saved');
      recDurEl.textContent = '00:00';
      renderRecordings();
      showToast(tr('🎧 錄音完成，現在可以按播放鍵重聽啦！', '🎧 Recording complete — press Play to review!'));
    };

    mediaRecorder.start();
    recStartEpoch = Date.now();
    btn.textContent = tr('⏹️ 停止錄音', '⏹️ Stop Recording');
    btn.classList.remove('btn-accent');
    btn.classList.add('btn-primary');
    badge.classList.add('recording');
    statusText.textContent = tr('錄音中...', 'Recording...');

    recIntervalId = setInterval(() => {
      const sec = Math.floor((Date.now() - recStartEpoch) / 1000);
      recDurEl.textContent = formatSecondsMMSS(sec);
    }, 250);
  } catch (err) {
    console.warn('Microphone access error:', err);
    noteEl.textContent = tr(
      '⚠️ 未能存取麥克風：請於瀏覽器網址列允許麥克風權限後再試。',
      '⚠️ Could not access microphone — please allow mic permission in your browser.'
    );
    showToast(tr('請先允許瀏覽器存取麥克風權限', 'Please allow microphone access first.'));
  }
}

export function setupPracticeCenter() {
  drawRandomQuestions();

  document.getElementById('btn-draw-random')?.addEventListener('click', drawRandomQuestions);

  ['flip-card-zh', 'flip-card-en'].forEach(id => {
    const card = document.getElementById(id);
    if (!card) return;
    card.addEventListener('click', () => card.classList.toggle('is-flipped'));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('is-flipped');
      }
    });
  });

  document.querySelectorAll('#timer-mode-group .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => setTimerDuration(Number(btn.dataset.seconds)));
  });
  document.getElementById('btn-timer-start')?.addEventListener('click', toggleTimer);
  document.getElementById('btn-timer-reset')?.addEventListener('click', () => setTimerDuration(timerTotalSec));
  updateTimerUI();

  document.getElementById('btn-record-toggle')?.addEventListener('click', toggleRecording);

  document.getElementById('btn-log-practice-win')?.addEventListener('click', () => {
    const state = getState();
    state.achievements.unshift({
      id: `ach-${Date.now()}`,
      date: getDateOffsetISO(0),
      tag: '克服緊張完成練習',
      stars: '⭐⭐⭐',
      note: '剛在實戰練習中心完成了中英文抽題與模擬計時練習！'
    });
    saveState();
    emit('achievements:changed');
    showToast(tr('🌟 已把這次練習貼到「成就牆」啦！', '🌟 Practice logged to your Win Wall!'));
  });
}

function renderPracticeView() {
  updateTimerUI();
  renderRecordings();
  if (lastRandomZh) applyQuestionToFlipCard('zh', lastRandomZh, { resetFlip: false });
  if (lastRandomEn) applyQuestionToFlipCard('en', lastRandomEn, { resetFlip: false });
  const statusText = document.getElementById('rec-status-text');
  if (statusText && (!mediaRecorder || mediaRecorder.state !== 'recording')) {
    statusText.textContent = sessionRecordings.length
      ? tr('已完成錄音', 'Recording saved')
      : tr('待命中', 'Standby');
  }
}

export const practiceTab = {
  id: 'practice',
  init: setupPracticeCenter,
  render: renderPracticeView,
  onActivate(params) {
    if (params && typeof params.timerSeconds === 'number') {
      setTimerDuration(params.timerSeconds);
    }
    if (params && params.focusQuestion && params.focusQuestion.question) {
      const fq = params.focusQuestion;
      const lang = fq.lang === 'en' ? 'en' : 'zh';
      applyQuestionToFlipCard(lang, fq);
      if (typeof params.practiceToast === 'string' && params.practiceToast.trim()) {
        showToast(tText(params.practiceToast.trim()));
      } else if (params.timerSeconds === 300) {
        showToast(tr('🎯 已載入小組討論題目與 5 分鐘模擬計時，準備好就開始！', '🎯 Loaded group prompt with 5-minute timer — ready when you are!'));
      } else {
        showToast(lang === 'en'
          ? tr('🎯 已載入今日英文教師提問與 1 分鐘計時，開始練習吧！', '🎯 Loaded English teacher prompt with 1-minute timer!')
          : tr('🎯 已載入今日中文教師提問與 1 分鐘計時，開始練習吧！', '🎯 Loaded Chinese teacher prompt with 1-minute timer!'));
      }
    }
  }
};
