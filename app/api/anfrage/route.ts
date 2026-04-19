import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  // Mit Resend E-Mail senden (wenn konfiguriert)
  if (process.env.RESEND_API_KEY) {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "anfragen@stahlwerk-bremer.de",
      to: "info@stahlwerk-bremer.de",
      subject: `Neue Anfrage von ${body.name}`,
      html: `
        <h2>Neue Kundenanfrage</h2>
        <p><strong>Name:</strong> ${body.name}</p>
        <p><strong>Firma:</strong> ${body.firma || "—"}</p>
        <p><strong>E-Mail:</strong> ${body.email}</p>
        <p><strong>Telefon:</strong> ${body.telefon || "—"}</p>
        <p><strong>Produkt:</strong> ${body.produkt_info || "—"}</p>
        <p><strong>Menge:</strong> ${body.menge || "—"}</p>
        <p><strong>Notizen:</strong> ${body.notizen || "—"}</p>
      `,
    });
  }

  return NextResponse.json({ success: true });
}
