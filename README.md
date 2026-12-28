# UAE Golden Visa Checker

Offline self-assessment tool for the **United Arab Emirates (UAE) 10-Year Golden Visa** (`data-region="AE"`). Check eligibility across the three primary residency pathways, calculate shortfalls or net property equity with zero floating-point drift, review tailored ICP / GDRFA document checklists, and print a clean A4 summary.

## Key Pathways Covered (2025–2026 Rules)

1. **Real Estate Investor (`≥ AED 2,000,000`)**
   - Supports ready properties (Title Deed) and off-plan (Oqood).
   - Models mortgaged properties (reflecting the waived AED 1M paid-up equity floor, calculating net equity & LTV%, and adding the Bank NOC & loan statement to the checklist) plus optional joint ownership share %.
2. **Highly Skilled Professional (`≥ AED 30,000` Monthly Basic Salary)**
   - Explicitly separates **basic salary** from **allowances** (housing/transport) to catch the common "total package ≥ 30k but basic < 30k" eligibility trap.
   - Checks MoE-attested Bachelor's degree (or equivalency) and valid MOHRE Skill Level 1 or 2 contract readiness.
3. **Public Investment / Bank Deposit (`≥ AED 2,000,000`)**
   - Covers 2-year accredited UAE bank fixed deposits, accredited UAE investment funds, and UAE company capital (including the alternative `≥ AED 250,000` annual FTA tax contribution track).

## Privacy, Languages & Offline Guarantee

- **100% Local & Private**: Zero server uploads, zero external runtime CDNs, and URL `#` fragment state sharing.
- **Bilingual (`en` / `ar`)**: Full English and Arabic (`dir="rtl"`) UI with automatic browser language detection (`ar-*` → Arabic, all other languages → English).
- **Portable Offline HTML**: Download a self-contained `offline.html` (`Ctrl+S` / `⌘S`) or install as a PWA with manual update control.

## Disclaimer

For local self-assessment reference only. Not official legal, immigration, or government advice. Rules reflect UAE ICP / GDRFA Dubai 2025–2026 Golden Visa criteria.

## Development & Verification

```powershell
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs . --strict
node ../webapp-kit/tools/stability-smoke.mjs ae-golden-visa
```

MIT License · by TaiOne
