# ae-golden-visa 知識庫

## 1. 🎯 願景、憲法與真人原話

- **定位**：阿聯酋（UAE）10 年黃金簽證資格自檢（`(A)` 類硬法規地區限定，`data-region="AE"`），鎖定房產投資（AED 2M 含貸款規定）、高技能專業人才（AED 30k 月基本薪）與銀行定存／公部門投資（AED 2M 或企業年稅 AED 250k）三大主路徑。
- **最高原則（真人原話，2026-12-27）**：「真人比評審團更貴。減少真人的介入」——所有硬防線與獨立唯讀評審團 2.1 雙端截圖閉環（≥ 90 分且零 P0/P1）須在 AI 內部完成，不把半成品交給真人。

## 2. 💡 給人看的技術真相與決策依據

- **為什麼高技能人才區分「基本薪資」與「津貼」**：實務上阿聯酋許多聘僱合約是「底薪 AED 22k + 住房／交通津貼 AED 10k = 總薪資 AED 32k」，依 ICP/GDRFA 規定 **僅計基本薪資（Basic Salary）≥ AED 30,000**。本工具刻意拆開兩欄並在總薪達標但底薪不足時跳出明確提醒，避免申請人誤判。
- **為什麼房產貸款不再卡 50% / AED 1M 已付自備款**：2024 年後杜拜與聯邦規則已取消「須先繳足 100 萬迪拉姆（或 50%）」門檻，只要官方登記房產價值（且非配偶共同持有時個人持分）≥ AED 2,000,000 並備妥銀行 NOC 與貸款餘額證明即可申請；本工具仍計算淨權益與 LTV% 供申請人掌握財務水位，並在持分比例設定收折於進階區以維持首屏簡潔。
- **為什麼語系採 `ar` / `en` 雙語且 `#language` 收進「？」**：依 `R127` 與 `languages.md`，`(A)` 類 Beta 期優先服務當地阿語與國際英語外派族群，其餘語系回退 `en`；語言切換收進「？」彈窗頂端以維持手機 `<header>` 單行 `≤ 56px`。
- **為什麼採整數 fils 與 `Date.UTC()`**：`calc.js` 以 `1 AED = 100 fils` 整數運算避免浮點誤差，並以 `Date.UTC()` 檢核 `LAW_META.reviewDue`（`2027-01-01`），超期即顯示低調黃條但仍維持開放試算（`R130`/`R196`）。

## 3. ⭐ 核心決策與踩坑解法

- **`style.css` R161 與 `verify.mjs` 相容**：`verify.mjs` 檢核 `#update[hidden] { display: none }`，而 `R161` 要求 R105 `[hidden] { display: none !important; }` 限縮於 `@media screen` 以免蓋掉 `@media print` 展開的報表。將兩者同置於 `@media screen { ... }` 區塊內即可同時通過兩項檢查。
- **RTL 數字讀數方向與 Bidi 隔離**：阿文模式下 `document.documentElement.dir = 'rtl'`，`dir="auto"` 會跳過 `<bdi>` 導致外層中性分隔符退回 LTR；應讓數值容器直接繼承頁面 `dir="rtl"`，並以 `\u2066...\u2069`（LRI/PDI）隔離純數值與正負號／`% LTV`，且阿文門檻詞優先採「`2 مليون درهم فأكثر`」等不易受 UBA 鏡像反轉的表達（避免 `≥` 在奇數 RTL 層級翻轉為 `≤`）。
- **`@media print` 實色按鈕與 `[hidden]` 保底**：瀏覽器列印預設剝離背景色，深底白字之選中路徑鈕在列印區須明確重設 `background: #fff; color: #111; border: 1.5px solid #111`，且 `@media print` 須顯式隱藏 `#lawReviewBanner[hidden]`。

## 4. 📥 近期收件區

- `2026-12-28`：由第三期產線初建 `v001 · Beta`，完成雙語 UI、18 語公開清單名稱、`calc.js` 引擎與獨立評審團 2.1 複驗（`93 / 100`，0 P0 / 0 P1）。
- `2027-01-01`：完成 A 軌 `calculator-kit` 同位取代（`v002 · Beta`）：所有計算邏輯遷入編譯後之 `calc-kit.js` + `calc-descriptor.js` BigInt DAG（`calc.js` 保留原 API 轉接與 `#p=...` 深連結相容）；修正 `AE-GOLDEN-VISA-P2-001`（改為單調 `99.9%` 上限，取代 `app.js` 暫時 `99%` 補丁避免 `1,998,000 → 99.9%` / `1,999,999 → 99%` 非單調問題）與舊浮點 `ltvPct` 半進位誤差（`1,005,000 / 2,000,000`: `50.2% → 50.3%`）；補齊 `@media print { [hidden] { display: none !important; } }`（R202）；升級 `ae-golden-visa.state.v2` 非破壞式遷移與回退雙向投影；保留較嚴格之 `reviewDue: 2027-01-01`（不因換代順延至 `LAW-SPEC.md` 的 `2027-01-15`）。
- **共用工具踩坑紀錄**：`webapp-kit/tools/calculator-kit/testing/mutation-test.mjs` M14 硬編碼刪除 `r230Probes.inverses`，非反推型資格試算 App 會誤報 `SURVIVED`，應改為動態刪除該案任一既有必填探針群（如 `boundaries`）。
