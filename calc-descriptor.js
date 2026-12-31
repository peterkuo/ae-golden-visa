'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "ae-golden-visa",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AE",
    "jurisdiction": "AE-Federal",
    "taxYear": "2025-2026",
    "effectiveFrom": "2024-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "UAE ICP / GDRFA Dubai",
    "officialUrl": "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa",
    "checkedAt": "2026-12-31",
    "timeZone": "Asia/Dubai",
    "sources": [
      "Cabinet Resolution No. 65 of 2022 (ICP Golden Residency — 10-Year Visa)",
      "U.AE Golden Visa Portal (Property >= AED 2M incl. mortgage rules; Skilled Professional >= AED 30,000 basic salary + attested Bachelor's degree + MOHRE Level 1-2; Public Investment >= AED 2M deposit/fund/capital or >= AED 250,000 annual FTA tax)",
      "ICP Golden Residency Services (https://icp.gov.ae/en/services/golden-residency/)"
    ],
    "exclusions": [
      "Does not evaluate Emirates ID medical exam results, security clearance, or sponsor-specific discretionary approvals",
      "Does not cover specialized nominations (scientists, creatives, exceptional talents, outstanding students)"
    ],
    "assumptions": [
      "2024+ update: AED 1,000,000 paid-up mortgage equity floor waived for qualifying properties valued >= AED 2,000,000 with approved bank NOC",
      "Skilled Professional threshold checks monthly basic salary only, excluding housing/transport allowances",
      "All AED values computed in exact BigInt fils (1 AED = 100 fils) with HALF_UP rounding"
    ]
  },
  "ruleSets": [
    {
      "id": "ae-gv-2024-2026",
      "from": "2024-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "ae2026"
    }
  ],
  "format": {
    "currency": "AED",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "pathway",
      "type": "enum",
      "options": [
        "property",
        "professional",
        "investor"
      ],
      "default": "property",
      "privacy": "public",
      "required": true
    },
    {
      "id": "propertyValueAed",
      "type": "money",
      "min": "0",
      "max": "10000000000",
      "default": "2200000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "isMortgaged",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "mortgageBalanceAed",
      "type": "money",
      "min": "0",
      "max": "10000000000",
      "default": "900000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "ownershipPct",
      "type": "integer",
      "min": "1",
      "max": "100",
      "default": "100",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "propertyStatus",
      "type": "enum",
      "options": [
        "ready",
        "offplan"
      ],
      "default": "ready",
      "privacy": "public",
      "required": true
    },
    {
      "id": "basicSalaryAed",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "32000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "allowancesAed",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "8000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasDegree",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "hasContract",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    },
    {
      "id": "investorSubType",
      "type": "enum",
      "options": [
        "deposit",
        "fund",
        "company"
      ],
      "default": "deposit",
      "privacy": "public",
      "required": true
    },
    {
      "id": "investorCapitalAed",
      "type": "money",
      "min": "0",
      "max": "10000000000",
      "default": "2000000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "companyAnnualTaxAed",
      "type": "money",
      "min": "0",
      "max": "5000000000",
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "isUnencumbered",
      "type": "boolean",
      "default": true,
      "privacy": "public",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "property-mortgaged-2m2",
      "kind": "synthetic",
      "values": {
        "pathway": "property",
        "propertyValueAed": "2200000",
        "isMortgaged": true,
        "mortgageBalanceAed": "900000",
        "ownershipPct": "100",
        "propertyStatus": "ready"
      }
    },
    {
      "id": "professional-32k-basic",
      "kind": "synthetic",
      "values": {
        "pathway": "professional",
        "basicSalaryAed": "32000",
        "allowancesAed": "8000",
        "hasDegree": true,
        "hasContract": true
      }
    },
    {
      "id": "investor-deposit-2m",
      "kind": "synthetic",
      "values": {
        "pathway": "investor",
        "investorSubType": "deposit",
        "investorCapitalAed": "2000000",
        "companyAnnualTaxAed": "0",
        "isUnencumbered": true
      }
    }
  ],
  "params": {
    "ae2026": {
      "propertyThresholdFils": "200000000",
      "salaryBasicThresholdFils": "3000000",
      "investorThresholdFils": "200000000",
      "companyTaxThresholdFils": "25000000",
      "visaDurationYears": "10",
      "progressFullTenths": "1000",
      "progressBelowMaxTenths": "999",
      "maxPropertyFils": "10000000000",
      "maxSalaryFils": "500000000",
      "maxTaxFils": "5000000000"
    }
  },
  "nodes": [
    {
      "id": "isPathProperty",
      "op": "logic.eq",
      "args": [
        "$in.pathway",
        {
          "literal": "property"
        }
      ]
    },
    {
      "id": "isPathProfessional",
      "op": "logic.eq",
      "args": [
        "$in.pathway",
        {
          "literal": "professional"
        }
      ]
    },
    {
      "id": "isPathInvestor",
      "op": "logic.eq",
      "args": [
        "$in.pathway",
        {
          "literal": "investor"
        }
      ]
    },
    {
      "id": "propValueFils",
      "op": "round.clamp",
      "args": [
        "$in.propertyValueAed"
      ],
      "hardMin": {
        "minor": "0"
      },
      "hardMax": "$p.maxPropertyFils"
    },
    {
      "id": "propRawMortgageFils",
      "op": "logic.if",
      "args": [
        "$in.isMortgaged",
        "$in.mortgageBalanceAed",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "propMortgageFils",
      "op": "math.min",
      "args": [
        "$n.propRawMortgageFils",
        "$n.propValueFils"
      ]
    },
    {
      "id": "propEquityFils",
      "op": "math.sub",
      "args": [
        "$n.propValueFils",
        "$n.propMortgageFils"
      ]
    },
    {
      "id": "propQualifyingFils",
      "op": "math.mulDivRound",
      "args": [
        "$n.propValueFils",
        "$in.ownershipPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "propShortfallRaw",
      "op": "math.sub",
      "args": [
        "$p.propertyThresholdFils",
        "$n.propQualifyingFils"
      ]
    },
    {
      "id": "propShortfallFils",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.propShortfallRaw"
      ]
    },
    {
      "id": "propSurplusRaw",
      "op": "math.sub",
      "args": [
        "$n.propQualifyingFils",
        "$p.propertyThresholdFils"
      ]
    },
    {
      "id": "propSurplusFils",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.propSurplusRaw"
      ]
    },
    {
      "id": "propValuePositive",
      "op": "logic.gt",
      "args": [
        "$n.propValueFils",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "propSafeDenom",
      "op": "logic.if",
      "args": [
        "$n.propValuePositive",
        "$n.propValueFils",
        {
          "minor": "1"
        }
      ]
    },
    {
      "id": "propLtvRawTenths",
      "op": "math.mulDivRound",
      "args": [
        "$n.propMortgageFils",
        {
          "int": "1000"
        },
        "$n.propSafeDenom"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "propLtvTenths",
      "op": "logic.if",
      "args": [
        "$n.propValuePositive",
        "$n.propLtvRawTenths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "propMeetsAmount",
      "op": "logic.gte",
      "args": [
        "$n.propQualifyingFils",
        "$p.propertyThresholdFils"
      ]
    },
    {
      "id": "propProgressRawTenths",
      "op": "math.mulDivRound",
      "args": [
        "$n.propQualifyingFils",
        {
          "int": "1000"
        },
        "$p.propertyThresholdFils"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "propProgressCappedBelow",
      "op": "math.min",
      "args": [
        "$n.propProgressRawTenths",
        "$p.progressBelowMaxTenths"
      ]
    },
    {
      "id": "propProgressTenths",
      "op": "logic.if",
      "args": [
        "$n.propMeetsAmount",
        {
          "int": "1000"
        },
        "$n.propProgressCappedBelow"
      ]
    },
    {
      "id": "propStatusCode",
      "op": "logic.if",
      "args": [
        "$n.propMeetsAmount",
        {
          "literal": "eligible"
        },
        {
          "literal": "ineligible"
        }
      ]
    },
    {
      "id": "proBasicFils",
      "op": "round.clamp",
      "args": [
        "$in.basicSalaryAed"
      ],
      "hardMin": {
        "minor": "0"
      },
      "hardMax": "$p.maxSalaryFils"
    },
    {
      "id": "proAllowancesFils",
      "op": "round.clamp",
      "args": [
        "$in.allowancesAed"
      ],
      "hardMin": {
        "minor": "0"
      },
      "hardMax": "$p.maxSalaryFils"
    },
    {
      "id": "proTotalFils",
      "op": "math.add",
      "args": [
        "$n.proBasicFils",
        "$n.proAllowancesFils"
      ]
    },
    {
      "id": "proShortfallRaw",
      "op": "math.sub",
      "args": [
        "$p.salaryBasicThresholdFils",
        "$n.proBasicFils"
      ]
    },
    {
      "id": "proShortfallFils",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.proShortfallRaw"
      ]
    },
    {
      "id": "proSurplusRaw",
      "op": "math.sub",
      "args": [
        "$n.proBasicFils",
        "$p.salaryBasicThresholdFils"
      ]
    },
    {
      "id": "proSurplusFils",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.proSurplusRaw"
      ]
    },
    {
      "id": "proMeetsAmount",
      "op": "logic.gte",
      "args": [
        "$n.proBasicFils",
        "$p.salaryBasicThresholdFils"
      ]
    },
    {
      "id": "proTotalMeets",
      "op": "logic.gte",
      "args": [
        "$n.proTotalFils",
        "$p.salaryBasicThresholdFils"
      ]
    },
    {
      "id": "proNotMeetsAmount",
      "op": "logic.not",
      "args": [
        "$n.proMeetsAmount"
      ]
    },
    {
      "id": "proPackageTrap",
      "op": "logic.and",
      "args": [
        "$n.proNotMeetsAmount",
        "$n.proTotalMeets"
      ]
    },
    {
      "id": "proHasBothCreds",
      "op": "logic.and",
      "args": [
        "$in.hasDegree",
        "$in.hasContract"
      ]
    },
    {
      "id": "proStatusIfMeets",
      "op": "logic.if",
      "args": [
        "$n.proHasBothCreds",
        {
          "literal": "eligible"
        },
        {
          "literal": "conditional"
        }
      ]
    },
    {
      "id": "proStatusCode",
      "op": "logic.if",
      "args": [
        "$n.proMeetsAmount",
        "$n.proStatusIfMeets",
        {
          "literal": "ineligible"
        }
      ]
    },
    {
      "id": "proProgressRawTenths",
      "op": "math.mulDivRound",
      "args": [
        "$n.proBasicFils",
        {
          "int": "1000"
        },
        "$p.salaryBasicThresholdFils"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "proProgressCappedBelow",
      "op": "math.min",
      "args": [
        "$n.proProgressRawTenths",
        "$p.progressBelowMaxTenths"
      ]
    },
    {
      "id": "proProgressTenths",
      "op": "logic.if",
      "args": [
        "$n.proMeetsAmount",
        {
          "int": "1000"
        },
        "$n.proProgressCappedBelow"
      ]
    },
    {
      "id": "isInvCompany",
      "op": "logic.eq",
      "args": [
        "$in.investorSubType",
        {
          "literal": "company"
        }
      ]
    },
    {
      "id": "invCapitalFils",
      "op": "round.clamp",
      "args": [
        "$in.investorCapitalAed"
      ],
      "hardMin": {
        "minor": "0"
      },
      "hardMax": "$p.maxPropertyFils"
    },
    {
      "id": "invTaxCheckedFils",
      "op": "round.clamp",
      "args": [
        "$in.companyAnnualTaxAed"
      ],
      "hardMin": {
        "minor": "0"
      },
      "hardMax": "$p.maxTaxFils"
    },
    {
      "id": "invTaxFils",
      "op": "logic.if",
      "args": [
        "$n.isInvCompany",
        "$n.invTaxCheckedFils",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "invMeetsCapital",
      "op": "logic.gte",
      "args": [
        "$n.invCapitalFils",
        "$p.investorThresholdFils"
      ]
    },
    {
      "id": "invTaxMeetsRaw",
      "op": "logic.gte",
      "args": [
        "$n.invTaxFils",
        "$p.companyTaxThresholdFils"
      ]
    },
    {
      "id": "invMeetsTax",
      "op": "logic.and",
      "args": [
        "$n.isInvCompany",
        "$n.invTaxMeetsRaw"
      ]
    },
    {
      "id": "invMeetsAmount",
      "op": "logic.or",
      "args": [
        "$n.invMeetsCapital",
        "$n.invMeetsTax"
      ]
    },
    {
      "id": "invNotMeetsCapital",
      "op": "logic.not",
      "args": [
        "$n.invMeetsCapital"
      ]
    },
    {
      "id": "invTaxPositive",
      "op": "logic.gt",
      "args": [
        "$n.invTaxFils",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "invUseTaxMeter",
      "op": "logic.and",
      "args": [
        "$n.isInvCompany",
        "$n.invNotMeetsCapital",
        "$n.invTaxPositive"
      ]
    },
    {
      "id": "invActiveThresholdFils",
      "op": "logic.if",
      "args": [
        "$n.invUseTaxMeter",
        {
          "minor": "25000000"
        },
        {
          "minor": "200000000"
        }
      ]
    },
    {
      "id": "invActiveValueFils",
      "op": "logic.if",
      "args": [
        "$n.invUseTaxMeter",
        "$n.invTaxFils",
        "$n.invCapitalFils"
      ]
    },
    {
      "id": "invShortfallRaw",
      "op": "math.sub",
      "args": [
        "$n.invActiveThresholdFils",
        "$n.invActiveValueFils"
      ]
    },
    {
      "id": "invShortfallPos",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.invShortfallRaw"
      ]
    },
    {
      "id": "invShortfallFils",
      "op": "logic.if",
      "args": [
        "$n.invMeetsAmount",
        {
          "minor": "0"
        },
        "$n.invShortfallPos"
      ]
    },
    {
      "id": "invSurplusRaw",
      "op": "math.sub",
      "args": [
        "$n.invActiveValueFils",
        "$n.invActiveThresholdFils"
      ]
    },
    {
      "id": "invSurplusPos",
      "op": "math.max",
      "args": [
        {
          "minor": "0"
        },
        "$n.invSurplusRaw"
      ]
    },
    {
      "id": "invSurplusFils",
      "op": "logic.if",
      "args": [
        "$n.invMeetsAmount",
        "$n.invSurplusPos",
        {
          "minor": "0"
        }
      ]
    },
    {
      "id": "invProgressRawTenths",
      "op": "math.mulDivRound",
      "args": [
        "$n.invActiveValueFils",
        {
          "int": "1000"
        },
        "$n.invActiveThresholdFils"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "invProgressCappedBelow",
      "op": "math.min",
      "args": [
        "$n.invProgressRawTenths",
        "$p.progressBelowMaxTenths"
      ]
    },
    {
      "id": "invProgressTenths",
      "op": "logic.if",
      "args": [
        "$n.invMeetsAmount",
        {
          "int": "1000"
        },
        "$n.invProgressCappedBelow"
      ]
    },
    {
      "id": "invStatusIfMeets",
      "op": "logic.if",
      "args": [
        "$in.isUnencumbered",
        {
          "literal": "eligible"
        },
        {
          "literal": "conditional"
        }
      ]
    },
    {
      "id": "invStatusCode",
      "op": "logic.if",
      "args": [
        "$n.invMeetsAmount",
        "$n.invStatusIfMeets",
        {
          "literal": "ineligible"
        }
      ]
    },
    {
      "id": "activeStatusProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        "$n.proStatusCode",
        "$n.invStatusCode"
      ]
    },
    {
      "id": "activeStatusCode",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        "$n.propStatusCode",
        "$n.activeStatusProOrInv"
      ]
    },
    {
      "id": "activeEligible",
      "op": "logic.eq",
      "args": [
        "$n.activeStatusCode",
        {
          "literal": "eligible"
        }
      ]
    },
    {
      "id": "activeMeetsProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        "$n.proMeetsAmount",
        "$n.invMeetsAmount"
      ]
    },
    {
      "id": "activeMeetsAmount",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        "$n.propMeetsAmount",
        "$n.activeMeetsProOrInv"
      ]
    },
    {
      "id": "visaDurationYears",
      "op": "logic.if",
      "args": [
        "$n.activeEligible",
        {
          "int": "10"
        },
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "activeQualifyingProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        "$n.proBasicFils",
        "$n.invActiveValueFils"
      ]
    },
    {
      "id": "activeQualifyingFils",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        "$n.propQualifyingFils",
        "$n.activeQualifyingProOrInv"
      ]
    },
    {
      "id": "activeThresholdProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        {
          "minor": "3000000"
        },
        "$n.invActiveThresholdFils"
      ]
    },
    {
      "id": "activeThresholdFils",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        {
          "minor": "200000000"
        },
        "$n.activeThresholdProOrInv"
      ]
    },
    {
      "id": "activeShortfallProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        "$n.proShortfallFils",
        "$n.invShortfallFils"
      ]
    },
    {
      "id": "activeShortfallFils",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        "$n.propShortfallFils",
        "$n.activeShortfallProOrInv"
      ]
    },
    {
      "id": "activeSurplusProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        "$n.proSurplusFils",
        "$n.invSurplusFils"
      ]
    },
    {
      "id": "activeSurplusFils",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        "$n.propSurplusFils",
        "$n.activeSurplusProOrInv"
      ]
    },
    {
      "id": "activeProgressProOrInv",
      "op": "logic.if",
      "args": [
        "$n.isPathProfessional",
        "$n.proProgressTenths",
        "$n.invProgressTenths"
      ]
    },
    {
      "id": "activeProgressTenths",
      "op": "logic.if",
      "args": [
        "$n.isPathProperty",
        "$n.propProgressTenths",
        "$n.activeProgressProOrInv"
      ]
    }
  ],
  "outputs": [
    {
      "id": "propValueFils",
      "ref": "$n.propValueFils",
      "type": "money"
    },
    {
      "id": "propMortgageFils",
      "ref": "$n.propMortgageFils",
      "type": "money"
    },
    {
      "id": "propEquityFils",
      "ref": "$n.propEquityFils",
      "type": "money"
    },
    {
      "id": "propQualifyingFils",
      "ref": "$n.propQualifyingFils",
      "type": "money"
    },
    {
      "id": "propShortfallFils",
      "ref": "$n.propShortfallFils",
      "type": "money"
    },
    {
      "id": "propSurplusFils",
      "ref": "$n.propSurplusFils",
      "type": "money"
    },
    {
      "id": "propLtvTenths",
      "ref": "$n.propLtvTenths",
      "type": "integer",
      "unit": "permille"
    },
    {
      "id": "propProgressTenths",
      "ref": "$n.propProgressTenths",
      "type": "integer",
      "unit": "permille"
    },
    {
      "id": "propMeetsAmount",
      "ref": "$n.propMeetsAmount",
      "type": "boolean"
    },
    {
      "id": "propStatusCode",
      "ref": "$n.propStatusCode",
      "type": "string"
    },
    {
      "id": "proBasicFils",
      "ref": "$n.proBasicFils",
      "type": "money"
    },
    {
      "id": "proAllowancesFils",
      "ref": "$n.proAllowancesFils",
      "type": "money"
    },
    {
      "id": "proTotalFils",
      "ref": "$n.proTotalFils",
      "type": "money"
    },
    {
      "id": "proShortfallFils",
      "ref": "$n.proShortfallFils",
      "type": "money"
    },
    {
      "id": "proSurplusFils",
      "ref": "$n.proSurplusFils",
      "type": "money"
    },
    {
      "id": "proProgressTenths",
      "ref": "$n.proProgressTenths",
      "type": "integer",
      "unit": "permille"
    },
    {
      "id": "proMeetsAmount",
      "ref": "$n.proMeetsAmount",
      "type": "boolean"
    },
    {
      "id": "proPackageTrap",
      "ref": "$n.proPackageTrap",
      "type": "boolean"
    },
    {
      "id": "proStatusCode",
      "ref": "$n.proStatusCode",
      "type": "string"
    },
    {
      "id": "invCapitalFils",
      "ref": "$n.invCapitalFils",
      "type": "money"
    },
    {
      "id": "invTaxFils",
      "ref": "$n.invTaxFils",
      "type": "money"
    },
    {
      "id": "invActiveValueFils",
      "ref": "$n.invActiveValueFils",
      "type": "money"
    },
    {
      "id": "invActiveThresholdFils",
      "ref": "$n.invActiveThresholdFils",
      "type": "money"
    },
    {
      "id": "invShortfallFils",
      "ref": "$n.invShortfallFils",
      "type": "money"
    },
    {
      "id": "invSurplusFils",
      "ref": "$n.invSurplusFils",
      "type": "money"
    },
    {
      "id": "invProgressTenths",
      "ref": "$n.invProgressTenths",
      "type": "integer",
      "unit": "permille"
    },
    {
      "id": "invMeetsCapital",
      "ref": "$n.invMeetsCapital",
      "type": "boolean"
    },
    {
      "id": "invMeetsTax",
      "ref": "$n.invMeetsTax",
      "type": "boolean"
    },
    {
      "id": "invMeetsAmount",
      "ref": "$n.invMeetsAmount",
      "type": "boolean"
    },
    {
      "id": "invUseTaxMeter",
      "ref": "$n.invUseTaxMeter",
      "type": "boolean"
    },
    {
      "id": "invStatusCode",
      "ref": "$n.invStatusCode",
      "type": "string"
    },
    {
      "id": "activeStatusCode",
      "ref": "$n.activeStatusCode",
      "type": "string"
    },
    {
      "id": "activeEligible",
      "ref": "$n.activeEligible",
      "type": "boolean"
    },
    {
      "id": "activeMeetsAmount",
      "ref": "$n.activeMeetsAmount",
      "type": "boolean"
    },
    {
      "id": "visaDurationYears",
      "ref": "$n.visaDurationYears",
      "type": "integer",
      "unit": "years"
    },
    {
      "id": "activeQualifyingFils",
      "ref": "$n.activeQualifyingFils",
      "type": "money"
    },
    {
      "id": "activeThresholdFils",
      "ref": "$n.activeThresholdFils",
      "type": "money"
    },
    {
      "id": "activeShortfallFils",
      "ref": "$n.activeShortfallFils",
      "type": "money"
    },
    {
      "id": "activeSurplusFils",
      "ref": "$n.activeSurplusFils",
      "type": "money"
    },
    {
      "id": "activeProgressTenths",
      "ref": "$n.activeProgressTenths",
      "type": "integer",
      "unit": "permille"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "activeQualifyingFils",
          "activeShortfallFils"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "assess",
      "checklist"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "allowlist",
    "shareFields": [
      "pathway",
      "isMortgaged",
      "ownershipPct",
      "propertyStatus",
      "hasDegree",
      "hasContract",
      "investorSubType",
      "isUnencumbered"
    ],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "AE-LAW-CASE-1",
      "AE-LAW-CASE-2",
      "AE-LAW-CASE-3",
      "AE-LAW-CASE-4",
      "AE-LAW-CASE-5",
      "AE-PROP-ONE-AED-SHORT",
      "AE-PROP-MORTGAGED-2M2",
      "AE-PROP-OFFPLAN-HALF-3M",
      "AE-PRO-PACKAGE-TRAP",
      "AE-INV-COMPANY-TAX-250K"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
