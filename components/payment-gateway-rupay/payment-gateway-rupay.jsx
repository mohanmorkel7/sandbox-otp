import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import { data } from "../../payload";
import { getUtcTime } from "@/utils/time";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import logo from "../../public/mylapaylogo.png";
import { ToastContainer, toast } from "react-toastify";
import { detectCardType } from "../../utils/card_details.js";
import Visa from "../../public/visa-card-icon.png";
import MasterCard from "../../public/master-card-icon.png";
import RuPay from "../../public/rupay-card-icon.png";
import { ChevronDown, ChevronUp, Eye, EyeOff, Turtle } from "lucide-react";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-json";
import "prismjs/themes/prism.css";

import highlight from "highlight.js";
import CardPreview from "../ui/Card";
import { each } from "lodash";
import AnimatedDeleteButton from "../ui/AnimatedDeleteButton";
import ConfirmDeleteToast from "../ui/ConfirmDeleteToast ";

const countries = [
  { name: "IND", code: "356" }, // India
  { name: "USA", code: "840" }, // United States
  { name: "GBR", code: "826" }, // United Kingdom
  { name: "CAN", code: "124" }, // Canada
  { name: "AUS", code: "036" }, // Australia
  { name: "DEU", code: "276" }, // Germany
  { name: "FRA", code: "250" }, // France
  { name: "JPN", code: "392" }, // Japan
  { name: "BRA", code: "076" }, // Brazil
  { name: "ZAF", code: "710" }, // South Africa
];

// const savedCards = [
//   {
//     acctNumber: "5345342112352346",
//     expiry: "2025/11",
//     cvv: "231",
//     name: "Santhosh",
//   },
//   {
//     acctNumber: "5345342112351234",
//     expiry: "2025/11",
//     cvv: "231",
//     name: "Ragul",
//   },
//   {
//     acctNumber: "534534211235729",
//     expiry: "2025/11",
//     cvv: "231",
//     name: "Sankavi",
//   },
// ];

const PaymentPage = () => {
  const [formErrors, setFormErrors] = useState({});
  const [loading, setloading] = useState(false);
  const [cardType, setCardType] = useState("");
  const [error, setError] = useState(null);
  const [response, setresponse] = useState();

  const [showFull, setShowFull] = useState(false);
  const [showFullCvv, setshowFullCvv] = useState(false);
  const [showExpiry, setShowExpiry] = useState(false);
  const [showCVV, setShowCVV] = useState(false);
  const searchparams = useSearchParams();
  const [message, setMessage] = useState("");
  const [selectedSandboxTestCodes, setSelectedSandboxTestCodes] =
    useState(data);
  const [cardHolderName, setCardHolderName] = useState("");
  const [cvv, setcvv] = useState("");
  let router = useRouter();
  const formRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isFocused1, setIsFocused1] = useState(false);
  const [isFocused2, setIsFocused2] = useState(false);
  const [isAddForm, setIsAddForm] = useState(false);
  const [isOpenSavedCards, setIsOpenSavedCards] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [currentCardData, setCurrentCardData] = useState(true);
  const [savedCards, setSavedCards] = useState(() => {
    // Load initial state from localStorage
    const isBrowser = typeof window !== "undefined";
    let stored;
    if (isBrowser) {
      stored = localStorage.getItem("SavedCardArr");
    }
    return stored ? JSON.parse(stored) : [];
  });

  //   const [selected1, setSelected1] = useState(countries[0].code);
  //   const [selected2, setSelected2] = useState(countries[1].code);

  // console.log(selected1, selected2, '<-------------------------');

  const PA_ID = searchparams.get("paid");
  const mer_mid = searchparams.get("mid");
  const tid = searchparams.get("tid");

  useEffect(() => {
    async function check() {
      try {
        if (savedCards.length > 0) setCurrentCardData(false);
        else setCurrentCardData(true);
        let res = await axios.post(
          "https://sandbox.mylapay.com/mylapay/v1/cards/ping"
        );
        console.log(
          res,
          "--------------thsi is  response----------------------"
        );
      } catch (error) {
        console.log(error);
      }
    }
    check();
  }, []);

  const handleResetSandboxTestData = () => {
    setSelectedSandboxTestCodes((prevData) => ({
      ...prevData,
      cardHolderInfo: {
        ...prevData.cardHolderInfo,
        cardExpiryDate: "",
        acctNumber: "",
      },
      transactionInfo: {
        ...prevData.transactionInfo,
        transactionAmount: "",
      },
    }));
    setCardHolderName("");
    setcvv("");
  };

  const handleDeleteSaveCards = (id) => {
    toast(
      <ConfirmDeleteToast
        id={id}
        onConfirm={(confirmedId) => {
          const stored = JSON.parse(localStorage.getItem("SavedCardArr")) || [];
          const filteredCards = stored.filter(
            (card) => card.id !== confirmedId
          );
          setSavedCards(filteredCards);
          localStorage.setItem("SavedCardArr", JSON.stringify(filteredCards));
          toast.success("Token card deleted successfully.");
        }}
        onResetValue={handleResetSandboxTestData}
      />,
      {
        autoClose: false,
        closeOnClick: false,
        draggable: false,
      }
    );
  };

  const handleEditorChange = (newCode) => {
    console.log("newcode", newCode);
    const parsedJson = JSON.parse(newCode);
    setSelectedSandboxTestCodes(parsedJson);
  };

  const highlightJson = (code) => {
    const highlighted = highlight(code, languages.json)
      .split("\n")
      .map((line, i) => {
        const keyValueMatch = line.match(/(".*?")(\s*:\s*)(.*)/);
        if (keyValueMatch) {
          const key = keyValueMatch[1];
          const separator = keyValueMatch[2];
          const value = keyValueMatch[3];
          return (
            `<span class="editorLineNumber">${i + 1}</span>` +
            `<span class="json-key">${key}</span>` +
            `<span class="json-separator">${separator}</span>` +
            `<span class="json-value">${value}</span>`
          );
        }
        return `<span class="editorLineNumber">${i + 1}</span>` + line;
      })
      .join("\n");
    return highlighted;
  };

  const highlightCode = useCallback((code) => {
    return Prism.highlight(code, Prism.languages.json, "json");
    // return highlight.highlightAuto(code).value
  });

  const handleJsonEdit = (e, key) => {
    let { value } = e.target;

    // Step 1: Live validation
    let error = "";

    if (key === "cardExpiryDate") {
      let formattedValues = value.replace(/\D/g, "");
      if (formattedValues.length > 4) {
        console.log("it is coming inside the if case", formattedValues);
        formattedValues =
          formattedValues.slice(0, 4) + "/" + formattedValues.slice(4);
        console.log(formattedValues, "values");
      }
      value = formattedValues;
    }

    if (key === "acctNumber") {
      const digitsOnly = value.replace(/\D/g, "");
      const formatted = digitsOnly.match(/.{1,4}/g)?.join(" ") || "";
      setCardType(detectCardType(digitsOnly));

      if (!/^\d+$/.test(digitsOnly)) {
        error = "Card number must contain only digits";
      } else if (value.length < 16) {
        error = "Card number must be at least 16 digits";
      } else if (value.length > 19) {
        error = "Card number must be no more than 19 digits";
      }
      value = formatted;
    }

    if (key === "cardExpiryDate") {
      if (!/^\d{0,4}\/?\d{0,2}$/.test(value)) {
        error = "Use format YYYY/MM";
      } else if (
        value.length === 7 &&
        !/^\d{4}\/(0[1-9]|1[0-2])$/.test(value)
      ) {
        error = "Invalid month in YYYY/MM format";
      }
    }

    if (key === "cvv") {
      if (!/^\d{3,4}$/.test(value)) {
        error = "CVV must be 3 digits";
      }
      if (!/^\d+$/.test(value)) {
        error = "CVV must contain only digits";
      }
    }

    if (key === "transactionAmount") {
      // Reject anything that's not strictly digits
      if (!/^\d+$/.test(value)) {
        error = "Amount must contain only digits";
      } else {
        const numericValue = parseInt(value, 10);

        if (numericValue <= 0) {
          error = "Amount must be greater than 0";
        } else if (value.length > 12) {
          error = "Amount must not exceed 12 digits";
        }
      }
    }

    if (error) {
      setFormErrors((prev) => ({
        ...prev,
        [key]: error,
      }));
    } else {
      // Clear error if valid
      setFormErrors((prev) => ({
        ...prev,
        [key]: "",
      }));
    }

    // Step 2: Update state
    if (key === "acctNumber" && value.length <= 19) {
      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        cardHolderInfo: {
          ...prevData.cardHolderInfo,
          [key]: value,
        },
      }));
    }

    if (key === "cardExpiryDate" && value.length <= 7) {
      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        cardHolderInfo: {
          ...prevData.cardHolderInfo,
          [key]: value,
        },
      }));
    }
    if (key === "transactionAmount" && value.length <= 12) {
      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        transactionInfo: {
          ...prevData.transactionInfo,
          [key]: value,
        },
      }));
    }

    if (key == "currency1" && selectedSandboxTestCodes.fx.fxsource !== value) {
      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        fx: {
          ...prevData.fx,
          fxsource: value,
        },
      }));
    }

    if (
      key == "currency2" &&
      selectedSandboxTestCodes.fx.fxdestination !== value
    ) {
      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        fx: {
          ...prevData.fx,
          fxdestination: value,
        },
      }));
    }

    if (key === "cvv" && value.length <= 3) {
      setcvv(value);
    }

    if (key == "cardHolderName") {
      setCardHolderName(value);
    }
  };

  const handleSaveJson = async (e) => {
    setloading(true);
    e.preventDefault();

    const currAccNumm = selectedSandboxTestCodes.cardHolderInfo.acctNumber;
    const currExpDate = selectedSandboxTestCodes.cardHolderInfo.cardExpiryDate;
    const currAmount =
      selectedSandboxTestCodes.transactionInfo.transactionAmount;

    if (!currAccNumm || !currExpDate) {
      toast.error("Card Info Empty");
      setloading(false);
      return;
    }

    if (!currAmount) {
      toast.error("Amount Value is Empty");
      setloading(false);
      return;
    }

    console.log("isSaved --------->", isSaved);

    const filteredCardNumber = savedCards.some(
      (each) =>
        each.acctNumber == selectedSandboxTestCodes.cardHolderInfo.acctNumber
    );

    let cardnetwork;
    if (selectedSandboxTestCodes.cardHolderInfo.acctNumber.startsWith("4")) {
      cardnetwork = "1";
      localStorage.setItem("cardnetwork", "1");
    } else if (
      selectedSandboxTestCodes.cardHolderInfo.acctNumber.startsWith("5")
    ) {
      cardnetwork = "2";
      localStorage.setItem("cardnetwork", "2");
    } else if (
      selectedSandboxTestCodes.cardHolderInfo.acctNumber.startsWith("6")
      // selectedSandboxTestCodes.cardHolderInfo.acctNumber.startsWith("3")
    ) {
      cardnetwork = "7";
      localStorage.setItem("cardnetwork", "7");
    } else if (
      selectedSandboxTestCodes.cardHolderInfo.acctNumber.startsWith("34")
    ) {
      cardnetwork = "4";
      localStorage.setItem("cardnetwork", "4");
    }
    console.log(
      localStorage.getItem("cardnetwork"),
      "-------------localStorage.getItem()"
    );
    const { acctNumber, cardExpiryDate, cvv, transactionAmount } = formErrors;
    // if (!acctNumber || !cardExpiryDate || !cvv || !transactionAmount) {
    //   console.log(formErrors, "<============================ formErrors");
    //   toast.error("Provide valid inputs");
    //   setloading(false);
    //   return;
    // }

    let tokendata = {
      cardNumber: selectedSandboxTestCodes.cardHolderInfo.acctNumber.replace(
        /\D/g,
        ""
      ),
      expiryDate:
        selectedSandboxTestCodes.cardHolderInfo.cardExpiryDate.replace("/", ""),
      cardSecurityCode: cvv,
    };

    let url;

    // if (cardnetwork == "7") {
    //   url = `${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/payment/authentication/rupay`;
    // } else {
    url = `${process.env.NEXT_PUBLIC_SANDBOX_URL}cards/payment/authentication`;
    // }

    // let url = `https://apisandbox-nonprod.mylapay.com/mylapay/v1/cards/payment/authentication`
    // let url = `http://localhost:14001/mylapay/v1/cards/payment/authentication`

    let finaljson = {
      ...selectedSandboxTestCodes,
      isSaved,
      cardHolderInfo: {
        ...selectedSandboxTestCodes.cardHolderInfo,
        acctNumber: selectedSandboxTestCodes.cardHolderInfo.acctNumber.replace(
          /\D/g,
          ""
        ),
      },

      transactionInfo: {
        ...selectedSandboxTestCodes.transactionInfo,
        transactionAmount:
          selectedSandboxTestCodes.transactionInfo.transactionAmount * 100,
        utcTransactionDateTime: getUtcTime(),
      },
      merchantInfo: {
        ...selectedSandboxTestCodes.merchantInfo,
        merMid: process.env.NEXT_PUBLIC_MID,
        merTid: process.env.NEXT_PUBLIC_TID,
        mcc: "6211",
      },
    };

    if (!enabled) {
      delete finaljson.fx;
    }

    let headers = {
      "Content-Type": "application/json",
      "pa-id": process.env.NEXT_PUBLIC_PA_ID,
      "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
    };

    console.log(finaljson, "-------------jsonn-----------------");
    try {
      if (typeof window !== 'undefined') {
        const previewData = {
          cardNumber: selectedSandboxTestCodes.cardHolderInfo.acctNumber || '',
          merchantName:
            selectedSandboxTestCodes.merchantInfo?.merName ||
            process.env.NEXT_PUBLIC_MER_NAME ||
            'Mylapay',
          amount:
            selectedSandboxTestCodes.transactionInfo?.transactionAmount || '',
        };
        try {
          sessionStorage.setItem('otp_preview', JSON.stringify(previewData));
          // open local preview (also include encoded fallback in URL)
          const fallback = {
            last4: (previewData.cardNumber || '').slice(-4),
            merchantName: previewData.merchantName,
            amount: previewData.amount,
          };
          const q = encodeURIComponent(JSON.stringify(fallback));
          window.open(`/otp-preview?data=${q}`, '_blank');
        } catch (e) {
          console.error('Failed to set otp_preview', e);
          // fallback to url only
          const fallback2 = {
            last4: (previewData.cardNumber || '').slice(-4),
            merchantName: previewData.merchantName,
            amount: previewData.amount,
          };
          const q2 = encodeURIComponent(JSON.stringify(fallback2));
          window.open(`/otp-preview?data=${q2}`, '_blank');
        }
      }
    } catch (e) {
      console.error(e);
    }
    const response = await axios
      .post(url, { finaljson, tokendata }, { headers })
      .then((result) => {
        console.log(
          result,
          "---------------------this is result-------------------"
        );
        setloading(false);
        const resObject = result?.data?.data?.result?.response;
        const resObjectRupay = result?.data?.data;

        try {
          if (resObject || resObjectRupay) {
            const finalRes = resObject ?? resObjectRupay;

            if (!filteredCardNumber && isSaved) {
              // console.log(!filteredSavedCards, !filteredCardNumber);

              const localInsertData = {
                acctNumber: currAccNumm,
                cardExpiryDate: currExpDate,
                cvv: "123",
                name: cardHolderName ? cardHolderName : "No Name",
                id: Math.floor(100000 + Math.random() * 900000),
              };

              savedCards.push(localInsertData);

              localStorage.setItem("SavedCardArr", JSON.stringify(savedCards));
            }

            setSelectedSandboxTestCodes((prevData) => ({
              ...prevData,
              cardHolderInfo: {
                ...prevData.cardHolderInfo,
                cardExpiryDate: "",
                acctNumber: "",
              },
              transactionInfo: {
                ...prevData.transactionInfo,
                transactionAmount: "",
              },
            }));
            setCardHolderName("");
            setcvv("");
            if (finalRes) {
              setresponse(finalRes);
            }

            if (finalRes.challengeForm || finalRes.formelement) {
              localStorage.setItem("uniqueId", finalRes.uniqueTxnId);
              console.log(
                "uniqueid from response ----------->",
                finalRes.uniqueTxnId
              );
              try {
                sessionStorage.setItem('otp_challenge', finalRes.challengeForm || finalRes.formelement);
                const previewData = {
                  cardNumber: selectedSandboxTestCodes.cardHolderInfo.acctNumber || '',
                  merchantName: selectedSandboxTestCodes.merchantInfo?.merName || process.env.NEXT_PUBLIC_MER_NAME || 'Mylapay',
                  amount: selectedSandboxTestCodes.transactionInfo?.transactionAmount || '',
                };
                sessionStorage.setItem('otp_preview', JSON.stringify(previewData));
                window.open('/otp-preview', '_blank');
              } catch (err) {
                // fallback to directly opening the challenge HTML when sessionStorage/opening fails
                const newTab = window.open('', '_blank');
                const htmlString = finalRes.challengeForm || finalRes.formelement;
                if (newTab) {
                  newTab.document.open();
                  newTab.document.writeln(htmlString);
                  newTab.document.close();
                }
              }

              // } else if (!finalRes.formelement && finalRes.message == "Authentication Initiated"
              //     && result.data.data.result.statusCode == "200"
              // ) {

              //     router.push({
              //         pathname: '/otp',
              //         query: {
              //             requestid: finalRes.requestID,
              //             uniqueTxnid: finalRes.uniqueTxnId,
              //         }
              //     })

              // }
            } else {
              setloading(false);
              console.log(result, "=============this is result======");
              let error = result.data.data.exception;

              toast.error("Error while creating otp page");
            }
          }
        } catch (e) {
          setloading(false);
          toast.error(e.message || "Internal server error");

          alert(e.message);
        }
      })
      .catch((error) => {
        setloading(false);
        toast.error(error.message || "Internal server error");
      });
  };

  console.log(
    selectedSandboxTestCodes.fx.fxsource,
    selectedSandboxTestCodes.fx.fxdestination
  );

  const triggerSubmitOutside = () => {
    formRef.current.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );
  };

  const saveTokenData = () => {
    const currAccNumm = selectedSandboxTestCodes.cardHolderInfo.acctNumber;
    const currExpDate = selectedSandboxTestCodes.cardHolderInfo.cardExpiryDate;

    if (!currAccNumm || !currExpDate) {
      toast.error("Enter Card Number or Expiry Date");
      return;
    }
  };

  console.log("length --------->", savedCards);

  const outsideCardSubmit = (e) => {
    // setIsAddForm(true);
    triggerSubmitOutside();
    // handleSaveJson(e);
  };

  const findSelectCard = (card_id) => {
    if (savedCards.length > 0) {
      const filteredSavedCards = savedCards.filter(
        (each) => each.id == card_id
      );

      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        cardHolderInfo: {
          ...prevData.cardHolderInfo,
          cardExpiryDate: filteredSavedCards[0].cardExpiryDate,
          acctNumber: filteredSavedCards[0].acctNumber,
        },
      }));
      setCardHolderName(filteredSavedCards[0].name);
    }

    setSelectedCard(card_id);
  };

  const handleAddForm = () => {
    setSelectedCard(null);
    setCurrentCardData(false);

    const newIsAddForm = !isAddForm;
    setIsAddForm(newIsAddForm);

    if (newIsAddForm) {
      setSelectedSandboxTestCodes((prevData) => ({
        ...prevData,
        cardHolderInfo: {
          ...prevData.cardHolderInfo,
          cardExpiryDate: "",
          acctNumber: "",
        },

        transactionInfo: {
          ...prevData.transactionInfo,
          transactionAmount: "",
        },
      }));
      setCardHolderName("");
      setcvv("");
    }
  };

  const filteredCountries2 = countries.filter(
    (country) => selectedSandboxTestCodes.fx.fxsource !== country.code
  );
  const filteredCountries1 = countries.filter(
    (country) => selectedSandboxTestCodes.fx.fxdestination !== country.code
  );

  // savedCards.map((id) => console.log(id.id));
  return (
    <>
      <div className="flex justify-center  transform scale-100 bg-bggray">
        <ToastContainer />
        <div className="h-[90vh] flex justify-center items-center w-full scale-90">
          <CardPreview
            cardNumber={selectedSandboxTestCodes.cardHolderInfo.acctNumber}
            name={cardHolderName}
            expiry={selectedSandboxTestCodes.cardHolderInfo.cardExpiryDate}
            cvv={cvv}
            isFlipped={false}
            referenceImageUrl=""
            showFull={showFull}
            showFullCvv={showFullCvv}
          />
          <div className="w-1/2 px-4 py-6 min-h-[70vh] max-h-[80vh] flex flex-col items-center bg-white border border-opacity-5 rounded-lg transition-all duration-500 ease-in-out transform scale-90 overflow-x-auto">
            <h2 className="text-2xl font-bold text-center mb-6">
              Payment Gateway
            </h2>
            {/* <button onClick={() => setIsOpenSavedCards(!isOpenSavedCards)} className="bg-bluedark font-semibold text-white rounded-md transitio px-4 py-2 w-[90%]">
              SAVED CARDS
            </button> */}

            {savedCards.length > 0 ? (
              <div className="w-full flex flex-col items-center bg-white transition-all duration-500 ease-in-out transform ">
                {savedCards.length > 0 && (
                  <p className="self-start text-left ml-8 mb-2">Saved Cards</p>
                )}
                {
                  savedCards.length > 0 && (
                    <ul className="space-y-3 w-[90%]">
                      {savedCards.map((card, index) => {
                        const isSelected = selectedCard === card.id;
                        return (
                          <li
                            key={card.id}
                            onClick={() => {
                              findSelectCard(card.id);
                              setIsAddForm(false);
                              setCurrentCardData(true);
                            }}
                            className={`cursor-pointer border p-4 rounded-md transform transition-all duration-300 ease-in-out
            ${
              isSelected
                ? "bg-blue-100 border-bluedark shadow-lg scale-[1.01] animate-pulse"
                : "hover:bg-gray-100 hover:scale-[1.01]"
            }
          `}
                          >
                            <label className="flex justify-between items-center space-x-3 w-full">
                              <div>
                                <input
                                  type="radio"
                                  name="savedCard"
                                  checked={isSelected}
                                  onChange={() => setSelectedCard(index)}
                                  className="form-radio text-blue-600 transition-colors duration-300 mr-6"
                                />
                                <span
                                  className={`text-sm font-medium transition-colors duration-300${
                                    isSelected
                                      ? "text-bluedark"
                                      : "text-gray-800"
                                  }`}
                                >
                                  {`${card.name} : ${"".padStart(
                                    8,
                                    "*"
                                  )}${card.acctNumber.slice(-4)}`}
                                </span>
                              </div>
                              {isSelected && (
                                <button
                                  className="p-0 m-0"
                                  onClick={() => handleDeleteSaveCards(card.id)}
                                >
                                  <AnimatedDeleteButton />
                                </button>
                              )}
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )

                  //  : (
                  //   <p className="bg-gray-100 text-gray-500 p-4 rounded w-[90%] animate-fade-in">
                  //     No Saved Cards
                  //   </p>
                  // )
                }

                {currentCardData && (
                  <input
                    type="number"
                    placeholder="Amount"
                    min="1"
                    value={
                      selectedSandboxTestCodes.transactionInfo.transactionAmount
                    }
                    onChange={(e) => handleJsonEdit(e, "transactionAmount")}
                    className="w-[90%] mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}

                <button
                  onClick={handleAddForm}
                  className="bg-bluedark font-semibold text-white rounded-md transitio px-4 py-2 w-[90%] mt-5"
                >
                  ADD NEW CARD
                </button>

                {isAddForm && (
                  <form
                    ref={formRef}
                    onSubmit={(e) => handleSaveJson(e)}
                    className="space-y-3 w-[95%] mt-3 scale-95"
                  >
                    <div className="relative">
                      <input
                        type={showFull ? "text" : "password"}
                        // type='text'

                        placeholder="Card Number"
                        maxLength={19}
                        value={
                          selectedSandboxTestCodes.cardHolderInfo.acctNumber
                        }
                        onChange={(e) => handleJsonEdit(e, "acctNumber")}
                        className="w-full  px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowFull((prev) => !prev)}
                        className="absolute right-3 top-3 text-gray-600 hover:text-gray-900"
                      >
                        {showFull ? (
                          <EyeOff className="text-bluedark" size={20} />
                        ) : (
                          <Eye
                            className={
                              selectedSandboxTestCodes.cardHolderInfo.acctNumber
                                .length > 0
                                ? "inline"
                                : "hidden"
                            }
                            size={20}
                          />
                        )}
                      </button>
                      {/* 
                {cardType == "Visa" && (
                  <Image
                    className="absolute right-10 -top-1 transform-translate-y-1/2 "
                    src={Visa}
                    width={50}
                    height={50}
                  />
                )}
                {cardType == "MasterCard" && (
                  <Image
                    className="absolute right-10 -top-1 transform-translate-y-1/2 "
                    src={MasterCard}
                    width={50}
                    height={50}
                  />
                )}
                {cardType == "RuPay" && (
                  <Image
                    className="absolute right-10 -top-1 transform-translate-y-1/2 "
                    src={RuPay}
                    width={70}
                    height={70}
                  />
                )} */}
                    </div>

                    <div></div>

                    {formErrors.acctNumber && (
                      <p className="text-red text-sm">
                        {formErrors.acctNumber}
                      </p>
                    )}
                    <div className="flex gap-4 items-start relative">
                      <div className="w-full">
                        <input
                          type="text"
                          placeholder="YYYY/MM"
                          maxLength={7}
                          value={
                            selectedSandboxTestCodes.cardHolderInfo
                              .cardExpiryDate
                          }
                          onChange={(e) => handleJsonEdit(e, "cardExpiryDate")}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        />

                        <p
                          className={`text-sm  ${
                            formErrors.cardExpiryDate ? "text-red" : "invisible"
                          }`}
                        >
                          {formErrors.cardExpiryDate}
                        </p>
                      </div>

                      <div className="w-1/2">
                        <input
                          type={showFullCvv ? "text" : "password"}
                          placeholder="CVV"
                          maxLength={3}
                          onChange={(e) => handleJsonEdit(e, "cvv")}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                          required
                        />

                        <button
                          type="button"
                          onClick={() => setshowFullCvv((prev) => !prev)}
                          className="absolute right-3 top-2 text-gray-600 hover:text-gray-900"
                        >
                          {showFullCvv ? (
                            <EyeOff className="text-bluedark" size={20} />
                          ) : (
                            <Eye
                              className={` text-bluedark ${
                                cvv.length > 0 ? "inline" : "hidden"
                              }`}
                              size={20}
                            />
                          )}
                        </button>

                        <p
                          className={`text-sm  ${
                            formErrors.cvv ? "text-red" : "invisible"
                          }`}
                        >
                          {formErrors.cvv}
                        </p>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={cardHolderName}
                      placeholder="Card Holder Name"
                      maxLength={20}
                      onChange={(e) => handleJsonEdit(e, "cardHolderName")}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                      type="number"
                      placeholder="Amount"
                      min="1"
                      value={
                        selectedSandboxTestCodes.transactionInfo
                          .transactionAmount
                      }
                      onChange={(e) => handleJsonEdit(e, "transactionAmount")}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p
                      className={`text-sm  ${
                        formErrors.transactionAmount ? "text-red" : "invisible"
                      }`}
                    >
                      {formErrors.transactionAmount}
                    </p>
                    <div className="w-full flex items-center pl-1">
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={() => () => setEnabled(!enabled)}
                        className="mr-2 transform scale-150"
                      />
                      <label
                        onClick={() => setEnabled(!enabled)}
                        className="relative inline-flex items-center h-8 rounded-full cursor-pointer text-md"
                      >
                        Includes fx rate
                      </label>
                    </div>
                    <div className="w-full flex items-center pl-1">
                      <input
                        type="checkbox"
                        checked={isSaved}
                        onChange={() => setIsSaved(!isSaved)}
                        className="mr-2 transform scale-150"
                      />
                      <label
                        onClick={() => setIsSaved(!isSaved)}
                        className="relative inline-flex items-center h-8 rounded-full cursor-pointer text-md"
                      >
                        Save Card
                      </label>
                    </div>
                    {enabled && (
                      <div
                        className={`flex justify-evenly gap-4 mt-6 transition-all duration-500 ease-out transform ${
                          enabled
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-5"
                        }`}
                      >
                        {/* First Select */}
                        <div className="relative w-1/2">
                          <label>Currency Source</label>
                          <select
                            value={selectedSandboxTestCodes.fx.fxsource}
                            onChange={(e) => handleJsonEdit(e, "currency1")}
                            onFocus={() => setIsFocused1(true)}
                            onBlur={() => setIsFocused1(false)}
                            className="appearance-none w-full px-4 py-2 pr-10 rounded-lg border border-gray-300
                     bg-white shadow-md text-gray-700
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition duration-300 ease-in-out hover:border-blue-400"
                          >
                            {filteredCountries1.map((currency) => (
                              <option key={currency.code} value={currency.code}>
                                {currency.name}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 pt-6 right-3 flex items-center text-gray-400">
                            {isFocused1 ? (
                              <ChevronUp size={20} strokeWidth={1.5} />
                            ) : (
                              <ChevronDown size={20} strokeWidth={1.5} />
                            )}
                          </div>
                        </div>

                        {/* Second Select */}
                        <div className="relative w-1/2">
                          <label>Currency Destination</label>
                          <select
                            value={selectedSandboxTestCodes.fx.fxdestination}
                            onChange={(e) => handleJsonEdit(e, "currency2")}
                            onFocus={() => setIsFocused2(true)}
                            onBlur={() => setIsFocused2(false)}
                            className="appearance-none w-full px-4 py-2 pr-10 rounded-lg border border-gray-300
                     bg-white shadow-md text-gray-700
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition duration-300 ease-in-out hover:border-blue-400"
                          >
                            {filteredCountries2.map((currency) => (
                              <option key={currency.code} value={currency.code}>
                                {currency.name}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 pt-6 right-3 flex items-center text-gray-400">
                            {isFocused2 ? (
                              <ChevronUp size={20} strokeWidth={1.5} />
                            ) : (
                              <ChevronDown size={20} strokeWidth={1.5} />
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full py-2  bg-bluedark font-semibold text-white rounded-md transition ${
                        loading
                          ? "bg-bluedark cursor-not-allowed"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {loading ? "Processing..." : "Pay Now"}
                    </button>
                  </form>
                )}

                {!isAddForm && (
                  <form
                    ref={formRef}
                    onSubmit={(e) => handleSaveJson(e)}
                    className="space-y-3 mt-3 w-full"
                  >
                    <button
                      type="button"
                      disabled={
                        !currentCardData || savedCards.length > 0 == false
                      }
                      onClick={outsideCardSubmit}
                      className={`w-full py-2  bg-bluedark font-semibold text-white rounded-md transition scale-90 ${
                        !currentCardData || savedCards.length > 0 == false
                          ? "bg-bluedark cursor-not-allowed opacity-45"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {loading ? "Processing..." : "Pay Now"}
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="w-full flex flex-col items-center bg-white transition-all duration-500 ease-in-out transform ">
                <form
                  ref={formRef}
                  onSubmit={(e) => handleSaveJson(e)}
                  className="space-y-3 w-[95%] mt-3 scale-95"
                >
                  <div className="relative">
                    <input
                      type={showFull ? "text" : "password"}
                      // type='text'

                      placeholder="Card Number"
                      maxLength={19}
                      value={selectedSandboxTestCodes.cardHolderInfo.acctNumber}
                      onChange={(e) => handleJsonEdit(e, "acctNumber")}
                      className="w-full  px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowFull((prev) => !prev)}
                      className="absolute right-3 top-3 text-gray-600 hover:text-gray-900"
                    >
                      {showFull ? (
                        <EyeOff className="text-bluedark" size={20} />
                      ) : (
                        <Eye
                          className={
                            selectedSandboxTestCodes.cardHolderInfo.acctNumber
                              .length > 0
                              ? "inline"
                              : "hidden"
                          }
                          size={20}
                        />
                      )}
                    </button>
                    {/* 
                {cardType == "Visa" && (
                  <Image
                    className="absolute right-10 -top-1 transform-translate-y-1/2 "
                    src={Visa}
                    width={50}
                    height={50}
                  />
                )}
                {cardType == "MasterCard" && (
                  <Image
                    className="absolute right-10 -top-1 transform-translate-y-1/2 "
                    src={MasterCard}
                    width={50}
                    height={50}
                  />
                )}
                {cardType == "RuPay" && (
                  <Image
                    className="absolute right-10 -top-1 transform-translate-y-1/2 "
                    src={RuPay}
                    width={70}
                    height={70}
                  />
                )} */}
                  </div>

                  <div></div>

                  {formErrors.acctNumber && (
                    <p className="text-red text-sm">{formErrors.acctNumber}</p>
                  )}
                  <div className="flex gap-4 items-start relative">
                    <div className="w-full">
                      <input
                        type="text"
                        placeholder="YYYY/MM"
                        maxLength={7}
                        value={
                          selectedSandboxTestCodes.cardHolderInfo.cardExpiryDate
                        }
                        onChange={(e) => handleJsonEdit(e, "cardExpiryDate")}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />

                      <p
                        className={`text-sm  ${
                          formErrors.cardExpiryDate ? "text-red" : "invisible"
                        }`}
                      >
                        {formErrors.cardExpiryDate}
                      </p>
                    </div>

                    <div className="w-1/2">
                      <input
                        type={showFullCvv ? "text" : "password"}
                        placeholder="CVV"
                        maxLength={3}
                        onChange={(e) => handleJsonEdit(e, "cvv")}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                        required
                      />

                      <button
                        type="button"
                        onClick={() => setshowFullCvv((prev) => !prev)}
                        className="absolute right-3 top-2 text-gray-600 hover:text-gray-900"
                      >
                        {showFullCvv ? (
                          <EyeOff className="text-bluedark" size={20} />
                        ) : (
                          <Eye
                            className={` text-bluedark ${
                              cvv.length > 0 ? "inline" : "hidden"
                            }`}
                            size={20}
                          />
                        )}
                      </button>

                      <p
                        className={`text-sm  ${
                          formErrors.cvv ? "text-red" : "invisible"
                        }`}
                      >
                        {formErrors.cvv}
                      </p>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={cardHolderName}
                    placeholder="Card Holder Name"
                    maxLength={20}
                    onChange={(e) => handleJsonEdit(e, "cardHolderName")}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <input
                    type="number"
                    placeholder="Amount"
                    min="1"
                    value={
                      selectedSandboxTestCodes.transactionInfo.transactionAmount
                    }
                    onChange={(e) => handleJsonEdit(e, "transactionAmount")}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p
                    className={`text-sm  ${
                      formErrors.transactionAmount ? "text-red" : "invisible"
                    }`}
                  >
                    {formErrors.transactionAmount}
                  </p>
                  <div className="w-full flex items-center pl-1">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => () => setEnabled(!enabled)}
                      className="mr-2 transform scale-150"
                    />
                    <label
                      onClick={() => setEnabled(!enabled)}
                      className="relative inline-flex items-center h-8 rounded-full cursor-pointer text-md"
                    >
                      Includes fx rate
                    </label>
                  </div>
                  <div className="w-full flex items-center pl-1">
                    <input
                      type="checkbox"
                      checked={isSaved}
                      onChange={() => setIsSaved(!isSaved)}
                      className="mr-2 transform scale-150"
                    />
                    <label
                      onClick={() => setIsSaved(!isSaved)}
                      className="relative inline-flex items-center h-8 rounded-full cursor-pointer text-md"
                    >
                      Save Card
                    </label>
                  </div>
                  {enabled && (
                    <div
                      className={`flex justify-evenly gap-4 mt-6 transition-all duration-500 ease-out transform ${
                        enabled
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-5"
                      }`}
                    >
                      {/* First Select */}
                      <div className="relative w-1/2">
                        <label>Currency Source</label>
                        <select
                          value={selectedSandboxTestCodes.fx.fxsource}
                          onChange={(e) => handleJsonEdit(e, "currency1")}
                          onFocus={() => setIsFocused1(true)}
                          onBlur={() => setIsFocused1(false)}
                          className="appearance-none w-full px-4 py-2 pr-10 rounded-lg border border-gray-300
                     bg-white shadow-md text-gray-700
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition duration-300 ease-in-out hover:border-blue-400"
                        >
                          {filteredCountries1.map((currency) => (
                            <option key={currency.code} value={currency.code}>
                              {currency.name}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 pt-6 right-3 flex items-center text-gray-400">
                          {isFocused1 ? (
                            <ChevronUp size={20} strokeWidth={1.5} />
                          ) : (
                            <ChevronDown size={20} strokeWidth={1.5} />
                          )}
                        </div>
                      </div>

                      {/* Second Select */}
                      <div className="relative w-1/2">
                        <label>Currency Destination</label>
                        <select
                          value={selectedSandboxTestCodes.fx.fxdestination}
                          onChange={(e) => handleJsonEdit(e, "currency2")}
                          onFocus={() => setIsFocused2(true)}
                          onBlur={() => setIsFocused2(false)}
                          className="appearance-none w-full px-4 py-2 pr-10 rounded-lg border border-gray-300
                     bg-white shadow-md text-gray-700
                     focus:outline-none focus:ring-2 focus:ring-blue-500
                     transition duration-300 ease-in-out hover:border-blue-400"
                        >
                          {filteredCountries2.map((currency) => (
                            <option key={currency.code} value={currency.code}>
                              {currency.name}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 pt-6 right-3 flex items-center text-gray-400">
                          {isFocused2 ? (
                            <ChevronUp size={20} strokeWidth={1.5} />
                          ) : (
                            <ChevronDown size={20} strokeWidth={1.5} />
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2  bg-bluedark font-semibold text-white rounded-md transition ${
                      loading
                        ? "bg-bluedark cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {loading ? "Processing..." : "Pay Now"}
                  </button>
                </form>

                {/* {!isAddForm && (
                  <form
                    ref={formRef}
                    onSubmit={(e) => handleSaveJson(e)}
                    className="space-y-3 mt-3 w-full"
                  >
                    <button
                      type="button"
                      disabled={
                        !currentCardData || savedCards.length > 0 == false
                      }
                      onClick={outsideCardSubmit}
                      className={`w-full py-2  bg-bluedark font-semibold text-white rounded-md transition scale-90 ${
                        !currentCardData || savedCards.length > 0 == false
                          ? "bg-bluedark cursor-not-allowed opacity-45"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      {loading ? "Processing..." : "Pay Now"}
                    </button>
                  </form>
                )} */}
              </div>
            )}

            {message && (
              <p className="mt-4 text-green-600 font-semibold">{message}</p>
            )}
          </div>
        </div>
      </div>

      {/* {response &&
                <div className="grid gap-10 md:grid-cols-1 mb-12 ">
                    <div className='bg-bggray p-4 rounded'>
                        <h2 className='mb-3'>Response</h2>
                        <div className='relative'>
                            <div className="bg-white">
                                <Editor
                                    ref={editorRef}
                                    value={JSON.stringify(response, null, 2)}
                                    onValueChange={(code) => { }}
                                    highlight={highlightCode}
                                    padding={10}
                                    textareaId="codeArea"
                                    className="editor"
                                    style={{
                                        fontFamily: '"Fira code", "Fira Mono", monospace',
                                        fontSize: 18,
                                        outline: 0,
                                    }}
                                />
                            </div>
                            <button
                                className='py-1 px-4 rounded-sm text-sm bg-bluedark text-white absolute top-2 right-5'
                                type="button"
                                onClick={() => {
                                    const jsonData = JSON.stringify(response?.response);

                                    navigator.clipboard.writeText(jsonData)
                                        .then(() => {
                                            toast("Copied")
                                        })
                                        .catch((error) => {
                                            console.error('Failed to copy JSON data: ', error);
                                        });
                                }}
                            >
                                COPY
                            </button>
                        </div>
                    </div>
                </div>

            } */}
    </>
  );
};

export default PaymentPage;
