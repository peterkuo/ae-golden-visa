# ae-golden-visa 專案規則

此為獨立的 GitHub Pages Web App。先讀全域指示指定的共用庫，或相鄰的 ../webapp-kit/AGENTS.md 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

- 每次施工先依共用開工流程檢查規範更新。已登記時從共用庫執行 `node tools/audit.mjs changes ae-golden-visa`，核對收件匣和適用範圍。無可靠基準時重讀完整原文。再按固定順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（**必先完整讀完第一層「願景／憲法／真人原話」與第二層「給人看的技術真相」，絕不擅改真人原話與憲法**）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。保留既有修改。討論定案、出現隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動記錄重點並定期壓縮；使用者說「`收尾`」時依共用庫標準收尾 SOP 一次完成交接、知識更新、未提交盤點、釋鎖與共通規範建議。新偏好依共用流程維護，不在多個專案重複改寫。
- App 交付內容修改後先核對 origin/main，第一次預覽前執行 `node tools/prepare-preview.mjs` 編下一版並建置單檔，再跑 `node --test tools/verify.mjs`、`node ../webapp-kit/tools/stability-lint.mjs . --strict` 與 `node ../webapp-kit/tools/stability-smoke.mjs ae-golden-visa`，確認離線檔與來源同步。用 `node tools/preview.mjs` 預覽。
- 明確同意 Git 與 GH 後才依共用流程存檔並發布。新 App 首發先完成本機乾淨 commit，統一由「GH 發布員」建倉、推送與啟用 Pages；既有遠端倉改版使用 `node ../webapp-kit/tools/publish-app.mjs ae-golden-visa --publish --queue`。

## 本專案特有規格與核准例外

- **(A) 類硬法規／硬格式地區限定（`AE`）**：
  - 地區代碼（ISO 3166-1 alpha-2）：`AE`（United Arab Emirates；`index.html` 標註 `data-region="AE"` 與低調地區徽章）。
  - 依據阿聯酋（UAE）2025–2026 黃金簽證規範（ICP / GDRFA Dubai：房產投資 AED 200 萬含貸款規則、高技能專業人才月基本薪資 AED 30,000＋學歷與 MOHRE Level 1–2、公部門投資／銀行定存 AED 200 萬或企業年稅 AED 25 萬）打造，`calc.js` 導出標準 `LAW_META` 並採整數 fils（1 AED = 100 fils）與 `Date.UTC()` 檢核。
  - 介面與「？」說明明確標註免責三要素：「僅供本機試算參考／非正式法律或移民意見／2025–2026 UAE ICP／GDRFA 來源」，若系統日期超過 `LAW_META.reviewDue` 則顯示低調黃色警示條並保持開放試算。
- **介面語系豁免（Beta／(A) 類地區限定）**：
  - 依 `webapp-kit/languages.md` 與 `R127`，Beta 期產品 UI **僅提供阿拉伯文（`ar`，含完整 RTL 同步）與英文（`en`）**，其餘語系一律回退至 `en`（`ar-*` 回退至 `ar`）。`#language` 收折於「？」彈窗頂端，不進 `<header>`。
  - `tools/directory-names.json` 完整維護全部 18 語系簡短名稱並附註 UAE／阿聯酋，供 `webApps` 公開清單收錄。
- **Beta 發表標記**：目前為 `v001 · Beta`（`version.js` 維持嚴格三位數 `const RELEASE = 'v001';`，頁首純文字 `v001 · Beta by TaiOne`）。轉正前須通過 `PERSONA-QA.md` 並視需要補齊全 18 語 UI。
