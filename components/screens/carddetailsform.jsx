 
import React, { useState } from "react";
import MasterCard from "../../public/master-card-icon.png";
import RuPay from "../../public/rupay-card-icon.png";
import Image from "next/image";
 
 
/** Transaction categories (one per PAN) */
const CATEGORY = {
  NON_DCC: "Non DCC",
  DCC: "DCC",
  MCC: "MCC",
  DCC_MCC: "DCC + MCC",
};
 
/** Card network codes */
const NETWORK_CODE = {
  VISA: "1",
  MC: "2",
  RUPAY: "7",
};
 
/** PAN prefixes → category mapping */
const VISA_PREFIX = {
  NON_DCC: ["4234510987654321"],
  DCC:     ["4612344567890123"],
  MCC:     ["4892017689054321"],
  DCC_MCC: ["4123450983467812"],
};
const MC_PREFIX = {
  NON_DCC: ["5234510987654323"],
  DCC:     ["5612341234567890"],
  MCC:     ["5892015678923478"],
  DCC_MCC: ["5123457649853989"],
};
const RUPAY_PREFIX = {
  NON_DCC: ["6234511234567899", "353451"],
  DCC:     ["6612345672349987", "361234"],
  MCC:     ["6892018743458889", "389201"],
  DCC_MCC: ["6123457548907432", "312345"],
};
 
/** Network policy (MCC surcharge, DCC markup) */
const NETWORK_CONFIG = {
  VISA:  { dccEnabled: true,  mccPct: 1.5, mccFlat: 0.0, dccMarkupPct: 8.0 },
  MC:    { dccEnabled: true,  mccPct: 2.0, mccFlat: 5.0, dccMarkupPct: 8.0 },
  RUPAY: { dccEnabled: false, mccPct: 1.0, mccFlat: 0.0, dccMarkupPct: 8.0 },
};
 
/** FX rates (replace with live feed) — per USD */
const rates = {
  USD: 1,
  INR: 88.64,
  EUR: 0.92,
};
 
/** Helpers */
const toNum = (v) => (isNaN(parseFloat(v)) ? 0 : parseFloat(v));
 
function getNetworkFromPAN(pan) {
  const d = (pan || "").trim()[0];
  if (d === "4") return "VISA";
  if (d === "5") return "MC";
  if (d === "6" || d === "3") return "RUPAY";
  return null;
}
function matchesAnyPrefix(pan, list = []) {
  const s = (pan || "").replace(/\s/g, "");
  return list.some((p) => s.startsWith(p));
}
function getCategoryFromPAN(pan) {
  const net = getNetworkFromPAN(pan);
  if (!net) return CATEGORY.NON_DCC;
 
  const prefixMap =
    net === "VISA"  ? VISA_PREFIX :
    net === "MC"    ? MC_PREFIX :
    net === "RUPAY" ? RUPAY_PREFIX : null;
 
  if (!prefixMap) return CATEGORY.NON_DCC;
 
  if (matchesAnyPrefix(pan, prefixMap.NON_DCC)) return CATEGORY.NON_DCC;
  if (matchesAnyPrefix(pan, prefixMap.DCC))     return CATEGORY.DCC;
  if (matchesAnyPrefix(pan, prefixMap.MCC))     return CATEGORY.MCC;
  if (matchesAnyPrefix(pan, prefixMap.DCC_MCC)) return CATEGORY.DCC_MCC;
 
  return CATEGORY.NON_DCC;
}
 
/** FX: merchant → cardholder via common base (USD) */
function getFxRate(fromCurrency, toCurrency, ratesMap) {
  if (!fromCurrency || !toCurrency) return null;
  if (fromCurrency === toCurrency) return 1;
  const rf = ratesMap[fromCurrency];
  const rt = ratesMap[toCurrency];
  if (typeof rf !== "number" || typeof rt !== "number") return null;
  return rt / rf;
}
 
/** Calculation kernels */
function calcNoDcc(base, mccPct, mccFlat) {
  const surcharge = base * (toNum(mccPct) / 100) + toNum(mccFlat);
  const merchantTotal = base + surcharge;
  return { merchantTotal, surcharge, cardholderTotal: null, effectiveFxRate: null };
}
function calcDcc(base, fxRate, dccMarkupPct) {
  const effectiveFxRate = toNum(fxRate) * (1 + toNum(dccMarkupPct) / 100);
  const cardholderTotal = base * effectiveFxRate;
  return { merchantTotal: base, surcharge: 0, cardholderTotal, effectiveFxRate, dccMarkupPct, fxRate };
}
function calcMcc(base, mccPct, mccFlat) {
  return calcNoDcc(base, mccPct, mccFlat);
}
function calcDccMcc(base, fxRate, dccMarkupPct, mccPct, mccFlat) {
  const surcharge = base * (toNum(mccPct) / 100) + toNum(mccFlat);
  const merchantTotal = base + surcharge;
  const effectiveFxRate = toNum(fxRate) * (1 + toNum(dccMarkupPct) / 100);
  const cardholderTotal = merchantTotal * effectiveFxRate;
  return { merchantTotal, surcharge, cardholderTotal, effectiveFxRate };
}
/** MCC with conversion (e.g., USD → INR) */
function calcMccWithConversion({ baseAmount, baseCurrency, merchantCurrency, mccPct, mccFlat, ratesMap }) {
  const amt = toNum(baseAmount);
  const fx = getFxRate(baseCurrency, merchantCurrency, ratesMap);
  if (!fx) {
    console.log('not fx in dcc and mcc ---->');
    const surcharge = amt * (toNum(mccPct) / 100) + toNum(mccFlat);
    return { merchantTotal: amt + surcharge, surcharge, convertedBase: amt, fxApplied: null, merchantCurrency };
  }
  const convertedBase = amt * fx;
  const surcharge = convertedBase * (toNum(mccPct) / 100) + toNum(mccFlat);
  const merchantTotal = convertedBase + surcharge;
  console.log('done in dcc and mcc ---->', merchantTotal);
  return { merchantTotal, surcharge, convertedBase, fxApplied: fx, merchantCurrency,  dccMarkupPct : mccPct, fxRate : fx  };
}


function calcDccMccWithConversion({
  baseAmount,
  baseCurrency,
  merchantCurrency,
  cardholderCurrency,
  mccPct,
  mccFlat,
  dccMarkupPct,
  ratesMap,
}) {
  // Step 1: Convert base amount to merchant currency if needed
  const fxToMerchant = getFxRate(baseCurrency, merchantCurrency, ratesMap);
  const convertedBase = fxToMerchant ? toNum(baseAmount) * fxToMerchant : toNum(baseAmount);

  // Step 2: Apply MCC surcharge in merchant currency
  const surcharge = convertedBase * (toNum(mccPct) / 100) + toNum(mccFlat);
  const merchantTotal = convertedBase + surcharge;

  // Step 3: Calculate FX rate (with DCC markup) from merchant to cardholder currency
  const fxToCardholder = getFxRate(merchantCurrency, cardholderCurrency, ratesMap);
  const effectiveFxRate = fxToCardholder ? toNum(fxToCardholder) * (1 + toNum(dccMarkupPct) / 100) : null;

  // Step 4: Cardholder total in their currency
  const cardholderTotal = effectiveFxRate ? merchantTotal * effectiveFxRate : null;

  return {
    merchantTotal,
    surcharge,
    cardholderTotal,
    effectiveFxRate,
    convertedBase,
    fxApplied: fxToMerchant,
  };
}

 
/** Modal showing totals and actions */

function CalculationModal({ open, onCancel, onContinue, summary }) {
  if (!open) return null;
  const {
    network, networkCode, category, baseAmount,
    merchantCurrency, cardholderCurrency,
    result, applicable, amountCurrency,
  } = summary || {};

  // If markup or FX rate are present, display them
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-black">Transaction Calculation</h3>
          <button
            onClick={onCancel}
            className="px-3 py-1 rounded-lg border bg-white hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>

        <div className="text-sm text-slate-700 space-y-1 mb-4">
          <p>
            Network: <span className="font-medium">{network || "Unknown"}</span>{" "}
            {networkCode ? `(${networkCode})` : ""}
          </p>
          <p>
            Category: <span className="font-medium">{category}</span>
          </p>
          <p>
            Base Amount:{" "}
            <span className="font-medium">{baseAmount?.toFixed(2)}</span>{" "}
            {amountCurrency || merchantCurrency}
          </p>
          {amountCurrency && amountCurrency !== merchantCurrency && (
            <p>
              Converted to Merchant Currency: <span className="font-medium">{merchantCurrency}</span>
            </p>
          )}
          {cardholderCurrency && (category === 'DCC' || category === 'DCC_MCC') && (
            <p>Cardholder Currency: <span className="font-medium">{cardholderCurrency}</span></p>
          )}
        </div>

        {applicable ? (
          <div className="rounded-lg border p-3 text-sm text-black space-y-2">
            {/* Converted base for MCC conversion cases */}
            {typeof result.convertedBase === "number" && (
              <div className="flex justify-between">
                <span>Converted Base</span>
                <span>{result.convertedBase?.toFixed(2)} {merchantCurrency}</span>
              </div>
            )}
            {typeof result.fxApplied === "number" && (
              <div className="flex justify-between">
                <span>FX Applied</span>
                <span>{result.fxApplied?.toFixed(6)}</span>
              </div>
            )}

            <div className="flex justify-between font-medium pt-1">
              <span>Grand Total (Merchant)</span>
              <span>{(result.merchantTotal)?.toFixed(2)} {merchantCurrency}</span>
            </div>

             {typeof result.effectiveFxRate === "number" && (
              <div className="flex justify-between">
                <span>Effective FX Rate</span>
                <span>{result.fxRate?.toFixed(2)}</span>
              </div>
            )}

            {result.cardholderCurrency && (
              <div className="flex justify-between">
                <span>Card Holder Currency</span>
                <span>{result.cardholderCurrency}</span>
              </div>
            )}

            {/* Markup value (DCC markup percentage) */}
            {result.dccMarkupPct && (
              <div className="flex justify-between">
                <span>DCC Markup</span>
                <span>
                  {result.dccMarkupPct ? `${result.dccMarkupPct.toFixed(2)}%`
                    : "N/A"}
                </span>
              </div>
            )}

            {/* Surcharge (MCC) */}
            {typeof result.surcharge === "number" && result.surcharge > 0 && (
              <div className="flex justify-between">
                <span>Surcharge (MCC)</span>
                <span>{result.surcharge?.toFixed(2)} {merchantCurrency}</span>
              </div>
            )}

            {/* Grand Totals */}
            {typeof result.cardholderTotal === "number" && (
              <div className="flex justify-between font-medium">
                <span>Grand Total (Cardholder)</span>
                <span>{result.cardholderTotal?.toFixed(2)} {cardholderCurrency}</span>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-lg border p-3 text-sm text-slate-700">
            Not applicable for this network/category (no DCC supported).
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border bg-white text-black hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={onContinue}
            className="px-4 py-2 rounded-lg bg-[#202D5D] text-white hover:bg-[#2a3a75]"
            disabled={!applicable}
          >
            Continue to Pay
          </button>
        </div>
      </div>
    </div>
  );
}

 
export default function CardDetailsForm({
  formData,
  setFormData,
  onSubmit, // will be called after Continue
  touched,
  setTouched,
  isCardValid,
  isCvvValid,
  isExpiryValid,
  isFormValid,
  handleCardNumberChange,
  handleExpiryMonthChange,
  handleExpiryYearChange,
  expiryMonthRef,
  expiryYearRef,
  cvvRef,
  showCvv,
  setShowCvv,
}) {
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcSummary, setCalcSummary] = useState(null);
  const [isEligibleDCC, seIsEligibleDCC] = useState(false)
 
  const merchantCurrency = formData.systemCurrency || "INR";
  const amountCurrency = formData.amountCurrency || merchantCurrency; // add this to your form if needed
  const cardholderCurrency = formData.cardholderCurrency || "USD";
 
  function onPanChange(value) {
    handleCardNumberChange(value);
    const network = getNetworkFromPAN(value);
    const category = getCategoryFromPAN(value);
    const networkCode = network ? NETWORK_CODE[network] : "-";
    setFormData((s) => ({
      ...s,
      cardNetwork: network,
      cardNetworkCode: networkCode,
      cardCategory: category,
    }));
  }
 
  /** Build single calculation for this PAN/category */
  function buildSingleCalculation() {
    const base = toNum(String(formData.systemAmount).replace(/[^\d.]/g, ""));
    const network = getNetworkFromPAN(formData.cardNumber);
    const category = getCategoryFromPAN(formData.cardNumber);
    const networkCode = network ? NETWORK_CODE[network] : "-";
    const cfg = network ? NETWORK_CONFIG[network] : null;
    const fxRate = getFxRate(merchantCurrency, cardholderCurrency, rates);
 
    if (!network || base <= 0) {
      return {
        network: network || "Unknown",
        networkCode,
        category,
        baseAmount: base,
        amountCurrency,
        merchantCurrency,
        cardholderCurrency,
        applicable: category !== CATEGORY.DCC && category !== CATEGORY.DCC_MCC,
        result: { merchantTotal: base, surcharge: 0, cardholderTotal: null, effectiveFxRate: null },
      };
    }
 
    let result = null;
    let applicable = true;
 
    switch (category) {
      case CATEGORY.NON_DCC:
        result = calcNoDcc(base, 0, 0);
        break;
 
      case CATEGORY.DCC: {
        const allowed = cfg?.dccEnabled && fxRate && merchantCurrency !== cardholderCurrency;
        if (!allowed) {
          applicable = false;
          result = { merchantTotal: base, surcharge: 0, cardholderTotal: null, effectiveFxRate: null };
        } else {
          result = calcDcc(base, fxRate, cfg.dccMarkupPct);
          setFormData({ ...formData, amount: result.cardholderTotal})
          result.fxRate = rates[merchantCurrency]
          result.cardholderCurrency = cardholderCurrency
        }
        break;
      }
 
      case CATEGORY.MCC: {
        // If amount is in USD and merchant currency is INR → convert first
        if (amountCurrency !== merchantCurrency) {
          result = calcMccWithConversion({
            baseAmount: base,
            baseCurrency: amountCurrency,
            merchantCurrency,
            mccPct: cfg?.mccPct ?? 0,
            mccFlat: cfg?.mccFlat ?? 0,
            ratesMap: rates,
          });
        } else {
          result = calcMcc(base, cfg?.mccPct ?? 0, cfg?.mccFlat ?? 0);
        }
        break;
      }
 
      
      case CATEGORY.DCC_MCC: {
        const allowed = cfg?.dccEnabled && fxRate && merchantCurrency !== cardholderCurrency;
        if (!allowed) {
          applicable = false;
          // still show MCC in merchant currency even if DCC not allowed
          const mccOnly = (amountCurrency !== merchantCurrency)
            ? calcMccWithConversion({
              baseAmount: base,
              baseCurrency: amountCurrency,
              merchantCurrency,
              mccPct: cfg?.mccPct ?? 0,
              mccFlat: cfg?.mccFlat ?? 0,
              ratesMap: rates,
            })
            : calcMcc(base, cfg?.mccPct ?? 0, cfg?.mccFlat ?? 0);
          result = { ...mccOnly, effectiveFxRate: null, cardholderTotal: null };
        } else {
          // DCC + MCC with currency conversion
          result = calcDccMccWithConversion({
            baseAmount: base,
            baseCurrency: amountCurrency,
            merchantCurrency,
            cardholderCurrency,
            mccPct: cfg?.mccPct ?? 0,
            mccFlat: cfg?.mccFlat ?? 0,
            dccMarkupPct: cfg?.dccMarkupPct ?? 0,
            ratesMap: rates,
          });
        }
        break;
      }

 
      default:
        result = calcNoDcc(base, 0, 0);
        break;
    }
 
    return {
      network,
      networkCode,
      category,
      baseAmount: base,
      amountCurrency,
      merchantCurrency,
      cardholderCurrency,
      applicable,
      result,
    };
  }
 
  /** Intercept submit → show modal with calculation */
  function handleSubmit(e) {
    if (e) e.preventDefault();
    setTouched({ cardNumber: true, cvv: true, expiry: true });
    if (!isFormValid) return;
 
    const summary = buildSingleCalculation();
    setFormData({...formData, amount: summary.baseAmount})
    setCalcSummary(summary);
    setCalcOpen(true);
  }
 
  /** Modal actions */
  function handleCancel() {
    setCalcOpen(false);
  }
  function handleContinue() {
    setCalcOpen(false);
 
    // ✅ Update the form's Amount with the Grand Total (Merchant)
    const mt = calcSummary?.result?.merchantTotal;
    if (typeof mt === "number") {
      setFormData((s) => ({
        ...s,
        amount: mt.toFixed(2),                          // update Amount field
        // Optional: also store cardholder total for downstream usage
        cardholderTotal: typeof calcSummary?.result?.cardholderTotal === "number"
          ? calcSummary.result.cardholderTotal.toFixed(2)
          : s.cardholderTotal,
      }));
    }
 
    // Proceed with original submit flow
    onSubmit?.();
  }
 
  return (
    <>
      {/* Calculation Modal with totals */}
      <CalculationModal
        open={calcOpen}
        onCancel={handleCancel}
        onContinue={handleContinue}
        summary={calcSummary}
      />
 
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-black text-2xl font-semibold">Card Details</h2>
        <div className="flex items-center gap-2">
          {/* Original SVG icons */}
          {formData.cardNetworkCode == "1" && (
            <svg width="50" height="16" viewBox="0 0 54 18" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M13.5005 17.0657H8.82715L5.32272 3.72242C5.15639 3.10862 4.80321 2.566 4.2837 2.31025C2.9872 1.66755 1.55854 1.15606 0 0.898089V0.384373H7.52837C8.5674 0.384373 9.34666 1.15606 9.47654 2.05228L11.2948 11.6772L15.9659 0.384373H20.5093L13.5005 17.0657ZM23.1069 17.0657H18.6934L22.3277 0.384373H26.7412L23.1069 17.0657ZM32.4511 5.00595C32.581 4.1075 33.3602 3.59379 34.2694 3.59379C35.698 3.4648 37.2543 3.72277 38.5531 4.36325L39.3323 0.771686C38.0336 0.25797 36.6049 0 35.3084 0C31.0247 0 27.9076 2.31061 27.9076 5.51744C27.9076 7.95704 30.1155 9.23799 31.6741 10.0097C33.3602 10.7791 34.0096 11.2929 33.8797 12.0623C33.8797 13.2165 32.581 13.7302 31.2845 13.7302C29.7259 13.7302 28.1674 13.3455 26.741 12.7028L25.9617 16.2966C27.5203 16.9371 29.2064 17.195 30.7649 17.195C35.5681 17.3218 38.5531 15.0134 38.5531 11.5486C38.5531 7.18535 32.4511 6.92961 32.4511 5.00595ZM54.0003 17.0657L50.4959 0.384373H46.7317C45.9524 0.384373 45.1732 0.898089 44.9134 1.66755L38.4241 17.0657H42.9675L43.8744 14.6283H49.4569L49.9764 17.0657H54.0003ZM47.381 4.87685L48.6775 11.1638H45.0432L47.381 4.87685Z"
                fill="#172B85"
              />
            </svg>
          )}
 
          {formData.cardNetworkCode == "2" && (
             <Image
                  className="absolute right-10 transform-translate-y-1/2 "
                  src={MasterCard}
                  width={50}
                  height={16}
                />
          )}
          {formData.cardNetworkCode == "7" && (
            // <div className="flex items-center gap-1">
                <Image
                  className="absolute right-10 bottom-100 top-90 transform-translate-y-1/2 "
                  src={RuPay}
                  width={70}
                  height={90}
                />
            // </div>
          )}
        </div>
 
        </div>
 
        {/* Card Number */}
        <div className="space-y-4">
          <div>
            <label className="block text-black text-sm font-normal mb-1">Card number</label>
            <p className="text-text-grey text-xs mb-2">Enter the 16-digit card number on the card</p>
            <div
              className="flex items-center gap-2 px-3 py-3 rounded-lg border bg-white"
              style={{
                borderColor: touched.cardNumber && !isCardValid ? "#ef4444" : "#CFCFCF",
              }}
            >
              <input
                type="text"
                aria-label="Card number"
                inputMode="numeric"
                maxLength={19}
                value={formData.cardNumber}
                onChange={(e) => onPanChange(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, cardNumber: true }))}
                className="flex-1 bg-white text-sm focus:outline-none"
                placeholder="1234 1234 1234 1234"
              />
              {isCardValid && (
                <div className="w-5 h-5 rounded-full bg-[#1BB66E] flex items-center justify-center flex-shrink-0">
                  <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                    <path d="M7 1L2.5 5L0.5 3" stroke="#fff" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
            {touched.cardNumber && !isCardValid && (
              <p className="text-xs text-red-600 mt-1">Enter a valid 16-digit card number</p>
            )}
            {(formData.cardCategory && formData.cardCategory != 'DCC')  && (
              <p className="text-xs text-slate-600 mt-1">
                Category detected: <span className="font-medium">{formData.cardCategory}</span>
              </p>
            )}

          {formData.cardCategory === 'DCC' && (
            <div className="flex items-center mt-1 ">
              <input type="checkbox" name="isDcc" value={isEligibleDCC} onClick={() => seIsEligibleDCC(!isEligibleDCC)} id="isDcc" className="hover:cursor-pointer"/>
              <label className="text-xs text-slate-600 ml-1 mt-1 hover:cursor-pointer" htmlFor="isDcc">
                This card is eligible for <span className="font-medium">{formData.cardCategory}</span>
              </label>
            </div>
          )}

          </div>
 
          {/* CVV & Expiry */}
          <div className="grid grid-cols-2 gap-4">
            {/* CVV */}
            <div>
              <label className="block text-black text-sm font-normal mb-2">
                CVV <span className="text-text-grey text-xs font-normal">Security code</span>
              </label>
              <div
                className="flex items-center gap-2 px-3 py-3 rounded-lg border bg-white"
                style={{ borderColor: touched.cvv && !isCvvValid ? "#ef4444" : "#CFCFCF" }}
              >
                <input
                  ref={cvvRef}
                  type={showCvv ? "tel" : "password"}
                  aria-label="CVV"
                  inputMode="numeric"
                  maxLength={4}
                  value={formData.cvv}
                  onChange={(e) =>
                    setFormData((s) => ({ ...s, cvv: e.target.value.replace(/\D/g, "") }))
                  }
                  onBlur={() => setTouched((t) => ({ ...t, cvv: true }))}
                  className="flex-1 bg-white text-sm focus:outline-none"
                  placeholder={showCvv ? "000" : "●●●"}
                />
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setShowCvv((v) => !v)}
                  className="flex-shrink-0 p-2 text-[#202D5D] hover:text-[#102146]"
                  aria-pressed={showCvv}
                  aria-label={showCvv ? "Hide CVV" : "Show CVV"}
                >
                  {showCvv ? "🙈" : "👁"}
                </button>
              </div>
              {touched.cvv && !isCvvValid && (
                <p className="text-xs text-red-600 mt-1">CVV: 3-4 digits</p>
              )}
            </div>
 
            {/* Expiry */}
            <div>
              <label className="block text-black text-sm font-normal mb-1">Expiry date</label>
              <div className="flex items-center gap-2">
                <input
                  ref={expiryMonthRef}
                  type="text"
                  aria-label="Expiry month"
                  inputMode="numeric"
                  maxLength={2}
                  value={formData.expiryMonth}
                  onChange={(e) => handleExpiryMonthChange(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, expiry: true }))}
                  className="w-16 px-3 py-3 rounded-lg border bg-white text-sm focus:outline-none text-center"
                  style={{ borderColor: touched.expiry && !isExpiryValid ? "#ef4444" : "#CFCFCF" }}
                  placeholder="MM"
                />
                <span className="text-black text-sm">/</span>
                <input
                  ref={expiryYearRef}
                  type="text"
                  aria-label="Expiry year"
                  inputMode="numeric"
                  maxLength={2}
                  value={formData.expiryYear}
                  onChange={(e) => handleExpiryYearChange(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, expiry: true }))}
                  className="w-16 px-3 py-3 rounded-lg border bg-white text-sm focus:outline-none text-center"
                  style={{ borderColor: touched.expiry && !isExpiryValid ? "#ef4444" : "#CFCFCF" }}
                  placeholder="YY"
                />
              </div>
              {touched.expiry && !isExpiryValid && (
                <p className="text-xs text-red-600 mt-1">Invalid expiry</p>
              )}
            </div>
          </div>
 
          {/* Card Owner */}
          <div>
            <label className="block text-black text-sm font-normal mb-1">Card owner</label>
            <input
              type="text"
              className="w-full px-3 py-3 rounded-lg border border-border-grey bg-white focus:outline-none text-sm"
              value={formData.cardOwner}
              onChange={(e) => setFormData({ ...formData, cardOwner: e.target.value })}
            />
          </div>
 
          {/* Amount (this will be updated on "Continue to Pay") */}
          <div>
            <label className="block text-black text-sm font-normal mb-1">Amount</label>
            <input
              type="text"
              className="w-full px-3 py-3 rounded-lg border border-border-grey bg-white focus:outline-none text-sm"
              value={formData.cardholderTotal || formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value.replace(/[^\d.]/g, "") })
              }
            />
            {/* Optional: amount currency selector */}
            {/* <select value={formData.amountCurrency || merchantCurrency} onChange={(e)=>setFormData(s=>({...s, amountCurrency: e.target.value}))}>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select> */}
          </div>
 
          {/* Submit */}
          
          {isEligibleDCC ? (
            <button
              type="button"
              disabled={!isFormValid}
            onClick={(e) => handleSubmit(e)}
              className={`w-full text-white text-base font-medium py-3 rounded-lg transition-colors ${isFormValid ? "bg-[#202D5D] hover:bg-[#2a3a75]" : "bg-bluedark cursor-not-allowed"
                }`}
            >
              PAY NOW with cal
            </button>
          ) :

            <button
              type="button"
              disabled={!isFormValid}
              onClick={(e) => onSubmit(e)}
              className={`w-full text-white text-base font-medium py-3 rounded-lg transition-colors ${isFormValid ? "bg-[#202D5D] hover:bg-[#2a3a75]" : "bg-bluedark cursor-not-allowed"
                }`}
            >
              PAY NOW
            </button>
          }
        </div>
      </form>
    </>
  );
}
 
 