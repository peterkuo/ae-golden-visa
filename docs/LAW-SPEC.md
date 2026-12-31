# LAW-SPEC: UAE 10-Year Golden Visa Eligibility (AED 2M Property & AED 30,000 Salary) (`ae-golden-visa`)

## 1. Metadata & Effective Window
- **App Slug**: `ae-golden-visa`
- **Jurisdiction**: United Arab Emirates (AE — ICP / GDRFA / U.AE)
- **Statute / Scheme**: Cabinet Resolution No. 65 of 2022 (ICP Golden Residency — 10-Year Self-Sponsored Visa: Property Investment >= AED 2,000,000 OR Skilled Professional Monthly Salary >= AED 30,000 + Bachelor's Degree + MOHRE Level 1–2)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: AED; exact integer statutory thresholds.
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Official Portal of the UAE Government (U.AE) | Golden Visa — 10-Year Residency Categories (Real Estate Investors >= AED 2M; Skilled Professionals >= AED 30,000/mo) | https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa |
| S2 | Federal Authority for Identity, Citizenship, Customs & Port Security (ICP) | Golden Residency Services & Eligibility Criteria | https://icp.gov.ae/en/services/golden-residency/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `route` | enum | `property_investor` \| `skilled_professional` | `property_investor` | Primary Golden Visa pathway checked. |
| `totalPropertyValueAed` | number | `>= 0` | `2000000` | Combined title-deed/DLD property valuation in same emirate (`>= AED 2,000,000`). |
| `monthlySalaryAed` | number | `>= 0` | `30000` | Monthly salary (`>= AED 30,000`) for skilled professional route. |
| `hasBachelorsAndSkillLevel12` | boolean | `true` \| `false` | `true` | Attested Bachelor's degree + MOHRE Skill Level 1 or 2 contract required for salary route. |

### 3.2 Core Statutory Constants (2026 ICP / U.AE, S1, S2)
1. **Property Investor Route**: Combined official property value **`>= AED 2,000,000`** -> eligible for **10-year** Golden Visa (mortgaged & off-plan properties eligible under DLD/bank valuation rules).
2. **Skilled Professional Route**: Monthly salary **`>= AED 30,000`** AND attested Bachelor's degree AND MOHRE Skill Level 1–2 -> eligible for **10-year** Golden Visa.

### 3.3 Exact Calculation Algorithm
```text
if route == 'property_investor':
  eligible = (totalPropertyValueAed >= 2000000)
  shortfallAed = max(0, 2000000 - totalPropertyValueAed)
else:
  eligible = (monthlySalaryAed >= 30000) and hasBachelorsAndSkillLevel12
  shortfallAed = max(0, 30000 - monthlySalaryAed)
visaDurationYears = eligible ? 10 : 0
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Property value AED 2,000,000 exact -> eligible true, 10 years, shortfall AED 0)**: `route=property_investor, totalPropertyValueAed=2000000, eligible=true, visaDurationYears=10, shortfallAed=0` (S1).
2. **Case 2 (Property value AED 1,800,000 -> ineligible false, shortfall AED 200,000)**: `route=property_investor, totalPropertyValueAed=1800000, eligible=false, shortfallAed=200000` (S1).
3. **Case 3 (Skilled professional AED 30,000/mo + Bachelor's/Level 1 -> eligible true, 10 years)**: `route=skilled_professional, monthlySalaryAed=30000, hasBachelorsAndSkillLevel12=true, eligible=true, visaDurationYears=10` (S1, S2).
4. **Case 4 (Skilled professional AED 29,000/mo -> ineligible false, shortfall AED 1,000/mo)**: `route=skilled_professional, monthlySalaryAed=29000, hasBachelorsAndSkillLevel12=true, eligible=false, shortfallAed=1000` (S1).
5. **Case 5 (Salary AED 35,000/mo WITHOUT attested Bachelor's / Skill Level 1–2 -> ineligible false)**: `route=skilled_professional, monthlySalaryAed=35000, hasBachelorsAndSkillLevel12=false, eligible=false` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified UAE 2026 10-year Golden Visa thresholds (AED 2,000,000 property; AED 30,000/mo + Bachelor's/Skill Level 1-2) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B1 AE | `verified-enacted-in-force` | MATCH (LOW): calc.js matches all 2026 ICP/U.AE 10-year Golden Visa thresholds (AED 2M property / AED 30k salary + degree/Level 1-2) and all 5 spot checks. | S1, S2 |
