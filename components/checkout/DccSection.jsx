import { formatCurrency } from "@/pages/payment-gateway-v5";
import { useState } from "react";
// import { merchantCurrency } from "@/pages/payment-gateway-v5";

export default function DccSection({
  selectedCurrency,
  cardholderCurrency,
  conversionData,
  dccEnabled,
  onCurrencyChange,
  onDccToggle,
  payInOption,
  setPayInOption,
  manualCurrency,
  setManualCurrency,
  merchantCurrency,
  baseAmount,
  payObject,
}) {
  //   const [payInOption, setPayInOption] = useState("merchant");
  //   const [manualCurrency, setManualCurrency] = useState("USD");

  const handlePayInChange = (e) => {
    const value = e.target.value;
    setPayInOption(value);
    if (value === "merchant") {
      onCurrencyChange(merchantCurrency);
    } else if (value === "card") {
      onCurrencyChange(cardholderCurrency);
    }
  };

  const handleManualApply = () => {
    onCurrencyChange(manualCurrency);
  };

  return (
    <>
      {/* DCC Options */}
      <div
        className={`mb-4 transition-all duration-500 ease-out ${
          dccEnabled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <h3 className="text-base font-semibold text-bluedark mb-2.5">
          DCC & Multi-currency options
        </h3>
        <div className="rounded-xl p-3 bg-gradient-to-b from-primary/5 to-transparent border border-primary/10">
          <div className="flex justify-between items-center gap-2.5 mb-3">
            <div>
              <div className="text-xs text-lightfont">
                Detected cardholder currency
              </div>
              <div className="font-bold text-base text-bluedark">
                {cardholderCurrency}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-lightfont mb-1">Details</div>
              {/* <select
                value={payInOption}
                onChange={handlePayInChange}
                className="px-3 py-2 rounded-lg border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="merchant">Merchant currency (USD)</option>
                <option value="card">Cardholder currency</option>
                <option value="manual">Choose currency...</option>
              </select> */}
            </div>
          </div>

          <hr className="border-0 h-px bg-graylight my-2.5" />

          {conversionData && (
            <>
              <div className="flex justify-between items-center py-1.5 text-sm text-lightfont">
                <span>Merchant Total: </span>
                <span>{formatCurrency(merchantCurrency, baseAmount)}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 text-sm text-lightfont">
                <span>FX Rate</span>
                <span>{formatCurrency("", payObject.fx_rate)}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 text-sm text-lightfont">
                <span>DCC Markup</span>
                <span>{payObject.markup}%</span>
              </div>
              <div className="flex justify-between items-center py-1.5 font-semibold text-bluedark">
                <span>Total Amount</span>
                <span>
                  {formatCurrency(payObject.currency, payObject.total_amount)}
                </span>
              </div>
            </>
          )}

          {/* Toggle */}
          {/* <div className="flex justify-between items-center mt-2.5">
            <div className="text-xs text-lightfont">
              Show DCC popup on card detection
            </div>
            <div
              onClick={onDccToggle}
              className={`w-12 h-6 rounded-full relative p-0.5 cursor-pointer transition-colors ${
                dccEnabled
                  ? "bg-gradient-to-r from-primary to-secondary"
                  : "bg-graytwolight"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${
                  dccEnabled ? "left-[26px]" : "left-0.5"
                }`}
              ></div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Manual Currency Selection */}
      {/* <div className="mb-4">
        <h3 className="text-base font-semibold text-bluedark mb-1">
          Multi-currency conversion details
        </h3>
        <div className="text-xs text-lightfont mb-2.5">
          Choose a currency to pay in — the system will show the conversion with
          suggested DCC markup and forex rate. You can accept merchant currency
          or convert at the card issuer's currency (DCC).
        </div>
        <div className="flex gap-2.5">
          <select
            value={manualCurrency}
            onChange={(e) => setManualCurrency(e.target.value)}
            className="flex-1 px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="USD">USD — United States Dollar</option>
            <option value="INR">INR — Indian Rupee</option>
            <option value="EUR">EUR — Euro</option>
            <option value="SGD">SGD — Singapore Dollar</option>
            <option value="AED">AED — UAE Dirham</option>
            <option value="GBP">GBP — Pound Sterling</option>
          </select>
          <button
            onClick={handleManualApply}
            className="px-4 py-2.5 rounded-xl bg-transparent border border-graylight text-primary cursor-pointer font-bold hover:bg-primary/5 transition-colors"
          >
            Apply
          </button>
        </div>
      </div> */}
    </>
  );
}
