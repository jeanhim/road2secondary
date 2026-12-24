/* ==========================================================================
   Tab 3 — Profile & Self-Introduction Hub (Agent 03)
   ========================================================================== */

import { getState, saveState } from '../core/store.js';
import { escapeHtml } from '../core/utils.js';
import { switchTab, showToast } from '../core/ui.js';
import { DEFAULT_INTRO_TEMPLATES } from '../core/fallback-data.js';
import { tr, tText } from '../core/i18n.js';

let activeIntroKey = 'zh1';

const INTRO_MODULES = [
  {
    key: 'basic',
    tag: '甲',
    tagEn: 'A',
    title: '基本資料',
    titleEn: 'Basic Info',
    desc: '稱呼問候（校長、各位老師）＋ 姓名與就讀小學。',
    descEn: 'Greeting (Principal & teachers) + your name and primary school.'
  },
  {
    key: 'learning',
    tag: '乙',
    tagEn: 'B',
    title: '學習與課外',
    titleEn: 'Learning & Activities',
    desc: '最喜愛的科目及原因 ＋ 多元才能（運動／視藝／音樂／STEAM）與背後得著。',
    descEn: 'Favourite subject & why + talents (sports/arts/music/STEAM) and takeaways.'
  },
  {
    key: 'traits',
    tag: '丙',
    tagEn: 'C',
    title: '個人特質',
    titleEn: 'Personal Traits',
    desc: '具體性格優點 ＋ 強弱項的自我反思與改善方法（展現抗逆力）。',
    descEn: 'Specific strengths + honest reflection on areas to improve and how you work on them.'
  },
  {
    key: 'goals',
    tag: '丁',
    tagEn: 'D',
    title: '抱負與期望',
    titleEn: 'Goals & Hopes',
    desc: '個人夢想目標 ＋ 對升讀該中學的期待與貢獻。',
    descEn: 'Personal dreams + what excites you about joining this secondary school.'
  }
];

function ensureCheckedModules(state) {
  if (!Array.isArray(state.selfIntro.checkedModules)) {
    state.selfIntro.checkedModules = [];
  }
  return state.selfIntro.checkedModules;
}

export function renderIntroModulesGuide() {
  const state = getState();
  const grid = document.getElementById('intro-modules-guide');
  const progressEl = document.getElementById('intro-modules-progress');
  if (!grid) return;

  const checkedList = ensureCheckedModules(state);
  const primarySchool = (state.settings?.primarySchool || '').trim();
  const checkedSet = new Set(checkedList);

  if (progressEl) {
    progressEl.textContent = tr(
      `已核對 ${checkedSet.size} / ${INTRO_MODULES.length} 大模塊`,
      `Checked ${checkedSet.size} / ${INTRO_MODULES.length} Modules`
    );
  }

  grid.innerHTML = '';
  INTRO_MODULES.forEach(mod => {
    const isChecked = checkedSet.has(mod.key);
    const descText = mod.key === 'basic' && primarySchool
      ? tr(
          `稱呼問候（校長、各位老師）＋ 姓名與就讀小學（${primarySchool}）。`,
          `Greeting (Principal & teachers) + your name and primary school (${primarySchool}).`
        )
      : tr(mod.desc, mod.descEn);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `intro-module-card${isChecked ? ' is-checked' : ''}`;
    btn.dataset.moduleKey = mod.key;
    btn.setAttribute('aria-pressed', isChecked ? 'true' : 'false');
    btn.innerHTML = `
      <div class="intro-module-top">
        <span class="intro-module-tag">${escapeHtml(tr(`${mod.tag}・${mod.title}`, `${mod.tagEn} · ${mod.titleEn}`))}</span>
        <span class="intro-module-check" aria-hidden="true">${isChecked ? '✓' : '○'}</span>
      </div>
      <p class="intro-module-desc">${escapeHtml(descText)}</p>
    `;

    btn.addEventListener('click', () => {
      const list = ensureCheckedModules(state);
      const idx = list.indexOf(mod.key);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(mod.key);
      }
      saveState();
      renderIntroModulesGuide();
    });

    grid.appendChild(btn);
  });
}

export function updateIntroMetrics() {
  const textarea = document.getElementById('intro-textarea');
  const countEl = document.getElementById('intro-count-value');
  const durationEl = document.getElementById('intro-duration-value');
  const paceEl = document.getElementById('intro-pace-badge');
  const hintEl = document.getElementById('intro-target-hint');
  if (!textarea) return;

  const text = textarea.value;
  const isEn = activeIntroKey.startsWith('en');
  const isTwoMin = activeIntroKey.endsWith('2');

  let count = 0;
  let seconds = 0;
  let minTarget = 0;
  let maxTarget = 0;

  if (isEn) {
    const words = text.trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g);
    count = words ? words.length : 0;
    seconds = Math.round((count / 120) * 60);
    minTarget = isTwoMin ? 200 : 100;
    maxTarget = isTwoMin ? 260 : 130;
    countEl.textContent = `${count} words`;
    hintEl.textContent = isTwoMin
      ? tr(
          `目標範圍：${minTarget}–${maxTarget} words（約 120 詞/分鐘）`,
          `Target: ${minTarget}–${maxTarget} words (~120 words/min)`
        )
      : tr(
          `建議約 100–120 words（容許 ${minTarget}–${maxTarget} words）`,
          `Aim for 100–120 words (${minTarget}–${maxTarget} ok)`
        );
  } else {
    const cjkChars = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
    count = cjkChars ? cjkChars.length : 0;
    seconds = Math.round((count / 200) * 60);
    minTarget = isTwoMin ? 360 : 180;
    maxTarget = isTwoMin ? 440 : 220;
    countEl.textContent = tr(`${count} 中文字`, `${count} Chinese chars`);
    hintEl.textContent = isTwoMin
      ? tr(
          `目標範圍：${minTarget}–${maxTarget} 中文字（約 200 字/分鐘）`,
          `Target: ${minTarget}–${maxTarget} Chinese chars (~200 chars/min)`
        )
      : tr(
          `建議約 180–200 字（容許 ${minTarget}–${maxTarget} 中文字）`,
          `Aim for 180–200 chars (${minTarget}–${maxTarget} ok)`
        );
  }

  if (seconds >= 60) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    durationEl.textContent = s === 0
      ? tr(`約 ${m} 分鐘`, `~${m} min`)
      : tr(`約 ${m} 分 ${s} 秒`, `~${m}m ${s}s`);
  } else {
    durationEl.textContent = tr(`約 ${seconds} 秒`, `~${seconds}s`);
  }

  paceEl.className = 'pace-badge';
  if (count < minTarget) {
    paceEl.classList.add('pace-short');
    paceEl.textContent = tr('篇幅偏短，可加多一個生活例子', 'A bit short — add one more real-life example');
  } else if (count > maxTarget) {
    paceEl.classList.add('pace-long');
    paceEl.textContent = tr('篇幅略長，試試精簡句子免超時', 'Slightly long — trim sentences to stay on time');
  } else {
    paceEl.classList.add('pace-ideal');
    paceEl.textContent = tr('長度剛剛好 ✨', 'Just right ✨');
  }
}

export function renderIntroEditor() {
  const state = getState();
  const textarea = document.getElementById('intro-textarea');
  if (textarea) {
    textarea.value = state.selfIntro[activeIntroKey] || '';
    updateIntroMetrics();
  }
}

export function renderHighlights() {
  const state = getState();
  const container = document.getElementById('highlights-list');
  if (!container) return;
  container.innerHTML = '';

  state.selfIntro.highlights.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'highlight-card';
    card.innerHTML = `
      <span class="highlight-num">${escapeHtml(tr(`亮點 ${index + 1}`, `Highlight ${index + 1}`))}</span>
      <label class="field">
        <span class="field-label">${escapeHtml(tr('課外活動 / 獎項 / 服務崗位', 'Activity / Award / Service Role'))}</span>
        <input type="text" class="input hl-title" value="${escapeHtml(tText(item.title))}">
      </label>
      <label class="field">
        <span class="field-label">${escapeHtml(tr('我的經歷與收穫', 'My Experience & Growth'))}</span>
        <textarea class="textarea hl-detail" rows="3">${escapeHtml(tText(item.detail))}</textarea>
      </label>
      <label class="field">
        <span class="field-label">${escapeHtml(tr('考官可能會追問的問題', 'Likely Follow-Up Question'))}</span>
        <input type="text" class="input hl-followup" value="${escapeHtml(tText(item.followup))}">
      </label>
      <label class="field">
        <span class="field-label">${escapeHtml(tr('我的應對重點', 'My Answer Plan'))}</span>
        <textarea class="textarea hl-answer" rows="2">${escapeHtml(tText(item.answerPlan))}</textarea>
      </label>
    `;

    const syncHighlight = () => {
      state.selfIntro.highlights[index] = {
        title: card.querySelector('.hl-title').value,
        detail: card.querySelector('.hl-detail').value,
        followup: card.querySelector('.hl-followup').value,
        answerPlan: card.querySelector('.hl-answer').value
      };
      saveState();
    };

    card.querySelectorAll('input, textarea').forEach(el => {
      el.addEventListener('input', syncHighlight);
    });

    container.appendChild(card);
  });
}

export function setupProfileHub() {
  document.querySelectorAll('#intro-version-tabs .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeIntroKey = btn.dataset.intro;
      document.querySelectorAll('#intro-version-tabs .pill-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderIntroEditor();
    });
  });

  const textarea = document.getElementById('intro-textarea');
  const autosaveEl = document.getElementById('intro-autosave-status');
  textarea?.addEventListener('input', () => {
    const state = getState();
    state.selfIntro[activeIntroKey] = textarea.value;
    updateIntroMetrics();
    saveState();
    if (autosaveEl) {
      autosaveEl.textContent = tr('✓ 已自動儲存', '✓ Auto-saved');
    }
  });

  document.getElementById('btn-reset-intro-template')?.addEventListener('click', () => {
    if (!confirm(tr('確定要將目前分頁的講稿還原為參考範本嗎？', 'Restore the current draft back to the sample template?'))) return;
    const state = getState();
    state.selfIntro[activeIntroKey] = DEFAULT_INTRO_TEMPLATES[activeIntroKey];
    saveState();
    renderIntroEditor();
    showToast(tr('已還原參考範本！', 'Sample template restored!'));
  });

  document.getElementById('btn-practice-intro-timer')?.addEventListener('click', () => {
    const targetSec = activeIntroKey.endsWith('2') ? 120 : 60;
    switchTab('practice', { timerSeconds: targetSec });
    showToast(tr(
      `已為你設定好 ${targetSec === 120 ? '2 分鐘' : '1 分鐘'}倒數計時！`,
      `${targetSec === 120 ? '2-minute' : '1-minute'} countdown timer is ready!`
    ));
  });
}

export const profileTab = {
  id: 'profile',
  init: setupProfileHub,
  render() {
    renderIntroModulesGuide();
    renderIntroEditor();
    renderHighlights();
  }
};
