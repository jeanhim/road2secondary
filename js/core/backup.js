/* ==========================================================================
   Core Backup Footer — Export / Import JSON & Reset Local Data
   ========================================================================== */

import { getState, replaceState, resetState } from './store.js';
import { getDateOffsetISO } from './utils.js';
import { renderAllViews, showToast } from './ui.js';
import { tr } from './i18n.js';

export function setupBackupFooter() {
  document.getElementById('btn-export-data')?.addEventListener('click', () => {
    const payload = {
      app: 'road2secondary',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: getState()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `road2secondary-backup-${getDateOffsetISO(0)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(tr('📤 已匯出 JSON 備份檔案！', '📤 JSON backup exported!'));
  });

  const fileInput = document.getElementById('import-file-input');
  document.getElementById('btn-import-data')?.addEventListener('click', () => {
    fileInput?.click();
  });

  fileInput?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || (parsed.app !== 'road2secondary' && parsed.app !== 'go2secondary') || !parsed.data) {
        throw new Error('Invalid backup format');
      }
      if (!confirm(tr('確定要匯入這個備份檔案嗎？目前瀏覽器內的個人編輯將會被備份內容覆蓋。', 'Import this backup file? Current local edits in this browser will be overwritten.'))) {
        fileInput.value = '';
        return;
      }
      replaceState(parsed.data);
      renderAllViews();
      showToast(tr('📥 成功還原備份資料！', '📥 Backup restored successfully!'));
    } catch (err) {
      console.error('Import error:', err);
      showToast(tr('匯入失敗：請確認選擇的是有效的 road2secondary 備份 .json 檔案。', 'Import failed: please select a valid road2secondary .json backup file.'));
    } finally {
      fileInput.value = '';
    }
  });

  document.getElementById('btn-reset-all-data')?.addEventListener('click', () => {
    if (!confirm(tr('確定要重設本機所有資料回到初始預設狀態嗎？建議先匯出備份！', 'Reset all local data back to default? Consider exporting a backup first!'))) return;
    resetState();
    renderAllViews();
    showToast(tr('🔄 已重設本機資料至初始狀態', '🔄 Local data reset to default.'));
  });
}
