import React, { useEffect, useState } from 'react';
import CardOtpPage from './demo-otp';

export default function OtpPreview() {
  const [previewData, setPreviewData] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const challenge = sessionStorage.getItem('otp_challenge');
      if (challenge) {
        // render challenge HTML (this will redirect/replace the current document)
        try {
          sessionStorage.removeItem('otp_challenge');
          // write HTML into current tab so form auto-submits / provider flow runs
          document.open();
          document.write(challenge);
          document.close();
          return;
        } catch (err) {
          console.error('Failed to write challenge HTML', err);
        }
      }

      const raw = sessionStorage.getItem('otp_preview');
      if (raw) {
        setPreviewData(JSON.parse(raw));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const onVerify = async (otp) => {
    // For preview purposes only — no real verification here
    // You can extend this to call backend if needed
    return new Promise((res) => setTimeout(res, 800));
  };

  const onResend = async () => {
    return new Promise((res) => setTimeout(res, 800));
  };

  if (!previewData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-8 bg-white shadow rounded">No preview data found.</div>
      </div>
    );
  }

  const masked = previewData.cardNumber
    ? previewData.cardNumber.replace(/\d(?=.{4})/g, '\u2022') // mask all but last 4
    : '•••• •••• •••• 1234';

  return (
    <CardOtpPage
      length={6}
      maskedAccount={masked}
      onVerify={onVerify}
      onResend={onResend}
      initialSeconds={60}
    />
  );
}
