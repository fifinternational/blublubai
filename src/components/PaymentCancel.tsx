import React from 'react';
import { XCircle, ArrowLeft, CreditCard } from 'lucide-react';

const PaymentCancel = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-gray-900 to-red-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-gray-800 rounded-2xl p-8 text-center border border-red-500">
          <div className="mb-6">
            <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Payment Cancelled</h1>
            <p className="text-gray-300">Your payment was not completed</p>
          </div>
          
          <div className="bg-gray-700 rounded-lg p-4 mb-6">
            <p className="text-gray-300 text-sm">
              Don't worry! Your payment information is secure. You can try again anytime or contact our support team if you need assistance.
            </p>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => window.location.href = '/pricing'}
              className="w-full py-3 bg-teal-500 text-black rounded-lg font-bold hover:bg-teal-400 transition-all flex items-center justify-center gap-2"
            >
              <CreditCard size={20} />
              Try Again
            </button>
            
            <button
              onClick={() => window.location.href = '/'}
              className="w-full py-3 bg-gray-700 text-white rounded-lg font-bold hover:bg-gray-600 transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft size={20} />
              Back to Home
            </button>
          </div>
          
          <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <p className="text-gray-400 text-sm mb-2">Need Help?</p>
            <p className="text-teal-400 text-sm">📧 blublub.official@zohomail.com</p>
            <p className="text-gray-400 text-xs mt-2">Our support team is available 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;
