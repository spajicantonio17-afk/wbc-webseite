import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { items } = await req.json();

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe nicht konfiguriert" },
      { status: 500 }
    );
  }

  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-03-25.dahlia",
  });

  const line_items = items.map(
    (item: { produkt: { name: string; preis: number; einheit: string }; menge: number }) => ({
      price_data: {
        currency: "eur",
        product_data: {
          name: item.produkt.name,
          description: `Einheit: ${item.produkt.einheit}`,
        },
        unit_amount: Math.round(item.produkt.preis * 100),
      },
      quantity: item.menge,
    })
  );

  const session = await stripe.checkout.sessions.create({
    line_items,
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/bestaetigung`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/warenkorb`,
    locale: "de",
    payment_method_types: ["card", "sepa_debit"],
  });

  return NextResponse.json({ url: session.url });
}
