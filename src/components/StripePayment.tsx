import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { createCheckoutSession } from '../lib/stripe-server';

const stripePromise = loadStripe('pk_test_51234567890abcdef');

interface PaymentPlan {
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
}

const PAYMENT_PLANS: PaymentPlan[] = [
  {
    name: 'Basic',
    price: 149000,
    features: ['10 AI Analysis/month', 'Basic Charts', 'Email Support', 'Market Data'],
  },
  {
    name: 'Professional',
    price: 499000,
    features: ['Unlimited AI Analysis', 'Advanced Charts', 'Priority Support', 'Real-time Data', 'Portfolio Tools'],
    popular: true,
  },
  {
    name: 'Business',
    price: 1499000,
    features: ['Everything in Pro', 'API Access', 'Dedicated Support', 'Custom Reports', 'Team Management'],
  },
];

const StripePayment = () => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (plan: PaymentPlan) => {
    setLoading(plan.name);
    
    try {
      const session = await createCheckoutSession(plan.name, plan.price);
      const stripe = await stripePromise;
      
      if (stripe) {
        await stripe.redirectToCheckout({ sessionId: session.id });
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    }
    
    setLoading(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-teal-900 to-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Choose Your Plan</h1>
          <p className="text-gray-300">Professional Shariah Financial Analysis Tools</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PAYMENT_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-gray-800 rounded-2xl p-8 border-2 transition-all ${
                plan.popular 
                  ? 'border-teal-500 shadow-2xl shadow-teal-500/20 scale-105' 
                  : 'border-gray-700 hover:border-teal-500'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-teal-500 text-black px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-teal-400">Rp {plan.price.toLocaleString('id-ID')}</span>
                <span className="text-gray-400">/month</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <svg className="w-5 h-5 text-teal-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => handleSubscribe(plan)}
                disabled={loading === plan.name}
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  plan.popular
                    ? 'bg-teal-500 text-black hover:bg-teal-400'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                } ${loading === plan.name ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading === plan.name ? 'Processing...' : `Subscribe to ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StripePayment;
