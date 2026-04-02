import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { items, total } = await req.json();

    const response = await fetch('https://sandbox.layerpay.org/invoice/create', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.LAYERPAY_API_KEY!,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: total.toFixed(2),
        currency: 'USD'
      }),
    });

    const data = await response.json();

    if (!response.ok) {
        console.error('LayerPay API Error:', data);
        return NextResponse.json({ error: data.message || 'Layerpay session failed' }, { status: 500 });
    }

    const invoice_url = `https://sandbox.layerpay.org/payment?id=${data.id}`;

    return NextResponse.json({ invoice_url });
  } catch (err: any) {
    console.error('LayerPay Server Error:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
