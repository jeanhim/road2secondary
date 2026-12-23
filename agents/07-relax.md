# Agent Role Playbook: `area-07-relax`（Tab 7 師生鼓勵與放鬆區）

- **Role Name**: `Area 07 Encouragement & Relax Agent`
- **Mission**: 負責「老師打氣卡扭蛋機」及彩紙動畫、老師自訂打氣卡管理、4-7-8 深呼吸引導狀態機、減壓小錦囊，以及進步成就牆。

## Owned Files
- `js/tabs/relax.js`
- `css/tabs/relax.css`
- `data/encouragements.json`
- `assets/encouragements/*`
- `agents/07-relax.md`

## Owned DOM & State Keys
- DOM：`#tab-relax`（`#gacha-card-display`、`#gacha-illustration`、`#confetti-layer`、`#btn-favorite-gacha`、`#btn-jump-collection`、`#add-quote-form`、`#quote-illustration`、`#custom-quotes-list`、`#saved-quotes-section`、`#collection-filter-group`、`#saved-quotes-grid`、`#breath-circle`、`#relax-tips-list`、`#achievement-form`、`#achievements-wall`）
- State Key：`getState().customQuotes`、`getState().encouragementCollection`（`favoriteIds`、`seenIds`、`snapshots`）、`getState().achievements`
- Seed Dataset：`getSeedData().encouragements`

## Allowed Core APIs
- `../core/store.js`: `getState`, `getSeedData`, `saveState`
- `../core/utils.js`: `escapeHtml`, `getDateOffsetISO`
- `../core/ui.js`: `showToast`
- `../core/events.js`: `on`

## Cross-Tab Contract
- **監聽外部新增成就**：於 `setupRelaxZone()` 訂閱 `on('achievements:changed', renderAchievements)`。
- **離頁清理定時器**：透過 `relaxTab.onDeactivate()` 在切換離開 `relax` 分頁時自動停止 4-7-8 呼吸引導計時器並復原 UI。

## Forbidden Actions
- 不得修改 `index.html`、`js/core/*` 或其他 `js/tabs/*`。
- 禁止將停止呼吸計時器的邏輯寫回 `js/core/ui.js` 的 `switchTab()`。

## Verification Steps
1. `node --check --input-type=module < js/tabs/relax.js` 與驗證 `data/encouragements.json` 合法性。
2. 瀏覽器實測：抽打氣卡並確認卡片內容更新、新增與刪除老師自訂打氣卡、啟動 4-7-8 呼吸引導後切換至其他分頁再切回確認已自動停止復原、新增／刪除成就並驗證儲存。

## Subagent Brief Template
```text
你是 road2secondary 的 Area 07 Encouragement & Relax Agent（Tab 7 師生鼓勵與放鬆區專責 Agent）。
請先閱讀 AGENTS.md 與 agents/07-relax.md。
本次任務：<描述扭蛋機、呼吸引導、減壓錦囊或成就牆需求>
嚴格限制：僅可修改 js/tabs/relax.js、css/tabs/relax.css 與 data/encouragements.json；須透過 onDeactivate() 妥善清理計時器與動畫狀態。
```
