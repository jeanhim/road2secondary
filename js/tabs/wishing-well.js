/* ==========================================================================
   Tab 8 — Wishing Pool (升中許願池: Prayers to God & Admin Info Requests)
   ========================================================================== */

import { getState, saveState } from '../core/store.js';
import { escapeHtml, fetchJsonSafe, getDateOffsetISO, safeHttpUrl } from '../core/utils.js';
import { showToast } from '../core/ui.js';

const DEFAULT_CONFIG = {
  adminEmail: 'nch@stmatthew.edu.hk',
  formFallbackUrl: 'https://forms.gle/WwpbN6cgs5Xq4mf86',
  formResponseUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfNbAOa5AKOvXnzFfPR6z2SzBWwQe4AWLs7saWvs7xzhWmDHQ/formResponse',
  formPrefillUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfNbAOa5AKOvXnzFfPR6z2SzBWwQe4AWLs7saWvs7xzhWmDHQ/viewform?usp=pp_url',
  fields: {
    infoTopic: 'entry.416520573',
    content: 'entry.14056457',
    author: 'entry.2070028663',
    createdAt: 'entry.920057809'
  }
};

const VERSES = [
  { text: '你們祈求，就給你們；尋找，就尋見；叩門，就給你們開門。', ref: '馬太福音 7:7' },
  { text: '應當一無掛慮，只要凡事藉著禱告、祈求，和感謝，將你們所要的告訴神。神所賜、出人意外的平安必在基督耶穌裡保守你們的心懷意念。', ref: '腓立比書 4:6–7' },
  { text: '你當剛強壯膽！不要懼怕，也不要驚惶；因為你無論往哪裡去，耶和華你的神必與你同在。', ref: '約書亞記 1:9' },
  { text: '人心籌算自己的道路；惟耶和華指引他的腳步。', ref: '箴言 16:9' },
  { text: '你出你入，耶和華要保護你，從今時直到永遠。', ref: '詩篇 121:8' }
];

const PRAYER_TEMPLATES = [
  {
    label: '🙏 求平安與自信',
    text: '天父，祈求祢在我準備升中面試的日子賜我平靜的心與自信，讓我放鬆微笑、真誠發揮所長！阿們。'
  },
  {
    label: '🏫 期盼升上心儀中學',
    text: '天父，我把升中選校交託在祢手裡，期盼可以升上心儀的中學，在那裡遇見好老師與好朋友，快樂成長！阿們。'
  },
  {
    label: '🗣️ 英文對答更流暢',
    text: '天父，求祢賜我智慧與勇氣，讓我在英文面試和小組討論時能夠清楚表達想法、不怕講錯，愈講愈自然！阿們。'
  },
  {
    label: '💛 感恩家人師長',
    text: '天父，感謝爸爸媽媽和聖馬太小學老師一直用心陪伴與鼓勵我。無論派位結果如何，我都相信祢會為我安排最好的道路！阿們。'
  }
];

const ADMIN_TEMPLATES = [
  {
    label: '🏫 新增中學資訊',
    topic: '新增目標中學資料',
    text: '希望管理員可以加入更多九龍區／港島區目標中學的面試形式、校風及常見問題參考。'
  },
  {
    label: '🎯 補充中英面試題',
    topic: '補充面試題庫／答題示範',
    text: '希望管理員可以補充更多處境解難題及中英文雙語答題示範，方便我們在家跟讀練習！'
  },
  {
    label: '✨ 建議網站新功能',
    topic: '網站新功能許願',
    text: '希望網站可以加入更多互動小工具，例如升中派位問答懶人包或面試前 7 日溫習清單。'
  }
];

let wishConfig = structuredClone(DEFAULT_CONFIG);
const submittingWishIds = new Set();

let activeCategory = 'prayer_school';
let activeFilter = 'all';
let searchKeyword = '';
let sortMode = 'newest';
let verseIndex = 0;
let splashTimerId = null;
let pulsingWishId = null;

function sanitizeConfig(raw) {
  const next = structuredClone(DEFAULT_CONFIG);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return next;

  if (typeof raw.adminEmail === 'string' && raw.adminEmail.trim()) {
    next.adminEmail = raw.adminEmail.trim();
  }
  if (typeof raw.formFallbackUrl === 'string') {
    next.formFallbackUrl = raw.formFallbackUrl.trim();
  }
  if (typeof raw.formResponseUrl === 'string') {
    next.formResponseUrl = raw.formResponseUrl.trim();
  }
  if (typeof raw.formPrefillUrl === 'string') {
    next.formPrefillUrl = raw.formPrefillUrl.trim();
  }
  if (raw.fields && typeof raw.fields === 'object' && !Array.isArray(raw.fields)) {
    ['infoTopic', 'content', 'author', 'createdAt'].forEach(key => {
      if (typeof raw.fields[key] === 'string') {
        next.fields[key] = raw.fields[key].trim();
      }
    });
  }
  return next;
}

async function load() {
  try {
    const raw = await fetchJsonSafe('./data/wishing-well-config.json');
    wishConfig = sanitizeConfig(raw);
  } catch (err) {
    console.info('Wishing pool config unavailable, using built-in defaults.', err);
    wishConfig = structuredClone(DEFAULT_CONFIG);
  }
}

function ensureWishingWellState() {
  const state = getState();
  if (!state) return { wishes: [] };
  if (!state.wishingWell || typeof state.wishingWell !== 'object') {
    state.wishingWell = { wishes: [] };
  }
  if (!Array.isArray(state.wishingWell.wishes)) {
    state.wishingWell.wishes = [];
  }
  return state.wishingWell;
}

function getWishes() {
  return ensureWishingWellState().wishes;
}

function generateWishId() {
  return `wish-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function buildAdminShareText(wish) {
  const topic = wish.infoTopic || '其他升中資訊';
  const author = wish.author || '匿名同學';
  const date = wish.createdAt || getDateOffsetISO(0);
  const statusText = wish.status === 'fulfilled' ? '已加入網站資訊' : '等待管理員查看';
  return [
    '【road2secondary 升中資訊許願】',
    `分類：${topic}`,
    `署名：${author}`,
    `日期：${date}`,
    `狀態：${statusText}`,
    `內容：${wish.content}`
  ].join('\n');
}

function isGoogleFormDirectReady() {
  const responseUrl = safeHttpUrl(wishConfig.formResponseUrl);
  if (!responseUrl) return false;
  if (!responseUrl.includes('docs.google.com/forms/') || !responseUrl.includes('formResponse')) {
    return false;
  }
  return /^entry\.\d+$/.test(String(wishConfig.fields?.content || '').trim());
}

function buildMailtoUrl(wish) {
  const email = String(wishConfig.adminEmail || '').trim();
  if (!email || !email.includes('@') || /\s/.test(email)) return '';
  const topic = wish.infoTopic || '升中資訊許願';
  const snippet = wish.content.replace(/\s+/g, ' ').slice(0, 32);
  const subject = `[road2secondary 許願池] ${topic}：${snippet}`;
  const body = buildAdminShareText(wish);
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildFallbackFormUrl(wish) {
  const prefillBase = safeHttpUrl(wishConfig.formPrefillUrl);
  if (prefillBase) {
    try {
      const url = new URL(prefillBase);
      const map = {
        infoTopic: wish.infoTopic || '其他升中資訊',
        content: wish.content || '',
        author: wish.author || '匿名同學',
        createdAt: wish.createdAt || getDateOffsetISO(0)
      };
      Object.entries(map).forEach(([key, value]) => {
        const entryId = String(wishConfig.fields?.[key] || '').trim();
        if (/^entry\.\d+$/.test(entryId)) {
          url.searchParams.set(entryId, value);
        }
      });
      return safeHttpUrl(url.toString());
    } catch {
      return prefillBase;
    }
  }
  return safeHttpUrl(wishConfig.formFallbackUrl);
}

async function copyTextSafe(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function renderTemplates() {
  const prayerWrap = document.getElementById('wish-prayer-templates');
  if (prayerWrap) {
    prayerWrap.innerHTML = PRAYER_TEMPLATES.map((tpl, idx) => (
      `<button type="button" class="wish-tpl-chip is-prayer" data-tpl-cat="prayer_school" data-tpl-idx="${idx}">${escapeHtml(tpl.label)}</button>`
    )).join('');
  }

  const adminWrap = document.getElementById('wish-admin-templates');
  if (adminWrap) {
    adminWrap.innerHTML = ADMIN_TEMPLATES.map((tpl, idx) => (
      `<button type="button" class="wish-tpl-chip is-admin" data-tpl-cat="admin_info" data-tpl-idx="${idx}">${escapeHtml(tpl.label)}</button>`
    )).join('');
  }
}

function renderVerse() {
  const verse = VERSES[verseIndex % VERSES.length];
  const textEl = document.getElementById('wish-verse-text');
  const refEl = document.getElementById('wish-verse-ref');
  if (textEl) textEl.textContent = verse.text;
  if (refEl) refEl.textContent = `—— ${verse.ref}`;
}

function populateSchoolSelect() {
  const select = document.getElementById('wish-school-select');
  if (!select) return;
  const previous = select.value || '__none__';
  const schools = Array.isArray(getState()?.schools) ? getState().schools : [];

  const options = [
    '<option value="__none__">交託天父安排（不指定特定中學）</option>'
  ];

  const seenNames = new Set();
  schools.forEach(s => {
    const name = String(s?.name || '').trim();
    if (!name || seenNames.has(name)) return;
    seenNames.add(name);
    const district = String(s?.district || '').trim();
    const label = district ? `${name}（${district}）` : name;
    options.push(`<option value="${escapeHtml(name)}">${escapeHtml(label)}</option>`);
  });

  options.push('<option value="__custom__">✍️ 自行輸入其他中學…</option>');
  select.innerHTML = options.join('');

  const exists = Array.from(select.options).some(opt => opt.value === previous);
  select.value = exists ? previous : '__none__';
  syncCustomSchoolVisibility();
}

function syncCustomSchoolVisibility() {
  const select = document.getElementById('wish-school-select');
  const customWrap = document.getElementById('wish-school-custom-wrap');
  if (!select || !customWrap) return;
  customWrap.classList.toggle('hidden', select.value !== '__custom__');
}

function syncAuthorPlaceholder() {
  const authorInput = document.getElementById('wish-author');
  if (!authorInput) return;
  const childName = String(getState()?.settings?.childName || '').trim();
  authorInput.placeholder = childName
    ? `留空預設署名：${childName}`
    : '可留空或填寫暱稱，例如：小六同學 / Chloe';
}

function updateCharCounter() {
  const textarea = document.getElementById('wish-content');
  const counter = document.getElementById('wish-char-count');
  if (!textarea || !counter) return;
  counter.textContent = `${textarea.value.length} / 300`;
}

function syncCategoryUI() {
  const isPrayer = activeCategory === 'prayer_school';
  const prayerBtn = document.getElementById('wish-cat-prayer');
  const adminBtn = document.getElementById('wish-cat-admin');
  const prayerFields = document.getElementById('wish-prayer-fields');
  const adminFields = document.getElementById('wish-admin-fields');
  const contentLabel = document.getElementById('wish-content-label');
  const textarea = document.getElementById('wish-content');
  const submitHint = document.getElementById('wish-submit-hint');
  const submitBtn = document.getElementById('btn-submit-wish');

  if (prayerBtn) {
    prayerBtn.classList.toggle('active', isPrayer);
    prayerBtn.setAttribute('aria-checked', isPrayer ? 'true' : 'false');
  }
  if (adminBtn) {
    adminBtn.classList.toggle('active', !isPrayer);
    adminBtn.setAttribute('aria-checked', !isPrayer ? 'true' : 'false');
  }
  if (prayerFields) prayerFields.classList.toggle('hidden', !isPrayer);
  if (adminFields) adminFields.classList.toggle('hidden', isPrayer);

  if (contentLabel) {
    contentLabel.textContent = isPrayer ? '禱告內容 *' : '想加入的升中資訊內容 *';
  }
  if (textarea) {
    textarea.placeholder = isPrayer
      ? '寫下你想向天父祈求的心意，例如希望面試平安順利、升上最適合的中學...'
      : '寫下你希望網站管理員加入的升中資訊，例如某間中學的介紹、題庫類型或小工具...';
  }
  if (submitHint) {
    submitHint.textContent = isPrayer
      ? '溫馨提示：每一份真誠的禱告都值得被記下與珍惜。'
      : '提示：投下後可按卡片上的「📮 提交許願單」直傳至管理員 Google 表單，或用「✉️ 電郵」／「📋 複製」轉交。';
  }
  if (submitBtn) {
    submitBtn.textContent = isPrayer ? '✨ 誠心投入許願池' : '📮 投下資訊許願卡';
  }
}

function updateStats() {
  const wishes = getWishes();
  const prayerCount = wishes.filter(w => w.category === 'prayer_school').length;
  const adminCount = wishes.filter(w => w.category === 'admin_info').length;
  const amenTotal = wishes.reduce((sum, w) => sum + (Number(w.amenCount) || 0), 0);
  const fulfilledCount = wishes.filter(w => w.status === 'fulfilled').length;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };
  setText('wish-stat-total', wishes.length);
  setText('wish-stat-prayer', prayerCount);
  setText('wish-stat-admin', adminCount);
  setText('wish-stat-amen', amenTotal);
  setText('wish-stat-fulfilled', fulfilledCount);
}

function triggerWishSplash(category) {
  const stage = document.getElementById('wish-ripple-stage');
  if (!stage) return;

  if (splashTimerId) {
    clearTimeout(splashTimerId);
    splashTimerId = null;
  }
  stage.innerHTML = '';

  const isPrayer = category === 'prayer_school';
  const palette = isPrayer
    ? ['#F59E0B', '#FDE68A', '#4A86F0', '#93C5FD']
    : ['#16A37F', '#6EE7B7', '#4A86F0', '#1D3B8B'];

  for (let i = 0; i < 3; i += 1) {
    const ring = document.createElement('span');
    ring.className = `wish-ripple-ring ${isPrayer ? 'is-prayer' : 'is-admin'}`;
    ring.style.animationDelay = `${i * 180}ms`;
    stage.appendChild(ring);
  }

  for (let i = 0; i < 14; i += 1) {
    const spark = document.createElement('span');
    spark.className = 'wish-sparkle';
    spark.style.left = `${14 + Math.random() * 72}%`;
    spark.style.bottom = `${10 + Math.random() * 28}%`;
    spark.style.background = palette[i % palette.length];
    spark.style.animationDelay = `${Math.random() * 220}ms`;
    spark.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 60}px`);
    stage.appendChild(spark);
  }

  splashTimerId = setTimeout(() => {
    if (stage) stage.innerHTML = '';
    splashTimerId = null;
  }, 1500);
}

function getFilteredSortedWishes() {
  const wishes = getWishes();
  const kw = searchKeyword.trim().toLowerCase();

  const filtered = wishes.filter(wish => {
    if (activeFilter === 'prayer_school' && wish.category !== 'prayer_school') return false;
    if (activeFilter === 'admin_info' && wish.category !== 'admin_info') return false;
    if (activeFilter === 'fulfilled' && wish.status !== 'fulfilled') return false;

    if (kw) {
      const haystack = [
        wish.author,
        wish.targetSchool,
        wish.infoTopic,
        wish.content
      ].join(' ').toLowerCase();
      if (!haystack.includes(kw)) return false;
    }
    return true;
  });

  if (sortMode === 'popular') {
    return [...filtered].sort((a, b) => (Number(b.amenCount) || 0) - (Number(a.amenCount) || 0));
  }
  return filtered;
}

function renderFilterPills() {
  document.querySelectorAll('#wish-filter-group [data-wish-filter]').forEach(btn => {
    const match = btn.dataset.wishFilter === activeFilter;
    btn.classList.toggle('active', match);
    btn.setAttribute('aria-selected', match ? 'true' : 'false');
  });
}

function renderWishesGrid() {
  const grid = document.getElementById('wishes-grid');
  const countBadge = document.getElementById('wish-wall-count');
  if (!grid) return;

  const allWishes = getWishes();
  const list = getFilteredSortedWishes();

  if (countBadge) {
    countBadge.textContent = `顯示 ${list.length} / ${allWishes.length} 個願望`;
  }

  if (list.length === 0) {
    const emptyMsg = allWishes.length === 0
      ? '許願池暫時清澈安靜，快到上方投下你的第一個願望吧！'
      : '找不到符合目前篩選條件的願望，試試切換分類或清除搜尋關鍵字。';
    grid.innerHTML = `
      <div class="wish-empty-state">
        <div class="wish-empty-icon" aria-hidden="true">💧</div>
        <p>${escapeHtml(emptyMsg)}</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(wish => {
    const isPrayer = wish.category === 'prayer_school';
    const isFulfilled = wish.status === 'fulfilled';
    const cardClasses = [
      'wish-card',
      isPrayer ? 'is-prayer' : 'is-admin',
      isFulfilled ? 'is-fulfilled' : '',
      pulsingWishId === wish.id ? 'is-pulsing' : ''
    ].filter(Boolean).join(' ');

    const catBadge = isPrayer
      ? '<span class="badge wish-badge-prayer">🙏 向天父祈禱</span>'
      : '<span class="badge wish-badge-admin">📮 向管理員許願</span>';

    const statusBadge = isFulfilled
      ? `<span class="badge badge-mint">${isPrayer ? '🎉 感恩已應允' : '✅ 已加入網站資訊'}</span>`
      : `<span class="badge wish-badge-open">${isPrayer ? '🕊️ 祈禱交託中' : '📬 等待管理員查看'}</span>`;

    const contextPill = isPrayer
      ? `<div class="wish-context-tag">🏫 ${escapeHtml(wish.targetSchool || '交託天父安排')}</div>`
      : `<div class="wish-context-tag is-admin">🗂️ ${escapeHtml(wish.infoTopic || '其他升中資訊')}</div>`;

    const safeContent = escapeHtml(wish.content).replace(/\n/g, '<br>');
    const amenCount = Math.max(0, Math.floor(Number(wish.amenCount) || 0));
    const amenLabel = isPrayer
      ? `🙏 阿們 / 一起祈禱 (${amenCount})`
      : `👍 同求＋1 (${amenCount})`;
    const statusToggleLabel = isFulfilled
      ? '↩ 設回進行中'
      : (isPrayer ? '🎉 標記已應允' : '✅ 標記已加入');

    let adminActions = '';
    if (!isPrayer) {
      const submittedAt = typeof wish.submittedToAdminAt === 'string' ? wish.submittedToAdminAt.trim() : '';
      const isSubmitting = submittingWishIds.has(wish.id);
      let submitBtnHtml = '';
      if (submittedAt) {
        submitBtnHtml = `<button type="button" class="btn btn-sm wish-action-btn wish-submit-admin-btn is-submitted" disabled aria-disabled="true">✅ 已提交給管理員（${escapeHtml(submittedAt)}）</button>`;
      } else if (isSubmitting) {
        submitBtnHtml = '<button type="button" class="btn btn-primary btn-sm wish-action-btn wish-submit-admin-btn" disabled aria-disabled="true">⏳ 傳送中…</button>';
      } else {
        submitBtnHtml = `<button type="button" class="btn btn-primary btn-sm wish-action-btn wish-submit-admin-btn" data-action="submit-admin" data-id="${escapeHtml(wish.id)}">📮 提交許願單</button>`;
      }

      const mailtoUrl = buildMailtoUrl(wish);
      const emailLinkHtml = mailtoUrl
        ? `<a class="btn btn-soft btn-sm wish-action-btn" href="${escapeHtml(mailtoUrl)}" data-action="email-admin">✉️ 電郵給管理員</a>`
        : '';

      adminActions = `
        <div class="wish-admin-handoff">
          ${submitBtnHtml}
          <button type="button" class="btn btn-outline btn-sm wish-action-btn" data-action="copy-admin" data-id="${escapeHtml(wish.id)}">📋 複製給管理員</button>
          ${emailLinkHtml}
        </div>
      `;
    }

    return `
      <article class="${cardClasses}" data-wish-id="${escapeHtml(wish.id)}">
        <div class="wish-card-top">
          <div class="wish-card-badges">
            ${catBadge}
            ${statusBadge}
          </div>
          <button type="button" class="btn btn-danger-ghost btn-sm wish-delete-btn" data-action="delete" data-id="${escapeHtml(wish.id)}" aria-label="刪除這個願望">🗑️</button>
        </div>

        ${contextPill}

        <p class="wish-card-content">${safeContent}</p>

        <div class="wish-card-meta">
          <span class="wish-meta-author">✍️ ${escapeHtml(wish.author || '匿名同學')}</span>
          <span class="wish-meta-date">📅 ${escapeHtml(wish.createdAt || '')}</span>
        </div>

        ${adminActions}

        <div class="wish-card-footer">
          <button type="button" class="btn btn-sm wish-amen-btn ${isPrayer ? 'is-prayer' : 'is-admin'}" data-action="amen" data-id="${escapeHtml(wish.id)}">${amenLabel}</button>
          <button type="button" class="btn btn-ghost btn-sm wish-status-btn" data-action="toggle-status" data-id="${escapeHtml(wish.id)}">${statusToggleLabel}</button>
        </div>
      </article>
    `;
  }).join('');

  if (pulsingWishId) {
    setTimeout(() => {
      pulsingWishId = null;
    }, 450);
  }
}

function handleFormSubmit(e) {
  e.preventDefault();
  const contentEl = document.getElementById('wish-content');
  const authorEl = document.getElementById('wish-author');
  const schoolSelect = document.getElementById('wish-school-select');
  const schoolCustom = document.getElementById('wish-school-custom');
  const topicSelect = document.getElementById('wish-topic-select');

  const content = (contentEl?.value || '').trim().slice(0, 300);
  if (content.length < 2) {
    showToast('請輸入至少 2 個字的願望內容。');
    contentEl?.focus();
    return;
  }

  let targetSchool = '';
  let infoTopic = '';

  if (activeCategory === 'prayer_school') {
    const val = schoolSelect?.value || '__none__';
    if (val === '__custom__') {
      targetSchool = (schoolCustom?.value || '').trim().slice(0, 60);
      if (!targetSchool) {
        showToast('請輸入心儀中學名稱，或改選「交託天父安排」。');
        schoolCustom?.focus();
        return;
      }
    } else if (val !== '__none__') {
      targetSchool = val.slice(0, 60);
    }
  } else {
    infoTopic = (topicSelect?.value || '其他升中資訊').trim().slice(0, 40);
  }

  const defaultAuthor = String(getState()?.settings?.childName || '').trim() || '匿名同學';
  const author = ((authorEl?.value || '').trim() || defaultAuthor).slice(0, 24);

  const newWish = {
    id: generateWishId(),
    category: activeCategory,
    author,
    targetSchool,
    infoTopic,
    content,
    amenCount: 1,
    status: 'open',
    createdAt: getDateOffsetISO(0),
    submittedToAdminAt: ''
  };

  const store = ensureWishingWellState();
  store.wishes.unshift(newWish);
  saveState();

  if (contentEl) contentEl.value = '';
  if (schoolCustom) schoolCustom.value = '';
  updateCharCounter();

  // Ensure the newly created wish is immediately visible on the wall
  if (activeFilter !== 'all' && activeFilter !== activeCategory) {
    activeFilter = activeCategory;
  }
  if (searchKeyword.trim()) {
    searchKeyword = '';
    const searchInput = document.getElementById('wish-search-input');
    if (searchInput) searchInput.value = '';
  }

  pulsingWishId = newWish.id;
  triggerWishSplash(activeCategory);
  render();

  if (activeCategory === 'prayer_school') {
    showToast('🙏 你的升中禱告已投入許願池，願天父賜你平安與力量！');
  } else {
    showToast('📮 資訊許願已記錄！可點選卡片上的「提交許願單」、「✉️ 電郵」或「📋 複製」通知管理員。');
  }
}

async function handleSubmitAdmin(wish) {
  if (!wish || wish.category !== 'admin_info') return;
  if (wish.submittedToAdminAt || submittingWishIds.has(wish.id)) return;

  if (isGoogleFormDirectReady()) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast('目前處於離線狀態，未能傳送至 Google 表單；請稍後重試，或改用「✉️ 電郵給管理員」／「📋 複製給管理員」。');
      return;
    }

    submittingWishIds.add(wish.id);
    render();

    const fd = new FormData();
    const payloadMap = {
      infoTopic: wish.infoTopic || '其他升中資訊',
      content: wish.content || '',
      author: wish.author || '匿名同學',
      createdAt: wish.createdAt || getDateOffsetISO(0)
    };
    Object.entries(payloadMap).forEach(([key, value]) => {
      const entryId = String(wishConfig.fields?.[key] || '').trim();
      if (/^entry\.\d+$/.test(entryId)) {
        fd.append(entryId, value);
      }
    });

    try {
      await fetch(safeHttpUrl(wishConfig.formResponseUrl), {
        method: 'POST',
        mode: 'no-cors',
        body: fd
      });
      wish.submittedToAdminAt = getDateOffsetISO(0);
      saveState();
      pulsingWishId = wish.id;
      showToast('✅ 許願單已提交給管理員（已寫入 Google 表單並發送通知）！');
    } catch (err) {
      console.warn('Google Form background submit failed:', err);
      showToast('傳送失敗，請檢查網絡連線後重試，或改用「✉️ 電郵給管理員」／「📋 複製給管理員」。');
    } finally {
      submittingWishIds.delete(wish.id);
      render();
    }
    return;
  }

  // Fallback when Google Form entry.* IDs are not configured yet
  await copyTextSafe(buildAdminShareText(wish));
  const fallbackUrl = buildFallbackFormUrl(wish);
  if (fallbackUrl) {
    window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
  }
  showToast('📋 已複製許願內容並開啟 Google 表單，可直接貼上送出（或按「✉️ 電郵給管理員」寄至管理員信箱）！');
}

async function handleGridClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'email-admin') {
    // Allow native mailto: link opening
    return;
  }

  const wishId = btn.dataset.id;
  if (!wishId) return;

  const store = ensureWishingWellState();
  const idx = store.wishes.findIndex(w => w.id === wishId);
  if (idx === -1) return;
  const wish = store.wishes[idx];

  if (action === 'submit-admin') {
    await handleSubmitAdmin(wish);
    return;
  }

  if (action === 'amen') {
    wish.amenCount = Math.max(0, Math.floor(Number(wish.amenCount) || 0)) + 1;
    pulsingWishId = wish.id;
    saveState();
    render();
    showToast(wish.category === 'prayer_school' ? '🙏 阿們！已為這個升中禱告一同祈求。' : '👍 同求＋1！希望管理員快點看到這個許願。');
    return;
  }

  if (action === 'toggle-status') {
    wish.status = wish.status === 'fulfilled' ? 'open' : 'fulfilled';
    pulsingWishId = wish.id;
    saveState();
    render();
    if (wish.status === 'fulfilled') {
      showToast(wish.category === 'prayer_school' ? '🎉 感謝讚美！願望已標記為已應允。' : '✅ 已標記為管理員已加入資訊。');
    } else {
      showToast('↩ 已將願望設回進行中。');
    }
    return;
  }

  if (action === 'copy-admin') {
    const text = buildAdminShareText(wish);
    const copied = await copyTextSafe(text);
    if (copied) {
      showToast('📋 已複製許願內容，可直接貼上發送給管理員！');
    } else {
      showToast('未能自動複製，請手動選取願望內容複製。');
    }
    return;
  }

  if (action === 'delete') {
    if (!confirm('確定要從本機許願池刪除這個願望嗎？')) return;
    store.wishes.splice(idx, 1);
    saveState();
    render();
    showToast('已從許願池移除該願望。');
  }
}

function handleTemplateClick(e) {
  const chip = e.target.closest('[data-tpl-idx]');
  if (!chip) return;
  const cat = chip.dataset.tplCat;
  const idx = Number(chip.dataset.tplIdx);
  const textarea = document.getElementById('wish-content');
  if (!textarea) return;

  if (cat === 'prayer_school' && PRAYER_TEMPLATES[idx]) {
    textarea.value = PRAYER_TEMPLATES[idx].text;
  } else if (cat === 'admin_info' && ADMIN_TEMPLATES[idx]) {
    const tpl = ADMIN_TEMPLATES[idx];
    textarea.value = tpl.text;
    const topicSelect = document.getElementById('wish-topic-select');
    if (topicSelect && tpl.topic) topicSelect.value = tpl.topic;
  }
  updateCharCounter();
  textarea.focus();
}

function init() {
  renderTemplates();
  renderVerse();

  document.getElementById('btn-wish-next-verse')?.addEventListener('click', () => {
    verseIndex = (verseIndex + 1) % VERSES.length;
    renderVerse();
  });

  document.querySelectorAll('[data-wish-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.wishCat === 'admin_info' ? 'admin_info' : 'prayer_school';
      syncCategoryUI();
    });
  });

  document.getElementById('wish-school-select')?.addEventListener('change', syncCustomSchoolVisibility);
  document.getElementById('wish-content')?.addEventListener('input', updateCharCounter);

  document.getElementById('wish-prayer-templates')?.addEventListener('click', handleTemplateClick);
  document.getElementById('wish-admin-templates')?.addEventListener('click', handleTemplateClick);

  document.getElementById('wish-form')?.addEventListener('submit', handleFormSubmit);

  document.getElementById('wish-filter-group')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-wish-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.wishFilter || 'all';
    renderFilterPills();
    renderWishesGrid();
  });

  document.getElementById('wish-search-input')?.addEventListener('input', e => {
    searchKeyword = e.target.value || '';
    renderWishesGrid();
  });

  document.getElementById('wish-sort-select')?.addEventListener('change', e => {
    sortMode = e.target.value === 'popular' ? 'popular' : 'newest';
    renderWishesGrid();
  });

  document.getElementById('wishes-grid')?.addEventListener('click', handleGridClick);
}

function render() {
  populateSchoolSelect();
  syncAuthorPlaceholder();
  syncCategoryUI();
  updateCharCounter();
  updateStats();
  renderFilterPills();
  renderWishesGrid();
}

function onActivate() {
  render();
}

function onDeactivate() {
  if (splashTimerId) {
    clearTimeout(splashTimerId);
    splashTimerId = null;
  }
  const stage = document.getElementById('wish-ripple-stage');
  if (stage) stage.innerHTML = '';
}

export const wishingWellTab = {
  id: 'wishing-well',
  load,
  init,
  render,
  onActivate,
  onDeactivate
};
