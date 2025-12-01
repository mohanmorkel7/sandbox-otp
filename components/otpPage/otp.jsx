import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/router";

import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function OTPPage({ requestID, uniqueTxnId }) {
  const router = useRouter();
  const { requestid, uniqueTxnid } = router.query;

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);
  const [focusedIndex, setFocusedIndex] = useState(null);

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, ""); // Only digits
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1].focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "");
    if (paste.length === 6) {
      const newOtp = paste.split("");
      setOtp(newOtp);
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullOTP = otp.join("");
    console.log(fullOTP, "--------------fullOTP");
    if (fullOTP.length === 6 && fullOTP == "123456") {
      // let url;

      const currentCardnetwork = localStorage.getItem("cardnetwork");
      // if (currentCardnetwork == "1") {
      //   url = "https://visathreedsecure-demo.mylapay.com/mylapay/v1/result/req";
      // } else if (currentCardnetwork == "2") {
      //   url =
      //     "https://mastercardthreedsecure-demo.mylapay.com/mylapay/v1/result/req";
      // } else if (currentCardnetwork == "7") {
      //   url =
      //     "https://rupaythreedsecure-demo.mylapay.com/mylapay/v1/result/req";
      // } else if (currentCardnetwork == "4") {
      //   url = "https://amexthreedsecure-demo.mylapay.com/mylapay/v1/result/req";
      // }

      let serverTransid = localStorage.getItem("uniqueId");
      console.log(
        serverTransid,
        "serverTRansId -----------------------------------"
      );
      console.log(
        uniqueTxnId,
        "UniqueTransId -----------------------------------"
      );
      localStorage.removeItem("uniquId");

      let payload = {
        otp: otp,
        requestID: requestid,
        uniqueTxnId: uniqueTxnid,
        cardNetwork: currentCardnetwork,
        messageVersion: "2.2.0",
        messageType: "RReq",
        acsTransID: "67245702-62db-11f0-aa81-0de0cb90dae3",
        authenticationType: "03",
        authenticationValue: "kBLFRof3xsOq4QBkzZ0twDVhnCyp",
        dsTransID: "d16295d0-aaa0-4e2b-9e24-028d821e980a",
        threeDSServerTransID: serverTransid,
        transStatus: "Y",
        interactionCounter: "01",
        eci: "02",
        messageCategory: "01",
        trace_id: "9a48a689cb470d13ba8dd1050fb8945e",
        span_id: "6a5ba69df31f9029",
        trace_flags: "00",
        notificationUrl:
          "https://routeengine-demo.mylapay.com/mylapay/v1/routeengine/notification",
        // currentCardnetwork == "7"
        // ? `${process.env.NEXT_PUBLIC_BACKEND_URL}cards/notification/rupay`
        // : `${process.env.NEXT_PUBLIC_BACKEND_URL}cards/notification`,
      };

      console.log(
        payload,
        "this is payload................. from localstoragee...."
      );

      let headers = {
        "Content-Type": "application/json",
        "pa-id": process.env.NEXT_PUBLIC_PA_ID,
        "x-api-key": process.env.NEXT_PUBLIC_X_API_KEY,
      };

      try {
        const url =
          "https://routeengine-demo.mylapay.com/mylapay/v1/routeengine/notification";
        router.push("/success");
        let response = await axios.post(url, payload, { headers });

        console.log(response, "this is response from the backend");
      } catch (error) {
        console.log(
          error,
          "====================this is error========================"
        );
      }
    } else {
      toast.error("Invalid OTP");
      return;
    }
  };

  const handleResend = () => {
    // TODO: trigger resend logic here
    toast.error("OTP Resend");
    setOtp(new Array(6).fill(""));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <ToastContainer />
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Enter OTP
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          We’ve sent a 6-digit confirmation code to your email.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type={focusedIndex == index ? "text" : "password"}
                inputMode="numeric"
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                aria-label={`OTP digit ${index + 1}`}
                className="w-12 h-12 md:w-14 md:h-14 text-xl text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-bluedark text-white font-semibold py-2.5 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            disabled={otp.some((digit) => digit === "")}
          >
            Verify
          </button>

          <div className="text-center text-sm text-gray-500">
            Didn’t get the code?{" "}
            <button
              type="button"
              onClick={handleResend}
              className="text-bluedark hover:underline font-medium"
            >
              Resend
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
