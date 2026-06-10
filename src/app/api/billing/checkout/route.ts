import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST() {
  if (!process.env.STRIPE_PRICE_PRO_ID || !process.env.NEXT_PUBLIC_APP_URL) {
    return NextResponse.json({ error: 'Stripe is not configured' }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price: process.env.STRIPE_PRICE_PRO_ID, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`
  });

  return NextResponse.json({ url: session.url });
}
