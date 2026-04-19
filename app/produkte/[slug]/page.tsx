"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { use, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, MessageSquare, ArrowLeft, Plus, Minus, CheckCircle } from "lucide-react";
import { getProduktBySlug, kategorieLabels } from "@/lib/produkte";
import { useWarenkorb } from "@/lib/warenkorb-store";

export default function ProduktDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const produkt = getProduktBySlug(slug);
  const addItem = useWarenkorb((s) => s.addItem);
  const [menge, setMenge] = useState(1);
  const [hinzugefuegt, setHinzugefuegt] = useState(false);

  if (!produkt) notFound();

  const handleAddToCart = () => {
    addItem(produkt, menge);
    setHinzugefuegt(true);
    setTimeout(() => setHinzugefuegt(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link
        href="/produkte"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <ArrowLeft size={14} /> Zurück zum Katalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Bild */}
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-80 lg:h-96 flex items-center justify-center">
          <span className="text-7xl">
            {produkt.kategorie === "stahl"
              ? "🔩"
              : produkt.kategorie === "rohre"
              ? "🔧"
              : "⚙️"}
          </span>
        </div>

        {/* Info */}
        <div>
          <Badge variant="secondary" className="mb-3">
            {kategorieLabels[produkt.kategorie]}
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {produkt.name}
          </h1>
          <p className="text-gray-600 leading-relaxed mb-6">
            {produkt.beschreibung}
          </p>

          <Separator className="mb-6" />

          {produkt.auf_anfrage ? (
            <div>
              <p className="text-lg text-orange-600 font-semibold mb-4">
                Preis auf Anfrage — individuelle Fertigung
              </p>
              <Link href={`/anfrage?produkt=${produkt.slug}`}>
                <Button size="lg" className="w-full bg-orange-500 hover:bg-orange-600">
                  <MessageSquare size={18} className="mr-2" />
                  Jetzt Angebot anfragen
                </Button>
              </Link>
            </div>
          ) : (
            <div>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  {(produkt.preis * menge).toFixed(2)} €
                </span>
                <span className="text-gray-500 text-sm">
                  ({produkt.preis.toFixed(2)} € /{produkt.einheit})
                </span>
              </div>

              {/* Menge */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-medium text-gray-700">Menge:</span>
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-none h-10 w-10"
                    onClick={() => setMenge(Math.max(1, menge - 1))}
                  >
                    <Minus size={14} />
                  </Button>
                  <span className="px-4 py-2 border-x text-sm font-medium min-w-[3rem] text-center">
                    {menge}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-none h-10 w-10"
                    onClick={() => setMenge(menge + 1)}
                  >
                    <Plus size={14} />
                  </Button>
                </div>
                <span className="text-sm text-gray-500">{produkt.einheit}</span>
              </div>

              <div className="flex gap-3">
                <Button
                  size="lg"
                  className={`flex-1 ${
                    hinzugefuegt
                      ? "bg-green-600 hover:bg-green-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                  onClick={handleAddToCart}
                >
                  {hinzugefuegt ? (
                    <>
                      <CheckCircle size={18} className="mr-2" />
                      Hinzugefügt!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} className="mr-2" />
                      In den Warenkorb
                    </>
                  )}
                </Button>
                <Link href={`/anfrage?produkt=${produkt.slug}`}>
                  <Button size="lg" variant="outline">
                    <MessageSquare size={18} />
                  </Button>
                </Link>
              </div>

              {produkt.lagerbestand > 0 && (
                <p className="mt-3 text-sm text-green-600 font-medium">
                  ✓ Auf Lager — Lieferung in 2–3 Werktagen
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Technische Daten */}
      {produkt.technische_daten && (
        <Card className="mt-10">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Technische Daten
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(produkt.technische_daten).map(([key, val]) => (
                <div key={key} className="bg-gray-50 rounded-lg p-3">
                  <span className="text-xs text-gray-500 block mb-1">
                    {key}
                  </span>
                  <span className="font-semibold text-gray-900">{val}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
