'use strict';

// UAE 10-Year Golden Visa Eligibility & Readiness Engine (calculator-kit adapter).
// All statutory arithmetic executes strictly inside the compiled BigInt deterministic DAG
// (`calc-kit.js` + `calc-descriptor.js`). This file preserves the existing public API surface,
// checklist mapping, and lossless legacy `#p=...` hash codec with zero duplicate math.

const _kit = (typeof globalThis !== 'undefined' && globalThis.CalculatorKit)
  ? globalThis.CalculatorKit
  : (typeof module !== 'undefined' && typeof require === 'function' ? require('./calc-kit.js') : null);
const _descriptor = (typeof globalThis !== 'undefined' && globalThis.CalculatorDescriptor)
  ? globalThis.CalculatorDescriptor
  : (typeof module !== 'undefined' && typeof require === 'function' ? require('./calc-descriptor.js') : null);

if (!_kit || !_descriptor) {
  throw new Error('calculator-kit runtime or descriptor failed to load');
}

const _engine = _kit.createCalculatorEngine(_descriptor);
const _params = _descriptor.params[_descriptor.ruleSets[0].paramsRef];

const LAW_META = Object.freeze({
  region: _descriptor.LAW_META.region,
  jurisdiction: _descriptor.LAW_META.jurisdiction,
  taxYear: String(_descriptor.LAW_META.taxYear),
  effectiveFrom: _descriptor.LAW_META.effectiveFrom,
  effectiveTo: _descriptor.LAW_META.effectiveTo,
  reviewDue: _descriptor.LAW_META.reviewDue,
  authority: _descriptor.LAW_META.authority,
  officialUrl: _descriptor.LAW_META.officialUrl,
  timeZone: _descriptor.LAW_META.timeZone,
  checkedAt: _descriptor.LAW_META.checkedAt
});

const AED_TO_FILS = 100;
const MAX_AED = Number(BigInt(_params.maxPropertyFils) / BigInt(AED_TO_FILS));
const PROPERTY_THRESHOLD_FILS = Number(_params.propertyThresholdFils);
const SALARY_BASIC_THRESHOLD_FILS = Number(_params.salaryBasicThresholdFils);
const INVESTOR_THRESHOLD_FILS = Number(_params.investorThresholdFils);
const COMPANY_TAX_THRESHOLD_FILS = Number(_params.companyTaxThresholdFils);
const PROPERTY_THRESHOLD_AED = PROPERTY_THRESHOLD_FILS / AED_TO_FILS;
const SALARY_BASIC_THRESHOLD_AED = SALARY_BASIC_THRESHOLD_FILS / AED_TO_FILS;
const INVESTOR_THRESHOLD_AED = INVESTOR_THRESHOLD_FILS / AED_TO_FILS;
const COMPANY_TAX_THRESHOLD_AED = COMPANY_TAX_THRESHOLD_FILS / AED_TO_FILS;

const PATHWAYS = Object.freeze(['property', 'professional', 'investor']);
const PROPERTY_STATUSES = Object.freeze(['ready', 'offplan']);
const INVESTOR_SUBTYPES = Object.freeze(['deposit', 'fund', 'company']);

function parseIsoDateUtc(isoDate) {
  const parsed = _kit.parseStrictIsoDate(String(isoDate || '').trim());
  if (parsed.status !== 'ok') return null;
  return Date.UTC(parsed.value.year, parsed.value.month - 1, parsed.value.day);
}

function isLawReviewDue(nowInput = new Date()) {
  const now = nowInput instanceof Date ? nowInput : new Date(nowInput);
  if (Number.isNaN(now.getTime())) return false;
  return _kit.checkLawReviewDue(LAW_META, now).due;
}

function clampAed(value, fallback = 0, maxAed = MAX_AED) {
  if (value === '' || value === null || value === undefined) return fallback;
  const cleaned = typeof value === 'string' ? value.replace(/[,\s_]/g, '') : value;
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(maxAed, Math.max(0, Math.round(n * AED_TO_FILS) / AED_TO_FILS));
}

function toFils(aedInput, fallbackAed = 0, maxAed = MAX_AED) {
  const aed = clampAed(aedInput, fallbackAed, maxAed);
  return Math.round(aed * AED_TO_FILS);
}

function fromFils(fils) {
  return Math.round(Number(fils) || 0) / AED_TO_FILS;
}

function toDecimalAedString(aedInput, fallbackAed = 0, maxAed = MAX_AED) {
  const fils = toFils(aedInput, fallbackAed, maxAed);
  return _kit.formatMinorToDecimalString(BigInt(fils), 2, '.');
}

function clampPct(value, fallback = 100) {
  if (value === '' || value === null || value === undefined) return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(100, Math.max(1, Math.round(n)));
}

function createDefaultState() {
  return {
    pathway: 'property',
    propertyValueAed: 2_200_000,
    isMortgaged: true,
    mortgageBalanceAed: 900_000,
    ownershipPct: 100,
    propertyStatus: 'ready',
    basicSalaryAed: 32_000,
    allowancesAed: 8_000,
    hasDegree: true,
    hasContract: true,
    investorSubType: 'deposit',
    investorCapitalAed: 2_000_000,
    companyAnnualTaxAed: 0,
    isUnencumbered: true
  };
}

function createBlankState(pathway = 'property') {
  return {
    pathway: PATHWAYS.includes(pathway) ? pathway : 'property',
    propertyValueAed: 0,
    isMortgaged: false,
    mortgageBalanceAed: 0,
    ownershipPct: 100,
    propertyStatus: 'ready',
    basicSalaryAed: 0,
    allowancesAed: 0,
    hasDegree: false,
    hasContract: false,
    investorSubType: 'deposit',
    investorCapitalAed: 0,
    companyAnnualTaxAed: 0,
    isUnencumbered: false
  };
}

function normalizeState(input = {}) {
  const def = createDefaultState();
  const pathway = PATHWAYS.includes(input.pathway) ? input.pathway : def.pathway;
  const propertyValueAed = clampAed(input.propertyValueAed, def.propertyValueAed);
  const isMortgaged = typeof input.isMortgaged === 'boolean' ? input.isMortgaged : def.isMortgaged;
  const rawMortgage = clampAed(input.mortgageBalanceAed, def.mortgageBalanceAed);
  const mortgageBalanceAed = isMortgaged ? Math.min(propertyValueAed, rawMortgage) : 0;
  const ownershipPct = clampPct(input.ownershipPct, def.ownershipPct);
  const propertyStatus = PROPERTY_STATUSES.includes(input.propertyStatus) ? input.propertyStatus : def.propertyStatus;

  const basicSalaryAed = clampAed(input.basicSalaryAed, def.basicSalaryAed, 5_000_000);
  const allowancesAed = clampAed(input.allowancesAed, def.allowancesAed, 5_000_000);
  const hasDegree = typeof input.hasDegree === 'boolean' ? input.hasDegree : def.hasDegree;
  const hasContract = typeof input.hasContract === 'boolean' ? input.hasContract : def.hasContract;

  const investorSubType = INVESTOR_SUBTYPES.includes(input.investorSubType) ? input.investorSubType : def.investorSubType;
  const investorCapitalAed = clampAed(input.investorCapitalAed, def.investorCapitalAed);
  const companyAnnualTaxAed = clampAed(input.companyAnnualTaxAed, def.companyAnnualTaxAed, 50_000_000);
  const isUnencumbered = typeof input.isUnencumbered === 'boolean' ? input.isUnencumbered : def.isUnencumbered;

  return {
    pathway,
    propertyValueAed,
    isMortgaged,
    mortgageBalanceAed,
    ownershipPct,
    propertyStatus,
    basicSalaryAed,
    allowancesAed,
    hasDegree,
    hasContract,
    investorSubType,
    investorCapitalAed,
    companyAnnualTaxAed,
    isUnencumbered
  };
}

function evaluateCore(rawInputs, evaluationDate = LAW_META.effectiveFrom) {
  const res = _engine.evaluate(rawInputs, { evaluationDate });
  if (!res.actionsAllowed || !res.snapshot) {
    throw new Error(`calculator-kit rejected evaluation (${res.errorField}: ${res.reason})`);
  }
  return res.snapshot.outputs;
}

function evaluateWithKit(rawInputs, options = {}) {
  return _engine.evaluate(rawInputs, options);
}

function assessProperty(cfg = {}) {
  const isMortgaged = Boolean(cfg.isMortgaged);
  const sharePct = clampPct(cfg.ownershipPct, 100);
  const propertyStatus = PROPERTY_STATUSES.includes(cfg.propertyStatus) ? cfg.propertyStatus : 'ready';
  const out = evaluateCore({
    pathway: 'property',
    propertyValueAed: toDecimalAedString(cfg.propertyValueAed, 0),
    isMortgaged,
    mortgageBalanceAed: isMortgaged ? toDecimalAedString(cfg.mortgageBalanceAed, 0) : '0.00',
    ownershipPct: String(sharePct),
    propertyStatus,
    basicSalaryAed: '0.00',
    allowancesAed: '0.00',
    hasDegree: false,
    hasContract: false,
    investorSubType: 'deposit',
    investorCapitalAed: '0.00',
    companyAnnualTaxAed: '0.00',
    isUnencumbered: false
  });

  const docs = [
    propertyStatus === 'offplan' ? 'docOqood' : 'docTitleDeed',
    ...(isMortgaged ? ['docBankNoc', 'docLoanStatement'] : []),
    ...(sharePct < 100 ? ['docOwnershipNote'] : []),
    'docPassport',
    'docInsurance'
  ];

  return {
    pathway: 'property',
    status: out.propStatusCode,
    meetsAmount: out.propMeetsAmount,
    visaDurationYears: Number(out.visaDurationYears),
    valueFils: Number(out.propValueFils),
    mortgageFils: Number(out.propMortgageFils),
    equityFils: Number(out.propEquityFils),
    qualifyingFils: Number(out.propQualifyingFils),
    thresholdFils: PROPERTY_THRESHOLD_FILS,
    shortfallFils: Number(out.propShortfallFils),
    surplusFils: Number(out.propSurplusFils),
    sharePct,
    ltvPct: Number(out.propLtvTenths) / 10,
    progressPct: Number(out.propProgressTenths) / 10,
    propertyStatus,
    isMortgaged,
    docs
  };
}

function assessProfessional(cfg = {}) {
  const hasDegree = Boolean(cfg.hasDegree);
  const hasContract = Boolean(cfg.hasContract);
  const out = evaluateCore({
    pathway: 'professional',
    propertyValueAed: '0.00',
    isMortgaged: false,
    mortgageBalanceAed: '0.00',
    ownershipPct: '100',
    propertyStatus: 'ready',
    basicSalaryAed: toDecimalAedString(cfg.basicSalaryAed, 0, 5_000_000),
    allowancesAed: toDecimalAedString(cfg.allowancesAed, 0, 5_000_000),
    hasDegree,
    hasContract,
    investorSubType: 'deposit',
    investorCapitalAed: '0.00',
    companyAnnualTaxAed: '0.00',
    isUnencumbered: false
  });

  const docs = [
    'docMohreContract',
    'docSalaryCert',
    'docBankStatements6m',
    'docAttestedDegree',
    'docPassport',
    'docInsurance'
  ];

  return {
    pathway: 'professional',
    status: out.proStatusCode,
    meetsAmount: out.proMeetsAmount,
    visaDurationYears: Number(out.visaDurationYears),
    packageTrap: out.proPackageTrap,
    basicFils: Number(out.proBasicFils),
    allowancesFils: Number(out.proAllowancesFils),
    totalFils: Number(out.proTotalFils),
    qualifyingFils: Number(out.proBasicFils),
    thresholdFils: SALARY_BASIC_THRESHOLD_FILS,
    shortfallFils: Number(out.proShortfallFils),
    surplusFils: Number(out.proSurplusFils),
    progressPct: Number(out.proProgressTenths) / 10,
    hasDegree,
    hasContract,
    docs
  };
}

function assessInvestor(cfg = {}) {
  const subType = INVESTOR_SUBTYPES.includes(cfg.investorSubType) ? cfg.investorSubType : 'deposit';
  const isUnencumbered = Boolean(cfg.isUnencumbered);
  const out = evaluateCore({
    pathway: 'investor',
    propertyValueAed: '0.00',
    isMortgaged: false,
    mortgageBalanceAed: '0.00',
    ownershipPct: '100',
    propertyStatus: 'ready',
    basicSalaryAed: '0.00',
    allowancesAed: '0.00',
    hasDegree: false,
    hasContract: false,
    investorSubType: subType,
    investorCapitalAed: toDecimalAedString(cfg.investorCapitalAed, 0),
    companyAnnualTaxAed: subType === 'company' ? toDecimalAedString(cfg.companyAnnualTaxAed, 0, 50_000_000) : '0.00',
    isUnencumbered
  });

  const docs = [
    subType === 'deposit'
      ? 'docDepositLetter'
      : subType === 'fund'
        ? 'docFundLetter'
        : out.invMeetsTax && !out.invMeetsCapital
          ? 'docFtaTaxReceipt'
          : 'docTradeLicense',
    'docUnencumberedNote',
    'docPassport',
    'docInsurance'
  ];

  return {
    pathway: 'investor',
    subType,
    status: out.invStatusCode,
    meetsAmount: out.invMeetsAmount,
    visaDurationYears: Number(out.visaDurationYears),
    meetsCapital: out.invMeetsCapital,
    meetsTax: out.invMeetsTax,
    useTaxMeter: out.invUseTaxMeter,
    capitalFils: Number(out.invCapitalFils),
    taxFils: Number(out.invTaxFils),
    qualifyingFils: Number(out.invActiveValueFils),
    thresholdFils: Number(out.invActiveThresholdFils),
    shortfallFils: Number(out.invShortfallFils),
    surplusFils: Number(out.invSurplusFils),
    progressPct: Number(out.invProgressTenths) / 10,
    isUnencumbered,
    docs
  };
}

function assessVisa(input) {
  const config = normalizeState(input);
  let result;
  if (config.pathway === 'professional') result = assessProfessional(config);
  else if (config.pathway === 'investor') result = assessInvestor(config);
  else result = assessProperty(config);
  return { config, result };
}

function encodeStateHash(input) {
  const s = normalizeState(input);
  const params = new URLSearchParams();
  params.set('p', s.pathway);
  if (s.pathway === 'property') {
    params.set('pv', String(s.propertyValueAed));
    params.set('mg', s.isMortgaged ? '1' : '0');
    if (s.isMortgaged) params.set('mb', String(s.mortgageBalanceAed));
    if (s.ownershipPct !== 100) params.set('op', String(s.ownershipPct));
    params.set('ps', s.propertyStatus);
  } else if (s.pathway === 'professional') {
    params.set('bs', String(s.basicSalaryAed));
    params.set('al', String(s.allowancesAed));
    params.set('dg', s.hasDegree ? '1' : '0');
    params.set('ct', s.hasContract ? '1' : '0');
  } else {
    params.set('is', s.investorSubType);
    params.set('ic', String(s.investorCapitalAed));
    if (s.investorSubType === 'company' && s.companyAnnualTaxAed > 0) {
      params.set('tx', String(s.companyAnnualTaxAed));
    }
    params.set('ue', s.isUnencumbered ? '1' : '0');
  }
  return '#' + params.toString();
}

function decodeStateHash(hashStr) {
  const raw = String(hashStr || '').replace(/^#/, '');
  if (!raw || !raw.includes('=')) return null;
  const params = new URLSearchParams(raw);
  const p = params.get('p');
  if (!PATHWAYS.includes(p)) return null;
  const base = createBlankState(p);
  if (p === 'property') {
    base.propertyValueAed = clampAed(params.get('pv'), 0);
    base.isMortgaged = params.get('mg') === '1';
    base.mortgageBalanceAed = base.isMortgaged ? clampAed(params.get('mb'), 0) : 0;
    base.ownershipPct = clampPct(params.get('op'), 100);
    if (PROPERTY_STATUSES.includes(params.get('ps'))) base.propertyStatus = params.get('ps');
  } else if (p === 'professional') {
    base.basicSalaryAed = clampAed(params.get('bs'), 0, 5_000_000);
    base.allowancesAed = clampAed(params.get('al'), 0, 5_000_000);
    base.hasDegree = params.get('dg') === '1';
    base.hasContract = params.get('ct') === '1';
  } else {
    if (INVESTOR_SUBTYPES.includes(params.get('is'))) base.investorSubType = params.get('is');
    base.investorCapitalAed = clampAed(params.get('ic'), 0);
    base.companyAnnualTaxAed = clampAed(params.get('tx'), 0, 50_000_000);
    base.isUnencumbered = params.get('ue') === '1';
  }
  return normalizeState(base);
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    ENGINE_VERSION: _kit.ENGINE_VERSION,
    AED_TO_FILS,
    MAX_AED,
    PROPERTY_THRESHOLD_AED,
    SALARY_BASIC_THRESHOLD_AED,
    INVESTOR_THRESHOLD_AED,
    COMPANY_TAX_THRESHOLD_AED,
    PROPERTY_THRESHOLD_FILS,
    SALARY_BASIC_THRESHOLD_FILS,
    INVESTOR_THRESHOLD_FILS,
    COMPANY_TAX_THRESHOLD_FILS,
    parseIsoDateUtc,
    isLawReviewDue,
    clampAed,
    toFils,
    fromFils,
    clampPct,
    createDefaultState,
    createBlankState,
    normalizeState,
    assessProperty,
    assessProfessional,
    assessInvestor,
    assessVisa,
    evaluateWithKit,
    encodeStateHash,
    decodeStateHash
  };
}
