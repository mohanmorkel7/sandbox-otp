
import React, { useEffect, useState } from "react";
import Dropdown from "./dropdown";
import { v4 as uuidv4 } from "uuid";

export default function TransactionDetails({
  formData,
  setFormData,
  openDropdown,
  setOpenDropdown,
  dateTimes,
  currencies,
  selectedType,
}) {
  const [orderid, setOrderid] = useState(uuidv4());
  const [currentTime, setCurrentTime] = useState("");

  function formatDateTime() {
    const now = new Date();
    const datePart = now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const timePart = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    setCurrentTime(`${datePart} ${timePart}`);
  }

  useEffect(() => {
    const randomPart = uuidv4().replace(/-/g, "").slice(0, 12);
    setOrderid(`ORID${randomPart}`);
    formatDateTime();
  }, []);

  return (
    <div className="bg-white rounded-[10px] p-6 md:p-8 shadow-md">
      <div className="space-y-4">
        {/* Order ID */}
        <div>
          <label className="block text-black text-lg font-normal mb-2">Order ID:</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg border border-border-grey bg-white text-sm"
            value={orderid}
            readOnly
          />
        </div>

        {/* Date & Time */}
        <div>
          <label className="block text-black text-lg font-normal mb-2">Date & Time:</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg border border-border-grey bg-white text-sm"
            value={currentTime}
            readOnly
          />
        </div>

        {/* System Amount */}
        <div>
          <label className="block text-black text-lg font-normal mb-2">System Amount:</label>
          <div className="px-4 py-3 rounded-lg border border-border-grey bg-white text-sm">
            RS. {formData.systemAmount}
          </div>
        </div>

        {/* Conditionally render System Currency */}
        {selectedType === "mcc" || selectedType === "dcc_mcc" ? (
          <Dropdown
            id="currency"
            label="System Currency:"
            openId={openDropdown}
            onOpen={setOpenDropdown}
            value={formData.systemCurrency}
            options={currencies}
            onSelect={(val) => setFormData((s) => ({ ...s, systemCurrency: val }))}
          />
        ) : null}
      </div>
    </div>
  );
}
