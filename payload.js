import { getUtcTime } from "./utils/time.js";

let data = {
  paTxnUniqueId: "PA1234567225",
  cardNetwork: "1",
  transactionType: "01",
  tokenType: "01",
  cardHolderInfo: {
    acctNumber: "",
    cardExpiryDate: "",
  },
  browserInfo: {
    browserJavascriptEnabled: true,
    browserJavaEnabled: true,
    browserAcceptHeader:
      "text/html,application/xhtml+xml,app/xml;q=0.9,*/*;q=0.8",
    browserIP: "1.12.123.255",
    browserLanguage: "en",
    browserColorDepth: "24",
    browserScreenHeight: "1920",
    browserScreenWidth: "1080",
    browserTZ: "-60",
    browserUserAgent:
      "Browser/5.0(WindowsNT6.1;x64;rv:7.0)Geck20100101Firox /47.0",
  },
  merchantInfo: {
    merMid: process.env.NEXT_PUBLIC_MID,
    merTid: process.env.NEXT_PUBLIC_TID,
    mcc: "6211",
    merCountryCode: "356",
    merName: process.env.NEXT_PUBLIC_MER_NAME,
  },
  transactionInfo: {
    transactionAmount: "",
    utcTransactionDateTime: getUtcTime(),
    transactionCurrencyCode: "356",
  },
  fx: {
    fxsource: "356",
    fxdestination: "840",
  },
  dcc_mcc: {
    presentment_amount: "", // final amount sent for authn
    capture_amount: "", //system currency,
    gateway_amount: "", // INR amount in system currency,
    card_brand: "",
    type: "", //dcc/mcc/dcc_mcc,
    card_type: "", //debit/credit,
    mid: "",
    requestId: "", // transactionId,
    presentment_currency: "", // cardholder_currency //()if Dcc_enabled,
    gateway_currency: "", // system currency,
    dcc_rate: "", // fx rate of cardHolder_currency against INR( ) ,
    mcc_rate: "", // if mcc enabled,
    cardHolder_currency: "",
    dcc_markup: "", //amount eg:- 400 INR,
    mcc_markdown: "4", // markdown amount,
    dcc_markup_percentage: "",
    mcc_markdown_percentage: "4",
    fx_gain: "",
  },
  notificationURL: process.env.NEXT_PUBLIC_NOTIFICATION_URL,
  additionalDataReq: "Optional additional data",
  posEntryMode: "01",
};

module.exports = { data };
