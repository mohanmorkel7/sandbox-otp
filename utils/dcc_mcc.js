export function calcMccWithConversion({ baseAmount, baseCurrency, merchantCurrency, mccPct, mccFlat, ratesMap }) {
    const amt = toNum(baseAmount);
    const fx = getFxRate(baseCurrency, merchantCurrency, ratesMap);
    if (!fx) {
        console.log('not fx in dcc and mcc ---->');
        const surcharge = amt * (toNum(mccPct) / 100) + toNum(mccFlat);
        return { merchantTotal: amt + surcharge, surcharge, convertedBase: amt, fxApplied: null, merchantCurrency };
    }
    const convertedBase = amt * fx;
    const surcharge = convertedBase * (toNum(mccPct) / 100) + toNum(mccFlat);
    const merchantTotal = convertedBase + surcharge;
    console.log('done in dcc and mcc ---->', merchantTotal);
    return { merchantTotal, surcharge, convertedBase, fxApplied: fx, merchantCurrency, dccMarkupPct: mccPct, fxRate: fx };
}







export function getFxRate(fromCurrency, toCurrency) {
    const ratesMap = {
        INR: 1,
        USD: 83.50,
        EUR: 90.20
    };

    if (!fromCurrency || !toCurrency) return null;
    if (fromCurrency === toCurrency) return 1;
    const rf = ratesMap[fromCurrency];
    const rt = ratesMap[toCurrency];
    if (typeof rf !== "number" || typeof rt !== "number") return null;
    return rt / rf;
}
