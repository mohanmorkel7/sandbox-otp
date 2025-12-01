import React, { useState } from "react";
const initialJson = {
  cardHolderInfo: {
    acctNumber: "",
    cardExpiryDate: "",
    homePhone: { cc: "1", subscriber: "9192229891" },
    mobilePhone: { cc: "1", subscriber: "9193339891" },
    workPhone: { cc: "1", subscriber: "9194449891" },
    email: "example@example.com",
  },
  merchantInfo: {
    merchantName: "",
    merchantCountryCode: "356",
  },
  transactionInfo: {
    purchaseAmount: "100",
    purchaseCurrency: "356",
  },
};


const PaymentGateway = () => {
  const [jsonData, setJsonData] = useState(initialJson);

  // Function to update only `acctNumber` and `cardExpiryDate`
  const handleProtectedChange = (e) => {
    const { name, value } = e.target;
    setJsonData((prev) => ({
      ...prev,
      cardHolderInfo: { ...prev.cardHolderInfo, [name]: value },
    }));
  };

  // Function to update other fields, but prevent modifying `acctNumber` and `cardExpiryDate`
  const handleJsonUpdate = (path, value) => {
    if (["cardHolderInfo.acctNumber", "cardHolderInfo.cardExpiryDate"].includes(path)) {
      console.warn(`Cannot edit ${path}`);
      return;
    }

    const keys = path.split(".");
    setJsonData((prev) => {
      let updatedData = { ...prev };
      let obj = updatedData;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return updatedData;
    });
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {/* Left Side: Input Fields for acctNumber & cardExpiryDate */}
      <div>
        <pre> {JSON.stringify(jsonData, null, 2)} </pre>
        <h3>Card Details</h3>
        <label>
          Account Number:
          <input
            type="text"
            name="acctNumber"
            value={jsonData.cardHolderInfo.acctNumber}
            onChange={handleProtectedChange}
          />
        </label>
        <br />
        <label>
          Card Expiry Date:
          <input
            type="text"
            name="cardExpiryDate"
            value={jsonData.cardHolderInfo.cardExpiryDate}
            onChange={handleProtectedChange}
          />
        </label>
      </div>

      {/* Right Side: Editable JSON Fields (except protected ones) */}
      <div>
        <h3>Editable JSON Fields</h3>
        <label>
          Merchant Name:
          <input
            type="text"
            value={jsonData.merchantInfo.merchantName}
            onChange={(e) => handleJsonUpdate("merchantInfo.merchantName", e.target.value)}
          />
        </label>
        <br />
        <label>
          Purchase Amount:
          <input
            type="text"
            value={jsonData.transactionInfo.purchaseAmount}
            onChange={(e) => handleJsonUpdate("transactionInfo.purchaseAmount", e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}


export default PaymentGateway;