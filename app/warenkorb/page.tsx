"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight } from "lucide-react";
import { useWarenkorb } from "@/lib/warenkorb-store";

export default function WarenkorbPage() {
  const { items, removeItem, updateMenge, gesamtbetrag, clearWarenkorb } =
    useWarenkorb();
  const gesamt = gesamtbetrag();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <ShoppingCart size={64} className="mx-auto text-gray-300 mb-6" />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Ihr Warenkorb ist leer
        </h1>
        <p className="text-gray-500 mb-8">
          Stöbern Sie in unserem Produktkatalog und fügen Sie Artikel hinzu.
        </p>
        <Link href="/produkte">
          <Button size="lg">Zum Produktkatalog</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Warenkorb</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Artikelliste */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ produkt, menge }) => (
            <Card key={produkt.id}>
              <CardContent className="p-4 flex gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center text-2xl shrink-0">
                  {produkt.kategorie === "stahl"
                    ? "🔩"
                    : produkt.kategorie === "rohre"
                    ? "🔧"
                    : "⚙️"}
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/produkte/${produkt.slug}`}
                    className="font-semibold text-gray-900 hover:text-blue-600 text-sm"
                  >
                    {produkt.name}
                  </Link>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {produkt.preis.toFixed(2)} € /{produkt.einheit}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border rounded overflow-hidden">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-none"
                        onClick={() => updateMenge(produkt.id, menge - 1)}
                      >
                        <Minus size={12} />
                      </Button>
                      <span className="px-3 py-1 border-x text-sm">{menge}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 rounded-none"
                        onClick={() => updateMenge(produkt.id, menge + 1)}
                      >
                        <Plus size={12} />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-red-400 hover:text-red-600"
                      onClick={() => removeItem(produkt.id)}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-blue-600">
                    {(produkt.preis * menge).toFixed(2)} €
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}

          <div className="flex justify-between pt-2">
            <Button variant="ghost" size="sm" onClick={clearWarenkorb} className="text-red-500 hover:text-red-600">
              <Trash2 size={14} className="mr-1" /> Warenkorb leeren
            </Button>
            <Link href="/produkte">
              <Button variant="ghost" size="sm">+ Weitere Artikel</Button>
            </Link>
          </div>
        </div>

        {/* Zusammenfassung */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="font-bold text-gray-900 text-lg mb-4">
                Bestellübersicht
              </h2>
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
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-gray-900 text-lg mb-2">
                <span>Zwischensumme</span>
                <span>{gesamt.toFixed(2)} €</span>
              </div>
              <p className="text-xs text-gray-500 mb-6">
                zzgl. MwSt. und Versandkosten
              </p>

              <Link href="/checkout">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 mb-3" size="lg">
                  Zur Kasse <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
              <Link href="/anfrage">
                <Button variant="outline" className="w-full">
                  Als Anfrage senden
                </Button>
              </Link>

              <p className="text-xs text-gray-400 text-center mt-4">
                Sichere Zahlung via Stripe
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
