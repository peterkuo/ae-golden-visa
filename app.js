'use strict';

const el = id => document.getElementById(id);
const LANG_STORAGE_KEY = 'ae-golden-visa.language';
const STATE_STORAGE_KEY = 'ae-golden-visa.state';
const STATE_STORAGE_V2_KEY = 'ae-golden-visa.state.v2';
const STATE_SCHEMA_VERSION = 2;

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');
let toastTimer = 0;

function showToast(message, opts = {}) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (toastUndo) {
    if (typeof opts.onUndo === 'function') {
      toastUndo.hidden = false;
      toastUndo.onclick = () => {
        clearTimeout(toastTimer);
        hideToast();
        opts.onUndo();
      };
    } else {
      toastUndo.hidden = true;
      toastUndo.onclick = null;
    }
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, opts.durationMs || (opts.onUndo ? 4200 : 1800));
}

function hideToast() {
  if (!toast) return;
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_STORAGE_KEY)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatNumber(fils) {
  const aed = fromFils(fils);
  const hasCents = fils % AED_TO_FILS !== 0;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0
  }).format(aed);
}

function formatAed(fils, lang, prefix = '') {
  const formatted = formatNumber(fils);
  const numPart = `\u2066${prefix}${formatted}\u2069`;
  return lang === 'ar' ? `${numPart} درهم` : `${numPart} AED`;
}

let stateRevision = 0;
let v2StorageLocked = false;

function canonicalJson(obj) {
  const sorted = {};
  for (const k of Object.keys(obj || {}).sort()) sorted[k] = obj[k];
  return JSON.stringify(sorted);
}

function isValidV2Envelope(parsed) {
  return Boolean(
    parsed &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed) &&
    parsed.schemaVersion === STATE_SCHEMA_VERSION &&
    Number.isInteger(parsed.revision) &&
    parsed.revision >= 0 &&
    parsed.state &&
    typeof parsed.state === 'object' &&
    !Array.isArray(parsed.state)
  );
}

function buildV2Envelope(nextState, revision) {
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    revision,
    engineVersion: typeof ENGINE_VERSION === 'string' ? ENGINE_VERSION : (globalThis.CalculatorKit?.ENGINE_VERSION || '1.1.0'),
    state: nextState
  };
}

function loadState() {
  const fromHash = decodeStateHash(location.hash);
  if (fromHash) return fromHash;
  try {
    const rawV2 = localStorage.getItem(STATE_STORAGE_V2_KEY);
    if (rawV2 !== null) {
      let parsedV2;
      try {
        parsedV2 = JSON.parse(rawV2);
      } catch {
        // Corrupt v2 payload: preserve untouched and never overwrite from legacy v1.
        v2StorageLocked = true;
        return createDefaultState();
      }
      if (typeof parsedV2?.schemaVersion === 'number' && parsedV2.schemaVersion > STATE_SCHEMA_VERSION) {
        // Unknown future schema: preserve untouched and block downgrade overwrites.
        v2StorageLocked = true;
        return createDefaultState();
      }
      if (!isValidV2Envelope(parsedV2)) {
        v2StorageLocked = true;
        return createDefaultState();
      }
      stateRevision = parsedV2.revision;
      return normalizeState(parsedV2.state);
    }

    const rawV1 = localStorage.getItem(STATE_STORAGE_KEY);
    if (rawV1 !== null) {
      const parsedV1 = JSON.parse(rawV1);
      if (parsedV1 && typeof parsedV1 === 'object' && !Array.isArray(parsedV1)) {
        const candidate = normalizeState(parsedV1);
        const envelope = buildV2Envelope(candidate, 1);
        const serialized = JSON.stringify(envelope);
        // Non-destructive migration: write v2 and verify read-back while keeping legacy v1 key intact.
        try {
          if (localStorage.getItem(STATE_STORAGE_V2_KEY) === null) {
            localStorage.setItem(STATE_STORAGE_V2_KEY, serialized);
            if (localStorage.getItem(STATE_STORAGE_V2_KEY) === serialized) stateRevision = 1;
          }
        } catch {}
        return candidate;
      }
    }
  } catch {}
  return createDefaultState();
}

function saveState(next) {
  if (v2StorageLocked) return;
  try {
    const existingRawV2 = localStorage.getItem(STATE_STORAGE_V2_KEY);
    if (existingRawV2 !== null) {
      let existingParsed;
      try {
        existingParsed = JSON.parse(existingRawV2);
      } catch {
        v2StorageLocked = true;
        return;
      }
      if ((typeof existingParsed?.schemaVersion === 'number' && existingParsed.schemaVersion > STATE_SCHEMA_VERSION) ||
          !isValidV2Envelope(existingParsed)) {
        v2StorageLocked = true;
        return;
      }
      stateRevision = Math.max(stateRevision, existingParsed.revision);
    }
    stateRevision += 1;
    const envelope = buildV2Envelope(next, stateRevision);
    localStorage.setItem(STATE_STORAGE_V2_KEY, JSON.stringify(envelope));
    // Lossless projection back to legacy key so rolling back to v001 retains all edits.
    localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(next));
  } catch {}
}

let state = loadState();
let dirtySinceLoad = false;
let activeMobileTab = 'assess';

function isSafeToReload() {
  return !dirtySinceLoad;
}

function checkLawReviewBanner(t) {
  const banner = el('lawReviewBanner');
  const txt = el('lawReviewText');
  if (!banner || !txt) return;
  const due = isLawReviewDue(new Date());
  banner.hidden = !due;
  if (due) {
    txt.textContent = t.lawReviewWarn.replace('{due}', LAW_META.reviewDue);
  }
}

function setInputIfIdle(id, value, force) {
  const node = el(id);
  if (!node) return;
  if (force || document.activeElement !== node) node.value = String(value);
}

function syncInputsFromState(force = false) {
  setInputIfIdle('propValueInput', state.propertyValueAed, force);
  el('propMortgagedCheck').checked = state.isMortgaged;
  setInputIfIdle('propBalanceInput', state.mortgageBalanceAed, force);
  setInputIfIdle('propShareInput', state.ownershipPct, force);
  el('propReadyBtn').setAttribute('aria-pressed', String(state.propertyStatus === 'ready'));
  el('propOffplanBtn').setAttribute('aria-pressed', String(state.propertyStatus === 'offplan'));
  el('propBalanceField').hidden = !state.isMortgaged;

  setInputIfIdle('proBasicInput', state.basicSalaryAed, force);
  setInputIfIdle('proAllowancesInput', state.allowancesAed, force);
  el('proDegreeCheck').checked = state.hasDegree;
  el('proContractCheck').checked = state.hasContract;

  setInputIfIdle('invCapitalInput', state.investorCapitalAed, force);
  setInputIfIdle('invTaxInput', state.companyAnnualTaxAed, force);
  el('invUnencumberedCheck').checked = state.isUnencumbered;
  el('invDepositBtn').setAttribute('aria-pressed', String(state.investorSubType === 'deposit'));
  el('invFundBtn').setAttribute('aria-pressed', String(state.investorSubType === 'fund'));
  el('invCompanyBtn').setAttribute('aria-pressed', String(state.investorSubType === 'company'));
  el('invTaxField').hidden = state.investorSubType !== 'company';

  el('pathPropertyBtn').setAttribute('aria-pressed', String(state.pathway === 'property'));
  el('pathProfessionalBtn').setAttribute('aria-pressed', String(state.pathway === 'professional'));
  el('pathInvestorBtn').setAttribute('aria-pressed', String(state.pathway === 'investor'));

  el('formProperty').hidden = state.pathway !== 'property';
  el('formProfessional').hidden = state.pathway !== 'professional';
  el('formInvestor').hidden = state.pathway !== 'investor';
}

function renderAssessment() {
  const code = currentLang();
  const t = messages[code];
  const { result } = assessVisa(state);

  const badgeClass = result.status === 'eligible'
    ? 'is-eligible'
    : result.status === 'conditional'
      ? 'is-conditional'
      : 'is-shortfall';
  const statusLabel = result.status === 'eligible'
    ? t.statusEligible
    : result.status === 'conditional'
      ? t.statusConditional
      : t.statusShortfall;

  const badge = el('statusBadge');
  badge.className = 'status-pill ' + badgeClass;
  badge.textContent = statusLabel;

  const mBadge = el('mobileBadge');
  mBadge.className = 'status-pill ' + badgeClass;
  mBadge.textContent = statusLabel;
  el('mobileQualifying').textContent = formatAed(result.qualifyingFils, code);
  el('mobileThreshold').textContent = formatAed(result.thresholdFils, code);

  const fill = el('progressFill');
  fill.className = 'progress-fill ' + (result.status === 'eligible' ? '' : badgeClass);
  fill.style.width = `${result.progressPct}%`;
  el('progressPctText').textContent = `${result.progressPct}%`;

  let verdictMsg = '';
  let pathwayTitle = '';
  if (result.pathway === 'property') {
    pathwayTitle = t.propTitle;
    verdictMsg = result.meetsAmount
      ? t.verdictPropPass
      : t.verdictPropFail.replace('{gap}', formatAed(result.shortfallFils, code));
    el('lblExtra').textContent = t.metricExtraProp;
    const ltvText = result.isMortgaged ? `\u2066${result.ltvPct}% LTV\u2069` : '\u20660% LTV\u2069';
    el('valExtra').textContent = `${formatAed(result.equityFils, code)} · ${ltvText}`;
  } else if (result.pathway === 'professional') {
    pathwayTitle = t.proTitle;
    if (result.status === 'eligible') verdictMsg = t.verdictProPass;
    else if (result.status === 'conditional') verdictMsg = t.verdictProCond;
    else if (result.packageTrap) verdictMsg = t.verdictProTrap.replace('{gap}', formatAed(result.shortfallFils, code));
    else verdictMsg = t.verdictProFail.replace('{gap}', formatAed(result.shortfallFils, code));
    el('lblExtra').textContent = t.metricExtraPro;
    el('valExtra').textContent = formatAed(result.totalFils, code);
  } else {
    pathwayTitle = t.invTitle;
    if (result.status === 'eligible') verdictMsg = t.verdictInvPass;
    else if (result.status === 'conditional') verdictMsg = t.verdictInvCond;
    else if (result.useTaxMeter) verdictMsg = t.verdictInvTaxFail.replace('{gap}', formatAed(result.shortfallFils, code));
    else verdictMsg = t.verdictInvFail.replace('{gap}', formatAed(result.shortfallFils, code));
    el('lblExtra').textContent = t.metricExtraInv;
    el('valExtra').textContent = result.useTaxMeter ? t.basisTax : t.basisCapital;
  }

  el('verdictTitle').textContent = pathwayTitle;
  el('verdictDetail').textContent = verdictMsg;
  el('valQualifying').textContent = formatAed(result.qualifyingFils, code);
  el('valThreshold').textContent = formatAed(result.thresholdFils, code);
  el('valGap').textContent = result.shortfallFils > 0
    ? formatAed(result.shortfallFils, code, t.gapPrefix)
    : formatAed(result.surplusFils, code, t.surplusPrefix);

  const docList = el('docList');
  docList.innerHTML = '';
  for (const docKey of result.docs) {
    const li = document.createElement('li');
    li.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
    const span = document.createElement('span');
    span.textContent = t[docKey] || docKey;
    li.append(span);
    docList.append(li);
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key] !== undefined) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'ae-golden-visa', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  checkLawReviewBanner(t);
  syncInputsFromState();
  renderAssessment();
}

function applyState(next, markDirty = true, forceInputs = false) {
  state = normalizeState(next);
  if (markDirty) dirtySinceLoad = true;
  saveState(state);
  syncInputsFromState(forceInputs);
  renderAssessment();
}

function setMobileTab(tabName) {
  activeMobileTab = tabName === 'checklist' ? 'checklist' : 'assess';
  el('tabAssess').setAttribute('aria-selected', String(activeMobileTab === 'assess'));
  el('tabChecklist').setAttribute('aria-selected', String(activeMobileTab === 'checklist'));
  el('panelAssess').classList.toggle('is-active', activeMobileTab === 'assess');
  el('panelChecklist').classList.toggle('is-active', activeMobileTab === 'checklist');
}

el('tabAssess').onclick = () => setMobileTab('assess');
el('tabChecklist').onclick = () => setMobileTab('checklist');

for (const btn of document.querySelectorAll('.pathway-btn')) {
  btn.onclick = () => applyState({ ...state, pathway: btn.dataset.pathway });
}

for (const btn of document.querySelectorAll('[data-prop-status]')) {
  btn.onclick = () => applyState({ ...state, propertyStatus: btn.dataset.propStatus });
}

for (const btn of document.querySelectorAll('[data-inv-type]')) {
  btn.onclick = () => applyState({ ...state, investorSubType: btn.dataset.invType });
}

for (const btn of document.querySelectorAll('.preset-btn')) {
  btn.onclick = () => {
    const target = btn.dataset.target;
    const val = Number(btn.dataset.val);
    if (target === 'propValue') applyState({ ...state, propertyValueAed: val }, true, true);
    else if (target === 'proBasic') applyState({ ...state, basicSalaryAed: val }, true, true);
    else if (target === 'invCapital') applyState({ ...state, investorCapitalAed: val }, true, true);
  };
}

for (const id of ['propValueInput', 'propBalanceInput', 'propShareInput', 'proBasicInput', 'proAllowancesInput', 'invCapitalInput', 'invTaxInput']) {
  el(id).addEventListener('blur', () => syncInputsFromState(true));
}

el('propValueInput').oninput = () => applyState({ ...state, propertyValueAed: clampAed(el('propValueInput').value, 0) });
el('propMortgagedCheck').onchange = () => applyState({ ...state, isMortgaged: el('propMortgagedCheck').checked });
el('propBalanceInput').oninput = () => applyState({ ...state, mortgageBalanceAed: clampAed(el('propBalanceInput').value, 0) });
el('propShareInput').oninput = () => applyState({ ...state, ownershipPct: clampPct(el('propShareInput').value, 100) });

el('proBasicInput').oninput = () => applyState({ ...state, basicSalaryAed: clampAed(el('proBasicInput').value, 0, 5_000_000) });
el('proAllowancesInput').oninput = () => applyState({ ...state, allowancesAed: clampAed(el('proAllowancesInput').value, 0, 5_000_000) });
el('proDegreeCheck').onchange = () => applyState({ ...state, hasDegree: el('proDegreeCheck').checked });
el('proContractCheck').onchange = () => applyState({ ...state, hasContract: el('proContractCheck').checked });

el('invCapitalInput').oninput = () => applyState({ ...state, investorCapitalAed: clampAed(el('invCapitalInput').value, 0) });
el('invTaxInput').oninput = () => applyState({ ...state, companyAnnualTaxAed: clampAed(el('invTaxInput').value, 0, 50_000_000) });
el('invUnencumberedCheck').onchange = () => applyState({ ...state, isUnencumbered: el('invUnencumberedCheck').checked });

el('sampleBtn').onclick = () => {
  const prev = { ...state };
  const sample = createDefaultState();
  sample.pathway = state.pathway;
  applyState(sample, true, true);
  showToast(messages[currentLang()].sampleLoaded, {
    onUndo: () => {
      applyState(prev, true, true);
      showToast(messages[currentLang()].restoredMsg);
    }
  });
};

el('clearBtn').onclick = () => {
  const prev = { ...state };
  applyState(createBlankState(state.pathway), true, true);
  showToast(messages[currentLang()].clearedMsg, {
    onUndo: () => {
      applyState(prev, true, true);
      showToast(messages[currentLang()].restoredMsg);
    }
  });
};

el('printBtn').onclick = () => window.print();

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(LANG_STORAGE_KEY, choice);
    else localStorage.removeItem(LANG_STORAGE_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
window.addEventListener('storage', event => {
  if (event.key !== STATE_STORAGE_V2_KEY || !event.newValue || v2StorageLocked || dirtySinceLoad) return;
  try {
    const parsed = JSON.parse(event.newValue);
    if (!isValidV2Envelope(parsed)) return;
    const incoming = normalizeState(parsed.state);
    if (canonicalJson(incoming) === canonicalJson(state)) return;
    stateRevision = Math.max(stateRevision, parsed.revision);
    state = incoming;
    syncInputsFromState(true);
    renderAssessment();
  } catch {}
});
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const code = currentLang();
    const t = messages[code];
    const { result } = assessVisa(state);
    const pathwayName = result.pathway === 'property'
      ? t.pathProperty
      : result.pathway === 'professional'
        ? t.pathProfessional
        : t.pathInvestor;
    const statusLabel = result.status === 'eligible'
      ? t.statusEligible
      : result.status === 'conditional'
        ? t.statusConditional
        : t.statusShortfall;
    const textLine = t.shareSummaryText
      .replace('{pathway}', pathwayName)
      .replace('{status}', statusLabel)
      .replace('{qualifying}', formatAed(result.qualifyingFils, code))
      .replace('{threshold}', formatAed(result.thresholdFils, code));
    const hash = encodeStateHash(state);
    const base = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const shareUrl = base ? base + hash : '';
    const summary = shareUrl ? `${textLine}\n${shareUrl}` : textLine;

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareUrl ? { title: t.appTitle, text: textLine, url: shareUrl } : { title: t.appTitle, text: textLine });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
