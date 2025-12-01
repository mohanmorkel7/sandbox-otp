import React, { useMemo } from "react";

import "@fontsource/orbitron";
import "@fontsource/orbitron/700.css";

export default function CardPreview({
  cardNumber = "",
  name = "",
  expiry = "",
  cvv = "",
  isFlipped = false,
  referenceImageUrl = "",
  showFull = false,
  showFullCvv = false,
}) {
  console.log(cardNumber, "cardNumberber");
  // Detect card type
  function detectCardType(number) {
    const n = number.replace(/\s+/g, "");
    if (/^4/.test(n)) return "visa";
    if (/^(5[0-9]|22[3-9][0-9]|2[0-9]|27[01][0-9]|2720)/.test(n)) {
      return "mastercard";
    }

    if (/^3[47]/.test(n)) return "amex";
    // if (/^6(?:011|5)/.test(n)) return "discover";
    if (/^(6[0-9]|6521|6522|508)/.test(n)) return "rupay";
    return "unknown";
  }

  // Format card number
  function formatCardNumber(val) {
    const clean = val.replace(/\D/g, "");
    const type = detectCardType(clean);
    if (type === "amex") {
      return clean.replace(
        /(\d{1,4})(\d{1,6})?(\d{1,5})?/,
        (_, a = "", b = "", c = "") => [a, b, c].filter(Boolean).join(" ")
      );
    }
    return clean.replace(
      /(\d{1,4})(\d{1,4})?(\d{1,4})?(\d{1,4})?/,
      (_, a = "", b = "", c = "", d = "") =>
        [a, b, c, d].filter(Boolean).join(" ")
    );
  }

  const type = useMemo(() => detectCardType(cardNumber), [cardNumber]);

  const getCardsImageUrl = (cardName) => {
    console.log("formatted -------->", cardName);
    if (cardName == "amex") return "/images/cards-Images/amex.png";
    else if (cardName == "rupay") return "/images/cards-Images/rupay.png";
    else if (cardName == "mastercard")
      return "/images/cards-Images/master-card2.png";

    return "/images/cards-Images/visa.png";
  };

  // Updated vibrant gradients for each card type
  const gradientForType = (t) => {
    switch (t) {
      case "visa":
        return "linear-gradient(135deg, #1e3a8a, #3b82f6)"; // Blue tones
      case "discover":
        return "linear-gradient(135deg, #facc15, #f97316)"; // Yellow to orange
      case "amex":
        return "linear-gradient(135deg, #000000, #1f1f1f)"; // Black gradient
      case "mastercard":
        return "linear-gradient(135deg, #f59e0b, #ef4444)"; // Keep as is
      case "rupay":
        return "linear-gradient(135deg, #dc2626, #2563eb)"; // Red to blue
      default:
        return "linear-gradient(135deg, #374151, #302156)"; // Neutral fallback
    }
  };

  function renderNumberSpans(formatted) {
    const parts = formatted.split(" ");
    const digits = formatted.replace(/\s+/g, "").split("");
    if (digits.length === 0)
      return <div className="opacity-50 text-5xl">.... .... .... ....</div>;
    return (
      <div className="flex gap-2 select-none">
        {parts.map((grp, i) => (
          <div key={i} className="flex gap-1">
            {grp.split("").map((ch, j) => (
              <span
                key={`${i}-${j}-${ch}`}
                className="digit inline-block text-lg tracking-widest font-medium will-change-transform transform transition-all duration-300 ease-out"
                style={{ transitionDelay: `${(i * 4 + j) * 10}ms` }}
              >
                {ch}
              </span>
            ))}
            {i < parts.length - 1 && <div className="w-2" />}
          </div>
        ))}
      </div>
    );
  }

  const maskCvv = (v) => v.replace(/\d/g, "•");
  const formatted = formatCardNumber(cardNumber);

  return (
    <div className="flex items-center justify-center w-1/2">
      <div className="w-[80%] h-[50vh] ">
        <div
          className={`relative w-full h-full rounded-2xl transform-style preserve-3d transition-transform duration-700 ${
            isFlipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div
            className={`absolute inset-0 rounded-2xl p-6 text-slate-900 backface-hidden flex flex-col justify-between`}
            style={{
              backgroundImage:
                type !== "unknown"
                  ? `url(${getCardsImageUrl(type)})`
                  : "linear-gradient(135deg, #374151, #302156)",
              backgroundSize:
                type === "rupay" ? "105%" : type === "amex" ? "120%" : "130%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              boxShadow: "0 8px 30px rgba(2,6,23,0.6)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "white",
              WebkitBackdropFilter: "blur(8px)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div className="flex justify-end items-end">
              <div className="rounded-full mt-10 mr-5 font-digital bg-white/12 flex items-center justify-center font-bold">
                {name ? name.toUpperCase() : "CARD HOLDER"}
              </div>
            </div>
            <div className="">
              <div className="card-number ml-3 mt-20 font-digital text-2xl tracking-widest font-semibold text-white">
                {showFull
                  ? (() => {
                      const raw = formatted.replaceAll(" ", "").padEnd(16, "X");
                      const masked =
                        raw.slice(0, 10).replace(/./g, "X") + raw.slice(-6);
                      return masked.match(/.{1,4}/g).join(" ");
                    })()
                  : "X"
                      .repeat(16)
                      .match(/.{1,4}/g)
                      .join(" ")}
              </div>
            </div>
            <div className="ml-3 mt-6 flex justify-between items-center font-digital">
              <div className="w-1/4">
                <div className="text-xs text-white/70">Expires</div>
                <div className="text-md font-digital">
                  {expiry || "YYYY/MM"}
                </div>
              </div>
              <div className="w-1/4 pl-3">
                <div className="text-xs text-white/70">CVV</div>
                <div className="text-md font-digital">
                  {showFullCvv ? cvv.padEnd(3, "•") : "•••"}
                </div>
              </div>
              <div className="w-1/2">{""}</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-800 { perspective: 1200px; }
        .transform-style { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .digit { transform: translateY(0); opacity: 1; }
      `}</style>
    </div>
  );
}
