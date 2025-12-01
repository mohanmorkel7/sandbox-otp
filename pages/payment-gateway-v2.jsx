
import React, { useState, useRef } from "react";
import Header from "../components/layout/Header";
import MerchantDetails from "../components/screens/merchantdetails";
import TransactionDetails from "../components/screens/transactiondetails";
import axios from "axios";
import { data } from "../payload";
import { getUtcTime } from "@/utils/time";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, CreditCard, Sparkles } from "lucide-react";
import CardDetailsForm from "@/components/screens/carddetailsform";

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

function formatAmount(value, currency = "INR") {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(Number(value || 0));
  } catch {
    return `${currency} ${value}`;
  }
}

function detectCardBrand(cardNumber) {
  const n = cardNumber.replace(/\D/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^5[1-5]/.test(n) || /^2(2[2-9]|[3-6]\d|7[01]|720)/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "American Express";
  if (/^60|^65|^64[4-9]/.test(n)) return "Discover";
  if (/^81|^60|^50/.test(n)) return "RuPay";
  return "Card";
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
  const [submitting, setSubmitting] = useState(false);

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
      setTimeout(() => expiryMonthRef.current?.focus(), 120);
    }
  }

  function handleExpiryMonthChange(v) {
    const digits = v.replace(/\D/g, "");
    setFormData((s) => ({ ...s, expiryMonth: digits }));
    if (digits.length === 2 && expiryYearRef.current) {
      setTimeout(() => expiryYearRef.current?.focus(), 80);
    }
  }

  function handleExpiryYearChange(v) {
    const digits = v.replace(/\D/g, "");
    setFormData((s) => ({ ...s, expiryYear: digits }));
    if (digits.length === 2 && cvvRef.current) {
      setTimeout(() => cvvRef.current?.focus(), 80);
    }
  }

  async function onSubmit(e) {
    if (e) e.preventDefault();
    setTouched({ cardNumber: true, cvv: true, expiry: true });
    if (!isFormValid) return;

    setSubmitting(true);
    try {
      const url = `${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/payment/authentication`;
      const tokendata = {
        cardNumber: formData.cardNumber.replace(/\s/g, ""),
        expiryDate: `20${formData.expiryYear}${formData.expiryMonth}`,
        cardSecurityCode: formData.cvv,
      };

      const finaljson = {
        ...data,
        cardHolderInfo: {
          ...data.cardHolderInfo,
          acctNumber: formData.cardNumber.replace(/\s/g, ""),
          cardExpiryDate: `20${formData.expiryYear}${formData.expiryMonth}`,
        },
        transactionInfo: {
          ...data.transactionInfo,
          transactionAmount: String(Number(formData.amount) * 100).padStart(12, "0"),
          utcTransactionDateTime: getUtcTime(),
        },
        merchantInfo: {
          ...data.merchantInfo,
          merMid: process.env.NEXT_PUBLIC_MID,
          merTid: process.env.NEXT_PUBLIC_TID,
          mcc: "6211",
        },
      };

      const headers = {
        "Content-Type": "application/json",
        "pa-id": process.env.NEXT_PUBLIC_PA_ID,
        "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      };

      const result = await axios.post(url, { finaljson, tokendata }, { headers });
      console.log(result, "---------------------this is result-------------------");
    } catch (err) {
      console.error("Payment submit failed:", err);
    } finally {
      setSubmitting(false);
    }
  }

  const brand = detectCardBrand(formData.cardNumber);
  const displayAmount = formatAmount(formData.amount, formData.systemCurrency);

  return (
    <div className="min-h-screen bg-gradient-to-br from-bluebglight to-white font-rubik">
      <Header />
      {/* Hero/secure banner */}
      <div className="mx-auto max-w-6xl px-4 pt-2">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between rounded-xl border border-graylight bg-white/70 px-4 py-1 shadow-sm backdrop-blur"
        >
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-greentext" />
            <p className="text-sm text-lightfont">
              Secure checkout • PCI-DSS compliant • Encrypted
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Lock className="h-4 w-4 text-grayfooter" />
            <span className="text-xs text-grayfooter">End-to-end TLS</span>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* LEFT: Merchant + Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="col-span-1 space-y-6"
          >
            <div className="rounded-2xl border border-graylight bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-black" />
                <h2 className="text-lg font-semibold text-black">Merchant &amp; Order</h2>
              </div>

              <div className="space-y-4">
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
                <TransactionDetails
                  formData={formData}
                  setFormData={setFormData}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                  currencies={["INR", "USD", "EUR"]}
                  selectedType={selectedType}
                />
              </div>

              {/* Order Summary Card */}
              <div className="mt-4 rounded-xl bg-bluebglight3 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-lightfont">Amount</span>
                  <span className="text-base font-semibold text-black">
                    {displayAmount}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-grayfooter">Currency</span>
                  <span className="text-xs font-medium text-para">
                    {formData.systemCurrency}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs text-grayfooter">
                  <Lock className="h-3.5 w-3.5" />
                  Payments processed securely via sandbox
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Payment Form + Card Preview */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="col-span-2"
          >
            <div className="rounded-2xl border border-graylight bg-white p-6 shadow-sm">
              {/* Animated card preview */}
              <AnimatedCardPreview
                brand={brand}
                cardNumber={formData.cardNumber}
                cardOwner={formData.cardOwner}
                expiryMonth={formData.expiryMonth}
                expiryYear={formData.expiryYear}
                showBack={!!showCvv}
                cvv={formData.cvv}
              />

              {/* Payment form */}
              <div className="mt-6">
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
                  submitting={submitting}
                  displayAmount={displayAmount}
                />
              </div>

              {/* Trust badges */}
              <div className="mt-4 flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-secondary" />
                <p className="text-xs text-grayfooter">
                  We don’t store CVV. 3D Secure / additional auth may apply.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ------------------ Animated Card Preview Component ------------------ */
function maskCard(num) {
  const n = num.replace(/\D/g, "");
  if (!n) return "•••• •••• •••• ••••";
  const groups = n.match(/.{1,4}/g) || [];
  return groups
    .map((g, idx) => (idx < groups.length - 1 ? "••••" : g.padEnd(4, "•")))
    .join(" ");
}

function pad2(v) {
  return String(v || "").padStart(2, "•");
}

function AnimatedCardPreview({
    brand,
    cardNumber,
    cardOwner,
    expiryMonth,
    expiryYear,
    showBack,
    cvv,
}) {
    return (
        <div className="relative mx-auto w-full max-w-xl">
            <div className="grid grid-cols-2 gap-4">
                <motion.div
                    className="relative h-44 rounded-2xl bg-gradient-to-br from-bluelight via-secondary to-primary p-4 text-white shadow-lg"
                    initial={false}
                    animate={{ rotateY: showBack ? 180 : 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    {/* Front */}
                    <div
                        className="absolute inset-0 p-4"
                        style={{ backfaceVisibility: "hidden" }}
                    >
                        <div className="flex items-center justify-between">
                            <div className="text-sm font-medium">{brand}</div>
                            <Lock className="h-4 w-4 opacity-80" />
                        </div>
                        <div className="mt-6 text-xl tracking-widest">
                            {maskCard(cardNumber)}
                        </div>
                        <div className="mt-6 flex items-center justify-between text-xs">
                            <div className="flex flex-col">
                                <span className="opacity-70">Card Holder</span>
                                <span className="mt-1 font-medium">
                                    {cardOwner || "FULL NAME"}
                                </span>
                            </div>
                            <div className="flex flex-col items-end">
                                <span className="opacity-70">Valid Thru</span>
                                <span className="mt-1 font-medium">
                                    {pad2(expiryMonth)}/{pad2(expiryYear)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Back */}
                    <div
                        className="absolute inset-0 h-full w-full rounded-2xl bg-gradient-to-br from-bluelight via-secondary to-primary p-4 text-white shadow-lg"
                        style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                    >
                        <div className="mt-3 h-8 w-full rounded bg-black/70" />
                        <div className="mt-4 flex items-center justify-end">
                            <div className="rounded bg-white px-3 py-1 text-sm text-black">
                                {cvv ? cvv : "•••"}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Mini badges */}
                <div className="flex flex-col justify-between rounded-2xl border border-graylight bg-white p-4 shadow-sm">
                    <div className="text-sm text-lightfont">
                        Paying with <span className="font-semibold text-black">{brand}</span>
                    </div>
                    <div className="text-xs text-grayfooter">
                        Your payment is encrypted and protected.
                    </div>
                </div>
            </div>
        </div>
    );
}