
import React, { useState } from "react";
import Dropdown from "./dropdown";

export default function MerchantDetails({
  formData,
  setFormData,
  openDropdown,
  setOpenDropdown,
  boxShow,
  setBoxshow,
  selectedType,
  setSelectedType,
}) {
  const merchantTypes = ["Domestic", "International", "DCC", "MCC", "DCC_MCC"];

  const merchantData = {
    Domestic: { MER01: "Ragul", MER02: "Raju" },
    International: { MER03: "Maanas", MER04: "John" },
    DCC: { MER05: "Priya", MER06: "Alex" },
    MCC: { MER07: "Karthik", MER08: "Sophia" },
    DCC_MCC: { MER09: "David", MER10: "Emma" },
  };

  const [merData, setMerData] = useState({ mid: "", mName: "" });
  const [payment, setPayment] = useState("");

  return (
    <div className="bg-white rounded-2xl p-2 shadow-sm border border-graylight">
      <div className="space-y-1">
        {/* Merchant Type Dropdown */}

      <Dropdown
        id="merchantType"
        label="Merchant Type"
        openId={openDropdown}
        onOpen={setOpenDropdown}
        value={selectedType}
        options={merchantTypes}
        onSelect={(val) => setSelectedType(val)}
      />


        {/* MID Dropdown */}
        <Dropdown
          id="mid"
          label="Merchant ID (MID)"
          openId={openDropdown}
          onOpen={setOpenDropdown}
          value={merData.mid || "Select MID"}
          options={Object.keys(merchantData[selectedType] || {})}
          onSelect={(val) =>
            setMerData((s) => ({
              ...s,
              mid: val,
              mName: merchantData[selectedType]?.[val] || "",
            }))
          }
        />

        {/* Merchant Name */}
        <div className="scale-95">
          <label className="block text-para text-xs font-medium">
            Merchant Name
          </label>
          <input
            type="text"
            placeholder="Name"
            value={merData.mName}
            readOnly
          />
        </div>

        {/* Payment Methods */}
        <div>
          <label className="block text-para text-sm font-medium mb-3 scale-95">
            Payment Methods
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 scale-95">
            {[
              { key: "card", label: "Card Payment" },
              { key: "upi", label: "UPI" },
              { key: "net", label: "Net Banking" },
            ].map((pm) => (
              <button
                key={pm.key}
                onClick={() => {
                  setFormData((s) => ({ ...s, paymentMethod: pm.label }));
                  setPayment(pm.key);
                  setBoxshow(pm.key === "card");
                }}
                className={`flex flex-col items-center gap-3 px-4 py-3 rounded-xl border text-xs font-medium transition-all ${
                  payment === pm.key
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-white text-para border-graylight hover:bg-bluebglight hover:border-primary"
                }`}
              >
                {/* Icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M1.5 19.5C1.5 19.6989 1.57902 19.8897 1.71967 20.0303C1.86032 20.171 2.05109 20.25 2.25 20.25H21.75C21.9489 20.25 22.1397 20.171 22.2803 20.0303C22.421 19.8897 22.5 19.6989 22.5 19.5V10.4062H1.5V19.5ZM4.59375 13.0312C4.59375 12.9318 4.63326 12.8364 4.70359 12.7661C4.77391 12.6958 4.86929 12.6562 4.96875 12.6562H9.28125C9.38071 12.6562 9.47609 12.6958 9.54642 12.7661C9.61674 12.8364 9.65625 12.9318 9.65625 13.0312V16.0312C9.65625 16.1307 9.61674 16.2261 9.54642 16.2964C9.47609 16.3667 9.38071 16.4062 9.28125 16.4062H4.96875C4.86929 16.4062 4.77391 16.3667 4.70359 16.2964C4.63326 16.2261 4.59375 16.1307 4.59375 16.0312V13.0312ZM21.75 3.75H2.25C2.05109 3.75 1.86032 3.82902 1.71967 3.96967C1.57902 4.11032 1.5 4.30109 1.5 4.5V7.59375H22.5V4.5C22.5 4.30109 22.421 4.11032 22.2803 3.96967C22.1397 3.82902 21.9489 3.75 21.75 3.75Z"
                    fill={payment === pm.key ? "white" : "#334155"}
                  />
                </svg>
                <span>{pm.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
