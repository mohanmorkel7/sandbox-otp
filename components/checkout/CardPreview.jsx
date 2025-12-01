import Image from "next/image";
import Visa from "../../public/visa-card-icon.png";
import MasterCard from "../../public/master-card-icon.png";
import RuPay from "../../public/rupay-card-icon.png";

export function CardPreview({
  cardNumber,
  detectedNetwork,
  cardExpiry,
  cardHolderName,
}) {
  const displayNumber = cardNumber || "•••• •••• •••• ••••";

  function padDigits(value, totalDigits = 16, padChar = "•") {
    const digits = String(value).replace(/\D/g, "");
    return digits.length >= totalDigits
      ? digits.slice(0, totalDigits)
      : digits.padEnd(totalDigits, padChar);
  }

  function groupEvery4Digits(value) {
    return (
      String(value)
        .match(/.{1,4}/g)
        ?.join(" ") ?? ""
    );
  }

  const padded = padDigits(displayNumber, 16);
  const grouped = groupEvery4Digits(padded);

  console.log(detectedNetwork);
  return (
    <div className="w-full h-40 rounded-2xl p-4 bg-gradient-to-br from-black/90 to-secondary/90 shadow-lg flex flex-col justify-between mb-4">
      <div className="flex justify-between items-center">
        {/* Chip */}
        <div className="w-11 h-7 rounded-md bg-gradient-to-br from-yellowtext to-yellowtext/80"></div>
        {/* Card Network */}
        <div className="text-xs text-white/70">
          Card Network: {detectedNetwork}
        </div>
        {/* {detectedNetwork == "Visa" && (
          <Image
            className="absolute right-10 -top-1 transform-translate-y-1/2 "
            src={Visa}
            width={50}
            height={50}
          />
        )}
        {detectedNetwork == "MasterCard" && (
          <Image
            className="absolute right-10 -top-1 transform-translate-y-1/2 "
            src={MasterCard}
            width={50}
            height={50}
          />
        )}
        {detectedNetwork == "RuPay" && (
          <Image
            className="absolute right-10 -top-1 transform-translate-y-1/2 "
            src={RuPay}
            width={70}
            height={70}
          />
        )}{" "} */}
      </div>

      {/* Card Number */}

      <div className="text-base font-bold text-white tracking-wider">
        {grouped}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end">
        <div className="text-xs text-white/70">{cardHolderName}</div>
        <div className="text-xs text-white/70">{cardExpiry}</div>
      </div>
    </div>
  );
}
