import React, { useEffect, useState } from 'react';

export default function OtpPreview() {
  const [previewData, setPreviewData] = useState(null);
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const params = new URLSearchParams(window.location.search);
      const dataParam = params.get('data');
      if (dataParam) {
        try {
          const parsed = JSON.parse(decodeURIComponent(dataParam));
          const preview = {
            cardNumber: parsed.last4 ? ('•••• •••• •••• ' + parsed.last4) : '',
            merchantName: parsed.merchantName || '',
            amount: parsed.amount || '',
            mobile: parsed.mobile || '',
          };
          setPreviewData(preview);
          return;
        } catch (err) {
          console.error('failed to parse data param', err);
        }
      }

      const raw = sessionStorage.getItem('otp_preview');
      if (raw) setPreviewData(JSON.parse(raw));
    } catch (e) {
      console.error(e);
    }
  }, []);

  if (!previewData) {
    return (
      <div className="min-h-screen bg-[#dff3f9] flex items-center justify-center p-6">
        <div className="w-full max-w-xl bg-white rounded shadow-lg p-6 text-center">
          <p className="text-gray-700">No preview data found.</p>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    // For preview, just show an alert and close window
    alert('OTP Confirmed: ' + otp);
    try {
      window.close();
    } catch (e) {}
  };

  const handleCancel = () => {
    try {
      window.close();
    } catch (e) {
      // fallback
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-[#dff3f9] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="flex justify-center mb-6">
          {/* Mylapay logo if available */}
          <img src="/mylapaylogo.png" alt="Mylapay" className="h-10" />
        </div>

        <div className="bg-white rounded shadow-xl overflow-hidden">
          {/* Bank header area */}
          <div className="bg-[#f7f7f7] border-b p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F09693ecf7e4d4b14a48ea871143b93d3%2F78a449e6d1a0462ca3b550bd8bc404e2?format=webp&width=300" alt="bank" className="h-8 object-contain" />
            </div>
            <div className="text-xs text-gray-500">Fri, Nov 22 2025 08.45 PM</div>
          </div>

          <div className="p-8">
            <div className="text-center text-sm text-gray-600 mb-6 space-y-2">
              <div className="flex justify-center items-center gap-4">
                <span className="text-xs text-gray-500">Card Number</span>
                <span className="inline-block h-4 w-px bg-gray-300" aria-hidden></span>
                <span className="font-medium text-gray-800">{previewData.cardNumber || '6245 2345 1234 7897'}</span>
              </div>

              <div className="flex justify-center items-center gap-4">
                <span className="text-xs text-gray-500">Mobile Number</span>
                <span className="inline-block h-4 w-px bg-gray-300" aria-hidden></span>
                <span className="font-medium text-gray-800">{previewData.mobile || '1234567890'}</span>
              </div>

              <div className="flex justify-center items-center gap-4">
                <span className="text-xs text-gray-500">merchant Name</span>
                <span className="inline-block h-4 w-px bg-gray-300" aria-hidden></span>
                <span className="font-medium text-gray-800">{previewData.merchantName || 'MylapayTechnologies'}</span>
              </div>

              <div className="flex justify-center items-center gap-4">
                <span className="text-xs text-gray-500">Amount</span>
                <span className="inline-block h-4 w-px bg-gray-300" aria-hidden></span>
                <span className="font-medium text-gray-800">INR {previewData.amount || '100.00'}</span>
              </div>
            </div>

            <h2 className="text-center text-lg font-semibold text-gray-800 mb-2">OTP Authentication</h2>
            <p className="text-center text-sm text-gray-500 mb-6">An OTP(one Time Password), has been sent to your registered mobile number. Please authenticate the transaction using OTP</p>

            <div className="max-w-md mx-auto">
              <label className="block text-left text-sm font-medium mb-2">Enter OTP</label>
              <input
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-3 border rounded bg-white text-center text-lg tracking-widest mb-4"
                placeholder="______"
                inputMode="numeric"
                maxLength={6}
              />

              <div className="flex gap-4 justify-center">
                <button onClick={handleConfirm} className="px-6 py-2 bg-[#22a6d1] text-white rounded font-semibold">CONFIRM</button>
                <button onClick={handleCancel} className="px-6 py-2 bg-[#7a7a7a] text-white rounded font-semibold">CANCEL</button>
              </div>

              <p className="text-center text-xs text-gray-500 mt-6">This page is automatically timeout after <span className="text-red-500 font-semibold">4.48</span> seconds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
