import { formatCurrency } from "@/pages/payment-gateway-v5";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
// use native <img> to avoid passing next/image props to DOM

export function OrderSummary({
  subtotal,
  shipping,
  tax,
  total,
  currency,
  onCurrencyChange,
  manualCurrency,
  setManualCurrency,
  prevCurrency,
  setPrevCurrency,
  amount,
  setAmount,
  orderid,
  setOrderid,
  getewayAmount,
  setGatewayAmount,
}) {
  const currencies = ["USD", "INR", "EUR", "SGD", "AED", "GBP"];
  // const [orderid, setOrderid] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  // console.log(gatewayAmount,"gatewayAmount")



  useEffect(() => {
    const randomPart = uuidv4().replace(/-/g, "").slice(0, 12).toUpperCase();
    setOrderid(`ORID${randomPart}`);
    formatDateTime();
  }, []);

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

  const handleManualApply = () => {
    onCurrencyChange();
  };

  const handleCurrencyChange = (value) => {
    setPrevCurrency(manualCurrency);
    setManualCurrency(value);
  };

  return (
    <div className="bg-bluebglight border border-graylight rounded-2xl p-5 shadow-lg">
      <header className="flex items-center gap-3.5 pb-3 border-b border-graylight">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-md">
          <Image
            src="/fav.png" // Image path (public folder or remote)
            alt="Sample Image"
            width={500} // Desired width
            height={300} // Desired height
          />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-bluedark">Mylapay</h1>
          <p className="text-xs text-lightfont">
            Order checkout · Accepts International cards · DCC & Multi-currency
          </p>
        </div>
      </header>

    
<div className="mt-5">
  <h2 className="text-base font-semibold text-bluedark mb-3">
    Order details
  </h2>
  <div className="flex justify-between items-center p-3 rounded-xl bg-gradient-to-b from-graytwolight to-transparent border border-graylight">
    {/* Left side details */}
    <div className="flex flex-col gap-3">
      <p className="text-xs font-bold">
        Order ID: <span className="font-normal">{orderid}</span>
      </p>
      <p className="text-xs font-bold">
        Date &amp; Time: <span className="font-normal">{currentTime}</span>
      </p>
    </div>

    {/* Right side amount */}
    <div className="text-right">
      <p className="text-2xl font-extrabold text-bluedark">
        {/* ₹{amount ? getewayAmount : 0} */}
      </p>
    </div>
  </div>
</div>


      

      <div>
        <div className="flex-1 my-3">
          <label
            htmlFor="card-name"
            className="block text-sm text-lightfont mb-1.5"
          >
            Amount
          </label>
          <input
            id="card-name"
            type="text"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="my-4">
        <h3 className="text-base font-semibold text-bluedark mb-1">
          Multi-currency conversion details
        </h3>
        <div className="text-xs text-lightfont mb-2.5">
          Choose a currency to pay in
        </div>
        <div className="flex gap-2.5">
          <select
            value={manualCurrency}
            onChange={(e) => {
              handleCurrencyChange(e.target.value);
            }}
            className="flex-1 px-3 py-3 rounded-xl border border-graylight bg-bluebglight text-bluedark text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {/* <option value="USD">USD — United States Dollar</option> */}
            <option value="IND">INR — Indian Rupee</option>
            <option value="EUR">EUR — Euro</option>
            <option value="SGD">SGD — Singapore Dollar</option>
            <option value="AED">AED — UAE Dirham</option>
            <option value="GBP">GBP — Pound Sterling</option>
          </select>
          {/* <button
            onClick={onCurrencyChange}
            className="px-4 py-2.5 rounded-xl bg-transparent border border-graylight text-primary cursor-pointer font-bold hover:bg-primary/5 transition-colors"
          >
            Apply
          </button> */}
        </div>
      </div>

      {/* <div className="mt-3.5 text-sm">
        <div className="font-semibold text-bluedark mb-1">Merchant details</div>
        <div className="text-xs text-lightfont">
          Merchant ID:{" "}
          <span className="inline-block px-2.5 py-1 rounded-full bg-bggray border border-graylight">
            MX-4592
          </span>{" "}
          · Category:{" "}
          <span className="inline-block px-2.5 py-1 rounded-full bg-bggray border border-graylight">
            Electronics
          </span>
        </div>
      </div> */}

      <div className="mt-3.5 text-sm">
        <div className="font-semibold text-bluedark mb-1">
          Payment acceptance
        </div>
        <div className="text-xs text-lightfont">
          Visa, Mastercard — DCC and MCC supported
        </div>
      </div>
    </div>
  );
}
