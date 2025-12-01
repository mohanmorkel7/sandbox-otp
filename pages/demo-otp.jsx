
import React, { useEffect, useRef, useState } from "react";

export default function CardOtpPage({
  length = 6,
  maskedAccount = "•••• •••• •••• 1234",
  onVerify,     // async function(otp) -> resolves or throws
  onResend,     // async function() -> resolves
  initialSeconds = 30,
}) {
  const [digits, setDigits] = useState(Array(length).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);

  const inputsRef = useRef([...Array(length)].map(() => React.createRef()));

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  useEffect(() => {
    const ref = inputsRef.current[activeIndex]?.current;
    if (ref) ref.focus();
  }, [activeIndex]);

  const otpValue = digits.join("");
  const isComplete = otpValue.length === length && digits.every((d) => d !== "");

  const handleChange = (idx, val) => {
    setError("");
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[idx] = val;
    setDigits(next);
    if (val && idx < length - 1) setActiveIndex(idx + 1);
  };

  const handleKeyDown = (idx, e) => {
    setError("");
    const key = e.key;

    if (key === "Backspace") {
      if (digits[idx]) {
        const next = [...digits];
        next[idx] = "";
        setDigits(next);
      } else if (idx > 0) {
        setActiveIndex(idx - 1);
        const next = [...digits];
        next[idx - 1] = "";
        setDigits(next);
      }
      e.preventDefault();
      return;
    }

    if (key === "ArrowLeft" && idx > 0) {
      setActiveIndex(idx - 1);
      e.preventDefault();
      return;
    }
    if (key === "ArrowRight" && idx < length - 1) {
      setActiveIndex(idx + 1);
      e.preventDefault();
      return;
    }
    if (key === "Enter" && isComplete) {
      submitOtp();
      e.preventDefault();
      return;
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData.getData("text") || "").replace(/\D/g, "");
    if (!text) return;
    const next = [...digits];
    for (let i = 0; i < length; i++) next[i] = text[i] || "";
    setDigits(next);
    const lastFilled = Math.min(text.length, length) - 1;
    setActiveIndex(Math.max(0, lastFilled));
  };

  const submitOtp = async () => {
    if (!isComplete || isVerifying) return;
    setIsVerifying(true);
    setError("");
    try {
      if (typeof onVerify === "function") {
        await onVerify(otpValue);
      } else {
        await new Promise((res) => setTimeout(res, 1200));
      }
      setSuccess(true);
    } catch (err) {
      setError(err?.message || "Invalid OTP. Please try again.");
      setSuccess(false);
    } finally {
      setIsVerifying(false);
    }
  };

  const resendOtp = async () => {
    if (secondsLeft > 0 || isVerifying) return;
    try {
      if (typeof onResend === "function") {
        await onResend();
      } else {
        await new Promise((res) => setTimeout(res, 800));
      }
      setDigits(Array(length).fill(""));
      setActiveIndex(0);
      setSecondsLeft(initialSeconds);
      setError("");
      setSuccess(false);
    } catch (err) {
      setError(err?.message || "Could not resend OTP. Please try again.");
    }
  };

  const progressPercent = Math.max(0, Math.min(100, (secondsLeft / initialSeconds) * 100));

  return (
    <div className="min-h-screen bg-gradient-to-b from-bluebglight to-bggray flex items-center justify-center px-4">
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-bluebg5">
        <div
          className="h-1 bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div
        className={`w-full max-w-md rounded-2xl bg-white shadow-lg border border-bluebglight2 p-6
          transition-all duration-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-bluebglight text-primary flex items-center justify-center">
            {/* Lock icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" className="fill-current">
              <path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v9a3 3 0 003 3h10a3 3 0 003-3v-9a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm-3 8V6a3 3 0 116 0v3H9z"></path>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-semibold text-bluedark">Secure OTP Verification</h1>
            {/* <p className="text-sm text-lightfont">Card ending {maskedAccount}</p> */}
          </div>
        </div>

        {/* Instruction */}
        <p className="text-sm text-para mb-4">
          Enter the 6‑digit OTP sent to your registered mobile/email. Do not share this code with anyone.
        </p>

        {/* OTP Inputs */}
        <div
          className={`grid grid-cols-6 gap-2 mb-3 ${error ? "animate-shake" : ""}`}
          onPaste={handlePaste}
          role="group"
          aria-label="One-time password"
        >
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={inputsRef.current[idx]}
              inputMode="numeric"
              pattern="\d*"
              autoComplete="one-time-code"
              maxLength={1}
              value={d}
              onChange={(e) => handleChange(idx, e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onFocus={() => setActiveIndex(idx)}
              aria-label={`OTP digit ${idx + 1}`}
              className={`h-12 rounded-xl border text-center text-lg font-semibold tracking-widest
                ${d ? "border-primary text-bluedark" : "border-graylight text-bluedark"}
                focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                transition-all duration-200 bg-white
                shadow-[inset_0_1px_0_0_rgba(0,0,0,0.04)]
              `}
            />
          ))}
        </div>

        {/* Status + Timer */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm">
            {error ? (
              <span className="text-red" aria-live="polite">
                {error}
              </span>
            ) : success ? (
              <span className="text-greentext animate-successPop" aria-live="polite">
                OTP verified successfully
              </span>
            ) : (
              <span className="text-lightfont">
                {secondsLeft > 0 ? (
                  <>You can resend in <span className="font-medium text-black">{secondsLeft}s</span></>
                ) : (
                  <>Didn’t receive the code?</>
                )}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={resendOtp}
            disabled={secondsLeft > 0 || isVerifying}
            className={`text-sm font-medium underline-offset-2 transition-colors
              ${secondsLeft > 0 || isVerifying
                ? "text-graylight cursor-not-allowed"
                : "text-primary hover:text-bluelight underline"}
            `}
          >
            Resend OTP
          </button>
        </div>

        {/* Verify Button */}
        <button
          type="button"
          onClick={submitOtp}
          disabled={!isComplete || isVerifying}
          className={`w-full h-11 rounded-xl text-white text-base font-medium transition-all
            flex items-center justify-center gap-2
            ${!isComplete || isVerifying
              ? "bg-graylight cursor-not-allowed"
              : "bg-primary hover:bg-bluelight active:scale-[0.99]"}
          `}
        >
          {isVerifying ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 11-8 8z" />
              </svg>
              Verifying…
            </>
          ) : (
            <>
              Verify OTP
              <svg width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                <path d="M9 16.17l-3.88-3.88L4 13.41 9 18.41 20 7.41 18.59 6l-9.59 9.59z"></path>
              </svg>
            </>
          )}
        </button>

        {/* Footer note */}
        <p className="text-[13px] text-grayfooter mt-4">
          This OTP is used to securely authenticate your card transaction. If you suspect fraud, cancel immediately and contact support.
        </p>
      </div>
    </div>
  );
}
