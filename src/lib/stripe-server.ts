import Stripe from 'stripe';

export const stripe = new Stripe(process.env.VITE_STRIPE_SECRET_KEY || 'sk_test_51234567890abcdef', {
  apiVersion: '2026-04-22.dahlia',
});

export async function createCheckoutSession(planName: string, price: number) {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'idr',
            product_data: {
              name: `${planName} Plan - BLUBLUB`,
              description: `Monthly subscription for ${planName} plan`,
              images: ['https://blub-ai.web.app/logo.png'],
            },
            unit_amount: price,
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${window.location.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${window.location.origin}/payment/cancel`,
      customer_email: 'customer@example.com',
      billing_address_collection: 'required',
      metadata: {
        planName,
        userId: 'user_123',
      },
    });

    return session;
  } catch (error) {
    console.error('Stripe error:', error);
    throw error;
  }
}
