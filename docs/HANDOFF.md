# ae-golden-visa 接手紀錄

## 施工前查核與適用條件

- **查核日期**：2026-12-28（第三期產線首建 `v001 · Beta`）
- **地區分類**：**(A) 類硬法規／硬格式地區限定** · 地區代碼（ISO 3166-1 alpha-2）：`AE`（United Arab Emirates）· `index.html` 標註 `data-region="AE"`，公開清單 `webApps` 須標記 `data-region="AE"`。
- **適用範圍與豁免**：依 `webapp-kit/languages.md`「(A) 類硬地區限定 App 免硬翻 18 語系 UI 豁免條款」與 `R127`，產品 UI 採雙語（`ar` 阿拉伯文含完整 RTL 同步 ＋ `en` 英文），其餘語系自動回退 `en`（`ar-*` 回退 `ar`）；`#language` 收折於「？」彈窗頂端，維持雙端頂列 `44px`。`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並附註阿聯酋／UAE。
- **目標裝置**：全裝置（桌機 `1280×800` 左右雙欄一屏收盡 `shRatio=1.00`；手機 `390×844` 雙語意分頁＋頂部即時結論條 `shRatio=1.06/1.11`；`@media print` A4 正式評估表直出）。
- **R053 分享歸類**：無個人身分或證件資料輸入，屬評估摘要＋參數深連結（`#p=...`）分享型工具，將 `#share` 置於結果卡高動機處；`#moreApps` 僅置於「？」彈窗底部。

## 預覽編號與發布狀態

- **版本標記**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，頁首純文字 `v001 · Beta by TaiOne`）。
- **發布狀態**：已完成乾淨本機 `git commit`（`main`）並登記 Local 清單，**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 `R162`＋`R181` 單線解耦規範，本對話不執行 `gh repo create` 或 `git push`）。

## 歷史版本

- 首發 `v001 · Beta`，`history/index.json` 為 `[]`，`tools/blocked-versions.json` 為 `[]`。

## 正式站瀏覽統計

- 使用 taione 的 GoatCounter，限定正式站 `/ae-golden-visa/` 及其 `index.html`，排除參數、輸入與離線開啟。

## 已測項目與評審團 2.1 最終分數

- **獨立唯讀評審團 2.1 最終分數**：**`93 / 100`**（0 P0 / 0 P1；R105 / R110 / R099 / R053 / R127 / R130 / R132 / R203 全部 Pass；首輪 86 → 二輪 87 → 修繕 RTL Bidi 隔離與 `@media print` 實色對比後複驗達 **93 / 100**）。
- `node --test tools/verify.mjs`：**20/20 PASS**（含 `LAW_META`、`Date.UTC()` `reviewDue` 檢核、整數 fils 房產貸款／持分、高技能底薪與津貼分離、企業年稅 AED 250k 門檻、雙語 `ar`/`en` 回退、18 語公開名稱、離線白名單與 SW 一致性）。
- `node ../webapp-kit/tools/stability-lint.mjs . --strict`：**PASS（0 error, 0 warn）**。
- `node ../webapp-kit/tools/stability-smoke.mjs ae-golden-visa`：**PASS（8/8 gates）**。
- 無頭 Edge CDP 實機截圖實測：
  - 桌機 `1280×800`：`scrollWidth=1280`, `scrollHeight=800` (`shRatio=1.00`), `headerHeight=44px`
  - 手機 `390×844` (`en`)：`scrollWidth=390`, `scrollHeight=893` (`shRatio=1.06`), `headerHeight=44px`
  - 手機 `390×844` (`ar` RTL)：`scrollWidth=390`, `scrollHeight=893` (`shRatio=1.06`), `headerHeight=44px`（清單分頁 `shRatio=1.11`）

## 公開清單 18 語系一句話自然簡介草稿（R040）

- `en`: Check UAE 10-Year Golden Visa eligibility offline across AED 2M property (incl. mortgage rules), AED 30k basic salary, and AED 2M deposit/investor tracks.
- `zh-TW`: 離線自檢阿聯酋 10 年黃金簽證資格，涵蓋 AED 200 萬房產（含貸款規則）、月基本薪 AED 3 萬人才與 AED 200 萬定存／投資路徑。
- `zh-CN`: 离线自检阿联酋 10 年黄金签证资格，涵盖 AED 200 万房产（含贷款规则）、月基本薪 AED 3 万人才与 AED 200 万定存／投资路径。
- `ja`: 不動産200万AED（ローン含む）・基本給3万AED・預金/投資200万AEDの3要件でUAE10年ゴールデンビザ資格をオフライン診断。
- `ko`: 부동산 200만 AED(모기지 포함)·기본급 3만 AED·예금/투자 200만 AED 기준으로 UAE 10년 골든비자 자격을 오프라인 확인합니다.
- `es`: Comprueba sin conexión tu elegibilidad para la Golden Visa de 10 años en EAU (inmueble de 2M AED, salario base de 30k AED o depósito de 2M AED).
- `pt`: Verifique offline sua elegibilidade para o Golden Visa de 10 anos nos EAU (imóvel de 2M AED, salário-base de 30k AED ou depósito de 2M AED).
- `fr`: Vérifiez hors ligne votre éligibilité au Golden Visa de 10 ans aux Émirats (immobilier 2 M AED, salaire de base 30 k AED ou dépôt 2 M AED).
- `de`: Prüfen Sie offline die Berechtigung für das 10-Jahres-Golden-Visa der VAE (2 Mio. AED Immobilie inkl. Hypothek, 30k AED Grundgehalt oder 2 Mio. AED Anlage).
- `it`: Verifica offline i requisiti per il Golden Visa decennale negli EAU (immobile da 2M AED, stipendio base 30k AED o deposito da 2M AED).
- `ru`: Офлайн-проверка права на 10-летнюю Золотую визу ОАЭ: недвижимость от 2 млн AED, базовый оклад от 30 тыс. AED или вклад от 2 млн AED.
- `tr`: BAE 10 yıllık Golden Visa uygunluğunu 2M AED mülk (ipotek dahil), 30k AED temel maaş veya 2M AED mevduat/yatırım yollarıyla çevrimdışı kontrol edin.
- `ar`: افحص أهليتك للإقامة الذهبية الإماراتية (10 سنوات) دون اتصال عبر مسار العقار (2 مليون درهم)، الراتب الأساسي (30 ألف درهم)، أو الوديعة والاستثمار.
- `hi`: 20 लाख AED प्रॉपर्टी (मॉर्गेज सहित), 30 हज़ार AED बेसिक सैलरी या 20 लाख AED डिपॉज़िट के आधार पर UAE 10-वर्षीय गोल्डन वीज़ा पात्रता ऑफ़लाइन जाँचें।
- `bn`: ২০ লাখ AED সম্পত্তি (মর্টগেজসহ), ৩০ হাজার AED মূল বেতন বা ২০ লাখ AED আমানতের ভিত্তিতে UAE ১০ বছরের গোল্ডেন ভিসা যোগ্যতা অফলাইনে যাচাই করুন।
- `id`: Cek kelayakan Golden Visa UEA 10 tahun secara luring lewat jalur properti AED 2 juta (termasuk KPR), gaji pokok AED 30 ribu, atau deposito AED 2 juta.
- `vi`: Kiểm tra ngoại tuyến điều kiện Golden Visa UAE 10 năm theo diện bất động sản 2 triệu AED, lương cơ bản 30 nghìn AED hoặc tiền gửi 2 triệu AED.
- `th`: ตรวจสิทธิ์ Golden Visa สหรัฐอาหรับเอมิเรตส์ 10 ปีแบบออฟไลน์ ทั้งเกณฑ์อสังหาฯ 2 ล้าน AED เงินเดือนพื้นฐาน 3 หมื่น AED หรือเงินฝาก 2 ล้าน AED

## 已知限制與下一步

- 待 GH 發布員執行：`gh repo create`、`git push origin main`、啟用 Pages 與投遞 `directory-queue`（附 `data-region="AE"` 與 `Beta` 標記）。
- 轉正式版前須依 `PERSONA-QA.md` 執行黑盒假人驗貨並決定是否補齊全 18 語 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-28T02:13:48.981Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ae-golden-visa（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ae-golden-visa/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ae-golden-visa --sync --queue` 投遞至 `webApps` 待合批收錄。
