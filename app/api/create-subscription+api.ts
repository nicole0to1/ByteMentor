import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export async function POST(request: Request) {
  try {
    const { priceId } = await request.json();

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.EXPO_PUBLIC_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.EXPO_PUBLIC_URL}/payment/cancel`,
    });

    return Response.json({ url: session.url });
  } catch (error) {
    if (error instanceof Error) {
      return Response.json({ error: { message: error.message } }, { status: 400 });
    }
    return Response.json({ error: { message: 'An unknown error occurred' } }, { status: 500 });
  }
}