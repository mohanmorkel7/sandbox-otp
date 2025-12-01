import { useState, useEffect } from "react";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { PaymentForm } from "@/components/checkout/PaymentForm";
import { DccPopup } from "@/components/checkout/DccPopup";
import Header from "@/components/layout/Header";
import axios from "axios";

export const merchantCurrency = "USD";
export const baseSubtotal = 129.0;
export const shipping = 8.0;
export const tax = 10.32;
// export const total = baseSubtotal + shipping + tax;

const cardTypes = {
  non_: "NON_DCC",
  dcc: "DCC",
  mcc: "MCC",
  dcc_mcc: "DCC_MCC",
};

export const fxRates = {
  USD: 1,
  INR: 83.43,
  EUR: 0.92,
  SGD: 1.35,
  AED: 3.67,
  GBP: 0.79,
};

export const dccMarkupPercent = {
  USD: 0.0,
  INR: 2.75,
  EUR: 2.0,
  SGD: 2.2,
  AED: 2.5,
  GBP: 1.8,
};

export const formatCurrency = (cur, amt) => {
  return `${cur} ${Number(amt).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const computeConversion = (targetCur) => {
  const rate = fxRates[targetCur];
  if (!rate) return null;
  const rawConverted = 1 * rate;
  const markup = dccMarkupPercent[targetCur] || 0;
  const markupAmount = rawConverted * (markup / 100);
  const final = rawConverted + markupAmount;
  return { rate, rawConverted, markup, markupAmount, final };
};

export default function Index() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [cardholderCurrency, setCardholderCurrency] = useState("USD");
  const [showDccPopup, setShowDccPopup] = useState(false);
  const [dccEnabled, setDccEnabled] = useState(true);
  const [cardNumber, setCardNumber] = useState("");
  const [conversionData, setConversionData] = useState(null);
  const [amount, setAmount] = useState(1000);
  const [currency, setCurrency] = useState("IND");
  const [prevCurrency, setPrevCurrency] = useState("IND");
  // const [manualCurrency, setManualCurrency] = useState("USD");
  const [selectedType, setSelectedType] = useState(cardTypes.non_);
  const [orderid, setOrderid] = useState("");
  const [getewayAmount, setGatewayAmount] = useState(1000);

  useEffect(() => {
    const data = computeConversion(selectedCurrency);
    setConversionData(data);
  }, [selectedCurrency]);

  const handleCurrencyChange = async () => {
    console.log(prevCurrency, currency);

    const payload = {
      system_amount: amount,
      system_currency: prevCurrency == "INR" ? "IND" : prevCurrency,
      category: "1",
      card_currency: currency == "INR" ? "IND" : currency,
      source_currency: prevCurrency == "INR" ? "IND" : prevCurrency,
    };

    console.log("payload ----->", payload);

    try {
      const API_URL = `${process.env.NEXT_PUBLIC_SANDBOX_URL}dcc_mcc/mcc-conversion`;
      const response = await axios.post(API_URL, payload);

      console.log("response.data ---->", response.data);
      if (response.status) {
        const { data } = response;
        setAmount(data.converted_amount);
      }

      console.log("response in payment-gateway ---->", response);
    } catch (e) {
      console.log("error in paymemt apii -->", e);
    }
  };

  useEffect(() => {
    const handleCurrencyChange = async () => {
      console.log(prevCurrency, currency);

      const payload = {
        system_amount: amount,
        system_currency: prevCurrency == "INR" ? "IND" : prevCurrency,
        category: "1",
        card_currency: currency == "INR" ? "IND" : currency,
        source_currency: prevCurrency == "INR" ? "IND" : prevCurrency,
      };

      console.log("payload ----->", payload);

      try {
        const API_URL = `${process.env.NEXT_PUBLIC_SANDBOX_URL}dcc_mcc/mcc-conversion`;

        const response = await axios.post(API_URL, payload);

        console.log("response.data ---->", response.data);
        if (response.status) {
          const { data } = response;
          setAmount(data.converted_amount);
        }

        if (currency != "IND") {
          console.log("inside if condition --->");
          const response2 = await axios.post(
            `${process.env.NEXT_PUBLIC_SANDBOX_URL}dcc_mcc/fetchInr`,
            { destination_currency: currency, amount }
          );
          console.log("response2.data ---->", response2.data);
        }

        console.log("response in payment-gateway ---->", response);
      } catch (e) {
        console.log("error in paymemt apii -->", e);
      }
    };
    handleCurrencyChange();
  }, [prevCurrency, currency]);

  useEffect(() => {
    const apiCall = async () => {
      if (currency != "IND") {
        console.log("inside if condition --->");
        if(!amount){
          console.log("it is coming inside")
          return
        }
        const response2 = await axios.post(
          `${process.env.NEXT_PUBLIC_SANDBOX_URL}dcc_mcc/fetchInr`,
          { destination_currency: currency, amount }
        );
        console.log("response2.data ---->", response2.data);
        setGatewayAmount(response2.data.converted_amount);
      }
    };
    apiCall();
  }, [amount]);

  const handleCardholderCurrencyDetected = (currency) => {
    setCardholderCurrency(currency);
    if (dccEnabled && cardNumber.replace(/\s/g, "").length >= 6) {
      setShowDccPopup(true);
    }
  };

  const handleAcceptDcc = () => {
    setSelectedCurrency(cardholderCurrency);
    setShowDccPopup(false);
  };

  const handleDeclineDcc = () => {
    setSelectedCurrency(merchantCurrency);
    setShowDccPopup(false);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-bluebglight flex items-center justify-center p-4 md:p-8 font-inter">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-7">
          <OrderSummary
            subtotal={baseSubtotal}
            shipping={shipping}
            tax={tax}
            // total={total}}
            onCurrencyChange={handleCurrencyChange}
            manualCurrency={currency}
            setManualCurrency={setCurrency}
            prevCurrency={prevCurrency}
            setPrevCurrency={setPrevCurrency}
            amount={amount}
            setAmount={setAmount}
            currency={currency}
            setCurrency={setCurrency}
            orderid={orderid}
            setOrderid={setOrderid}
            getewayAmount={getewayAmount}
            setGatewayAmount={setGatewayAmount}
          />
          <PaymentForm
            selectedCurrency={selectedCurrency}
            cardholderCurrency={cardholderCurrency}
            conversionData={conversionData}
            dccEnabled={dccEnabled}
            amount={amount}
            setAmount={setAmount}
            currency={currency}
            setCurrency={setCurrency}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            onCurrencyChange={handleCurrencyChange}
            onDccToggle={() => setDccEnabled(!dccEnabled)}
            onCardNumberChange={setCardNumber}
            onCardholderCurrencyDetected={handleCardholderCurrencyDetected}
            getewayAmount={getewayAmount}
            setGatewayAmount={setGatewayAmount}
          />
        </div>
        {/* {showDccPopup && (
          <DccPopup
            cardholderCurrency={cardholderCurrency}
            merchantCurrency={merchantCurrency}
            total={total}
            onAccept={handleAcceptDcc}
            onDecline={handleDeclineDcc}
          />
        )} */}
      </div>
    </>
  );
}
