      const [cardno, setInput1] = useState('');
      const [cardexp, setInput2] = useState('');

      // const[nonEditable ,setnonEditable]=useState('')
      

      const [jsonData, setJsonData] = useState({
        acctNumber: 'default1',
        cardExpiryDate: 'default2',
        cardyDate: 'default3',
      });

      // useEffect(()=>{
      //   setJsonData({
      //     ...jsonData,
      //     acctNumber: cardno,
      //     cardExpiryDate: cardexp,
      //   });
      // }, [cardno, cardexp]);

      // changes input fields

      // const handleInput1Change = (e) => {
      //   setInput1(e.target.value);
      // };

      const [cardNumber, setCardNumber] = useState("0123456789");

      const handleCardNumber = (event) => {
        let card_Number = event.target.value;
        let card_Number_length = card_Number.length;
        setCardNumber(card_Number);
    
        if (card_Number_length < 19) {
          setShowError(true);
        } else if (card_Number_length > 19) {
          setShowError(false);
        }
    



      
      const handleInput1Change = (e, field) => {
        const value = e.target.value;
        if (field === 'input1') {
          setInput1(value);
        } 

        else if (field === 'input2'){
          setInput2(value);
        }

        setJsonData ({
          ...jsonData,
          field1: input1,
          field2: input2,
        });
      };

      // const handleInput2Change = (e) => {
      //   setInput2(e.target.value);
      // };
      
      //json fields edits

      // const handleJsonFieldChange = (e, field) => {
      //   const updatadJson = {...jsonData, [field]: e.target.value};
      //   setJsonData(updatadJson);
      // };

      const handleJsonFieldChange = (e, field) => {
        const value = e.target.value};
        setJsonData(prevState => ({
          ...prevState,
          [field]: value,
        }));
      };









      import { keys } from 'lodash';
import React from 'react';
import { useState, useEffect } from 'react';
import ReactJson from "react-json-view";

const PaymentGatewayInput = () => {

      const initialData = {
        id: 12344,
        name: "john",
        email: "ajfaldfksd",
        age: 25
      };

      function EditableJson(){
        const [data, setdata] = useState(initialData);

        const handleJsonEdit = (edit) => {
            if (edit.name ==="id" || edit.name=== "email") {
                return false;
            }
            setdata(edit.updated_src);
        };

        const handleInputChange = (e) => {
            setdata ({...data, [e.target.name]: e.target.value});
        };

        return (
            <div>
                <h3>Fields</h3>
                <label> ID:</label>
                <input type="text" name="id" value={data.id} onChange={handleInputChange}
                disabled
                />

                <h3>Editable Json</h3>
                <ReactJson src={data}
                onEdit={handleJsonEdit}
                onAdd={handleJsonEdit}
                onDelete={handleJsonEdit}
                />
            </div>
        )
      }

    }
    export default PaymentGatewayInput;






    // const PaymentGatewayInput = () => {

//       const [cardno, setInput1] = useState('');
//       const [cardexp, setInput2] = useState('');
//       const [showError, setShowError] = useState(false);
      
//       const [cardNumber, setCardNumber] = useState("0123456789");

//       // const[nonEditable ,setnonEditable]=useState('')
      

//       const [jsonData, setJsonData] = useState({
      
//         acctNumber: '',
//         cardExpiryDate: '',

//         cardHolderInfo : {
//           "acctNumber": "",
//           "cardExpiryDate": "",
//           "homePhone": { "cc": "1", "subscriber": "9192229891" },
//           "mobilePhone": { "cc": "1", "subscriber": "9193339891" },
//           "workPhone": { "cc": "1", "subscriber": "9194449891" },
//           "email": "example@example.com"
//       },
//       "addressInfo"  : {
//           "addrMatch": "Y",
//           "billingAddress" : {
//               "billAddrCity": "City" ,
//               "billAddrCountry": "356",
//               "billAddrLine1": "Address Line 1",
//               "billAddrLine2": "Address Line 2",
//               "billAddrLine3":"Address Line 3",
//               "billAddrPostCode": "Postal Code",
//               "billAddrState": "TN"
//           },
//           "shippingAddress" : {
//               "shipAddrCity": "City",
//               "shipAddrCountry": "356",
//               "shipAddrLine1": "Address Line 1",
//               "shipAddrLine2": "Address Line 2",
//               "shipAddrLine3": "Address Line3",
//               "shipAddrPostCode": "Postal Code",
//               "shipAddrState": "TN"
//           }
//       },
//       "browserInfo" : {
//           "browserAcceptHeader": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
//           "browserJavascriptEnabled": true,
//           "browserLanguage": "en",
//           "browserUserAgent": "Mozilla/5.0 (Windows NT 6.1; Win64; x64; rv:47.0) Gecko/20100101 Firefox/47.0",
//           "browserIP": "1.12.123.255",
//           "browserTZ" : "-60",
//           "browserJavaEnabled": true,
//           "browserColorDepth": "32",
//           "browserScreenHeight": "1920",
//           "browserScreenWidth": "1080"
//       },
//       "merchantInfo" : {
//           "merchantName": "",
//           "merchantCountryCode": "356",
//           "acquirerMerchantID": "",
//           "mcc": "7922"
//       },
//       "transactionInfo" : {
//           "purchaseAmount": "100",
//           "purchaseCurrency": "356",
//           "purchaseExponent": "2",
//           "purchaseDate": "20250110201226"
//       },
//       "orderId" : "<unique/order id generated by pg>",
//       "deviceChannel": "02",
//       "threeDSRequestorAuthenticationInd": "02",
//       "threeDSRequestorChallengeInd": "01",
//       "threeDSRequestorDecReqInd": "Y",
//       "threeDSRequestorDecMaxTime": "10080",
//       "threeDSRequestorURL": "https://transactions.mylapay.com/v1/mylapay/notification",
//       "notificationURL": "https://transactions.mylapay.com/v1/mylapay/notification",
//       "threeDSCompInd": "Y",
//       "recurringInfo": {
//           "recurringExpiry": "20250115",
//           "recurringFrequency": "01"
//       },
//       "mti":"0100",
//       "transactionType" :"1",
//       "authenticationValue": "",
//       "CVV": "552",
//       "dsrpCryptogram": "",
//       "transStatus": "Y",
//       "mcc":"6300",
//       "merchantCurrencyCode":"356",
//       "mid":"",
//       "tid":"",
//       "currencyCodeTrans":"356",
//       "systemCurrencyCode":"356",
//       "paymentType":"1",
//       "cardAcceptedName":"          ",
//       "cardAcceptedCity":"Chennai      ",
//       "cardAcceptedCountry":"IND",
//       "cashbackAmount":"000000000000",
//       "merchantLocationPincode":"600089",
//       "merchantType" : "1",
//       "posEntryModeCode" : "81",
//       "cardAcceptorNameLoc" : "Chennai",
//       "dataElement48" : "Tamilnadu",
//       "cardNetwork" : "1",
//       "PaymentId" : "123456789011121",
//       "txnId":"123456789123456",
//       "merchantVerifiedValue":"1234",
//       "dccMccFlag":"02",
//       "forexCovervationRate":"78.524545",
//       "invoiceNo":"000000000000000123456"
//   }
// );

//       useEffect(()=>{
//         setJsonData({
//           ...jsonData,
//           acctNumber: cardno,
//           cardExpiryDate: cardexp,
//         });
//       }, [cardno, cardexp]);



//       // handle input changes for new from left side

//       // const handleInputChange = (e, field) => {
//       //   const value = e.target.value;
//       //   if (field === 'input1') {
//       //     setInput1(value);
//       //     setJsonData((prevData) => ({
//       //       ...prevData,
//       //       field1: value,
//       //     }));
//       //   } 

//       //   else if (field === 'input2'){
//       //       setInput1(value);
//       //       setJsonData((prevData) => ({
//       //         ...prevData,
//       //         field2: value,
//       //       }));
//       //   }

//       //   // handle changes for editable json nested

//       //   const handleJsonFieldChange = (e, path) => {
//       //     const value = e.target.value;
//       //     const keys = path.split('.');
//       //             }

//       //   setJsonData ((prevState) => {
//       //     const updatedData = {...prevState};


//       //     // nested json field dynamicaly 

//       //     keys.reduce ((obj, key, index) => {
//       //       if (index === keys.length -1) {
//       //         obj[key] = value;
//       //       }
//       //       return obj[key];
//       //     }, updatedData);

//       //     return updatedData;
//       //   });
//       // };

//       // const renderJsonFields = (obj, parentKey = '') => {
//       //   return Object.entries(obj).map(([key, value]) => {
//       //     const path = parentKey ? `${parentKey}.${key}` : key;
//       //     if (typeof value === 'object' && value !== null) {
//       //       return (
//       //         <div key={path} style={{marginLeft: '20px'}}>
//       //           <strong> {key}: </strong>
//       //           <div>{renderJsonFields(value, path)}</div>
//       //         </div>
//       //       );
//       //     }
//       //     return(
//       //       <div key={path}>
//       //         {key}:
//       //       <input type ="text" value={value} onChange={(e) => handleJsonFieldChange(e, path)}
//       //       />
//       //       </div>
//       //     );
//       //   });
//       // };

//       // return (
//       //   <div sty></div>
//       // )


//       // new method







//       // changes input fields

//       const handleInput1Change = (e) => {
//         setInput1(e.target.value);
//       };


//       const handleInput2Change = (e) => {
//         setInput2(e.target.value);
//       };
      
//       //json fields edits

//       // function for validate card number

//       const handleCardNumber = (event) => {
//         let card_Number = event.target.value;
//         let card_Number_length = card_Number.length;
//         setCardNumber(card_Number);
    
//         if (card_Number_length < 19) {
//           setShowError(true);
//         } else if (card_Number_length > 19) {
//           setShowError(false);
//         }
//       }
      
//       // function for validate card number

//       const handleJsonFieldChange = (e, field) => {
//         const updatadJson = {...jsonData, [field]: e.target.value};
//         setJsonData(updatadJson);
//       };

//       return(
//       <div className="container mx-auto p-12 bg-white overflow-y-auto">
//         <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-12 text-bluedark">
//           Payment Gateway
//         </h2>
//         <div style = {{display: 'flex', height: '100vh'}}>
//           <div style = {{flex:2, padding: '20px', borderRight: '2px solid #ccc'}}>
//             <div>
//               <label>Card No: </label>
//               <input type = "number" maxLength={19} value={cardno} onChange={handleInput1Change}
//               placeholder="XXX XXXX XXXX XXX"
//               />
//             </div>
//             <div>
//             <label>Card Expiry Date:</label>
//               <input type ="number" value={cardexp} onChange={handleInput2Change}
//               placeholder="00/00/0000"
//               />
//             </div>
//             <div className="mt-2 col-span-3">
//               <button type="submit" className="bg-bluedark text-white py-2 px-4 rounded">
//                 Submit
//               </button>
//             </div>
//           </div>

//           {/* // right side box */}

//           <div style={{flex:1, padding: "20px"}}>
//             <h3>Editable Json Fields:</h3>

//             <div>
//               {/* <label>Field 1: </label>
//               <input type="none" value={jsonData.field1}
//               onChange={(e)=> handleJsonFieldChange(e, 'field1')}
//               /> */}
//               {jsonData.field1}
//             </div>

//             <div>
//               {/* <label>Field 2: </label>
//               <input type="none" value={jsonData.field2}
//               onChange={(e)=> handleJsonFieldChange(e, 'field2')}
//               /> */}
//               {jsonData.field2}
//             </div>
//             <pre> {JSON.stringify(jsonData, null, 2)}</pre>
//             <div className="mt-2 col-span-3">
//               <button type="submit" className="bg-bluedark text-white py-2 px-4 rounded">
//                 Submit
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//       );
//     }
