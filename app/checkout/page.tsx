"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CreditCard, Lock } from "lucide-react";
import { useWarenkorb } from "@/lib/warenkorb-store";

export default function CheckoutPage() {
  const { items, gesamtbetrag, clearWarenkorb } = useWarenkorb();
  const gesamt = gesamtbetrag();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    vorname: "",
    nachname: "",
    email: "",
    telefon: "",
    firma: "",
    strasse: "",
    plz: "",
    ort: "",
    zahlungsart: "rechnung",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (form.zahlungsart === "stripe") {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, form }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } else {
      await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          produkt_info: items
            .map((i) => `${i.produkt.name} × ${i.menge}`)
            .join(", "),
          menge: `Gesamtbetrag: ${gesamt.toFixed(2)} €`,
          notizen: "Bestellung auf Rechnung",
        }),
      });
      clearWarenkorb();
      window.location.href = "/checkout/bestaetigung";
    }
    setLoading(false);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-6">Ihr Warenkorb ist leer.</p>
        <Link href="/produkte">
          <Button>Zum Produktkatalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link
        href="/warenkorb"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <ArrowLeft size={14} /> Zurück zum Warenkorb
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-8">Kasse</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          {/* Kontaktdaten */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-bold text-gray-900 mb-4">Kontaktdaten</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vorname">Vorname *</Label>
                  <Input
                    id="vorname"
                    name="vorname"
                    value={form.vorname}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="nachname">Nachname *</Label>
                  <Input
                    id="nachname"
                    name="nachname"
                    value={form.nachname}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="telefon">Telefon</Label>
                  <Input
                    id="telefon"
                    name="telefon"
                    value={form.telefon}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="firma">Firma (optional)</Label>
                  <Input
                    id="firma"
                    name="firma"
                    value={form.firma}
                    onChange={handleChange}
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lieferadresse */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-bold text-gray-900 mb-4">Lieferadresse</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="strasse">Straße & Hausnummer *</Label>
                  <Input
                    id="strasse"
                    name="strasse"
                    value={form.strasse}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="plz">PLZ *</Label>
                  <Input
                    id="plz"
                    name="plz"
                    value={form.plz}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="ort">Ort *</Label>
                  <Input
                    id="ort"
                    name="ort"
                    value={form.ort}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Zahlungsart */}
          <Card>
            <CardContent className="p-6">
              <h2 className="font-bold text-gray-900 mb-4">Zahlungsart</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="zahlungsart"
                    value="rechnung"
                    checked={form.zahlungsart === "rechnung"}
                    onChange={handleChange}
                    className="text-blue-600"
                  />
                  <div>
                    <span className="font-medium text-gray-900">Auf Rechnung</span>
                    <p className="text-xs text-gray-500">Zahlung innerhalb von 14 Tagen nach Lieferung</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="zahlungsart"
                    value="stripe"
                    checked={form.zahlungsart === "stripe"}
                    onChange={handleChange}
                    className="text-blue-600"
                  />
                  <div className="flex items-center gap-2">
                    <CreditCard size={16} />
                    <div>
                      <span className="font-medium text-gray-900">Online bezahlen</span>
                      <p className="text-xs text-gray-500">Kreditkarte, SEPA via Stripe</p>
                    </div>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={loading}
          >
            <Lock size={16} className="mr-2" />
            {loading
              ? "Verarbeitung..."
              : form.zahlungsart === "stripe"
              ? "Jetzt bezahlen"
              : "Bestellung aufgeben"}
          </Button>
        </form>

        {/* Bestellübersicht */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="font-bold text-gray-900 mb-4">Ihre Bestellung</h2>
              <div className="space-y-2 text-sm mb-4">
                {items.map(({ produkt, menge }) => (
                  <div key={produkt.id} className="flex justify-between text-gray-600">
                    <span className="truncate mr-2">
                      {produkt.name} × {menge}
                    </span>
                    <span className="shrink-0">
                      {(produkt.preis * menge).toFixed(2)} €
                    </span>
                  </div>
                ))}
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between font-bold text-gray-900 text-lg">
                <span>Gesamt</span>
                <span>{gesamt.toFixed(2)} €</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">zzgl. MwSt. & Versand</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
