import React from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ConfirmDeleteToast = ({ id, onConfirm, onResetValue }) => (
  <div className="text-sm">
    <p className="mb-2">Are you sure you want to delete this token card?</p>
    <div className="flex gap-2 justify-end">
      <button
        onClick={() => {
          toast.dismiss();
          onConfirm(id);
          onResetValue();
        }}
        className="px-3 py-1 bg-primary text-white rounded hover:bg-red-700"
      >
        Delete
      </button>
      <button
        onClick={() => toast.dismiss()}
        className="px-3 py-1 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
      >
        Cancel
      </button>
    </div>
  </div>
);

export default ConfirmDeleteToast;
