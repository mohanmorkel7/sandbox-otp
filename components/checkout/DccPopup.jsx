import { formatCurrency, computeConversion } from "@/pages/payment-gateway-v5";

export function DccPopup({
  cardholderCurrency,
  merchantCurrency,
  total,
  onAccept,
  onDecline,
}) {
  const conversionData = computeConversion(cardholderCurrency);

  if (!conversionData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md rounded-xl p-5 bg-bluebglight border border-graylight shadow-2xl">
        {/* Header */}
        <h3 className="text-base font-semibold text-bluedark mb-2">
          Dynamic Currency Conversion Offer
        </h3>
        <div className="text-xs text-lightfont mb-3">
          We detected your card is billed in{" "}
          <strong className="text-bluedark">{cardholderCurrency}</strong>. You
          can choose to pay in your card currency now — we'll convert the amount
          immediately and show the final amount including a DCC markup.
        </div>

        {/* Conversion Details */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm text-lightfont">
            <span>Merchant total</span>
            <span>{formatCurrency(merchantCurrency, total)}</span>
          </div>
          <div className="flex justify-between items-center text-sm text-lightfont">
            <span>Conversion</span>
            <span>
              1 {merchantCurrency} = {conversionData.rate.toFixed(4)}{" "}
              {cardholderCurrency}
            </span>
          </div>
          <div className="flex justify-between items-center text-sm text-lightfont">
            <span>DCC markup</span>
            <span>
              {conversionData.markup}% (
              {formatCurrency(cardholderCurrency, conversionData.markupAmount)})
            </span>
          </div>
          <div className="h-2.5"></div>
          <div className="flex justify-between items-center font-extrabold text-bluedark">
            <span>Final amount</span>
            <span>
              {formatCurrency(cardholderCurrency, conversionData.final)}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2.5 justify-end mt-4">
          <button
            onClick={onDecline}
            className="px-4 py-2.5 rounded-xl bg-transparent border border-graylight text-primary cursor-pointer font-bold hover:bg-primary/5 transition-colors"
          >
            Pay in {merchantCurrency}
          </button>
          <button
            onClick={onAccept}
            className="px-4 py-2.5 rounded-xl border-0 bg-gradient-to-r from-primary to-secondary text-white cursor-pointer font-bold hover:opacity-90 transition-opacity"
          >
            Pay in {cardholderCurrency}
          </button>
        </div>
      </div>
    </div>
  );
}
