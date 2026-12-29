import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DIVORCE_TAX_RULES = JSON.parse(
  fs.readFileSync(path.join(__dirname, "divorce-tax-rules-2026.json"), "utf8")
);

export function getStateBaseline(stateCode = "US") {
  const up = String(stateCode).toUpperCase();
  return DIVORCE_TAX_RULES.states.find((s) => s.code === up) || DIVORCE_TAX_RULES.states[0];
}

/**
 * Compare after-tax net value of Home Equity vs. Pre-Tax Traditional 401(k) in a divorce split.
 */
export function calcHouseVs401kParity({
  homeValue = 800000,
  mortgageBalance = 300000,
  originalBasis = 400000,
  preTax401k = 500000,
  federalOrdinaryRatePct = 24,
  federalCapGainsRatePct = 15,
  sellingCostPct = 7,
  stateCode = "CA",
  includeNiit = false,
} = {}) {
  const st = getStateBaseline(stateCode);
  const grossEquity = Math.max(0, homeValue - mortgageBalance);
  const sellingCosts = homeValue * (sellingCostPct / 100);
  const rawGain = Math.max(0, homeValue - originalBasis - sellingCosts);
  const singleExclusion = 250000;
  const taxableGain = Math.max(0, rawGain - singleExclusion);
  const capGainsRate = (federalCapGainsRatePct + (includeNiit ? 3.8 : 0) + st.estStateIncomeTaxPct) / 100;
  const homeCapGainsTax = taxableGain * capGainsRate;
  const afterTaxHomeEquity = grossEquity - sellingCosts - homeCapGainsTax;

  const combinedOrdRate = (federalOrdinaryRatePct + st.estStateIncomeTaxPct) / 100;
  const embedded401kTax = preTax401k * combinedOrdRate;
  const afterTax401k = preTax401k - embedded401kTax;

  const afterTaxGap = afterTaxHomeEquity - afterTax401k;
  const equalizationPayment = afterTaxGap / 2;

  return {
    state: st.code,
    regime: st.regime,
    grossHomeEquity: Math.round(grossEquity),
    sellingCosts: Math.round(sellingCosts),
    taxableHomeGain: Math.round(taxableGain),
    homeCapGainsTax: Math.round(homeCapGainsTax),
    afterTaxHomeEquity: Math.round(afterTaxHomeEquity),
    gross401k: Math.round(preTax401k),
    embedded401kTax: Math.round(embedded401kTax),
    afterTax401k: Math.round(afterTax401k),
    afterTaxGap: Math.round(afterTaxGap),
    equalizationPayment: Math.round(equalizationPayment),
  };
}

/**
 * Compare QDRO direct cash-out (0% IRC §72(t)(2)(C) penalty) vs. IRA rollover cash-out (10% penalty if under 59.5).
 */
export function calcQdroVsIraCashout({
  amount = 100000,
  federalOrdinaryRatePct = 24,
  stateCode = "CA",
  under59Half = true,
} = {}) {
  const st = getStateBaseline(stateCode);
  const ordRate = (federalOrdinaryRatePct + st.estStateIncomeTaxPct) / 100;
  const qdroNet = amount * (1 - ordRate);
  const iraPenalty = under59Half ? amount * 0.1 : 0;
  const iraNet = qdroNet - iraPenalty;
  return {
    state: st.code,
    grossDistribution: Math.round(amount),
    qdroNetCash: Math.round(qdroNet),
    iraCashoutNet: Math.round(iraNet),
    penaltySavedByQdro: Math.round(iraPenalty),
  };
}
