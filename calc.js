'use strict';

// UAE 10-Year Golden Visa Eligibility & Readiness Engine
// Pure integer-fils (1 AED = 100 fils) & Date.UTC() logic. Zero external dependencies.

const LAW_META = Object.freeze({
  region: 'AE',
  taxYear: '2025-2026',
  effectiveFrom: '2024-01-01',
  reviewDue: '2027-01-01',
  authority: 'UAE ICP / GDRFA Dubai',
  officialUrl: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa'
});

const AED_TO_FILS = 100;
const MAX_AED = 100_000_000;
const PROPERTY_THRESHOLD_AED = 2_000_000;
const SALARY_BASIC_THRESHOLD_AED = 30_000;
const INVESTOR_THRESHOLD_AED = 2_000_000;
const COMPANY_TAX_THRESHOLD_AED = 250_000;

const PROPERTY_THRESHOLD_FILS = PROPERTY_THRESHOLD_AED * AED_TO_FILS;
const SALARY_BASIC_THRESHOLD_FILS = SALARY_BASIC_THRESHOLD_AED * AED_TO_FILS;
const INVESTOR_THRESHOLD_FILS = INVESTOR_THRESHOLD_AED * AED_TO_FILS;
const COMPANY_TAX_THRESHOLD_FILS = COMPANY_TAX_THRESHOLD_AED * AED_TO_FILS;

const PATHWAYS = Object.freeze(['property', 'professional', 'investor']);
const PROPERTY_STATUSES = Object.freeze(['ready', 'offplan']);
const INVESTOR_SUBTYPES = Object.freeze(['deposit', 'fund', 'company']);

function parseIsoDateUtc(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const ms = Date.UTC(year, month - 1, day);
  const d = new Date(ms);
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
  return ms;
}

function isLawReviewDue(nowInput = new Date()) {
  const dueMs = parseIsoDateUtc(LAW_META.reviewDue);
  if (dueMs === null) return false;
  const now = nowInput instanceof Date ? nowInput : new Date(nowInput);
  if (Number.isNaN(now.getTime())) return false;
  const todayUtcMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return todayUtcMs > dueMs;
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

function assessProperty(cfg) {
  const valueFils = toFils(cfg.propertyValueAed, 0);
  const mortgageFils = cfg.isMortgaged ? Math.min(valueFils, toFils(cfg.mortgageBalanceAed, 0)) : 0;
  const equityFils = valueFils - mortgageFils;
  const sharePct = clampPct(cfg.ownershipPct, 100);
  const qualifyingFils = Math.round((valueFils * sharePct) / 100);
  const shortfallFils = Math.max(0, PROPERTY_THRESHOLD_FILS - qualifyingFils);
  const surplusFils = Math.max(0, qualifyingFils - PROPERTY_THRESHOLD_FILS);
  const ltvPct = valueFils > 0 ? Math.round((mortgageFils / valueFils) * 1000) / 10 : 0;
  const progressPct = Math.min(100, Math.round((qualifyingFils / PROPERTY_THRESHOLD_FILS) * 1000) / 10);
  const meetsAmount = qualifyingFils >= PROPERTY_THRESHOLD_FILS;
  const status = meetsAmount ? 'eligible' : 'ineligible';

  const docs = [
    cfg.propertyStatus === 'offplan' ? 'docOqood' : 'docTitleDeed',
    ...(cfg.isMortgaged ? ['docBankNoc', 'docLoanStatement'] : []),
    ...(sharePct < 100 ? ['docOwnershipNote'] : []),
    'docPassport',
    'docInsurance'
  ];

  return {
    pathway: 'property',
    status,
    meetsAmount,
    valueFils,
    mortgageFils,
    equityFils,
    qualifyingFils,
    thresholdFils: PROPERTY_THRESHOLD_FILS,
    shortfallFils,
    surplusFils,
    sharePct,
    ltvPct,
    progressPct,
    propertyStatus: cfg.propertyStatus,
    isMortgaged: cfg.isMortgaged,
    docs
  };
}

function assessProfessional(cfg) {
  const basicFils = toFils(cfg.basicSalaryAed, 0, 5_000_000);
  const allowancesFils = toFils(cfg.allowancesAed, 0, 5_000_000);
  const totalFils = basicFils + allowancesFils;
  const shortfallFils = Math.max(0, SALARY_BASIC_THRESHOLD_FILS - basicFils);
  const surplusFils = Math.max(0, basicFils - SALARY_BASIC_THRESHOLD_FILS);
  const progressPct = Math.min(100, Math.round((basicFils / SALARY_BASIC_THRESHOLD_FILS) * 1000) / 10);
  const meetsAmount = basicFils >= SALARY_BASIC_THRESHOLD_FILS;
  const packageTrap = !meetsAmount && totalFils >= SALARY_BASIC_THRESHOLD_FILS;

  let status = 'ineligible';
  if (meetsAmount && cfg.hasDegree && cfg.hasContract) status = 'eligible';
  else if (meetsAmount) status = 'conditional';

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
    status,
    meetsAmount,
    packageTrap,
    basicFils,
    allowancesFils,
    totalFils,
    qualifyingFils: basicFils,
    thresholdFils: SALARY_BASIC_THRESHOLD_FILS,
    shortfallFils,
    surplusFils,
    progressPct,
    hasDegree: cfg.hasDegree,
    hasContract: cfg.hasContract,
    docs
  };
}

function assessInvestor(cfg) {
  const capitalFils = toFils(cfg.investorCapitalAed, 0);
  const taxFils = cfg.investorSubType === 'company' ? toFils(cfg.companyAnnualTaxAed, 0, 50_000_000) : 0;
  const meetsCapital = capitalFils >= INVESTOR_THRESHOLD_FILS;
  const meetsTax = cfg.investorSubType === 'company' && taxFils >= COMPANY_TAX_THRESHOLD_FILS;
  const meetsAmount = meetsCapital || meetsTax;

  const useTaxMeter = cfg.investorSubType === 'company' && !meetsCapital && taxFils > 0;
  const activeThresholdFils = useTaxMeter ? COMPANY_TAX_THRESHOLD_FILS : INVESTOR_THRESHOLD_FILS;
  const activeValueFils = useTaxMeter ? taxFils : capitalFils;
  const shortfallFils = meetsAmount ? 0 : Math.max(0, activeThresholdFils - activeValueFils);
  const surplusFils = meetsAmount ? Math.max(0, activeValueFils - activeThresholdFils) : 0;
  const progressPct = meetsAmount ? 100 : Math.min(100, Math.round((activeValueFils / activeThresholdFils) * 1000) / 10);

  let status = 'ineligible';
  if (meetsAmount && cfg.isUnencumbered) status = 'eligible';
  else if (meetsAmount) status = 'conditional';

  const docs = [
    cfg.investorSubType === 'deposit'
      ? 'docDepositLetter'
      : cfg.investorSubType === 'fund'
        ? 'docFundLetter'
        : meetsTax && !meetsCapital
          ? 'docFtaTaxReceipt'
          : 'docTradeLicense',
    'docUnencumberedNote',
    'docPassport',
    'docInsurance'
  ];

  return {
    pathway: 'investor',
    subType: cfg.investorSubType,
    status,
    meetsAmount,
    meetsCapital,
    meetsTax,
    useTaxMeter,
    capitalFils,
    taxFils,
    qualifyingFils: activeValueFils,
    thresholdFils: activeThresholdFils,
    shortfallFils,
    surplusFils,
    progressPct,
    isUnencumbered: cfg.isUnencumbered,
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
    encodeStateHash,
    decodeStateHash
  };
}
