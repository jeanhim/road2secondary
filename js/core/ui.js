/* ==========================================================================
   Core UI Shell — Tab Registry, Navigation, Modals & Global Events
   ========================================================================== */

import { getState, saveState, updateGreetingHeader, updateSidebarSummary } from './store.js';
import { showToast, openModal, closeModal } from './ui-primitives.js';
import { applyDomI18n, normalizeLocale, setLocaleState } from './i18n.js';
import { emit } from './events.js';

export { showToast, openModal, closeModal };

const tabRegistry = new Map();
let activeTab = 'dashboard';

export function registerTabs(tabs) {
  tabRegistry.clear();
  tabs.forEach(tab => {
    if (tab && tab.id) {
      tabRegistry.set(tab.id, tab);
    }
  });
}

export function getActiveTab() {
  return activeTab;
}

export function changeLocale(locale) {
  const next = normalizeLocale(locale);
  const state = getState();
  setLocaleState(next);
  if (state && state.settings) {
    state.settings.locale = next;
    saveState();
  }
  renderAllViews();
  emit('locale:changed', next);
}

export function switchTab(tabName, params) {
  if (!tabName) return;
  if (activeTab && activeTab !== tabName) {
    tabRegistry.get(activeTab)?.onDeactivate?.();
  }

  activeTab = tabName;
  document.querySelectorAll('.nav-btn[data-tab]').forEach(btn => {
    const match = btn.dataset.tab === tabName;
    btn.classList.toggle('active', match);
    btn.setAttribute('aria-selected', match ? 'true' : 'false');
  });

  document.querySelectorAll('.tab-panel').forEach(panel => {
    const match = panel.id === `tab-${tabName}`;
    panel.classList.toggle('hidden', !match);
    panel.classList.toggle('active', match);
  });

  tabRegistry.get(tabName)?.onActivate?.(params);
}

export function renderAllViews() {
  applyDomI18n();
  updateGreetingHeader();
  updateSidebarSummary();
  emit('views:rendered');
  tabRegistry.forEach(tab => {
    tab.render?.();
  });
}

export function setupGlobalEvents() {
  document.querySelectorAll('.nav-btn[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.jump));
  });

  document.querySelectorAll('.lang-btn[data-locale]').forEach(btn => {
    btn.addEventListener('click', () => changeLocale(btn.dataset.locale));
  });

  document.getElementById('topbar-countdown-pill')?.addEventListener('click', () => switchTab('dashboard'));

  function closeModalAndNotify(modalId) {
    if (!modalId || modalId === 'pin-overlay') return;
    closeModal(modalId);
    emit('modal:closed', modalId);
  }

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModalAndNotify(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay && overlay.id !== 'pin-overlay') {
        closeModalAndNotify(overlay.id);
      }
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const openOverlays = [...document.querySelectorAll('.modal-overlay:not(.hidden)')]
      .filter(el => el.id !== 'pin-overlay');
    if (openOverlays.length === 0) return;
    e.preventDefault();
    const topmost = openOverlays[openOverlays.length - 1];
    closeModalAndNotify(topmost.id);
  });

  document.getElementById('btn-dismiss-offline')?.addEventListener('click', () => {
    document.getElementById('offline-fallback-banner')?.classList.add('hidden');
  });
}
