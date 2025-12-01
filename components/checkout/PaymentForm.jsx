import { useEffect, useState } from "react";
import { CardPreview } from "./CardPreview";
// import { DccSection } from "./DccSection";
import {
  formatCurrency,
  merchantCurrency,
  total,
} from "@/pages/payment-gateway-v5";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import axios from "axios";
import { curry } from "lodash";
import { v4 as uuidv4 } from "uuid";

const cardTypes = {
  non_: "NON_DCC",
  dcc: "DCC",
  mcc: "MCC",
  dcc_mcc: "DCC_MCC",
};

import dynamic from "next/dynamic";
import { data } from "../../payload";
import { getUtcTime } from "@/utils/time";

const DccSection = dynamic(() => import("./DccSection"), { ssr: false });

const currencyCodes = {
  INR: "356",
  USD: "840",
  EUR: "978",
  SGD: "702",
  AED: "784",
  GBP: "826",
};

export function PaymentForm({
  selectedCurrency,
  cardholderCurrency,
  conversionData,
  // dccEnabled,
  getewayAmount,
  amount,
  setAmount,
  currency,
  setCurrency,
  onCurrencyChange,
  onDccToggle,
  onCardNumberChange,
  onCardholderCurrencyDetected,
}) {
  const [cardNumber, setCardNumber] = useState("4591 5604 3019 1232");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [detectedNetwork, setDetectedNetwork] = useState("—");
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const [dccEnabled, setDccEnabled] = useState(false);
  const [isShowDccButton, setIsShowDccButton] = useState(false);
  const [selectedType, setSelectedType] = useState(cardTypes.non_);
  const [cardHolderCurrency, setCardHolderCurrency] = useState("USD");
  const [payObject, setPayObject] = useState({
    amount: 1299,
    currency: "INR",
    markup: 1,
    fx_rate: 88,
    captureAmount: 1000,
    DccINc: 80.01,
  });


  console.log(getewayAmount,"====>> payment")
  useEffect(() => {
    let v = cardNumber.replace(/[^0-9]/g, "").slice(0, 16);
    if (v.startsWith("459156043019")) {
      setIsShowDccButton(true);
      setSelectedType(cardTypes.dcc);
    }
  }, []);

  
  useEffect(() => {
    if (/^4/.test(cardNumber)) {
      setDetectedNetwork("Visa");
    } else if (/^5[1-5]/.test(cardNumber)) {
      setDetectedNetwork("MasterCard");
    } else {
      setDetectedNetwork("");
    }
  }, [cardNumber]);


  const detectNetwork = (number) => {
    if (!number) return "—";
    const n = number.replace(/\s/g, "");
    if (/^4/.test(n)) return "Visa";
    if (/^5[1-5]/.test(n)) return "Mastercard";
    if (/^3[47]/.test(n)) return "Amex";
    if (/^6/.test(n)) return "Rupay";
    return "Other";
  };

  const detectCardholderCurrency = (number) => {
    if (number.startsWith("4")) return "USD";
    if (number.startsWith("3")) return "INR";
    if (number.startsWith("5")) return "EUR";
    if (number.startsWith("6")) return "INR";
    return "USD";
  };

  const handleCardNumberChange = (e) => {
    let v = e.target.value.replace(/[^0-9]/g, "").slice(0, 16);
    let parts = v.match(/.{1,4}/g);
    setCardNumber(parts ? parts.join(" ") : v);
    onCardNumberChange(v);
    setDetectedNetwork(detectNetwork(v));

    if (v.startsWith("459156043019") || v.startsWith("526099024660")) {
      setIsShowDccButton(true);
      setSelectedType(cardTypes.dcc);
    } else if (v.startsWith("526099024660")) {
      // setCurrency("EUR");
      // setCardHolderCurrency("INR");
      setIsShowDccButton(false);
      setSelectedType(cardTypes.mcc);
    } else if (v.startsWith("401704618301")) {
      setIsShowDccButton(true);
      setSelectedType(cardTypes.dcc_mcc);
    } else {
      setIsShowDccButton(false);
      setDccEnabled(false);
      setSelectedType(cardTypes.non_);
    }

    if (v.length >= 6) {
      const currency = detectCardholderCurrency(v);
      setCardHolderCurrency(currency);
    }
  };

  useEffect(() => {
    const apiCall = async (value) => {
      console.log("in apicall func ----->", value, amount, currency);

      const API_URL = `${process.env.NEXT_PUBLIC_SANDBOX_URL}dcc_mcc/${
        [currency, cardholderCurrency].includes("IND") ? "dcc-" : "dcc_mcc_"
      }conversion`;

      try {
        // if (value == "mcc") {
        //   const response = await axios.post(API_URL, {
        //     system_amount: amount,
        //     system_currency: cardHolderCurrency,
        //     category: "1",
        //     card_currency: currency,
        //     source_currency: "IND",
        //   });
        //   if (response.status) {
        //     console.log("1. response.data ---->", response.data);
        //     const { data } = response;

        //     const response = await axios.post(API_URL, {
        //       system_amount: data.amount,
        //       system_currency: currency,
        //       category: "1",
        //       card_currency: cardHolderCurrency,
        //       source_currency: "IND",
        //     });
        //     if (response.status) {
        //       console.log("2. response.data ---->", response.data);
        //       const { data } = response;
        //       setPayObject((prev) => ({
        //         amount: data.converted_amount,
        //         currency: data.converted_currency,
        //         markup: data.markup,
        //         fx_rate: data.fx_rate,
        //       }));
        //     }
        //   }
        // } else {

        const payload = {
          system_amount: amount,
          system_currency: currency == "INR" ? "IND" : currency,
          category: "1",
          card_currency:
            cardHolderCurrency == "INR" ? "IND" : cardHolderCurrency,
          source_currency: currency == "INR" ? "IND" : currency,
        };

        console.log(
          "url ---->",
          API_URL,
          "payload in paymentForm fucn -->",
          payload
        );
        const response = await axios.post(API_URL, payload);
        if (response.status) {
          console.log("response.data ---->", response.data);
          const { data } = response;
          setPayObject((prev) => ({
            ...prev,
            amount: data.converted_amount,
            currency: data.converted_currency,
            markup: data.markup,
            fx_rate: data.fx_rate,
            total_amount: data.total_amount,
            DccINc: data?.DccINc ?? null,
            captureAmount: data?.captureAmount ?? null,
          }));
        }
        // }
      } catch (error) {
        console.log("error in useEffect api ---->", error);
      }
    };

    // if (selectedType.includes("MCC")) {
    //   apiCall("MCC");
    // } else
    if (selectedType.includes("DCC")) {
      apiCall("DCC");
    } else {
      setPayObject((prev) => ({
        ...prev,
        amount,
        currency,
      }));
    }
  }, [selectedType, amount]);

  const handleExpiryChange = (e) => {
    let v = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
    if (v.length >= 2) v = v.slice(0, 2) + "/" + v.slice(2);
    setCardExpiry(v);
  };

  const finalValues =
    !dccEnabled || currency !== "IND"
      ? formatCurrency(currency, amount)
      : formatCurrency(payObject.currency, payObject.total_amount);

  const handlePayment = async () => {
    if (
      !cardNumber.replace(/\s/g, "") ||
      !cardName.trim() ||
      !cardExpiry.trim() ||
      !cardCvc.trim()
    ) {
      alert("Please enter card number and cardholder name.");
      return;
    }
    console.log(cardNumber, cardExpiry, cardCvc);
    const updatedCardNumber = cardNumber.replaceAll(" ", "");
    const splitedExpiry = cardExpiry.split("/");
    const updatedExpiry = `${splitedExpiry[0]}20${splitedExpiry[1]}`;

    alert(`${updatedCardNumber} ---- ${updatedExpiry} -------- ${cardCvc}`);
    let cardNetwork = "1";
    if (cardName == "Visa") {
      cardNetwork = "1";
    } else if (cardName == "Mastercard") {
      cardNetwork = "2";
    } else if (cardName == "Rupay") {
      cardNetwork = "7";
    }

    localStorage.setItem("cardnetwork", cardNetwork);

    const [splitedCurrency, splitedAmount] = finalValues.trim().split(/\s+/);
    console.log(splitedAmount, splitedCurrency);

    const twelveDigit = splitedAmount
      .replaceAll(",", "")
      .replace(".", "")
      .padStart(12, "0");
    console.log("twelveDigit -------->", twelveDigit); // "000000001218"

    const countryCode = currencyCodes[splitedCurrency.toUpperCase()] || "356";

    let tokendata = {
      cardNumber: updatedCardNumber,
      expiryDate: updatedExpiry,
      cvv: cardCvc,
    };

    const url = `${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/payment/authentication`;

    let categoryType;

    if (currency != "IND" && cardHolderCurrency != "IND") {
      categoryType = "DCC_MCC";
    } else if (splitedCurrency == "IND" && dccEnabled) {
      categoryType = "DCC";
    } else if (splitedCurrency != "IND" && !dccEnabled) {
      categoryType = "MCC";
    } else {
      categoryType = "REGULAR";
    }

    let finaljson = {
      ...data,
      cardHolderInfo: {
        ...data.cardHolderInfo,
        expiryDate: updatedExpiry,
        acctNumber: updatedCardNumber,
      },

      transactionInfo: {
        ...data.transactionInfo,
        transactionCurrencyCode: countryCode,
        transactionAmount: twelveDigit,
        utcTransactionDateTime: getUtcTime(),
      },
      merchantInfo: {
        ...data.merchantInfo,
        merMid: process.env.NEXT_PUBLIC_MID,
        merTid: process.env.NEXT_PUBLIC_TID,
        mcc: "6211",
      },
      dcc_mcc: {
        ...data.dcc_mcc,
        presentment_amount: splitedAmount.replaceAll(",", ""),
        presentment_currency: splitedCurrency,
        card_holder_currency: "USD",
        category_type: categoryType,
        gateway_currency: "INR",
        gateway_amount:getewayAmount,
        requestId: uuidv4().replace(/-/g, "").slice(0, 16).toUpperCase(),
      },
    };

    if (dccEnabled) {
      finaljson = {
        ...finaljson,
        dcc_mcc: {
          ...finaljson.dcc_mcc,
          dcc_markup: payObject.markup,
          dcc_markup_per: `${payObject.markup}%`,
          dcc_rate: payObject.fx_rate,
          dcc_inn: `${Number(payObject?.DccINc).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
          capture_amount: payObject.captureAmount,
          mcc_rate: "0.0",
        },
      };
    }

    console.log("finalJson ----->", finaljson);

    const headers = {
      "Content-Type": "application/json",
      "pa-id": process.env.NEXT_PUBLIC_PA_ID,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
    };

    try {
      const response = await axios.post(
        url,
        { finaljson, tokendata },
        { headers }
      );

      if (response.status == "200") {
        const { data } = response;
        const resObject = data?.data?.result?.response;
        const resObjectRupay = data?.data;

        if (resObject || resObjectRupay) {
          const finalRes = resObject ?? resObjectRupay;

          if (finalRes.challengeForm || finalRes.formelement) {
            localStorage.setItem("uniqueId", finalRes.uniqueTxnId);
            console.log(
              "uniqueid from response ----------->",
              finalRes.uniqueTxnId
            );
            const newTab = window.open("", "_blank");
            let htmlString = finalRes.challengeForm || finalRes.formelement;

            if (newTab) {
              newTab.document.open();
              newTab.document.writeln(htmlString);
              newTab.document.close();
            }
          }
        }
      }
    } catch (e) {
      console.log("Error in apicall ---->", e);
    }
  };

  return (
    <div className="bg-bluebglight border border-graylight rounded-2xl p-5 shadow-lg">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-base font-semibold text-bluedark">
            Card Details
          </h3>
          <div className="text-xs text-lightfont">
            Enter your card information below
          </div>
        </div>
        <div className="inline-block px-2.5 py-1.5 rounded-full bg-bggray text-xs border border-graylight">
          Secure · 3DS Enabled
        </div>
      </div>

      {/* Card Preview */}
      <CardPreview
        cardNumber={cardNumber}
        detectedNetwork={detectedNetwork}
        cardExpiry={cardExpiry}
        cardHolderName={cardName}
      />

      {/* Card Inputs */}
      <div className="mb-4">
        <label
          htmlFor="card-number"
          className="block text-sm text-lightfont mb-1.5"
        >
          Card number
        </label>
        <input
          id="card-number"
          type="tel"
          inputMode="numeric"
          placeholder="1234 5678 9012 3456"
          maxLength={19}
          value={cardNumber}
          onChange={handleCardNumberChange}
          className="w-full px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="flex gap-3 mb-4">
        <div className="flex-1">
          <label
            htmlFor="card-name"
            className="block text-sm text-lightfont mb-1.5"
          >
            Name on card
          </label>
          <input
            id="card-name"
            type="text"
            placeholder="Name as on card"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            className="w-full px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="w-36">
          <label
            htmlFor="card-exp"
            className="block text-sm text-lightfont mb-1.5"
          >
            Expiry
          </label>
          <input
            id="card-exp"
            type="text"
            placeholder="MM/YY"
            maxLength={5}
            value={cardExpiry}
            onChange={handleExpiryChange}
            className="w-full px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="w-28">
          <label
            htmlFor="card-cvc"
            className="block text-sm text-lightfont mb-1.5"
          >
            CVV
          </label>
          <input
            id="card-cvc"
            type="password"
            inputMode="numeric"
            placeholder="123"
            maxLength={4}
            value={cardCvc}
            onChange={(e) =>
              setCardCvc(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))
            }
            className="w-full px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-6 mb-3">
        <div className="flex gap-4">
          {/* Merchant Currency */}
          <button
            className={`text-white text-xs font-normal font-inter px-4 py-2 rounded-lg transition
      ${dccEnabled ? "bg-primary/60" : "bg-primary"}
      ${!dccEnabled ? "cursor-not-allowed opacity-50 border" : ""}
      ${
        !dccEnabled
          ? "ring-2 ring-primary shadow-lg shadow-primary/30 scale-105"
          : "hover:bg-primary/90"
      }
    `}
            onClick={() => setDccEnabled(false)}
            disabled={!dccEnabled}
            aria-pressed={!dccEnabled}
          >
            Pay in Merchant Currency
          </button>

          {/* Card Holder Currency */}
          {isShowDccButton && (
            <button
              className={`text-white text-xs font-normal font-inter px-4 py-2 rounded-lg transition
        ${dccEnabled ? "bg-bluedark" : "bg-bluedark/30"}
        ${
          dccEnabled
            ? "ring-2 ring-bluedark shadow-lg shadow-bluedark/30 scale-105"
            : "hover:bg-bluedark/80"
        }
        ${dccEnabled ? "cursor-default" : ""}
      `}
              onClick={() => setDccEnabled((prev) => !prev)}
              disabled={dccEnabled}
              aria-pressed={dccEnabled}
            >
              Pay in Card Holder Currency
            </button>
          )}
        </div>
      </div>

      {/* Animated Container */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          dccEnabled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        {dccEnabled && isShowDccButton && (
          <DccSection
            selectedCurrency={selectedCurrency}
            cardholderCurrency={cardholderCurrency}
            conversionData={conversionData}
            dccEnabled={dccEnabled}
            onCurrencyChange={onCurrencyChange}
            onDccToggle={onDccToggle}
            payObject={payObject}
            merchantCurrency={currency}
            baseAmount={amount}
          />
        )}
      </div>

      {/* Footer */}
      <footer
        className={`flex flex-col sm:flex-row justify-between items-center gap-4 mt-5 transition-all duration-500 ease-in-out ${
          dccEnabled ? "opacity-100 translate-y-0" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="flex flex-col">
          <div className="text-xs text-lightfont">Order total</div>
          <div className="font-extrabold text-lg text-bluedark">
            {finalValues}
          </div>
        </div>

        <div className="flex gap-2.5 items-center">
          <button
            onClick={handlePayment}
            className="px-4 py-2.5 rounded-xl border-0 bg-gradient-to-r from-primary to-secondary text-white cursor-pointer font-bold hover:opacity-90 transition-opacity"
          >
            Pay now
          </button>
        </div>
      </footer>

      {/* Popup */}
      {/* {showDetailsPopup && conversionData && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowDetailsPopup(false)}
        >
          <div
            className="w-full max-w-md rounded-xl p-5 bg-bluebglight border border-graylight shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-bluedark mb-2">
              Conversion details — {selectedCurrency}
            </h3>
            <div className="text-xs text-lightfont mb-3">
              These are illustrative DCC calculations for the selected currency.
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm text-lightfont">
                <span>Merchant total</span>
                <span>{formatCurrency(merchantCurrency, total)}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-lightfont">
                <span>FX rate</span>
                <span>
                  1 {merchantCurrency} = {conversionData.rate.toFixed(4)}{" "}
                  {selectedCurrency}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm text-lightfont">
                <span>Raw converted</span>
                <span>
                  {formatCurrency(
                    selectedCurrency,
                    conversionData.rawConverted
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm text-lightfont">
                <span>DCC markup</span>
                <span>{conversionData.markup}%</span>
              </div>
              <div className="flex justify-between items-center font-extrabold text-bluedark">
                <span>Final charged</span>
                <span>
                  {formatCurrency(selectedCurrency, conversionData.final)}
                </span>
              </div>
            </div>

            <div className="flex gap-2.5 justify-end mt-4">
              <button
                onClick={() => setShowDetailsPopup(false)}
                className="px-4 py-2.5 rounded-xl border-0 bg-gradient-to-r from-primary to-secondary text-white cursor-pointer font-bold hover:opacity-90 transition-opacity"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )} */}
    </div>
  );
}
