# US 50-State After-Tax Divorce Settlement & QDRO Reference Data (2026)

Machine-readable CSV and JSON baselines plus a zero-dependency Node.js modeling module encoding 50-state (+ D.C.) marital property regimes, effective property tax medians, state retirement withdrawal tax rates, IRS §121 single-vs-joint home sale exclusion cliffs, and IRC §72(t)(2)(C) QDRO cash-out rules.

Maintained by **[SettleBasis](https://settlebasis.com/)** — an independent, browser-local after-tax divorce settlement modeling lab.

## Interactive Web Calculators
- **[House vs. 401(k) 10-Year After-Tax Settlement Workbench](https://settlebasis.com/)**
- **[Divorce House Buyout & Refinance DTI Calculator](https://settlebasis.com/house-buyout/)**
- **[QDRO 401(k) Split & Cash-Out Tax Calculator](https://settlebasis.com/401k-qdro/)**
- **[Alimony Cliff & Lump-Sum Buyout Calculator](https://settlebasis.com/alimony-cliff/)**
- **[50-State Divorce Tax & Property Regime Directory](https://settlebasis.com/states/)**

## Files Included
- `us-50-state-divorce-tax-baselines-2026.csv` — All 50 states + D.C. + National baseline: Community Property vs. Equitable Distribution, median effective property tax %, estimated state retirement withdrawal tax %, and state-specific divorce notes (e.g., CA Prop 13, TX Owelty Lien, IL/PA retirement exemption).
- `divorce-tax-rules-2026.json` — Structured JSON with 2026 federal IRC §121 / §1041 / §72(t)(2)(C) constants + state rules.
- `after-tax-divorce-calc.mjs` — Zero-dependency ESM calculator for House vs. 401(k) after-tax parity and QDRO vs. IRA cash-out penalty comparisons.

## Quick Usage (Node.js 18+)
```js
import { calcHouseVs401kParity, calcQdroVsIraCashout } from "./after-tax-divorce-calc.mjs";

console.log(calcHouseVs401kParity({
  homeValue: 800000,
  mortgageBalance: 300000,
  originalBasis: 400000,
  preTax401k: 500000,
  stateCode: "CA",
}));
```

## License
- Data (`*.csv`, `*.json`): CC BY 4.0 (attribution to [SettleBasis.com](https://settlebasis.com/))
- Code (`*.mjs`): MIT
