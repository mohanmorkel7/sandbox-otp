'use client'
import { keys } from 'lodash';
import React, { useCallback } from 'react';
import { useState, useEffect, useRef } from 'react';
import * as Yup from 'yup';
import { useFormik } from "formik";
import axios from 'axios';
import { padding } from '@mui/system';
import Editor from 'react-simple-code-editor';
import Loader from '../loader';
import Prism from 'prismjs';
import 'prismjs/components/prism-json'
import 'prismjs/themes/prism.css'
import highlight from 'highlight.js';
import jsondata from '../../dummy'
import { getUtcTime } from '../../utils/time.js'
// import { highlight, languages } from "prismjs/components/prism-core";
import { useCalendarState } from '@mui/x-date-pickers/internals';

const PaymentGatewayInput = () => {

    // const initialJson = {

    //     "transactionType": "005",
    //     "card_no": "6074829900004938",
    //     "token_authenticationValue": "AJgBASOERgAgIwYgEwcpAAAAAAE=",
    //     "card_exp_date": "082026",
    //     "card_holder_status": "NW",
    //     "transaction_type_indicator": "DMS",
    //     "merchantName": "Doing Business As Name",
    //     "auth_amount": "100.25",
    //     "mcc": "5999",
    //     "card_acceptor_id": "423444234224123",
    //     "currency_code": "356",
    //     "ipAddress": "203.11.11.12",
    //     "language_code": "EN",
    //     "sfa_enable": "Y",
    //     "siStartDate": "20022025",
    //     "siEndDate": "31122025",
    //     "siNoOfSITxns": "12",
    //     "siMinAmount": "100",
    //     "siMaxAmount": "1000",
    //     "siPreferredInitiationDate": "05",
    //     "siFrequency": "2",
    //     "siAlertPreference": "SMS",
    //     "partner_id": "Ratnakar",
    //     "browserUserAgent": "Mozilla/5.0 (Windows NT 6.3; Win64; x64)AppleWebKit/537.36(KHTML,likeGecko)Chrome/61.0.3163.100 Safari/537.36", "httpAccept": "text/html,application/xhtml+xml,application/xml",
    //     "cvd2": "123",
    //     "tid": "20692448",
    //     "partner_tid": "555555",
    //     "acquirer_institution_country_code": "356",
    //     "partner_card_acceptor_id": "",
    //     "terminal_owner_name": "shopping sitename",
    //     "partner_terminal_owner_name": "shopping sitename",
    //     "terminal_city": "chennai",
    //     "terminal_state_code": "TN",
    //     "terminal_country_code": "IN",
    //     "merchant_postal_code": "411011",
    //     "merchant_telephone": "1234567890",
    //     "orderid": "",
    //     "app_id": "",
    //     "custom1": "",
    //     "custom2": "",
    //     "custom3": "",
    //     "custom5": ""

    // };

    const [jsonData, setJsonData] = useState(jsondata);
    // const [jsonData, setJsonData] = useState(initialJson);
    // const [selectedSandboxTestCodes, setSelectedSandboxTestCodes] = useState(JSON.stringify(initialJson, null, 2));
    const [selectedSandboxTestCodes, setSelectedSandboxTestCodes] = useState(jsondata);
    // const [selectedSandboxTestCodes, setSelectedSandboxTestCodes] = useState(initialJson);

    const [lineNumbers, setLineNumbers] = useState([]);
    const [acctNumber, setacctNumber] = useState('');
    const [cardExpiryDate, setcardExpiryDate] = useState('');
    const [loading, setloading] = useState(false)
    const editorRef = useRef(null);
    const [error, setError] = useState(null);
    const [errors, setErrors] = useState({ acctNumber: "", cardExpiryDate: "", CVV: "" });


    useEffect(() => {
        if (editorRef.current) {
            const textarea = editorRef.current._input;
            textarea.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            if (editorRef.current) {
                const textarea = editorRef.current._input;
                textarea.removeEventListener('keydown', handleKeyDown);
            }
        };
    }, []);

    const handleKeyDown = (event) => {
        const { selectionStart, selectionEnd, value } = event.target;
        // Prevent editing of keys by intercepting key presses
        const lines = value.split('\n');
        const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
        const lineEnd = value.indexOf('\n', selectionStart);
        const line = value.substring(lineStart, lineEnd !== -1 ? lineEnd : value.length);

        const keyValueMatch = line.match(/(".*?")(\s*:\s*)(.*)/);
        if (keyValueMatch) {
            const keyStart = lineStart + keyValueMatch.index;
            const keyEnd = keyStart + keyValueMatch[1].length;
            if (selectionStart >= keyStart && selectionEnd <= keyEnd) {
                event.preventDefault();
            }
        }
    };


    const highlightCode = useCallback((code) => {
        return Prism.highlight(code, Prism.languages.json, 'json')
        // return highlight.highlightAuto(code).value
    })


    const highlightJson = (code) => {
        console.log(languages, "this is langua");
        const highlighted = highlight(code, languages.json)
            .split('\n')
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
            .join('\n');
        return highlighted;
    };

    // Formik validation
    const formik = useFormik({
        initialValues: {
            acctNumber: "",
            cardExpiryDate: "",
            amount: ""
        },
        validationSchema: Yup.object({
            acctNumber: Yup.string()
                .matches(/^\d+$/, "Card number must be digits only")
                .length(16, "Card number must be 16 digits"),
            cardExpiryDate: Yup.string()
                .matches(/^(0[1-9]|1[0-2])\d{2}$/, "Expiry must be MMYY format"),
        }),
        onSubmit: (values) => {
            setJsonData((prev) => ({
                ...prev,
                acctNumber: values.acctNumber,
                cardExpiryDate: values.cardExpiryDate,
            }));
        },
    });

    // useEffect(()=>{
    //           setJsonData({
    //             ...jsonData,
    //             acctNumber: setacctNumber,
    //             cardExpiryDate: setcardExpiryDate,
    //           });
    //         }, [acctNumber, cardExpiryDate]);


    // Handle JSON field edit (except acctNumber & cardExpiryDate)

    const handleJsonEdit = (e, key) => {

        // if (key !== "acctNumber" && key !== "cardExpiryDate") {
        //   setJsonData((prev) => ({ ...prev, [key]: value }));
        // }
        console.log('e.target.value:;;;;;;;;;;;;;;;;;;;;;;;;', e.target.value);
        console.log('key:;;;;;;;;;;;;;;', key);
        const { name, value } = e.target;
        // setJsonData((prev) => ({
        //   ...prev,
        //   acctNumber: value,
        //   //cardExpiryDate: values.cardExpiryDate,
        // }));
        //console.log('selectedSandboxTestCodes:', selectedSandboxTestCodes);
        // let temp = JSON.parse(selectedSandboxTestCodes);
        // temp.cardHolderInfo.cardHolderInfo = value;
        // console.log('key :', key);
        // console.log('value length:', value.length);
        if ((key === "acctNumber" && value.length <= 19) || (key === "cardExpiryDate" && value.length <= 4)) {
            setSelectedSandboxTestCodes((prevData) => ({
                ...prevData,
                cardHolderInfo: {
                    ...prevData.cardHolderInfo,
                    [key]: value
                }
            }));

            setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: validateInput(value, name)
            }))
        }

        if (key === 'transactionAmount') {
            console.log('inside of ifff');
            console.log(value, "falsfjaslf");

            setSelectedSandboxTestCodes((prevData) => ({

                ...prevData,
                transactionInfo: {
                    ...prevData.transactionInfo,
                    [key]: value

                }


            }))

        }

        if (key === 'CVV') {


            console.log("inside of cvv=================");

            setSelectedSandboxTestCodes((prevData) => ({
                ...prevData,
                cardHolderInfo: {
                    ...prevData.cardHolderInfo,
                    [key]: value

                }


            }))

            setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: validateInput(value, name)
            }))




        }



    };

    // Handle JSON save
    const handleSaveJson = async () => {

        setloading(true)

        // let url = `https://apisandbox-nonprod.mylapay.com/mylapay/v1/cards/payment/authentication`
        let url = `http://localhost:14001/mylapay/v1/cards/payment/authentication`

        let finaljson = {
            ...selectedSandboxTestCodes,

            transactionInfo: {
                ...selectedSandboxTestCodes.transactionInfo,
                utcTransactionDateTime: getUtcTime()
            }

        }

        let headers = {
            'Content-Type': 'application/json',
            'pa-id': "COMPUTE_31227918",
            'x-api-key': 'c261583f99f88228e6f85df7ef902bed8ee4af40914c0dd7b54a36d9678ac7df'
        }

        const response = await axios.post(url, finaljson, { headers })
            .then((result) => {

                setloading(false)

                const newTab=window.open('','_blank');

                // console.log(result.data.response.challengeForm,"=========================this is challenge form===============================");
                try {

                  
                    if (result.data.data.result.response.challengeForm) {

                        let htmlString=result.data.data.result.response.challengeForm;

                        if(newTab){
                            newTab.document.open();
                            newTab.document.writeln(htmlString)
                            newTab.document.close()
                        }
                        // let blob=new Blob([htmlString],{type:'text/html'})
                        // let url=URL.createObjectURL(blob)
                        // window.open(url,'_blank')
                        // let newTab = window.open('', '_blank')
                        // console.log(result.data.data.result.response.challengeForm);

                        // newTab.document.open()
                        // console.log(result.data.data.result.response.challengeForm);

                        // newTab.document.writeln(result.data.data.result.response.challengeForm)
                        // newTab.document.close()
                    }
                    else {
                        alert("pop block")
                    }
                } catch (e) {
                    alert(e.message)
                }

            }).catch(e => console.log(e))



    };



    const handleEditorChange = (newCode) => {
        console.log('newcode', newCode);
        const parsedJson = JSON.parse(newCode);
        setSelectedSandboxTestCodes(parsedJson);
    }

    // generic validation 
    const validateInput = (value, type) => {
        switch (type) {
            case "acctNumber":
                // const acctNumberRegex = /^[0-9]{16, 19}$/;
                const acctNumber = value.toString();
                if (!value) return "Card Number is required";
                if (acctNumber.length < 16 || acctNumber.length > 19) return "Card Number must be a number with 16 to 19 digits";
                // if (!value) return "Card Number is required";
                // if (!acctNumberRegex.test(value)) return "Card Number must be a number with 16 to 19 digits";
                return "";

            case "cardExpiryDate":
                //  const cardExpiryDateRegex = /^(0[1-9]|1[0-2])\d{2}$/;
                // const cardExpiryDate = value.toString();
                // console.log('cardExpiryDate length:', cardExpiryDate.length);
                // if (!value) return "Expiry date is required";
                // if (cardExpiryDate.length < 4 || cardExpiryDate.length > 4) return "Card Expiry date must be in MMYY format";

                if (!value) return "Expiry date is required";
                if (!/^\d{4}$/.test(value)) return "Card Expiry date must be in YYMM format";

                const year = parseInt(value.substring(0, 2), 10);
                const month = parseInt(value.substring(2, 4), 10);
                const currentYear = new Date().getFullYear() % 100; // Last two digits of current year

                if (month < 1 || month > 12) return "Month must be between 01 and 12";
                if (year < currentYear) return `Year must be ${currentYear} or later`;
                return "";


            case 'CVV':
                const cvvRegex = /^[0-9]{3,4}$/;
                if (!value) return "CVV is required"
                if (!cvvRegex.test(value)) return "CVV must be 3 or 4 digits";
                return "";

            default:
                return "";
        }
    };

    console.log('errors:', errors);

    return (
        <div className="container mx-auto p-12 bg-white overflow-y-auto">
            {loading && <Loader />}

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-12 text-bluedark">
                Payment Gateway Page
            </h2>
            <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
                {/* Left Side - Form */}
                <div style={{ flex: 1, border: "1px solid #ccc", padding: "20px" }}>
                    <h3 className="text-xl py-2 text-bluedark font-bold">Card Details</h3>
                    <form onSubmit={formik.handleSubmit}>
                        <div style={{ paddingBottom: '10px' }}>
                            <label className="p-0 block mb-2 text-sm font-normal text-gray-900 dark:text-gray-dark absolute md: -mt-2.5 ml-2 bg-white">Card Number</label>
                            <input type="number" maxLength="19" name="acctNumber" className="rounded mt-5  bg-gray-50 border border-gray-300 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block max-w-44 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-dark dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="XXXX  XXXX  XXXX  XXXX"
                                //value={formik.values.acctNumber}
                                value={selectedSandboxTestCodes?.cardHolderInfo?.acctNumber}
                                onChange={(e) => handleJsonEdit(e, 'acctNumber')} onBlur={formik.handleBlur}
                            />
                            {errors.acctNumber && <div style={{ color: "red" }}>{errors.acctNumber}</div>
                            }
                        </div>

                        <div style={{ paddingBottom: '10px' }}>
                            <label className="p-0 block mb-2 text-sm font-normal text-gray-900 dark:text-gray-dark absolute md: -mt-2.5 ml-2 bg-white">Expiry Date</label>
                            <input type="number" maxLength="4" name="cardExpiryDate" className="rounded mt-5 p-3 bg-gray-50 border border-gray-300 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-2/4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-dark dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="MMYY"
                                // value={formik.values.cardExpiryDate}
                                value={selectedSandboxTestCodes?.cardHolderInfo?.cardExpiryDate}
                                onChange={(e) => handleJsonEdit(e, 'cardExpiryDate')}
                                onBlur={formik.handleBlur}
                            />
                            {errors.cardExpiryDate && <div style={{ color: "red" }}>{errors.cardExpiryDate}</div>
                            }
                        </div>


                        <div style={{ paddingBottom: '10px' }}>
                            <label className="p-0 block mb-2 text-sm font-normal text-gray-900 dark:text-gray-dark absolute md: -mt-2.5 ml-2 bg-white">Amount</label>
                            <input type="text" maxLength="10" name="Amount" className="rounded mt-5  bg-gray-50 border border-gray-300 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-2/4 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-dark dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="Enter Amount"
                                // value={formik.values.cardExpiryDate}
                                value={selectedSandboxTestCodes?.transactionInfo?.transactionAmount}
                                onChange={(e) => handleJsonEdit(e, 'transactionAmount')}
                                onBlur={formik.handleBlur}
                            />
                            {/* {errors.cardExpiryDate && <div style={{ color: "red" }}>{errors.cardExpiryDate}</div>
                            } */}
                        </div>


                        <div style={{ paddingBottom: '10px' }}>
                            <label className="p-0 block mb-2 text-sm font-normal text-gray-900 dark:text-gray-dark absolute md: -mt-2.5 ml-2 bg-white">CVV</label>
                            <input type="number" maxLength="4" name="CVV" className="rounded mt-5 p-3 bg-gray-50 border border-gray-300 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-2/4 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-gray-dark dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                placeholder="CVV"
                                // value={formik.values.cardExpiryDate}
                                value={selectedSandboxTestCodes?.cardHolderInfo?.CVV}
                                onChange={(e) => handleJsonEdit(e, 'CVV')}
                                onBlur={formik.handleBlur}
                            />
                            {errors.CVV && <div style={{ color: "red" }}>{errors.CVV}</div>
                            }
                        </div>

                    </form>
                </div>

                {/* Right Side - JSON Editor */}
                <div style={{ flex: 1, border: "1px solid #ccc", padding: "20px" }}>

                    <h2 className='mb-4 font-bold'>API Payload</h2>
                    <div>
                        <div className="editor-container">
                            <Editor
                                ref={editorRef}
                                value={JSON.stringify(selectedSandboxTestCodes, null, 2)}
                                onValueChange={
                                    handleEditorChange
                                }
                                highlight={highlightCode}
                                padding={10}
                                textareaId="codeArea"
                                className="editor"
                                style={{
                                    fontFamily: '"Fira code", "Fira Mono", monospace',
                                    fontSize: 16,
                                    backgroundColor: '#f5f5f5',
                                    borderRadius: 5,
                                    outline: 0,
                                }}
                            />
                        </div>
                        {error && <div style={{ color: 'red', marginTop: '10px' }}>{error}</div>}
                    </div>


                    {/* <button className="bg-bluelight hover:bg-bluedark p-2 px-10 mt-4 border rounded 1px text-white" onClick={handleSaveJson}>
                        Send
                    </button> */}
                </div>
            </div>
        </div>
    );
};

export default PaymentGatewayInput;