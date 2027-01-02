'use strict';

// (A)-class UAE-only bilingual UI: English (en) and Arabic (ar).
// Any unsupported primary browser language falls back strictly to English (en).
const messages = {
  "en": {
    "name": "English",
    "appTitle": "UAE Golden Visa Checker",
    "regionBadge": "AE · UAE Only",
    "betaTag": "· Beta",
    "lawReviewWarn": "Notice: Law verification date ({due}) has passed. Check the latest official ICP / GDRFA UAE rules — self-assessment remains open.",
    "tabAssess": "Eligibility Check",
    "tabChecklist": "Checklist & Print",
    "pathwayGroupLabel": "Select Golden Visa Pathway",
    "pathProperty": "Property",
    "pathPropertySub": "≥ AED 2M",
    "pathProfessional": "Skilled Pro",
    "pathProfessionalSub": "≥ AED 30k Basic",
    "pathInvestor": "Deposit / Fund",
    "pathInvestorSub": "≥ AED 2M",

    "propTitle": "Real Estate Investor (10-Year)",
    "propValueLabel": "Registered Property Value (AED)",
    "propStatusLabel": "Property Status",
    "propReady": "Ready (Title Deed)",
    "propOffplan": "Off-plan (Oqood)",
    "propMortgagedLabel": "Mortgaged / Bank Finance",
    "propMortgageHelp": "2024+ update: AED 1M paid-up floor waived; bank NOC required.",
    "propBalanceLabel": "Outstanding Mortgage Balance (AED)",
    "propAdvSummary": "Joint Ownership & Equity Details",
    "propShareLabel": "Your Ownership Share (%)",
    "propShareNote": "Non-spouse joint owners must each hold ≥ AED 2M share (100% if sole or spouse co-owned).",

    "proTitle": "Highly Skilled Professional (10-Year)",
    "proBasicLabel": "Monthly Basic Salary (AED)",
    "proAllowancesLabel": "Monthly Allowances (Excluded from 30k check)",
    "proDegreeLabel": "Bachelor's degree or higher (MoE attested / equivalency)",
    "proContractLabel": "Valid UAE employment contract (MOHRE Skill Level 1 or 2)",

    "invTitle": "Public Investment / Bank Deposit (10-Year)",
    "invTypeLabel": "Investment Type",
    "invDeposit": "UAE Bank Deposit",
    "invFund": "Accredited Fund",
    "invCompany": "Company Capital",
    "invCapitalLabel": "Capital / Deposit Amount (AED)",
    "invTaxLabel": "Annual FTA Tax Paid (AED, alternative ≥ 250k)",
    "invUnencumberedLabel": "Held unencumbered (no loan against deposit, 2-year lock-in)",

    "sampleBtn": "Load Sample",
    "resetBtn": "Clear",
    "undoBtn": "Undo",
    "sampleLoaded": "Sample scenario loaded.",
    "clearedMsg": "Inputs cleared.",
    "restoredMsg": "Previous inputs restored.",

    "statusEligible": "Meets Criteria",
    "statusConditional": "Meets Threshold · Verify Docs",
    "statusShortfall": "Below Threshold",
    "verdictPropPass": "Qualifying property value meets the AED 2,000,000 Golden Visa threshold.",
    "verdictPropFail": "Shortfall of {gap} to reach the AED 2,000,000 property requirement.",
    "verdictProPass": "Basic salary and core credentials meet the Skilled Professional track.",
    "verdictProCond": "Basic salary meets AED 30,000, but attested degree & MOHRE Level 1–2 contract are required.",
    "verdictProTrap": "Total pay is ≥ AED 30,000, but allowances do not count. Basic salary needs {gap} more.",
    "verdictProFail": "Monthly basic salary is {gap} short of the AED 30,000 minimum.",
    "verdictInvPass": "Investment meets AED 2,000,000 (or AED 250k FTA tax) and lock-in conditions.",
    "verdictInvCond": "Capital meets the threshold, subject to unencumbered 2-year bank/fund confirmation.",
    "verdictInvFail": "Shortfall of {gap} to reach the AED 2,000,000 investment threshold.",
    "verdictInvTaxFail": "Annual FTA tax is {gap} short of the AED 250,000 alternative threshold (or reach AED 2,000,000 capital).",

    "progressLabel": "Threshold Progress",
    "metricQualifying": "Qualifying Amount",
    "metricThreshold": "Required Threshold",
    "metricGap": "Gap / Surplus",
    "metricExtraProp": "Net Equity / LTV",
    "metricExtraPro": "Total Monthly Package",
    "metricExtraInv": "Track Basis",
    "surplusPrefix": "+",
    "gapPrefix": "−",
    "basisTax": "FTA Tax ≥ AED 250k",
    "basisCapital": "Capital ≥ AED 2M",

    "checklistTitle": "ICP / GDRFA Document Checklist",
    "docTitleDeed": "DLD / Land Dept. Title Deed (≥ AED 2,000,000)",
    "docOqood": "Approved Developer Oqood & Statement (≥ AED 2,000,000)",
    "docBankNoc": "UAE Lending Bank No-Objection Certificate (NOC)",
    "docLoanStatement": "Official Mortgage Account Balance Statement",
    "docOwnershipNote": "Attested Marriage Certificate (if spouse co-owned) or Share Valuation",
    "docMohreContract": "MOHRE Employment Contract (Skill Level 1 or 2)",
    "docSalaryCert": "Employer Salary Certificate showing ≥ AED 30,000 Basic",
    "docBankStatements6m": "Last 6 Months UAE Bank Statements",
    "docAttestedDegree": "MoE Attested Bachelor's Degree / Equivalency Certificate",
    "docDepositLetter": "Accredited UAE Bank Letter (AED 2M fixed deposit, 2 years)",
    "docFundLetter": "Accredited UAE Investment Fund Letter (AED 2M capital)",
    "docTradeLicense": "UAE Company Trade License & Audited Capital (≥ AED 2M)",
    "docFtaTaxReceipt": "FTA Tax Receipt proving ≥ AED 250,000 annual contribution",
    "docUnencumberedNote": "Declaration confirming capital is not financed via loan",
    "docPassport": "Valid Passport (≥ 6 months validity) & Digital Photo",
    "docInsurance": "Valid UAE Health Insurance & Emirates ID / Medical Test",

    "share": "Share Summary",
    "printBtn": "Print A4",
    "shareSummaryText": "UAE 10-Year Golden Visa Check ({pathway}): {status} — {qualifying} / {threshold}.",
    "shareCopied": "Assessment summary & link copied.",
    "shareFailed": "Unable to share or copy summary.",

    "disclaimerTitle": "Important Legal & Scope Notice",
    "disclaimer1": "For local self-assessment reference only; no data leaves your device.",
    "disclaimer2": "Not official legal, immigration, or government advice.",
    "disclaimer3": "UAE Golden Visa rules (2025–2026) · Authority: UAE ICP / GDRFA Dubai.",

    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Settings",
    "close": "Close",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "shareApp": "Share this app"
  },
  "ar": {
    "name": "العربية",
    "appTitle": "فحص التأشيرة الذهبية للإمارات",
    "regionBadge": "الإمارات (AE)",
    "betaTag": "· Beta",
    "lawReviewWarn": "تنبيه: تم تجاوز تاريخ مراجعة القوانين ({due}). يرجى التحقق من أحدث ضوابط الهيئة الاتحادية (ICP) أو إقامة دبي (GDRFA) — تبقى الحاسبة متاحة.",
    "tabAssess": "فحص الأهلية",
    "tabChecklist": "المستندات والطباعة",
    "pathwayGroupLabel": "اختر مسار التأشيرة الذهبية",
    "pathProperty": "عقار",
    "pathPropertySub": "2 مليون درهم فأكثر",
    "pathProfessional": "كفاءات مهنية",
    "pathProfessionalSub": "أساسي 30 ألف+ درهم",
    "pathInvestor": "وديعة / استثمار",
    "pathInvestorSub": "2 مليون درهم فأكثر",

    "propTitle": "مستثمر عقاري (إقامة 10 سنوات)",
    "propValueLabel": "قيمة العقار المسجلة (درهم إماراتي)",
    "propStatusLabel": "حالة العقار",
    "propReady": "جاهز (سند ملكية)",
    "propOffplan": "على الخارطة (عقود)",
    "propMortgagedLabel": "عقار مرهون / تمويل بنكي",
    "propMortgageHelp": "تحديث 2024+: أُلغي شرط دفع مليون درهم مقدمًا؛ يلزم عدم ممانعة من البنك.",
    "propBalanceLabel": "الرصيد المتبقي للرهن العقاري (درهم)",
    "propAdvSummary": "الملكية المشتركة وتفاصيل حقوق الملكية",
    "propShareLabel": "نسبة ملكيتك (%)",
    "propShareNote": "في الملكية المشتركة لغير الزوجين يجب أن تبلغ حصة كل طرف 2 مليون درهم فأكثر.",

    "proTitle": "أصحاب الكفاءات والمهارات التخصصية (10 سنوات)",
    "proBasicLabel": "الراتب الأساسي الشهري (درهم)",
    "proAllowancesLabel": "البدلات الشهرية (مستبعدة من شرط 30 ألفًا)",
    "proDegreeLabel": "شهادة بكالوريوس أو أعلى (مصدّقة / معادلة من وزارة التربية)",
    "proContractLabel": "عقد عمل سارٍ في الإمارات (المستوى المهاري 1 أو 2)",

    "invTitle": "استثمارات عامة / وديعة بنكية (10 سنوات)",
    "invTypeLabel": "نوع الاستثمار",
    "invDeposit": "وديعة بنكية إماراتية",
    "invFund": "صندوق استثماري معتمد",
    "invCompany": "رأس مال شركة",
    "invCapitalLabel": "قيمة رأس المال / الوديعة (درهم)",
    "invTaxLabel": "الضريبة السنوية للهيئة الاتحادية للضرائب (بديل 250 ألف+ درهم)",
    "invUnencumberedLabel": "غير مرهون بقرض ومحتفظ به لمدة سنتين على الأقل",

    "sampleBtn": "تحميل مثال",
    "resetBtn": "مسح",
    "undoBtn": "تراجع",
    "sampleLoaded": "تم تحميل مثال توضيحي.",
    "clearedMsg": "تم مسح المدخلات.",
    "restoredMsg": "تمت استعادة المدخلات السابقة.",

    "statusEligible": "مستوفٍ للشروط",
    "statusConditional": "يستوفي الحد · تحقق من المستندات",
    "statusShortfall": "دون الحد المطلوب",
    "verdictPropPass": "القيمة المؤهلة للعقار تستوفي شرط 2,000,000 درهم للتأشيرة الذهبية.",
    "verdictPropFail": "ينقص {gap} للوصول إلى شرط العقار البالغ 2,000,000 درهم.",
    "verdictProPass": "الراتب الأساسي والمؤهلات تستوفي شروط مسار الكفاءات المهنية.",
    "verdictProCond": "الراتب الأساسي يبلغ 30,000 درهم، لكن يشترط تصديق الشهادة وعقد مستوى مهاري 1–2.",
    "verdictProTrap": "إجمالي الراتب 30,000 درهم فأكثر، لكن البدلات لا تُحتسب. ينقص الراتب الأساسي {gap}.",
    "verdictProFail": "الراتب الأساسي الشهري ينقص بمقدار {gap} عن الحد الأدنى 30,000 درهم.",
    "verdictInvPass": "الاستثمار يستوفي شرط 2,000,000 درهم (أو 250 ألف ضريبة) وعدم الرهن.",
    "verdictInvCond": "رأس المال يستوفي الحد، مع اشتراط تأكيد عدم الرهن لمدة سنتين.",
    "verdictInvFail": "ينقص {gap} للوصول إلى حد الاستثمار البالغ 2,000,000 درهم.",
    "verdictInvTaxFail": "الضريبة السنوية تنقص {gap} عن الحد البديل البالغ 250,000 درهم (أو بلوغ رأس مال 2,000,000 درهم).",

    "progressLabel": "نسبة استيفاء الحد المطلوب",
    "metricQualifying": "القيمة المؤهلة",
    "metricThreshold": "الحد المطلوب",
    "metricGap": "الفارق / الفائض",
    "metricExtraProp": "صافي الملكية / نسبة الرهن",
    "metricExtraPro": "إجمالي الراتب الشهري",
    "metricExtraInv": "معيار التأهل",
    "surplusPrefix": "+",
    "gapPrefix": "−",
    "basisTax": "ضريبة سنوية 250 ألف+",
    "basisCapital": "رأس مال 2 مليون+",

    "checklistTitle": "قائمة مستندات التقديم (ICP / GDRFA)",
    "docTitleDeed": "سند ملكية من دائرة الأراضي والأملاك (2,000,000 درهم فأكثر)",
    "docOqood": "شهادة عقود وكشف حساب من المطوّر المعتمد (2,000,000 درهم فأكثر)",
    "docBankNoc": "رسالة عدم ممانعة (NOC) من البنك المموّل في الإمارات",
    "docLoanStatement": "كشف حساب رسمي يوضح رصيد القرض العقاري",
    "docOwnershipNote": "عقد زواج مصدّق (لملكية الزوجين) أو تقييم الحصة الفردية",
    "docMohreContract": "عقد عمل معتمد من وزارة الموارد البشرية (المستوى 1 أو 2)",
    "docSalaryCert": "شهادة راتب توضح راتبًا أساسيًا لا يقل عن 30,000 درهم",
    "docBankStatements6m": "كشوف حساب بنكي في الإمارات لآخر 6 أشهر",
    "docAttestedDegree": "شهادة بكالوريوس مصدّقة ومعادلة من وزارة التربية والتعليم",
    "docDepositLetter": "رسالة من بنك إماراتي معتمد (وديعة 2 مليون درهم لمدة سنتين)",
    "docFundLetter": "رسالة من صندوق استثماري معتمد في الإمارات (2 مليون درهم)",
    "docTradeLicense": "رخصة تجارية إماراتية وميزانية مدققة (رأس مال 2 مليون+)",
    "docFtaTaxReceipt": "إيصال الهيئة الاتحادية للضرائب يثبت سداد 250,000 درهم+ سنويًا",
    "docUnencumberedNote": "إقرار بعدم تمويل مبلغ الاستثمار أو الوديعة بقرض",
    "docPassport": "جواز سفر سارٍ (6 أشهر على الأقل) وصورة شخصية رقمية",
    "docInsurance": "تأمين صحي سارٍ في الإمارات والهوية الإماراتية / الفحص الطبي",

    "share": "مشاركة الملخص",
    "printBtn": "طباعة A4",
    "shareSummaryText": "فحص التأشيرة الذهبية للإمارات ({pathway}): {status} — المؤهل {qualifying} من أصل {threshold}.",
    "shareCopied": "تم نسخ ملخص الفحص والرابط.",
    "shareFailed": "تعذّرت مشاركة الملخص أو نسخه.",

    "disclaimerTitle": "إخلاء مسؤولية ونطاق الاستخدام",
    "disclaimer1": "للفحص الذاتي المرجعي فقط؛ تبقى جميع البيانات على جهازك.",
    "disclaimer2": "لا يُعد استشارة قانونية أو هجرة أو رأيًا حكوميًا رسميًا.",
    "disclaimer3": "ضوابط التأشيرة الذهبية للإمارات (2025–2026) · الجهة: ICP / GDRFA دبي.",

    "language": "اللغة",
    "auto": "تلقائي",
    "help": "المساعدة والإعدادات",
    "close": "إغلاق",
    "pastTitle": "سجل الإصدارات",
    "pastCurrent": "الإصدار الحالي",
    "pastHint": "افتح إصدارًا ثابتًا بإعدادات مستقلة في علامة تبويب جديدة أو نزّل ملف HTML. لن يتغير الإصدار الحالي.",
    "openPast": "فتح",
    "savePast": "تنزيل",
    "pastAll": "عرض كل الإصدارات",
    "pastLoading": "جارٍ التحميل…",
    "pastEmpty": "لا توجد إصدارات سابقة متاحة.",
    "pastUnavailable": "تحقق من الاتصال بالإنترنت وافتح سجل الإصدارات مجددًا.",
    "installApple": "في Safari اختر مشاركة ← إضافة إلى الشاشة الرئيسية ← إضافة.",
    "installAndroid": "في Chrome، افتح قائمة ⋮ واختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية»، ثم اتبع التعليمات.",
    "download": "تنزيل ملف HTML للعمل دون اتصال",
    "browserUpdates": "يتحقق المتصفح من التحديثات عند كل فتح.",
    "updates": "لتحديث التطبيق المثبّت، اختر «التحقق من التحديثات وتثبيتها». يسري التحديث عند فتح التطبيق مجددًا.",
    "downloadHelp": "احفظ الإصدار الحالي كملف HTML للاستخدام دون اتصال. لا يؤدي التنزيل إلى تحديث التطبيق المثبّت. نزّل الملف مجددًا بعد التحديث.",
    "fixedVersion": "لا يتحدّث ملف HTML تلقائيًا حتى عند الاتصال بالإنترنت. نزّله مرة أخرى للحصول على إصدار أحدث.",
    "author": "يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.",
    "feedback": "الإبلاغ عن مشكلة / اقتراح / أمنية",
    "moreApps": "المزيد من تطبيقات TaiOne ↗",
    "moreAppsAria": "المزيد من تطبيقات TaiOne (يُفتح في علامة تبويب جديدة)",
    "checkUpdate": "التحقق من التحديثات وتثبيتها",
    "checking": "جارٍ التحقّق…",
    "latest": "لديك أحدث إصدار.",
    "updated": "سيُطبَّق التحديث عند فتح التطبيق في المرة القادمة.",
    "updateFailed": "تعذّر التحديث. تحقّق من الاتصال وحاول مجددًا.",
    "shareApp": "شارك هذا التطبيق"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();
if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
