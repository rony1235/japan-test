import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16' as any, 
});

export async function POST(req: Request) {
  try {
    const { items } = await req.json();

    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: `${item.name} (${item.color} - ${item.size})`,
          images: [`${process.env.NEXT_PUBLIC_BASE_URL}${item.image}`],
        },
        unit_amount: Math.round(item.price * 100), 
      },
      quantity: item.quantity,
    }));

    console.log('Creating Stripe Session (with Crypto) for:', lineItems.length, 'items');

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card', 'crypto'], // RE-ENABLED CRYPTO (USDC/USDT support)
      line_items: lineItems,
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancel`,
      shipping_address_collection: {
        allowed_countries: ['US', 'JP', 'GB', 'CA'],
      },
    });

    console.log('Crypto Session Created Successfully:', session.id);
    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error('STRIPE CRYPTO ERROR:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
