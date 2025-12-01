
import React, { useState, useRef, useEffect } from "react";
import MerchantDetails from "../components/screens/merchantdetails";
import TransactionDetails from "../components/screens/transactiondetails";
import CardDetailsForm from "../components/screens/carddetailsform";
import Header from "../components/layout/Header";
import {data} from "../payload"
import { getUtcTime } from "@/utils/time";
import axios from "axios";

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function validExpiry(mm, yy) {
  const m = parseInt(mm, 10);
  const y = parseInt(yy, 10);
  if (Number.isNaN(m) || Number.isNaN(y)) return false;
  if (m < 1 || m > 12) return false;
  const fullYear = yy.length === 2 ? 2000 + y : y;
  const now = new Date();
  const exp = new Date(fullYear, m - 1, 1);
  exp.setMonth(exp.getMonth() + 1);
  exp.setDate(0);
  return exp >= new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export default function Index() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedType, setSelectedType] = useState("domestic");
  const [formData, setFormData] = useState({
    category: "Category",
    mid: "",
    mname: "Select",
    paymentMethod: "Card Payment",
    systemAmount: "1000",
    systemCurrency: "INR",
    cardNumber: "",
    cvv: "",
    expiryMonth: "",
    expiryYear: "",
    amount: "550",
    cardOwner: "Maanas",
  });

  const [touched, setTouched] = useState({ cardNumber: false, cvv: false, expiry: false });
  const [showCvv, setShowCvv] = useState(false);
  const [boxShow, setBoxshow] = useState(true);

  const expiryMonthRef = useRef(null);
  const expiryYearRef = useRef(null);
  const cvvRef = useRef(null);

  const currencies = ["INR", "USD", "EUR"];

  const cardDigits = formData.cardNumber.replace(/\D/g, "");
  const isCardValid = cardDigits.length === 16;
  const isCvvValid = /^\d{3,4}$/.test(formData.cvv);
  const isExpiryValid = validExpiry(formData.expiryMonth, formData.expiryYear);
  const isFormValid = isCardValid && isCvvValid && isExpiryValid;

  function handleCardNumberChange(v) {
    const formatted = formatCardNumber(v);
    setFormData((s) => ({ ...s, cardNumber: formatted }));
    const digits = v.replace(/\D/g, "");
    if (digits.length === 16 && expiryMonthRef.current) {
      setTimeout(() => expiryMonthRef.current?.focus(), 100);
    }
  }

  function handleExpiryMonthChange(v) {
    const digits = v.replace(/\D/g, "");
    setFormData((s) => ({ ...s, expiryMonth: digits }));
    if (digits.length === 2 && expiryYearRef.current) {
      setTimeout(() => expiryYearRef.current?.focus(), 50);
    }
  }

  function handleExpiryYearChange(v) {
    const digits = v.replace(/\D/g, "");
    setFormData((s) => ({ ...s, expiryYear: digits }));
    if (digits.length === 2 && cvvRef.current) {
      setTimeout(() => cvvRef.current?.focus(), 50);
    }
  }

  async function onSubmit(e) {
    if (e) e.preventDefault();
    setTouched({ cardNumber: true, cvv: true, expiry: true });
    if (!isFormValid) return;
    console.log("Submitting card", {
      ...formData,
      cardNumber: formData.cardNumber.replace(/\s/g, ""),
    });
    // alert("Payment submitted (demo)");
    const url = `${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/payment/authentication`

    let tokendata = {
      cardNumber: formData.cardNumber.replace(/\s/g, ""),
      expiryDate: `20${formData.expiryYear}${formData.expiryMonth}`,
      cardSecurityCode: formData.cvv,
    };

    let finaljson = {
      ...data,
      cardHolderInfo: {
        ...data.cardHolderInfo,
        acctNumber: formData.cardNumber.replace(/\s/g, ""),
        cardExpiryDate: `20${formData.expiryYear}${formData.expiryMonth}`,
        // cardSecurityCode: formData.cvv,
      },
      transactionInfo: {
        ...data.transactionInfo,
        transactionAmount: String(Number(formData.amount) * 100).padStart(12, '0'),
        utcTransactionDateTime: getUtcTime(),
      },
      merchantInfo: {
        ...data.merchantInfo,
        merMid: process.env.NEXT_PUBLIC_MID,
        merTid: process.env.NEXT_PUBLIC_TID,
        mcc: "6211",
      },
    };

    console.log('final Json ----->', finaljson);
    let headers = {
      "Content-Type": "application/json",
      "pa-id": process.env.NEXT_PUBLIC_PA_ID,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
    };

    await axios
      .post(url, { finaljson, tokendata }, { headers })
      .then((result) => {
        console.log(
          result,
          "---------------------this is result-------------------"
        );
      })
  }

  return (
    <div className="min-h-screen bg-[#D5EFFA] font-rubik">
      <Header />
      <div className="max-w-[1200px] mx-auto scale-90">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-6 max-w-7xl mx-auto scale-90">
          <MerchantDetails
            formData={formData}
            setFormData={setFormData}
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            boxShow={boxShow}
            setBoxshow={setBoxshow}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
          />
          {boxShow && (
            <>
              <TransactionDetails
                formData={formData}
                setFormData={setFormData}
                openDropdown={openDropdown}
                setOpenDropdown={setOpenDropdown}
                currencies={currencies}
                selectedType={selectedType}
              />
              <CardDetailsForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={onSubmit}
                touched={touched}
                setTouched={setTouched}
                isCardValid={isCardValid}
                isCvvValid={isCvvValid}
                isExpiryValid={isExpiryValid}
                isFormValid={isFormValid}
                handleCardNumberChange={handleCardNumberChange}
                handleExpiryMonthChange={handleExpiryMonthChange}
                handleExpiryYearChange={handleExpiryYearChange}
                expiryMonthRef={expiryMonthRef}
                expiryYearRef={expiryYearRef}
                cvvRef={cvvRef}
                showCvv={showCvv}
                setShowCvv={setShowCvv}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
