import React, { useMemo, useState, useEffect, useRef } from "react";
import {
  CreditCard,
  Check,
  Info,
  Lock,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/cardView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import Header from "@/components/layout/Header";
import { data } from "../payload.js";
import { getFxRate } from "@/utils/dcc_mcc";
import axios from "axios";

// --- Utilities ---
function luhnCheck(num) {
  const digits = String(num).replace(/\D/g, "");
  if (!digits) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function detectBrand(pan) {
  const s = String(pan).replace(/\D/g, "");
  if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(s)) return "Visa";
  if (
    /^(5[1-5][0-9]{14}|2(2[2-9][0-9]{12}|[3-6][0-9]{13}|7[01][0-9]{12}|720[0-9]{12}))$/.test(
      s
    )
  )
    return "Mastercard"; // includes 2-series
  if (/^3[47][0-9]{13}$/.test(s)) return "Amex";
  if (/^(?:6011|65|64[4-9])[0-9]{12,15}$/.test(s)) return "Discover";
  if (/^(?:50|6)[0-9]{14,15}$/.test(s)) return "RuPay"; // simplified heuristic
  return "Card";
}

function sanitizeAmountInput(val) {
  const n = String(val).replace(/[^0-9.]/g, "");
  const parts = n.split(".");
  if (parts.length > 2) return parts[0] + "." + parts[1];
  return n;
}

const merchantTypes = ["Domestic", "International", "DCC", "MCC", "DCC_MCC"];

const merchantData = {
  Domestic: { MER01: "Ragul", MER02: "Raju" },
  International: { MER03: "Maanas", MER04: "John" },
  DCC: { MER05: "Priya", MER06: "Alex" },
  MCC: { MER07: "Karthik", MER08: "Sophia" },
  DCC_MCC: { MER09: "David", MER10: "Emma" },
};

// --- Component ---
export default function DesktopCheckoutCardPayment() {
  // Form state
  const [amount, setAmount] = useState(1299);
  const [currency, setCurrency] = useState("INR");
  const [calculateAmount, setCalculateAmount] = useState({
    amount: 1299,
    currency: "INR",
  });
  const [dccEnabled, setDccEnabled] = useState(false);
  const [mccEnabled, setMccEnabled] = useState(false);
  const [converted, setconverted] = useState(amount);
  const [cardNumber, setCardNumber] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [saveCard, setSaveCard] = useState(false);
  const [selectedType, setSelectedType] = useState(merchantTypes[0]);
  const [selectedMerchant, setSelectedMerchant] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [orderid, setOrderid] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const brand = useMemo(() => detectBrand(cardNumber), [cardNumber]);
  const [payObject, setPayObject] = useState({
    amount: 1299,
    currency: "INR",
  });

  // --- Derived values & simple validations ---
  const isCvvValid = useMemo(() => {
    const s = cvv.replace(/\D/g, "");
    // Amex CVV(4), else 3
    const len = brand === "Amex" ? 4 : 3;
    return s.length === len;
  }, [cvv, brand]);

  const isPanValid = useMemo(() => {
    const pan = cardNumber.replace(/\s+/g, "");
    return pan.length >= 12;
  }, [cardNumber]);

  const isExpiryValid = useMemo(() => {
    if (!expMonth || !expYear) return false;
    const m = parseInt(expMonth, 10);
    const y = parseInt(expYear, 10);
    if (isNaN(m) || isNaN(y) || m < 1 || m > 12) return false;
    const now = new Date();
    const mm = now.getMonth() + 1;
    const yy = now.getFullYear() % 100; // two-digit year
    // Treat cards valid through the end of month
    return y > yy || (y === yy && m >= mm);
  }, [expMonth, expYear]);

  const isAmountValid = useMemo(() => {
    const a = parseFloat(amount);
    return !isNaN(a) && a > 0;
  }, [amount]);

  const isFormValid = useMemo(() => {
    return (
      isAmountValid &&
      nameOnCard.trim().length > 2 &&
      isPanValid &&
      isExpiryValid &&
      isCvvValid
    );
  }, [isAmountValid, nameOnCard, isPanValid, isExpiryValid, isCvvValid]);

  const setCurrencyChanges = (value) => {
    setCurrency(value);
    setDccEnabled(false);
  };

  // --- Simulate DCC converted amount (for preview only) ---
  const [fxRate, setFxRate] = useState(0);
  const dccPreview = useMemo(() => {
    const base = parseFloat(amount) || 0;
    // if (!dccEnabled || !fxRate) return null;
    const converted = base * fxRate;

    const withMarkup = dccEnabled ? (converted * 108) / 100 : converted;
    console.log(converted, "this is converted");
    console.log(withMarkup, " this is with markup");
    setCalculateAmount({ amount: withMarkup.toFixed(2), currency: "USD" });
    return {
      base,
      converted,
      rate: fxRate,
      totalAmount: withMarkup.toFixed(2),
    };
  }, [amount, dccEnabled, fxRate, selectedType]);

  const rates = {
    // mock rates; replace with API or table
    // Base currency is the display currency; card currency determined by BIN in production.
    INR: { USD: 0.012, EUR: 0.011 },
    USD: { INR: 83.0, EUR: 0.92 },
    EUR: { INR: 91.0, USD: 1.09 },
  };

  useEffect(() => {
    // If INR is base, show conversion to USD; tweak as per DCC target currency logic:
    const target = currency === "INR" ? "USD" : "INR";
    setFxRate((rates[currency] && rates[currency][target]) || 0);
  }, [currency]);

  const finalAmount = dccEnabled
    ? Number(calculateAmount.amount || 0).toFixed(2)
    : amount;

  const hasRun = useRef(false);

  // useEffect(() => {
  //   if (selectedType == "MCC") {
  //     //   let currency1 = "USD";
  //     setCurrency("USD");
  //     console.log(
  //       amount,
  //       currency,
  //       rates["USD"]["INR"],
  //       "inside the useffect==========?"
  //     );
  //     const value = (amount / rates["USD"]["INR"]).toFixed(2);

  //     //   setTimeout(() => {
  //     setAmount(value);
  //     setCalculateAmount({ amount: amount * rates['USD']['INR'], currency: 'INR' })
  //     console.log('calculateAmount ------>', calculateAmount);
  //     //   }, 100);
  //   } else {
  //     setCurrency("INR");
  //     setAmount(1299);
  //   }
  // }, [selectedType]);

  useEffect(() => {
    const apiCall = async (value) => {
      const API_URL = `${process.env.NEXT_PUBLIC_SANDBOX_URL}dcc_mcc/${
        value == "DCC" ? "dcc" : "mcc"
      }-conversion`;
      const response = await axios.post(API_URL, {
        system_amount: amount,
        system_currency: "IND",
        category: "1", 
        card_currency: "USD",
        source_currency: "IND",
      });
      if (response.status) {
        console.log("response.data ---->", response.data);
        const { data } = response;
        setPayObject({
          amount: data.converted_amount,
          currency: data.converted_currency,
        });
      }
    };

    if (selectedType.includes("MCC")) {
      apiCall("MCC");
    } else if (selectedType.includes("DCC")) {
      apiCall("DCC");
    } else {
      setPayObject({
        amount,
        currency,
      });
    }
  }, [selectedType, amount]);

  // useEffect(() => {
  //   if (selectedType === "MCC") {
  //     // MCC logic

  //   if (currency !== "USD" && currency !== "EUR") {
  //       setCurrency("USD");
  //     }

  //     const convertedValue = (1299 / rates["USD"]["INR"]).toFixed(2);
  //     setAmount(convertedValue);
  //     setButtonAmount(1299);
  //     setButtonCurrency("INR");
  //     setDccEnabled(false); // Reset DCC
  //   } else if (selectedType === "DCC" && dccEnabled) {
  //     // DCC logic
  //     let convertedValueDCC = dccPreview?.totalAmount || amount;
  //     setButtonAmount(convertedValueDCC);
  //     setButtonCurrency("USD");
  //   } else if (selectedType === "DCC_MCC") {

  //       setCurrency("EUR");

  //     const convertedValueEUR = (1299 / rates["EUR"]["INR"]).toFixed(2);
  //     setAmount(convertedValueEUR);
  //     if (dccEnabled) {
  //       const usdAmount = (convertedValueEUR * rates["EUR"]["USD"]).toFixed(2);
  //       const usdAmountWithMarkup = (parseFloat(usdAmount) * 1.08).toFixed(2);
  //       setButtonAmount(usdAmountWithMarkup);
  //       setButtonCurrency("USD");
  //     } else {
  //       setButtonAmount(convertedValueEUR);
  //       setButtonCurrency("EUR");
  //     }
  //   } else {

  //     setCurrency("INR");
  //     setAmount("1299.00");
  //     setButtonAmount(1299);
  //     setButtonCurrency("INR");
  //     setDccEnabled(false); // Reset DCC
  //     setMccEnabled(false); // Reset MCC
  //   }
  // }, [selectedType, dccEnabled, dccPreview]);

  function formatDateTime() {
    const now = new Date();
    const datePart = now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timePart = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    setCurrentTime(`${datePart} ${timePart}`);
  }

  useEffect(() => {
    const randomPart = uuidv4().replace(/-/g, "").slice(0, 12).toUpperCase();
    setOrderid(`ORID${randomPart}`);
    formatDateTime();
  }, []);

  // --- Handlers ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);
    try {
      const payload = {
        dcc_mcc: {
          //   presentment_amount: buttonAmount,
          capture_amount: amount,
          gateway_amount: 1299,
          card_brand: brand,
          type: selectedType,
          card_type: "debit", // or detect dynamically
          mid: selectedMerchant,
          requestId: orderid,
          //   presentment_currency: dccEnabled ? buttonCurrency : "",
          gateway_currency: currency,
          dcc_rate: dccEnabled ? fxRate : "",
          mcc_rate:
            selectedType === "MCC" || selectedType === "DCC_MCC"
              ? rates[currency]["INR"]
              : "",
          //   cardHolder_currency: dccEnabled ? buttonCurrency : "",
          //   dcc_markup: dccEnabled ? ((parseFloat(buttonAmount) - parseFloat(amount)).toFixed(2)) : "",
          mcc_markdown: "",
          dcc_markup_percentage: dccEnabled ? "8%" : "",
          mcc_markdown_percentage: "",
          fx_gain: "",
        },
      };

      let finalJson = { ...data, dcc_mcc: payload.dcc_mcc };

      console.log(finalJson, "this is finalJson................");

      // TODO: initiate payment (tokenize PAN, 3DS, PCI-compliant processing)
      await new Promise((res) => setTimeout(res, 1200));
      setSuccess(
        "Payment authorized successfully. Confirmation sent to your email."
      );
    } catch (err) {
      setError(
        "Payment failed. Please check your details or try another card."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bggray font-inter">
      <Header />

      {/* Main Grid */}
      <div className="mx-auto max-w-6xl px-6 py-2 mt-6 grid grid-cols-12 gap-6">
        {/* Left: Payment Form */}
        <div className="col-span-8">
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Order & Amount */}
                <section className="">
                  <h2 className="text-xl font-semibold mb-4 text-bluedark underline">
                    Order Summary
                  </h2>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <Label htmlFor="amount" className="text-para">
                        System Amount
                      </Label>
                      <Input
                        id="amount"
                        type="text"
                        value={amount}
                        onChange={(e) =>
                          setAmount(sanitizeAmountInput(e.target.value))
                        }
                        className="mt-1"
                        placeholder="0.00"
                      />
                    </div>

                    {selectedType === "MCC" || selectedType === "DCC_MCC" ? (
                      // Show Select dropdown for MCC and DCC_MCC
                      <div>
                        <Label className="text-para">System Currency</Label>
                        <Select
                          value={currency}
                          onValueChange={setCurrencyChanges}
                        >
                          <SelectTrigger className="">
                            <SelectValue placeholder={currency} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USD">USD</SelectItem>
                            <SelectItem value="INR">INR</SelectItem>
                            <SelectItem value="EUR">EUR</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    ) : (
                      // Default case for Domestic, International, DCC
                      <div>
                        <Label className="text-para">System Currency</Label>
                        <input
                          type="text"
                          id="amount"
                          value="INR"
                          readOnly
                          className="mt-1 w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-sm"
                        />
                      </div>
                    )}
                  </div>

                  {/* DCC / MCC toggles */}
                  {selectedType.includes("DCC") && cardNumber.length >= 9 && (
                    <div className="mt-4 flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id="dcc"
                          checked={dccEnabled}
                          onCheckedChange={setDccEnabled}
                        />
                        <Label htmlFor="dcc" className="text-para">
                          Enable DCC (Dynamic Currency Conversion)
                        </Label>
                        <Info className="h-4 w-4 text-graylight" />
                      </div>
                      {/* <div className="flex items-center gap-2">
                    <Checkbox id="mcc" checked={mccEnabled} onCheckedChange={setMccEnabled} />
                    <Label htmlFor="mcc" className="text-para">Apply MCC-based rules</Label>
                    <Info className="h-4 w-4 text-graylight" />
                  </div> */}
                    </div>
                  )}

                  {dccEnabled &&
                    dccPreview &&
                    cardNumber.length >= 9 &&
                    selectedType.includes("DCC") && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 rounded-2xl bg-bluebglight3 p-3 text-sm flex items-center justify-between"
                      >
                        <div>
                          <p className="font-medium text-bluedark mb-2 underline">
                            DCC Preview
                          </p>
                          <p className="text-bluelight text-xs">
                            Merchant Total: {dccPreview.base.toFixed(2)}{" "}
                            {currency}
                            {/* ≈{" "}
                          {dccPreview.converted.toFixed(2)}{" "} */}
                          </p>

                          {selectedType != "DCC_MCC" && (
                            <p className="text-bluelight text-xs">
                              Currency: {currency === "INR" ? "USD" : "INR"}
                            </p>
                          )}

                          {selectedType == "DCC_MCC" && (
                            <p className="text-bluelight text-xs">
                              Currency: USD
                            </p>
                          )}

                          {selectedType != "DCC_MCC" && (
                            <p className="text-bluelight text-xs">
                              FX rate:{" "}
                              {
                                rates[currency === "INR" ? "USD" : "INR"][
                                  currency
                                ]
                              }
                            </p>
                          )}

                          {selectedType == "DCC_MCC" && (
                            <p className="text-bluelight text-xs">
                              FX rate: {rates["EUR"]["USD"]}
                            </p>
                          )}

                          <p className="text-bluelight text-xs">
                            Markup: {"8%"}
                          </p>
                          <p className="text-bluelight text-xs">
                            Total Amount: {dccPreview.totalAmount}
                          </p>
                        </div>
                        <ShieldCheck className="h-5 w-5 text-primary" />
                      </motion.div>
                    )}
                </section>

                {/* Card Details */}
                <section>
                  <h2 className="text-xl font-semibold mb-4 text-bluedark underline">
                    Card Details
                  </h2>
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8">
                      <Label htmlFor="cardNumber" className="text-para">
                        Card Number
                      </Label>
                      <Input
                        id="cardNumber"
                        inputMode="numeric"
                        placeholder="•••• •••• •••• ••••"
                        value={cardNumber}
                        onChange={(e) => {
                          const v = e.target.value.replace(/[^0-9 ]/g, "");
                          const digits = v.replace(/\s+/g, "");
                          if (digits.length > 16) return;
                          const groups = digits.match(/.{1,4}/g) || [];
                          setCardNumber(groups.join(" "));
                          console.log(cardNumber, "this is cardnumber");
                        }}
                        className="mt-1"
                      />
                      <p className="mt-1 text-xs text-lightfont">
                        Brand: {brand}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <Label htmlFor="nameOnCard" className="text-para">
                        Name on Card
                      </Label>
                      <Input
                        id="nameOnCard"
                        value={nameOnCard}
                        onChange={(e) => setNameOnCard(e.target.value)}
                        placeholder="e.g., Karthika K"
                        className="mt-1"
                      />
                    </div>

                    <div className="col-span-3">
                      <Label className="text-para">Expiry Month</Label>
                      <Select value={expMonth} onValueChange={setExpMonth}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="MM" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => (
                            <SelectItem
                              key={i + 1}
                              value={String(i + 1).padStart(2, "0")}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-3">
                      <Label className="text-para">Expiry Year</Label>
                      <Select value={expYear} onValueChange={setExpYear}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="YY" />
                        </SelectTrigger>
                        <SelectContent>
                          {Array.from({ length: 12 }, (_, i) => {
                            const y = (new Date().getFullYear() % 100) + i;
                            return (
                              <SelectItem key={y} value={String(y)}>
                                {String(y)}
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="cvv" className="text-para">
                        CVV
                      </Label>
                      <Input
                        id="cvv"
                        type="password"
                        inputMode="numeric"
                        maxLength={brand === "Amex" ? 4 : 3}
                        value={cvv}
                        onChange={(e) =>
                          setCvv(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder={brand === "Amex" ? "4 digits" : "3 digits"}
                        className="mt-1"
                      />
                    </div>
                    <div className="col-span-4 flex items-end">
                      <div className="flex items-center gap-2 text-sm text-lightfont">
                        <Lock className="h-4 w-4" />
                        <span>
                          We never store full PAN. Tokenization applied.
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Alerts */}
                {error && (
                  <div className="rounded-2xl bg-red/10 p-3 text-red flex items-center gap-2">
                    <AlertCircle className="h-5 w-5" />
                    <span>{error}</span>
                  </div>
                )}
                {success && (
                  <div className="rounded-2xl bg-greentext/10 p-3 text-greentext flex items-center gap-2">
                    <Check className="h-5 w-5" />
                    <span>{success}</span>
                  </div>
                )}

                {/* Submit */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-lightfont">
                    <ShieldCheck className="h-4 w-4" />
                    <span>3-D Secure (OTP) may be required</span>
                  </div>
                  <Button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className="rounded-2xl px-6 bg-primary text-white"
                  >
                    {isSubmitting
                      ? "Processing..."
                      : `Pay ${payObject.amount} ${payObject.currency}`}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right: Summary & Policies */}
        <div className="col-span-4 space-y-6">
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-bluedark underline">
                Merchant Info
              </h3>

              {/* Merchant Type Dropdown */}
              <div className="mt-2">
                <Label htmlFor="merchantType">Category</Label>
                <select
                  id="merchantType"
                  value={selectedType}
                  onChange={(e) => {
                    setSelectedType(e.target.value);
                    setSelectedMerchant(""); // reset merchant when type changes
                  }}
                  className="w-full rounded-lg border border-graylight py-1 text-sm"
                >
                  {merchantTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Merchant ID Dropdown */}
              {selectedType && (
                <div className="mt-2">
                  <Label htmlFor="merchantId">Merchant ID</Label>
                  <select
                    id="merchantId"
                    value={selectedMerchant}
                    onChange={(e) => setSelectedMerchant(e.target.value)}
                    className="w-full rounded-lg border border-graylight py-1 text-sm"
                  >
                    <option value="">Select Merchant</option>
                    {Object.entries(merchantData[selectedType]).map(
                      ([id, name]) => (
                        <option key={id} value={id}>
                          {id}
                        </option>
                      )
                    )}
                  </select>
                </div>
              )}

              {/* Show Merchant Name */}
              {selectedMerchant && (
                <p className="text-sm text-gray mt-2">
                  Merchant Name:{" "}
                  <span className="font-semibold">
                    {merchantData[selectedType][selectedMerchant]}
                  </span>
                </p>
              )}

              <div className="mt-3">
                <label className="text-para text-sm font-medium mb-3 scale-95">
                  Payment Methods
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 scale-95">
                  {[
                    { key: "card", label: "Card Payment" },
                    { key: "upi", label: "UPI" },
                    { key: "net", label: "Net Banking" },
                  ].map((pm) => (
                    <button
                      key={pm.key}
                      onClick={() => {
                        //   setFormData((s) => ({ ...s, paymentMethod: pm.label }));
                        // setPayment(pm.key);
                        // setBoxshow(pm.key === "card");
                      }}
                      className={`flex flex-col items-center gap-3 px-1 py-2 rounded-xl border text-xs font-medium transition-all ${
                        "card" === pm.key
                          ? "bg-primary text-white border-primary shadow-md"
                          : "bg-white text-para border-graylight hover:bg-bluebglight hover:border-primary disabled"
                      }`}
                    >
                      {/* Icon */}
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M1.5 19.5C1.5 19.6989 1.57902 19.8897 1.71967 20.0303C1.86032 20.171 2.05109 20.25 2.25 20.25H21.75C21.9489 20.25 22.1397 20.171 22.2803 20.0303C22.421 19.8897 22.5 19.6989 22.5 19.5V10.4062H1.5V19.5ZM4.59375 13.0312C4.59375 12.9318 4.63326 12.8364 4.70359 12.7661C4.77391 12.6958 4.86929 12.6562 4.96875 12.6562H9.28125C9.38071 12.6562 9.47609 12.6958 9.54642 12.7661C9.61674 12.8364 9.65625 12.9318 9.65625 13.0312V16.0312C9.65625 16.1307 9.61674 16.2261 9.54642 16.2964C9.47609 16.3667 9.38071 16.4062 9.28125 16.4062H4.96875C4.86929 16.4062 4.77391 16.3667 4.70359 16.2964C4.63326 16.2261 4.59375 16.1307 4.59375 16.0312V13.0312ZM21.75 3.75H2.25C2.05109 3.75 1.86032 3.82902 1.71967 3.96967C1.57902 4.11032 1.5 4.30109 1.5 4.5V7.59375H22.5V4.5C22.5 4.30109 22.421 4.11032 22.2803 3.96967C22.1397 3.82902 21.9489 3.75 21.75 3.75Z"
                          fill={"card" === pm.key ? "white" : "#334155"}
                        />
                      </svg>
                      <span>{pm.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6 space-y-3 text-sm text-lightfont">
              <h3 className="text-lg font-semibold text-bluedark underline">
                Order Details
              </h3>
              <ul className="list-none pl-5 space-y-1">
                <li className="font-bold">
                  Order ID: <span className="font-normal">{orderid}</span>
                </li>
                <li className="font-bold">
                  Date & Time:{" "}
                  <span className="font-normal">{currentTime}</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
