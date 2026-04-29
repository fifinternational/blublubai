import React, { useEffect, useState } from 'react';
import { CheckCircle, Home, Download } from 'lucide-react';

const PaymentSuccess = () => {
  const [sessionData, setSessionData] = useState<any>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    
    if (sessionId) {
      // In production, verify session with your backend
      setSessionData({
        planName: 'Professional',
        price: 299000,
        sessionId,
      });
    }
  }, []);

  const handleDownloadInvoice = () => {
    // Generate and download invoice
    const invoiceData = {
      invoiceNumber: `INV-${Date.now()}`,
      date: new Date().toLocaleDateString('id-ID'),
      plan: sessionData?.planName,
      price: sessionData?.price,
      company: 'BLUBLUB',
      address: 'Jakarta, Indonesia',
    };
    
    const blob = new Blob([JSON.stringify(invoiceData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${invoiceData.invoiceNumber}.json`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-green-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-gray-800 rounded-2xl p-8 text-center border border-green-500">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
            <p className="text-gray-300">Welcome to BLUBLUB {sessionData?.planName} Plan</p>
          </div>
          
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Plan:</span>
              <span className="text-white font-bold">{sessionData?.planName}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-400">Amount:</span>
              <span className="text-green-400 font-bold">Rp {sessionData?.price?.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Transaction ID:</span>
              <span className="text-gray-300 text-sm">{sessionData?.sessionId?.slice(0, 12)}...</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={handleDownloadInvoice}
              className="w-full py-3 bg-teal-500 text-black rounded-lg font-bold hover:bg-teal-400 transition-all flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Download Invoice
            </button>
            
            <button
              onClick={() => window.location.href = '/'}
              className="w-full py-3 bg-gray-700 text-white rounded-lg font-bold hover:bg-gray-600 transition-all flex items-center justify-center gap-2"
            >
              <Home size={20} />
              Go to Dashboard
            </button>
          </div>
          
          <p className="text-gray-400 text-sm mt-6">
            A confirmation email has been sent to your registered email address.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
